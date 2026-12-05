// Founding Five waitlist: website form → DB row → Resend "Waitlist" segment →
// confirmation to the MD (Reply-To Mark) → admin ping.
// Spec: claude/waitlist-endpoint-spec-10oct.md
import { Resend } from "resend";
import { sql } from "drizzle-orm";
import { db } from "./db";
import { waitlistSignups } from "@workspace/db";
import { renderBrandedEmail, emailParagraph } from "./emailBrand";
import { TESTER_REPLY_TO } from "./replitAuth";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const ADMIN_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || "no-reply@meridian.work";

export const STAFF_BANDS = ["under50", "50-99", "100-249", "250plus"] as const;
export type StaffBand = (typeof STAFF_BANDS)[number];
const BAND_LABEL: Record<StaffBand, string> = { under50: "Under 50", "50-99": "50 to 99", "100-249": "100 to 249", "250plus": "250 or more" };

export interface WaitlistInput {
  firstName: string;
  lastName?: string | null;
  email: string;
  company: string;
  role?: string | null;
  staffBand?: StaffBand | null;
}

/**
 * Insert or refresh the row. Returns whether this email was already on the list.
 * kind "application" (site version 2, from 13 Jan) also stamps appliedAt and
 * source "application"; a waitlist sign-up never clears an earlier application.
 */
export async function saveWaitlistSignup(input: WaitlistInput, kind: "waitlist" | "application" = "waitlist"): Promise<{ existing: boolean; alreadyApplied: boolean }> {
  const email = input.email.toLowerCase();
  const [found] = await db.select({ id: waitlistSignups.id, appliedAt: waitlistSignups.appliedAt }).from(waitlistSignups).where(sql`lower(${waitlistSignups.email}) = ${email}`);
  const applied = kind === "application" ? { source: "application", appliedAt: new Date() } : {};
  if (found) {
    await db.update(waitlistSignups).set({
      firstName: input.firstName, lastName: input.lastName || null, company: input.company,
      role: input.role || null, staffBand: input.staffBand || null, ...applied,
    }).where(sql`${waitlistSignups.id} = ${found.id}`);
    return { existing: true, alreadyApplied: !!found.appliedAt };
  }
  await db.insert(waitlistSignups).values({
    firstName: input.firstName, lastName: input.lastName || null, email, company: input.company,
    role: input.role || null, staffBand: input.staffBand || null, source: "website", ...applied,
  });
  return { existing: false, alreadyApplied: false };
}

/** Optional Resend segment for applicants; skipped if RESEND_APPLICATIONS_SEGMENT_ID isn't set. */
export async function addToApplicationsSegment(email: string, firstName: string, lastName?: string | null): Promise<void> {
  const segmentId = process.env.RESEND_APPLICATIONS_SEGMENT_ID;
  if (!resend || !segmentId) return;
  try {
    const { error } = await resend.contacts.create({ email, firstName, lastName: lastName || undefined, unsubscribed: false, segments: [{ id: segmentId }] } as any);
    if (error && !/already exists/i.test(String((error as any).message || ""))) console.error("[APPLICATION] Resend contact error:", error);
  } catch (err) {
    console.error("[APPLICATION] Resend contact error:", err);
  }
}

export async function sendApplicationConfirmation(input: WaitlistInput): Promise<boolean> {
  if (!resend) return false;
  try {
    const { error } = await resend.emails.send({
      from: "MeridianWork <no-reply@meridian.work>",
      to: input.email,
      replyTo: TESTER_REPLY_TO,
      subject: "Application received.",
      html: renderBrandedEmail({
        eyebrow: "The Founding Five",
        heading: "Application received.",
        preheader: "We'll call you within 48 hours.",
        bodyHtml:
          emailParagraph(`Hi ${input.firstName},`) +
          emailParagraph(`Thanks for applying for a Founding Five place for ${input.company}. Here's what happens next.`) +
          emailParagraph("I'll call you within 48 hours. On the call we go through the full terms and answer your questions. If you're a fit, your agreement follows, then onboarding from February 2027.") +
          emailParagraph("Applications close on <strong>Friday 5 February at 5pm GMT</strong>, or sooner once all five places are taken.") +
          emailParagraph("If there's a better time or number to reach you, reply to this email. I read every one."),
        signature: true,
      }),
    });
    if (error) { console.error("[APPLICATION] confirmation email error:", error); return false; }
    return true;
  } catch (err) {
    console.error("[APPLICATION] confirmation email error:", err);
    return false;
  }
}

export async function sendApplicationAdminPing(input: WaitlistInput, alreadyApplied: boolean, likelyBot = false): Promise<void> {
  if (!resend || process.env.TESTER_ADMIN_PING === "off") return;
  try {
    const name = [input.firstName, input.lastName].filter(Boolean).join(" ");
    await resend.emails.send({
      from: "MeridianWork <no-reply@meridian.work>",
      to: ADMIN_EMAIL,
      replyTo: input.email,
      subject: `${likelyBot ? "Likely bot, blocked. " : ""}Application: ${input.company} (${name})${alreadyApplied ? " - applied again" : ""}`,
      html: renderBrandedEmail({
        eyebrow: "Internal",
        heading: "Founding Five application",
        bodyHtml:
          emailParagraph(`<strong>${name}</strong> &lt;${input.email}&gt;`) +
          emailParagraph(`${input.company}${input.role ? ` · ${input.role}` : ""}${input.staffBand ? ` · ${BAND_LABEL[input.staffBand]} staff` : ""}`) +
          emailParagraph(likelyBot
            ? "Blocked as a likely bot: random-letter details that don't match the email. Not saved and no email sent to this address. If this is a real person, add them by hand."
            : alreadyApplied ? "Applied before; details refreshed." : "New application. They've been told you'll call within 48 hours.") +
          emailParagraph(new Date().toLocaleString("en-GB", { timeZone: "Europe/London", timeZoneName: "short" })),
        footerNote: "Reply goes to the applicant. Set TESTER_ADMIN_PING=off to stop these.",
      }),
    });
  } catch (err) {
    console.error("[APPLICATION] admin ping error:", err);
  }
}

