/**
 * Support card (9 Dec 2026).
 *
 * When a person's Burnout Index is in Overloaded / Sustained Overload, or has
 * risen two weeks in a row, the app shows a card with their company's mental
 * health support (benefits in the EAP, Mental Health or Therapy/Counselling
 * categories, set up per company in the admin panel). Works with any insurer
 * or EAP: the card shows whatever the company has set up. Companies with none
 * get the public helplines instead.
 *
 * Taps are logged WITHOUT a user id: support_card_events holds company id,
 * event type and benefit id only, so no event can be traced to a person.
 * Company / insurer reporting only returns counts when the company has at
 * least SUPPORT_FLOOR users (the same 10-person anonymity floor as the WWI).
 *
 * Self-contained module that owns its DDL, same pattern as community.ts.
 */
import type { Express } from "express";
import { pool } from "./db";
import { isAuthenticated } from "./replitAuth";

export const SUPPORT_FLOOR = 10;
const OVERLOADED_ABOVE = 60;      // >60 = Overloaded (mobile getScoreLevel)
const RISING_MIN_SCORE = 41;      // rising only counts once out of Optimal/Balanced
const RISING_STEP = 3;            // points per week that counts as a rise
const STALE_DAYS = 3;             // ignore a latest score older than this
const SUPPORT_CATEGORIES = ["EAP", "Mental Health", "Therapy/Counselling"];
const EVENT_TYPES = ["shown", "call", "link", "helpline", "dismissed"];