export async function addToWaitlistSegment(email: string, firstName: string, lastName?: string | null): Promise<void> {
  const segmentId = process.env.RESEND_WAITLIST_SEGMENT_ID;
  if (!resend || !segmentId) return;
  try {
    const { error } = await resend.contacts.create({ email, firstName, lastName: lastName || undefined, unsubscribed: false, segments: [{ id: segmentId }] } as any);
    if (error && !/already exists/i.test(String((error as any).message || ""))) console.error("[WAITLIST] Resend contact error:", error);
  } catch (err) {
    console.error("[WAITLIST] Resend contact error:", err);
  }
}

export async function sendWaitlistConfirmation(input: WaitlistInput): Promise<boolean> {
  if (!resend) return false;
  try {
    const { error } = await resend.emails.send({
      from: "MeridianWork <no-reply@meridian.work>",
      to: input.email,
      replyTo: TESTER_REPLY_TO,
      subject: "You're on the list.",
      html: renderBrandedEmail({
        eyebrow: "The Founding Five",
        heading: "You're on the list.",
        preheader: "Five places. A live webinar on 13 January. You hear first.",
        bodyHtml:
          emailParagraph(`Hi ${input.firstName},`) +
          emailParagraph("Thanks for putting your company's name down. Here's what happens next.") +
          emailParagraph("In December you'll get an invitation to a live webinar on <strong>Wednesday 13 January</strong> (Zoom, 45 minutes, lunchtime), where I show the index on real data and open the five places. Applications open during the webinar and close on <strong>Friday 5 February</strong>, or the moment the fifth place is taken. The waitlist hears before anyone else.") +
          emailParagraph("Founding companies get everything we offer at half the standard price, locked for life. We share the full terms at the webinar and on your call.") +
          emailParagraph("If you want to see the app before then, reply to this email. I read every one."),
        signature: true,
      }),
    });
    if (error) { console.error("[WAITLIST] confirmation email error:", error); return false; }
    return true;
  } catch (err) {
    console.error("[WAITLIST] confirmation email error:", err);
    return false;
  }
}

export async function sendWaitlistAdminPing(input: WaitlistInput, existing: boolean, likelyBot = false): Promise<void> {
  if (!resend || process.env.TESTER_ADMIN_PING === "off") return;
  try {
    const name = [input.firstName, input.lastName].filter(Boolean).join(" ");
    await resend.emails.send({
      from: "MeridianWork <no-reply@meridian.work>",
      to: ADMIN_EMAIL,
      replyTo: input.email,
      subject: `${likelyBot ? "Likely bot, blocked. " : ""}Waitlist: ${input.company} (${name})${existing ? " - updated" : ""}`,
      html: renderBrandedEmail({
        eyebrow: "Internal",
        heading: "Founding Five waitlist",
        bodyHtml:
          emailParagraph(`<strong>${name}</strong> &lt;${input.email}&gt;`) +
          emailParagraph(`${input.company}${input.role ? ` · ${input.role}` : ""}${input.staffBand ? ` · ${BAND_LABEL[input.staffBand]} staff` : ""}`) +
          emailParagraph(likelyBot
            ? "Blocked as a likely bot: random-letter details that don't match the email. Not saved to the waitlist and no email sent to this address. If this is a real person, add them by hand."
            : existing ? "Already on the list; details refreshed." : "New. Add to the Outreach Pipeline.") +
          emailParagraph(new Date().toLocaleString("en-GB", { timeZone: "Europe/Madrid", timeZoneName: "short" })),
        footerNote: "Reply goes to the MD. Set TESTER_ADMIN_PING=off to stop these.",
      }),
    });
  } catch (err) {
    console.error("[WAITLIST] admin ping error:", err);
  }
}

export async function countWaitlist(): Promise<number> {
  const [r] = await db.select({ n: sql<number>`count(*)` }).from(waitlistSignups);
  return Number(r?.n || 0);
}

/**
 * Remove one waitlist row (test entries, mistakes). Also takes the address off
 * the Resend "Waitlist" and "Applications" segments so it gets no broadcasts.
 * The Resend contact itself stays, because it may be on other lists (Testers).
 */
export async function deleteWaitlistSignup(id: number): Promise<{ deleted: boolean; email?: string; segmentsRemoved?: number }> {
  const [row] = await db.delete(waitlistSignups).where(sql`${waitlistSignups.id} = ${id}`).returning({ email: waitlistSignups.email });
  if (!row) return { deleted: false };
  let segmentsRemoved = 0;
  if (resend) {
    for (const segmentId of [process.env.RESEND_WAITLIST_SEGMENT_ID, process.env.RESEND_APPLICATIONS_SEGMENT_ID]) {
      if (!segmentId) continue;
      try {
        const { error } = await resend.contacts.segments.remove({ email: row.email, segmentId });
        if (error) console.error("[WAITLIST] Resend segment remove error:", error);
        else segmentsRemoved++;
      } catch (err) {
        console.error("[WAITLIST] Resend segment remove error:", err);
      }
    }
  }
  return { deleted: true, email: row.email, segmentsRemoved };
}