let schemaReady: Promise<void> | null = null;
function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await pool.query(`CREATE TABLE IF NOT EXISTS support_card_events (
        id serial PRIMARY KEY,
        company_id integer,
        event_type varchar NOT NULL,
        benefit_id integer,
        created_at timestamp DEFAULT now()
      )`);
      await pool.query(`CREATE INDEX IF NOT EXISTS support_card_events_company_idx ON support_card_events (company_id, created_at)`);
    })().catch((err) => {
      console.error("[support-card] schema setup failed:", err?.message || err);
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

type Trigger = { show: boolean; reason: "overloaded" | "rising" | null; score: number | null };

export async function supportTrigger(userId: string): Promise<Trigger> {
  const { rows } = await pool.query(
    `SELECT score, computed_date FROM burnout_scores
      WHERE user_id = $1 AND computed_date >= now() - interval '21 days'
      ORDER BY computed_date DESC`,
    [userId],
  );
  if (rows.length === 0) return { show: false, reason: null, score: null };
  const latest = rows[0];
  const latestAt = new Date(latest.computed_date).getTime();
  if (Date.now() - latestAt > STALE_DAYS * 86400000) return { show: false, reason: null, score: latest.score };
  const score = Number(latest.score);
  if (score > OVERLOADED_ABOVE) return { show: true, reason: "overloaded", score };

  // Most recent score at least 7 / 14 days before the latest one.
  const at = (days: number) =>
    rows.find((r: any) => latestAt - new Date(r.computed_date).getTime() >= days * 86400000 - 3600000);
  const w1 = at(7);
  const w2 = at(14);
  if (w1 && w2 && score >= RISING_MIN_SCORE
      && score - Number(w1.score) >= RISING_STEP
      && Number(w1.score) - Number(w2.score) >= RISING_STEP) {
    return { show: true, reason: "rising", score };
  }
  return { show: false, reason: null, score };
}

function helplinesFor(timezone: string | null | undefined) {
  const ireland = timezone === "Europe/Dublin";
  return ireland
    ? [
        { id: "samaritans", title: "Samaritans", description: "Free, 24 hours a day", action: "call", value: "116123", label: "Call 116 123" },
        { id: "50808", title: "Text About It (50808)", description: "Free text support, 24 hours a day", action: "sms", value: "50808", body: "HELLO", label: "Text HELLO to 50808" },
      ]
    : [
        { id: "samaritans", title: "Samaritans", description: "Free, 24 hours a day", action: "call", value: "116123", label: "Call 116 123" },
        { id: "nhs111", title: "NHS 111", description: "Urgent mental health help (choose the mental health option)", action: "call", value: "111", label: "Call 111" },
      ];
}

/** Pull a dialable number out of free-text contact info ("Freephone 1800 911 909"). */
function phoneFrom(contactInfo: string | null): string | null {
  if (!contactInfo || contactInfo.includes("@")) return null;
  const m = contactInfo.match(/\+?[\d][\d\s()-]{4,}\d/);
  if (!m) return null;
  const digits = m[0].replace(/[^\d+]/g, "");
  return digits.length >= 5 ? digits : null;
}
function emailFrom(contactInfo: string | null): string | null {
  const m = contactInfo?.match(/[^\s@]+@[^\s@]+\.[^\s@]+/);
  return m ? m[0] : null;
}

export function registerSupportCardRoutes(app: Express, requireAdmin: any): void {
  ensureSchema().catch(() => {});

  // What the app shows. ?force=1 returns the company support even when the
  // trigger is off (used by the Burnout Index screen's "Support" section).
  app.get("/api/support/card", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const trigger = await supportTrigger(userId);
      const { rows: [u] } = await pool.query(`SELECT company_id, timezone FROM users WHERE id = $1`, [userId]);
      let items: any[] = [];
      let companyName: string | null = null;
      if (u?.company_id) {
        const { rows: c } = await pool.query(`SELECT name FROM companies WHERE id = $1`, [u.company_id]);
        companyName = c[0]?.name ?? null;
        const { rows: b } = await pool.query(
          `SELECT id, title, description, category, link, contact_info FROM company_benefits
            WHERE company_id = $1 AND category = ANY($2::varchar[])
            ORDER BY CASE category WHEN 'EAP' THEN 0 WHEN 'Mental Health' THEN 1 ELSE 2 END, id`,
          [u.company_id, SUPPORT_CATEGORIES],
        );
        items = b.map((r: any) => ({
          id: r.id,
          title: r.title,
          description: r.description,
          phone: phoneFrom(r.contact_info),
          email: emailFrom(r.contact_info),
          link: r.link || null,
        }));
      }
      res.json({
        show: trigger.show,
        reason: trigger.reason,
        companyName,
        items,
        helplines: helplinesFor(u?.timezone),
        emergency: "If you are in danger now, call 999 or 112.",
      });
    } catch (err: any) {
      console.error("[support-card] GET failed:", err?.message || err);
      res.status(500).json({ message: "Failed to load support" });
    }
  });

  // Anonymous event log: no user id is stored.
  app.post("/api/support/card/event", isAuthenticated, async (req: any, res) => {
    try {
      await ensureSchema();
      const type = String(req.body?.type || "");
      if (!EVENT_TYPES.includes(type)) return res.status(400).json({ message: "Unknown event type" });
      const benefitId = Number.isInteger(req.body?.benefitId) ? req.body.benefitId : null;
      const { rows: [u] } = await pool.query(`SELECT company_id FROM users WHERE id = $1`, [req.user.claims.sub]);
      await pool.query(
        `INSERT INTO support_card_events (company_id, event_type, benefit_id) VALUES ($1, $2, $3)`,
        [u?.company_id ?? null, type, benefitId],
      );
      res.json({ ok: true });
    } catch (err: any) {
      console.error("[support-card] event failed:", err?.message || err);
      res.status(500).json({ message: "Failed to log event" });
    }
  });

  // Group counts for a company (admin panel, company and insurer reports).
  // Nothing is returned below the anonymity floor.
  app.get("/api/admin/companies/:id/support-card-stats", isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      await ensureSchema();
      const companyId = parseInt(req.params.id);
      const days = Math.min(Math.max(parseInt(String(req.query.days || "90")) || 90, 1), 365);
      const { rows: [n] } = await pool.query(`SELECT count(*)::int AS n FROM users WHERE company_id = $1`, [companyId]);
      if ((n?.n ?? 0) < SUPPORT_FLOOR) {
        return res.json({ belowFloor: true, floor: SUPPORT_FLOOR, users: n?.n ?? 0, days });
      }
      const { rows } = await pool.query(
        `SELECT e.event_type, e.benefit_id, b.title, count(*)::int AS n
           FROM support_card_events e
           LEFT JOIN company_benefits b ON b.id = e.benefit_id
          WHERE e.company_id = $1 AND e.created_at >= now() - make_interval(days => $2::int)
          GROUP BY e.event_type, e.benefit_id, b.title`,
        [companyId, days],
      );
      const total = (t: string) => rows.filter((r: any) => r.event_type === t).reduce((s: number, r: any) => s + r.n, 0);
      const byBenefit: Record<string, { title: string; opens: number }> = {};
      for (const r of rows) {
        if ((r.event_type === "call" || r.event_type === "link") && r.benefit_id) {
          const k = String(r.benefit_id);
          byBenefit[k] = byBenefit[k] || { title: r.title || "Removed benefit", opens: 0 };
          byBenefit[k].opens += r.n;
        }
      }
      res.json({
        belowFloor: false,
        floor: SUPPORT_FLOOR,
        users: n.n,
        days,
        shown: total("shown"),
        supportOpened: total("call") + total("link"),
        helplineOpened: total("helpline"),
        dismissed: total("dismissed"),
        byBenefit: Object.values(byBenefit),
      });
    } catch (err: any) {
      console.error("[support-card] stats failed:", err?.message || err);
      res.status(500).json({ message: "Failed to load support card stats" });
    }
  });
}
