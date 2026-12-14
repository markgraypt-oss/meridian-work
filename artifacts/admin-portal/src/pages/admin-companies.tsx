import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import TopHeader from "@/components/TopHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Palette, Plus, Edit, Trash2, Building2, Users, Search, ExternalLink, Phone, Mail, Calendar, Shield, Upload, BarChart3, Heart, AlertTriangle, FolderTree, Send, TrendingUp, TrendingDown, Minus, Activity, Brain, Zap, LifeBuoy, MailCheck } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { uploadImageFile, uploadErrorMessage } from "@/lib/uploadImage";
import { processLogo } from "@/lib/processLogo";

type CompanyData = {
  id: number;
  name: string;
  industry: string | null;
  planRate: string | null;
  primaryContactEmail: string | null;
  primaryContactName: string | null;
  joinDate: string | null;
  desiredReportingDate: string | null;
  notes: string | null;
  status: string;
  maxUsers: number | null;
  userCount: number;
  activeUserCount: number;
  createdAt: string | null;
  updatedAt: string | null;
  contractStartDate: string | null;
  contractEndDate: string | null;
  renewalDate: string | null;
  billingCycle: string | null;
  accountManagerName: string | null;
  accountManagerEmail: string | null;
  logoUrl: string | null;
  reportingCadence: string | null;
  lastReportSentAt: string | null;
  engagementAlertThreshold: number | null;
  wellbeingContactEnabled: boolean | null;
  wellbeingButtonLabel: string | null;
  wellbeingIntroText: string | null;
  brandPrimaryColor: string | null;
  brandSecondaryColor: string | null;
  brandBackgroundColor: string | null;
  staffChallengesEnabled: boolean | null;
};

const HEX_RE = /^#[0-9A-Fa-f]{6}$/;

// Meridian's own colours, shown as the starting values when a company has no branding.
const MERIDIAN_PRIMARY = "#D4A574";
const MERIDIAN_BACKGROUND = "#0A1628";

// A person an employee can ask to check in with them, from the Burnout Index →
// Talk to Your Manager screen in the app.
type WellbeingContactData = {
  id: number;
  companyId: number;
  name: string;
  role: string | null;
  email: string;
  isActive: boolean;
  sortOrder: number;
};

type EngagementData = {
  totalUsers: number;
  activeUsers: number;
  activeUserPercent: number;
  avgCheckInsPerWeek: number;
  programEnrollmentRate: number;
};

type WellnessData = {
  avgBurnoutScore: number | null;
  topPainAreas: { area: string; count: number; avgSeverity: number }[];
  trendDirection: string | null;
  avgMood: number | null;
  avgEnergy: number | null;
  avgStress: number | null;
};

type DepartmentData = {
  id: number;
  companyId: number;
  name: string;
  createdAt: string | null;
};

type InviteData = {
  id: number;
  companyId: number;
  email: string;
  status: string;
  invitedAt: string | null;
  acceptedAt: string | null;
};

type AlertData = {
  id: number;
  companyId: number;
  type: string;
  message: string | null;
  isRead: boolean;
  createdAt: string | null;
};

type CompanyDetailData = CompanyData & {
  benefits: BenefitData[];
  users: CompanyUserData[];
};

type BenefitData = {
  id: number;
  companyId: number;
  title: string;
  description: string | null;
  category: string;
  link: string | null;
  contactInfo: string | null;
  createdAt: string | null;
};

type CompanyUserData = {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  isAdmin: boolean | null;
  createdAt: string | null;
};

const BENEFIT_CATEGORIES = [
  "Physiotherapy",
  "Therapy/Counselling",
  "EAP",
  "Mental Health",
  "Fitness",
  "Nutrition",
  "Other",
];

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "N/A";
  try {
    return format(new Date(dateStr), "dd MMM yyyy");
  } catch {
    return "N/A";
  }
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    "Physiotherapy": "bg-blue-500/20 text-blue-600 border-blue-500/30",
    "Therapy/Counselling": "bg-purple-500/20 text-purple-600 border-purple-500/30",
    "EAP": "bg-[#b8874a]/20 text-[#b8874a] border-[#b8874a]/30",
    "Mental Health": "bg-green-500/20 text-emerald-700 border-green-500/30",
    "Fitness": "bg-orange-500/20 text-orange-600 border-orange-500/30",
    "Nutrition": "bg-emerald-500/20 text-emerald-700 border-emerald-500/30",
    "Other": "bg-gray-500/20 text-muted-foreground border-gray-500/30",
  };
  return colors[category] || colors["Other"];
}

export default function AdminCompanies() {
  const { toast } = useToast();
  const { user, isLoading } = useAuth();
  const [, navigate] = useLocation();

  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [editingCompany, setEditingCompany] = useState<CompanyData | null>(null);
  const [deleteCompanyId, setDeleteCompanyId] = useState<number | null>(null);
  const [deleteCompanyConfirmText, setDeleteCompanyConfirmText] = useState("");

  const [showBenefitForm, setShowBenefitForm] = useState(false);
  const [editingBenefit, setEditingBenefit] = useState<BenefitData | null>(null);
  const [deleteBenefitId, setDeleteBenefitId] = useState<number | null>(null);
  const [deleteDeptId, setDeleteDeptId] = useState<number | null>(null);

  const [showAssignUser, setShowAssignUser] = useState(false);
  const [assignUserSearch, setAssignUserSearch] = useState("");
  const [showBulkInvite, setShowBulkInvite] = useState(false);
  const [bulkInviteEmails, setBulkInviteEmails] = useState("");
  const [showDeptForm, setShowDeptForm] = useState(false);
  const [deptName, setDeptName] = useState("");
  const [editingDept, setEditingDept] = useState<DepartmentData | null>(null);

  const [showWellbeingForm, setShowWellbeingForm] = useState(false);
  const [editingWellbeingContact, setEditingWellbeingContact] = useState<WellbeingContactData | null>(null);
  const [deleteWellbeingId, setDeleteWellbeingId] = useState<number | null>(null);
  const [wellbeingForm, setWellbeingForm] = useState({ name: "", role: "", email: "", isActive: true });
  const [wellbeingCopy, setWellbeingCopy] = useState({ buttonLabel: "", introText: "" });
  const [brandForm, setBrandForm] = useState({ primary: "", secondary: "", background: "" });

  const [companyForm, setCompanyForm] = useState({
    name: "",
    industry: "",
    planRate: "",
    primaryContactEmail: "",
    primaryContactName: "",
    joinDate: "",
    desiredReportingDate: "",
    maxUsers: "",
    notes: "",
    status: "active",
    contractStartDate: "",
    contractEndDate: "",
    renewalDate: "",
    billingCycle: "",
    accountManagerName: "",
    accountManagerEmail: "",
    reportingCadence: "",
  });

  const [benefitForm, setBenefitForm] = useState({
    title: "",
    category: "",
    description: "",
    link: "",
    contactInfo: "",
  });

  const { data: companies = [], isLoading: companiesLoading } = useQuery<CompanyData[]>({
    queryKey: ["/api/admin/companies", searchQuery ? `?search=${searchQuery}` : ""],
    queryFn: async () => {
      const url = searchQuery
        ? `/api/admin/companies?search=${encodeURIComponent(searchQuery)}`
        : "/api/admin/companies";
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch companies");
      return res.json();
    },
    enabled: !!user,
  });

  const { data: companyDetail, isLoading: detailLoading } = useQuery<CompanyDetailData>({
    queryKey: ["/api/admin/companies", selectedCompanyId],
    queryFn: async () => {
      const res = await fetch(`/api/admin/companies/${selectedCompanyId}`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch company details");
      return res.json();
    },
    enabled: !!user && !!selectedCompanyId,
  });

  const { data: allUsers = [] } = useQuery<CompanyUserData[]>({
    queryKey: ["/api/admin/users"],
    enabled: !!user && showAssignUser,
  });

  const { data: companyDepartments = [] } = useQuery<DepartmentData[]>({
    queryKey: ["/api/admin/companies", selectedCompanyId, "departments"],
    queryFn: async () => {
      const res = await fetch(`/api/admin/companies/${selectedCompanyId}/departments`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch departments");
      return res.json();
    },
    enabled: !!user && !!selectedCompanyId,
  });

  const { data: invites = [] } = useQuery<InviteData[]>({
    queryKey: ["/api/admin/companies", selectedCompanyId, "invites"],
    queryFn: async () => {
      const res = await fetch(`/api/admin/companies/${selectedCompanyId}/invites`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch invites");
      return res.json();
    },
    enabled: !!user && !!selectedCompanyId,
  });

  const { data: companyAlerts = [] } = useQuery<AlertData[]>({
    queryKey: ["/api/admin/companies", selectedCompanyId, "alerts"],
    queryFn: async () => {
      const res = await fetch(`/api/admin/companies/${selectedCompanyId}/alerts`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch alerts");
      return res.json();
    },
    enabled: !!user && !!selectedCompanyId,
  });

  const { data: wellbeingContacts = [] } = useQuery<WellbeingContactData[]>({
    queryKey: ["/api/admin/companies", selectedCompanyId, "wellbeing-contacts"],
    queryFn: async () => {
      const res = await fetch(`/api/admin/companies/${selectedCompanyId}/wellbeing-contacts`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch wellbeing contacts");
      return res.json();
    },
    enabled: !!user && !!selectedCompanyId,
  });

  // Support card: group counts only, empty below the 10-person floor.
  const { data: supportStats } = useQuery<{
    belowFloor: boolean; floor: number; users: number; days: number;
    shown?: number; supportOpened?: number; helplineOpened?: number; dismissed?: number;
    byBenefit?: { title: string; opens: number }[];
  }>({
    queryKey: ["/api/admin/companies", selectedCompanyId, "support-card-stats"],
    queryFn: async () => {
      const res = await fetch(`/api/admin/companies/${selectedCompanyId}/support-card-stats?days=90`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch support card stats");
      return res.json();
    },
    enabled: !!user && !!selectedCompanyId,
  });

  // Keep the editable copy fields in step with whichever company is selected.
  useEffect(() => {
    setWellbeingCopy({
      buttonLabel: companyDetail?.wellbeingButtonLabel || "",
      introText: companyDetail?.wellbeingIntroText || "",
    });
  }, [companyDetail?.id, companyDetail?.wellbeingButtonLabel, companyDetail?.wellbeingIntroText]);

  // Keep the branding fields in step with whichever company is selected.
  useEffect(() => {
    setBrandForm({
      primary: companyDetail?.brandPrimaryColor || "",
      secondary: companyDetail?.brandSecondaryColor || "",
      background: companyDetail?.brandBackgroundColor || "",
    });
  }, [companyDetail?.id, companyDetail?.brandPrimaryColor, companyDetail?.brandSecondaryColor, companyDetail?.brandBackgroundColor]);

  const updateBrandingMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      return apiRequest("PATCH", `/api/admin/companies/${selectedCompanyId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies"] });
      toast({ title: "Branding saved", description: "People at this company see it next time they open the app." });
    },
    onError: (error: any) => {
      toast({ title: "Failed to save branding", description: error.message, variant: "destructive" });
    },
  });

  const updateCommunitySettingsMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      return apiRequest("PATCH", `/api/admin/companies/${selectedCompanyId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      toast({ title: "Community setting saved" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to save setting", description: error.message, variant: "destructive" });
    },
  });

  const invalidateWellbeing = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId, "wellbeing-contacts"] });
  };

  const createWellbeingMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      return apiRequest("POST", `/api/admin/companies/${selectedCompanyId}/wellbeing-contacts`, data);
    },
    onSuccess: () => {
      invalidateWellbeing();
      setShowWellbeingForm(false);
      setWellbeingForm({ name: "", role: "", email: "", isActive: true });
      toast({ title: "Wellbeing contact added" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to add contact", description: error.message, variant: "destructive" });
    },
  });

  const updateWellbeingMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Record<string, unknown> }) => {
      return apiRequest("PATCH", `/api/admin/wellbeing-contacts/${id}`, data);
    },
    onSuccess: () => {
      invalidateWellbeing();
      setShowWellbeingForm(false);
      setEditingWellbeingContact(null);
      setWellbeingForm({ name: "", role: "", email: "", isActive: true });
      toast({ title: "Wellbeing contact updated" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to update contact", description: error.message, variant: "destructive" });
    },
  });

  const deleteWellbeingMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/admin/wellbeing-contacts/${id}`);
    },
    onSuccess: () => {
      invalidateWellbeing();
      setDeleteWellbeingId(null);
      toast({ title: "Wellbeing contact removed" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to remove contact", description: error.message, variant: "destructive" });
    },
  });

  const testWellbeingMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("POST", `/api/admin/wellbeing-contacts/${id}/test`, {});
    },
    onSuccess: () => {
      toast({ title: "Test email sent", description: "Check with the contact that it arrived." });
    },
    onError: (error: any) => {
      toast({ title: "Test email failed", description: error.message, variant: "destructive" });
    },
  });

  // The enable toggle and copy overrides live on the company row itself.
  const updateWellbeingSettingsMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      return apiRequest("PATCH", `/api/admin/companies/${selectedCompanyId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies"] });
      toast({ title: "Wellbeing button settings saved" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to save settings", description: error.message, variant: "destructive" });
    },
  });

  const createCompanyMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      return apiRequest("POST", "/api/admin/companies", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/company-names"] });
      setShowCompanyForm(false);
      resetCompanyForm();
      toast({ title: "Company created successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to create company", description: error.message, variant: "destructive" });
    },
  });

  const updateCompanyMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Record<string, unknown> }) => {
      return apiRequest("PATCH", `/api/admin/companies/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/company-names"] });
      setShowCompanyForm(false);
      setEditingCompany(null);
      resetCompanyForm();
      toast({ title: "Company updated successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to update company", description: error.message, variant: "destructive" });
    },
  });

  const deleteCompanyMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/admin/companies/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/company-names"] });
      setDeleteCompanyId(null);
      if (selectedCompanyId) {
        setSelectedCompanyId(null);
      }
      toast({ title: "Company deleted successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to delete company", description: error.message, variant: "destructive" });
    },
  });

  const createBenefitMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      return apiRequest("POST", `/api/admin/companies/${selectedCompanyId}/benefits`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      setShowBenefitForm(false);
      resetBenefitForm();
      toast({ title: "Benefit created successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to create benefit", description: error.message, variant: "destructive" });
    },
  });

  const updateBenefitMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Record<string, unknown> }) => {
      return apiRequest("PATCH", `/api/admin/company-benefits/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      setShowBenefitForm(false);
      setEditingBenefit(null);
      resetBenefitForm();
      toast({ title: "Benefit updated successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to update benefit", description: error.message, variant: "destructive" });
    },
  });

  const deleteBenefitMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/admin/company-benefits/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      setDeleteBenefitId(null);
      toast({ title: "Benefit deleted successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to delete benefit", description: error.message, variant: "destructive" });
    },
  });

  const assignUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return apiRequest("POST", `/api/admin/companies/${selectedCompanyId}/assign-user`, { userId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "User assigned successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to assign user", description: error.message, variant: "destructive" });
    },
  });

  const removeUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return apiRequest("POST", `/api/admin/companies/${selectedCompanyId}/remove-user`, { userId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "User removed successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to remove user", description: error.message, variant: "destructive" });
    },
  });

  const bulkInviteMutation = useMutation({
    mutationFn: async (emails: string[]) => {
      const res = await apiRequest("POST", `/api/admin/companies/${selectedCompanyId}/bulk-invite`, { emails });
      return res.json() as Promise<{ invited: number; resent: number; failed: string[]; skipped: { email: string; reason: string }[] }>;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId, "invites"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      setShowBulkInvite(false);
      setBulkInviteEmails("");
      const parts: string[] = [];
      if (data.invited) parts.push(`${data.invited} invited`);
      if (data.resent) parts.push(`${data.resent} sent a new link`);
      const notes: string[] = [];
      if (data.failed?.length) notes.push(`Email failed for: ${data.failed.join(", ")}`);
      if (data.skipped?.length) notes.push(`Skipped: ${data.skipped.map((s) => `${s.email} (${s.reason})`).join(", ")}`);
      toast({
        title: parts.length ? parts.join(", ") : "No invites sent",
        description: notes.length ? notes.join(". ") : undefined,
        variant: data.failed?.length ? "destructive" : undefined,
      });
    },
    onError: (error: any) => {
      toast({ title: "Failed to send invitations", description: error.message, variant: "destructive" });
    },
  });

  const createDeptMutation = useMutation({
    mutationFn: async (name: string) => {
      return apiRequest("POST", `/api/admin/companies/${selectedCompanyId}/departments`, { name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId, "departments"] });
      setShowDeptForm(false);
      setDeptName("");
      toast({ title: "Department created" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to create department", description: error.message, variant: "destructive" });
    },
  });

  const updateDeptMutation = useMutation({
    mutationFn: async ({ id, name }: { id: number; name: string }) => {
      return apiRequest("PATCH", `/api/admin/departments/${id}`, { name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId, "departments"] });
      setEditingDept(null);
      setDeptName("");
      setShowDeptForm(false);
      toast({ title: "Department updated" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to update department", description: error.message, variant: "destructive" });
    },
  });

  const deleteDeptMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/admin/departments/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId, "departments"] });
      toast({ title: "Department deleted" });
    },
    onError: (error: any) => {
      toast({ title: "Failed to delete department", description: error.message, variant: "destructive" });
    },
  });

  // Logos go to Object Storage with a public ACL so the mobile app can load
  // them without a login header. The old /logo endpoint saved to local disk,
  // which does not survive a redeploy.
  // Every logo is trimmed and resized first (lib/processLogo.ts) so it fills
  // the app's logo space the same way whatever file is uploaded.
  const uploadLogoMutation = useMutation({
    mutationFn: async (file: File) => {
      const processed = await processLogo(file);
      let objectPath: string;
      try {
        objectPath = await uploadImageFile(processed.file, { visibility: "public", skipResize: true });
      } catch (e) {
        throw new Error(uploadErrorMessage(e));
      }
      await apiRequest("PATCH", `/api/admin/companies/${selectedCompanyId}`, { logoUrl: objectPath });
      return processed.notes;
    },
    onSuccess: (notes: string[]) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies", selectedCompanyId] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/companies"] });
      if (notes.length) {
        toast({ title: "Logo uploaded, with a note", description: notes.join(" ") });
      } else {
        toast({ title: "Logo uploaded successfully" });
      }
    },
    onError: (error: any) => {
      toast({ title: "Failed to upload logo", description: error.message, variant: "destructive" });
    },
  });

  const resetCompanyForm = () => {
    setCompanyForm({
      name: "",
      industry: "",
      planRate: "",
      primaryContactEmail: "",
      primaryContactName: "",
      joinDate: "",
      desiredReportingDate: "",
      maxUsers: "",
      notes: "",
      status: "active",
      contractStartDate: "",
      contractEndDate: "",
      renewalDate: "",
      billingCycle: "",
      accountManagerName: "",
      accountManagerEmail: "",
      reportingCadence: "",
    });
  };

  const resetBenefitForm = () => {
    setBenefitForm({
      title: "",
      category: "",
      description: "",
      link: "",
      contactInfo: "",
    });
  };

  const openCreateCompany = () => {
    resetCompanyForm();
    setEditingCompany(null);
    setShowCompanyForm(true);
  };

  const openEditCompany = (company: CompanyData) => {
    setEditingCompany(company);
    setCompanyForm({
      name: company.name || "",
      industry: company.industry || "",
      planRate: company.planRate || "",
      primaryContactEmail: company.primaryContactEmail || "",
      primaryContactName: company.primaryContactName || "",
      joinDate: company.joinDate ? company.joinDate.split("T")[0] : "",
      desiredReportingDate: company.desiredReportingDate ? company.desiredReportingDate.split("T")[0] : "",
      maxUsers: company.maxUsers !== null ? String(company.maxUsers) : "",
      notes: company.notes || "",
      status: company.status || "active",
      contractStartDate: company.contractStartDate ? company.contractStartDate.split("T")[0] : "",
      contractEndDate: company.contractEndDate ? company.contractEndDate.split("T")[0] : "",
      renewalDate: company.renewalDate ? company.renewalDate.split("T")[0] : "",
      billingCycle: company.billingCycle || "",
      accountManagerName: company.accountManagerName || "",
      accountManagerEmail: company.accountManagerEmail || "",
      reportingCadence: company.reportingCadence || "",
    });
    setShowCompanyForm(true);
  };

  const openCreateBenefit = () => {
    resetBenefitForm();
    setEditingBenefit(null);
    setShowBenefitForm(true);
  };

  const openEditBenefit = (benefit: BenefitData) => {
    setEditingBenefit(benefit);
    setBenefitForm({
      title: benefit.title || "",
      category: benefit.category || "",
      description: benefit.description || "",
      link: benefit.link || "",
      contactInfo: benefit.contactInfo || "",
    });
    setShowBenefitForm(true);
  };

  const handleCompanySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: Record<string, unknown> = {
      name: companyForm.name,
      industry: companyForm.industry || null,
      planRate: companyForm.planRate || null,
      primaryContactEmail: companyForm.primaryContactEmail || null,
      primaryContactName: companyForm.primaryContactName || null,
      joinDate: companyForm.joinDate || null,
      desiredReportingDate: companyForm.desiredReportingDate || null,
      maxUsers: companyForm.maxUsers ? parseInt(companyForm.maxUsers) : null,
      notes: companyForm.notes || null,
      status: companyForm.status,
      contractStartDate: companyForm.contractStartDate || null,
      contractEndDate: companyForm.contractEndDate || null,
      renewalDate: companyForm.renewalDate || null,
      billingCycle: companyForm.billingCycle || null,
      accountManagerName: companyForm.accountManagerName || null,
      accountManagerEmail: companyForm.accountManagerEmail || null,
      reportingCadence: companyForm.reportingCadence || null,
    };
    if (editingCompany) {
      updateCompanyMutation.mutate({ id: editingCompany.id, data });
    } else {
      createCompanyMutation.mutate(data);
    }
  };

  const handleBenefitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: Record<string, unknown> = {
      title: benefitForm.title,
      category: benefitForm.category,
      description: benefitForm.description || null,
      link: benefitForm.link || null,
      contactInfo: benefitForm.contactInfo || null,
    };
    if (editingBenefit) {
      updateBenefitMutation.mutate({ id: editingBenefit.id, data });
    } else {
      createBenefitMutation.mutate(data);
    }
  };

  const totalCompanies = companies.length;
  const activeCompanies = companies.filter((c) => c.status === "active").length;
  const inactiveCompanies = totalCompanies - activeCompanies;

  const filteredCompanies = companies;

  const assignedUserIds = new Set(companyDetail?.users?.map((u) => u.id) || []);
  const unassignedUsers = allUsers.filter((u) => !assignedUserIds.has(u.id));
  const filteredUnassigned = unassignedUsers.filter((u) => {
    if (!assignUserSearch) return true;
    const q = assignUserSearch.toLowerCase();
    const name = `${u.firstName || ""} ${u.lastName || ""}`.toLowerCase();
    const email = (u.email || "").toLowerCase();
    return name.includes(q) || email.includes(q);
  });

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  }

  if (selectedCompanyId && companyDetail) {
    const unreadAlerts = companyAlerts.filter(a => !a.isRead);
    return (
      <div className="min-h-screen bg-background pb-20">
        <TopHeader onBack={() => setSelectedCompanyId(null)} />

        <div className="p-4 pt-14 space-y-4">
          <Card className="border-border">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="relative">
                  {companyDetail.logoUrl ? (
                    <img src={companyDetail.logoUrl} alt={companyDetail.name} className="h-16 w-16 rounded-xl object-cover border border-border" />
                  ) : (
                    <div className="h-16 w-16 rounded-xl bg-[#b8874a]/10 flex items-center justify-center border border-border">
                      <Building2 className="h-8 w-8 text-[#b8874a]" />
                    </div>
                  )}
                  <label className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-card border border-border flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
                    <Upload className="h-3 w-3 text-muted-foreground" />
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) uploadLogoMutation.mutate(file);
                    }} />
                  </label>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-foreground truncate">{companyDetail.name}</h2>
                    <Badge variant="outline" className={`shrink-0 text-xs ${
                      companyDetail.status === "active"
                        ? "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-700 dark:border-emerald-500/30"
                        : "bg-red-100 text-red-700 border-red-300 dark:bg-red-500/20 dark:text-red-600 dark:border-red-500/30"
                    }`}>
                      {companyDetail.status === "active" ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  {companyDetail.industry && <p className="text-sm text-muted-foreground">{companyDetail.industry}</p>}
                  {companyDetail.planRate && <p className="text-xs text-muted-foreground mt-0.5">{companyDetail.planRate}</p>}
                </div>
                <Button variant="ghost" size="icon" onClick={() => openEditCompany(companyDetail)}>
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {unreadAlerts.length > 0 && (
            <div className="bg-[#b8874a]/10 dark:bg-[#b8874a]/10 border border-[#b8874a]/30 dark:border-[#b8874a]/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="h-4 w-4 text-[#b8874a] dark:text-[#b8874a]" />
                <span className="text-sm font-medium text-[#b8874a] dark:text-[#b8874a]">{unreadAlerts.length} Alert{unreadAlerts.length > 1 ? "s" : ""}</span>
              </div>
              {unreadAlerts.slice(0, 3).map(a => (
                <p key={a.id} className="text-xs text-[#b8874a] dark:text-[#b8874a] ml-6">{a.message}</p>
              ))}
            </div>
          )}

          <Card className="border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-foreground">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Max Users</p>
                  <p className="text-foreground">{companyDetail.maxUsers ?? "Unlimited"}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Account Manager</p>
                  <p className="text-foreground">{companyDetail.accountManagerName || "Not assigned"}</p>
                  {companyDetail.accountManagerEmail && (
                    <p className="text-xs text-muted-foreground">{companyDetail.accountManagerEmail}</p>
                  )}
                </div>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-2">Contact</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-foreground">{companyDetail.primaryContactEmail || "No email"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-foreground">{companyDetail.primaryContactName || "No contact name"}</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-2">Contract</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Joined</p>
                      <p className="text-foreground">{formatDate(companyDetail.joinDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Contract Start</p>
                      <p className="text-foreground">{formatDate(companyDetail.contractStartDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Contract End</p>
                      <p className="text-foreground">{formatDate(companyDetail.contractEndDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Renewal</p>
                      <p className="text-foreground">{formatDate(companyDetail.renewalDate)}</p>
                    </div>
                  </div>
                </div>
                {companyDetail.billingCycle && (
                  <p className="text-xs text-muted-foreground mt-2">Billing: {companyDetail.billingCycle}</p>
                )}
              </div>
              {companyDetail.reportingCadence && (
                <div className="border-t border-border pt-3">
                  <p className="text-xs text-muted-foreground">Reporting: {companyDetail.reportingCadence}</p>
                  {companyDetail.lastReportSentAt && (
                    <p className="text-xs text-muted-foreground">Last sent: {formatDate(companyDetail.lastReportSentAt)}</p>
                  )}
                </div>
              )}
              {companyDetail.notes && (
                <div className="border-t border-border pt-3">
                  <p className="text-xs text-muted-foreground mb-1">Notes</p>
                  <p className="text-sm text-foreground whitespace-pre-wrap">{companyDetail.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Community: whether staff at this company can create challenges for colleagues. */}
          <Card className="border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-[#b8874a]" />
                Community
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start justify-between gap-4 border border-border rounded-lg p-3">
                <div>
                  <p className="text-sm text-foreground font-medium">Staff can create challenges</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    When on, anyone at this company can set up a challenge that only their colleagues can see and join.
                    Turning it off stops new ones. Challenges already running carry on.
                  </p>
                </div>
                <Switch
                  checked={companyDetail.staffChallengesEnabled !== false}
                  onCheckedChange={(checked) => updateCommunitySettingsMutation.mutate({ staffChallengesEnabled: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* App branding: logo and colours the mobile app
              shows to everyone at this company instead of Meridian's own. */}
          <Card className="border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Palette className="h-4 w-4 text-[#b8874a]" />
                App Branding
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground">
                Everyone at this company sees these colours and this logo in the app instead of Meridian's.
                App text is white, so a light background colour is darkened automatically to keep text readable.
              </p>

              <div className="flex items-center gap-3">
                {companyDetail.logoUrl ? (
                  <img src={companyDetail.logoUrl} alt={companyDetail.name} className="h-14 w-14 rounded-lg object-contain border border-border bg-muted" />
                ) : (
                  <div className="h-14 w-14 rounded-lg border border-dashed border-border flex items-center justify-center text-[10px] text-muted-foreground">No logo</div>
                )}
                <label className="inline-flex items-center gap-1.5 text-sm border border-border rounded-md px-3 py-1.5 cursor-pointer hover:bg-muted transition-colors">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadLogoMutation.isPending ? "Uploading..." : companyDetail.logoUrl ? "Replace logo" : "Upload logo"}
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) uploadLogoMutation.mutate(file);
                    e.target.value = "";
                  }} />
                </label>
                {companyDetail.logoUrl && (
                  <Button size="sm" variant="ghost" onClick={() => updateBrandingMutation.mutate({ logoUrl: null })}>
                    Remove logo
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground -mt-2">
                Empty margins are trimmed and the logo is resized automatically. A PNG with a transparent background works best.
              </p>

              {([
                { key: "primary", label: "Main colour", hint: "Replaces Meridian gold on buttons, highlights, tabs and charts.", fallback: MERIDIAN_PRIMARY },
                { key: "secondary", label: "Second colour (optional)", hint: "Used where the app shows a second accent. Leave blank to use a lighter version of the main colour.", fallback: "" },
                { key: "background", label: "Background colour (optional)", hint: "Replaces Meridian navy behind every screen. Cards and borders are worked out from it. Leave blank to keep the navy.", fallback: MERIDIAN_BACKGROUND },
              ] as const).map((f) => {
                const value = brandForm[f.key];
                const valid = !value || HEX_RE.test(value);
                return (
                  <div key={f.key}>
                    <Label className="text-xs text-muted-foreground">{f.label}</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        type="color"
                        value={HEX_RE.test(value) ? value : (f.fallback || "#888888")}
                        onChange={(e) => setBrandForm({ ...brandForm, [f.key]: e.target.value.toUpperCase() })}
                        className="h-9 w-12 rounded border border-border bg-transparent cursor-pointer"
                      />
                      <Input
                        value={value}
                        onChange={(e) => setBrandForm({ ...brandForm, [f.key]: e.target.value.trim() })}
                        placeholder={f.fallback || "#RRGGBB"}
                        className={`font-mono w-32 ${valid ? "" : "border-destructive"}`}
                      />
                      {value && (
                        <Button size="sm" variant="ghost" onClick={() => setBrandForm({ ...brandForm, [f.key]: "" })}>Clear</Button>
                      )}
                    </div>
                    <p className={`text-xs mt-1 ${valid ? "text-muted-foreground" : "text-destructive"}`}>
                      {valid ? f.hint : "Use a 6-digit hex code like #1A2B3C."}
                    </p>
                  </div>
                );
              })}

              <div className="rounded-lg p-3 border border-border" style={{ backgroundColor: HEX_RE.test(brandForm.background) ? brandForm.background : MERIDIAN_BACKGROUND }}>
                <p className="text-xs text-white/70 mb-2">Preview</p>
                <div className="flex items-center justify-center mb-3">
                  {companyDetail.logoUrl ? (
                    <img src={companyDetail.logoUrl} alt="Logo as shown in the app" style={{ width: 150, height: 36, objectFit: "contain" }} />
                  ) : (
                    <span className="text-xs text-white/60">No logo: the app shows the MeridianWork wordmark</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold px-3 py-1.5 rounded-md text-black" style={{ backgroundColor: HEX_RE.test(brandForm.primary) ? brandForm.primary : MERIDIAN_PRIMARY }}>Button</span>
                  <span className="text-sm font-semibold" style={{ color: HEX_RE.test(brandForm.primary) ? brandForm.primary : MERIDIAN_PRIMARY }}>Highlighted text</span>
                  {HEX_RE.test(brandForm.secondary) && (
                    <span className="text-sm font-semibold" style={{ color: brandForm.secondary }}>Second colour</span>
                  )}
                </div>
                <p className="text-sm text-white mt-2">Body text in the app is white.</p>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  disabled={updateBrandingMutation.isPending || [brandForm.primary, brandForm.secondary, brandForm.background].some((v) => v && !HEX_RE.test(v))}
                  onClick={() => updateBrandingMutation.mutate({
                    brandPrimaryColor: brandForm.primary ? brandForm.primary.toUpperCase() : null,
                    brandSecondaryColor: brandForm.secondary ? brandForm.secondary.toUpperCase() : null,
                    brandBackgroundColor: brandForm.background ? brandForm.background.toUpperCase() : null,
                  })}
                >
                  Save branding
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={updateBrandingMutation.isPending}
                  onClick={() => updateBrandingMutation.mutate({
                    brandPrimaryColor: null,
                    brandSecondaryColor: null,
                    brandBackgroundColor: null,
                    brandWelcomeMessage: null,
                    logoUrl: null,
                  })}
                >
                  Go back to Meridian branding
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <FolderTree className="h-4 w-4 text-[#b8874a]" />
                Departments ({companyDepartments.length})
              </CardTitle>
              <Button size="sm" variant="outline" onClick={() => { setDeptName(""); setEditingDept(null); setShowDeptForm(true); }}>
                <Plus className="h-3.5 w-3.5 mr-1" />
                Add
              </Button>
            </CardHeader>
            <CardContent>
              {companyDepartments.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-3">No departments yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {companyDepartments.map((d) => (
                    <div key={d.id} className="flex items-center gap-1.5 bg-background border border-border rounded-lg px-3 py-1.5">
                      <span className="text-sm text-foreground">{d.name}</span>
                      <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => { setEditingDept(d); setDeptName(d.name); setShowDeptForm(true); }}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => setDeleteDeptId(d.id)}>
                        <Trash2 className="h-3 w-3 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Wellbeing contacts — powers the "Ask someone to check in with me"
              button on the app's Burnout Index → Talk to Your Manager screen.
              With no active contacts, the app hides that section entirely. */}
          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <LifeBuoy className="h-4 w-4 text-[#b8874a]" />
                Wellbeing Contacts ({wellbeingContacts.length})
              </CardTitle>
              <Button size="sm" variant="outline" onClick={() => { setEditingWellbeingContact(null); setWellbeingForm({ name: "", role: "", email: "", isActive: true }); setShowWellbeingForm(true); }}>
                <Plus className="h-3.5 w-3.5 mr-1" />
                Add
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start justify-between gap-4 border border-border rounded-lg p-3">
                <div>
                  <p className="text-sm text-foreground font-medium">Button enabled in the app</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Turn off to hide the button for this company even while contacts exist.
                  </p>
                </div>
                <Switch
                  checked={companyDetail.wellbeingContactEnabled !== false}
                  onCheckedChange={(checked) => updateWellbeingSettingsMutation.mutate({ wellbeingContactEnabled: checked })}
                />
              </div>

              {wellbeingContacts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-3">
                  No contacts yet — the button is hidden in the app for this company.
                </p>
              ) : (
                <div className="space-y-2">
                  {wellbeingContacts.map((c) => (
                    <div key={c.id} className="flex items-center justify-between gap-3 bg-background border border-border rounded-lg px-3 py-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-foreground font-medium truncate">{c.name}</span>
                          {c.role && <span className="text-xs text-muted-foreground truncate">— {c.role}</span>}
                          {!c.isActive && <Badge variant="outline" className="text-[10px]">Inactive</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{c.email}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          title="Send a test email to this address"
                          disabled={testWellbeingMutation.isPending}
                          onClick={() => testWellbeingMutation.mutate(c.id)}
                        >
                          <MailCheck className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => { setEditingWellbeingContact(c); setWellbeingForm({ name: c.name, role: c.role || "", email: c.email, isActive: c.isActive }); setShowWellbeingForm(true); }}
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setDeleteWellbeingId(c.id)}>
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-border pt-3 space-y-3">
                <div>
                  <Label className="text-xs text-muted-foreground">Button label</Label>
                  <Input
                    value={wellbeingCopy.buttonLabel}
                    onChange={(e) => setWellbeingCopy({ ...wellbeingCopy, buttonLabel: e.target.value })}
                    placeholder="Ask someone to check in with me"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Intro text</Label>
                  <Input
                    value={wellbeingCopy.introText}
                    onChange={(e) => setWellbeingCopy({ ...wellbeingCopy, introText: e.target.value })}
                    placeholder="Leave blank to use the default wording"
                    className="mt-1"
                  />
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={updateWellbeingSettingsMutation.isPending}
                  onClick={() => updateWellbeingSettingsMutation.mutate({
                    wellbeingButtonLabel: wellbeingCopy.buttonLabel.trim() || null,
                    wellbeingIntroText: wellbeingCopy.introText.trim() || null,
                  })}
                >
                  Save wording
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-[#b8874a]" />
                Users ({companyDetail.users?.length || 0})
              </CardTitle>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setShowBulkInvite(true)}>
                  <Send className="h-3.5 w-3.5 mr-1" />
                  Bulk Invite
                </Button>
                <Button size="sm" onClick={() => { setAssignUserSearch(""); setShowAssignUser(true); }}>
                  <Plus className="h-3.5 w-3.5 mr-1" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {companyDetail.users?.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No users assigned yet.</p>
              ) : (
                <div className="space-y-2">
                  {companyDetail.users?.map((u) => (
                    <div key={u.id} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                          <Users className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {u.firstName || u.lastName
                              ? `${u.firstName || ""} ${u.lastName || ""}`.trim()
                              : u.email || "Unknown"}
                          </p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {u.isAdmin && (
                          <Badge variant="outline" className="text-xs bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-500/20 dark:text-purple-600 dark:border-purple-500/30">Admin</Badge>
                        )}
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => removeUserMutation.mutate(u.id)} disabled={removeUserMutation.isPending}>
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {invites.filter(i => i.status === "pending").length > 0 && (
                <div className="mt-4 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-2">Pending Invites</p>
                  <div className="flex flex-wrap gap-2">
                    {invites.filter(i => i.status === "pending").map((inv) => (
                      <Badge key={inv.id} variant="outline" className="text-xs bg-[#b8874a]/10 text-[#b8874a] border-[#b8874a]/30 dark:bg-[#b8874a]/10 dark:text-[#b8874a] dark:border-[#b8874a]/30">
                        {inv.email}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Support card use, last 90 days. Group counts only; no person is identifiable,
              and nothing shows until the company has at least 10 users. */}
          <Card className="border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Heart className="h-4 w-4 text-[#b8874a]" />
                Support card use (last 90 days)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!supportStats ? (
                <p className="text-sm text-muted-foreground">Loading...</p>
              ) : supportStats.belowFloor ? (
                <p className="text-sm text-muted-foreground">
                  Counts show once the company has {supportStats.floor} users. It has {supportStats.users}.
                </p>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      ["Card shown", supportStats.shown],
                      ["Company support opened", supportStats.supportOpened],
                      ["Helpline opened", supportStats.helplineOpened],
                      ["Not now", supportStats.dismissed],
                    ].map(([label, n]) => (
                      <div key={label as string} className="rounded-lg border border-border p-3">
                        <p className="text-xl font-semibold text-foreground">{n as number}</p>
                        <p className="text-xs text-muted-foreground">{label}</p>
                      </div>
                    ))}
                  </div>
                  {supportStats.byBenefit && supportStats.byBenefit.length > 0 && (
                    <div className="text-xs text-muted-foreground space-y-1">
                      {supportStats.byBenefit.map((b) => (
                        <p key={b.title}>{b.title}: {b.opens} opened</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#b8874a]" />
                Benefits ({companyDetail.benefits?.length || 0})
              </CardTitle>
              <Button size="sm" onClick={openCreateBenefit}>
                <Plus className="h-3.5 w-3.5 mr-1" />
                Add Benefit
              </Button>
            </CardHeader>
            <CardContent>
              {companyDetail.benefits?.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No benefits added yet.</p>
              ) : (
                <div className="space-y-3">
                  {companyDetail.benefits?.map((b) => (
                    <div key={b.id} className="p-4 rounded-lg bg-background border border-border">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-foreground">{b.title}</h4>
                            <Badge variant="outline" className={`text-xs ${getCategoryColor(b.category)}`}>
                              {b.category}
                            </Badge>
                          </div>
                          {b.description && (
                            <p className="text-xs text-muted-foreground mb-2">{b.description}</p>
                          )}
                          <div className="flex flex-wrap gap-3">
                            {b.link && (
                              <a href={b.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-[#b8874a] hover:underline">
                                <ExternalLink className="h-3 w-3" />
                                Link
                              </a>
                            )}
                            {b.contactInfo && (
                              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Phone className="h-3 w-3" />
                                {b.contactInfo}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-1 ml-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEditBenefit(b)}>
                            <Edit className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setDeleteBenefitId(b.id)}>
                            <Trash2 className="h-3.5 w-3.5 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {renderCompanyDialog()}
        {renderBenefitDialog()}
        {renderDeleteBenefitDialog()}
        {renderAssignUserDialog()}
        {renderBulkInviteDialog()}
        {renderDeptDialog()}
        {renderWellbeingDialog()}
        {renderDeleteWellbeingDialog()}
      </div>
    );
  }

  if (selectedCompanyId && detailLoading) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <TopHeader title="Loading..." onBack={() => setSelectedCompanyId(null)} />
        <div className="flex items-center justify-center pt-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#b8874a]" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="Company Management" onBack={() => navigate("/admin")} />

      <div className="p-4 pt-14">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-foreground">Companies ({totalCompanies})</h2>
          <Button onClick={openCreateCompany} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Company
          </Button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            placeholder="Search companies by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-lg p-3 border border-border text-center">
            <p className="text-2xl font-bold text-foreground">{totalCompanies}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
          <div className="bg-card rounded-lg p-3 border border-border text-center">
            <p className="text-2xl font-bold text-[#b8874a]">{activeCompanies}</p>
            <p className="text-xs text-muted-foreground">Active</p>
          </div>
          <div className="bg-card rounded-lg p-3 border border-border text-center">
            <p className="text-2xl font-bold text-red-600">{inactiveCompanies}</p>
            <p className="text-xs text-muted-foreground">Inactive</p>
          </div>
        </div>

        {companiesLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#b8874a]" />
          </div>
        ) : filteredCompanies.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground">
              {searchQuery ? "No companies match your search." : "No companies found. Add your first company to get started."}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredCompanies.map((company) => (
              <Card
                key={company.id}
                className="cursor-pointer hover:border-[#b8874a]/50 transition-colors border-border"
                onClick={() => setSelectedCompanyId(company.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="h-10 w-10 rounded-lg bg-[#b8874a]/10 flex items-center justify-center shrink-0">
                        <Building2 className="h-5 w-5 text-[#b8874a]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground truncate">{company.name}</h3>
                          <Badge
                            variant="outline"
                            className={`shrink-0 text-xs ${
                              company.status === "active"
                                ? "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-700 dark:border-emerald-500/30"
                                : "bg-red-100 text-red-700 border-red-300 dark:bg-red-500/20 dark:text-red-600 dark:border-red-500/30"
                            }`}
                          >
                            {company.status === "active" ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        {company.industry && (
                          <p className="text-xs text-muted-foreground mb-1">{company.industry}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          {company.planRate && (
                            <span className="bg-muted px-2 py-0.5 rounded">{company.planRate}</span>
                          )}
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {company.activeUserCount}/{company.userCount} users
                          </span>
                          {company.joinDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(company.joinDate)}
                            </span>
                          )}
                        </div>
                        {company.primaryContactEmail && (
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {company.primaryContactEmail}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1 ml-2 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditCompany(company);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteCompanyId(company.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {renderCompanyDialog()}
      {renderDeleteCompanyDialog()}
      {renderDeleteDeptDialog()}
    </div>
  );

  function renderCompanyDialog() {
    return (
      <Dialog open={showCompanyForm} onOpenChange={setShowCompanyForm}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingCompany ? "Edit Company" : "Add Company"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCompanySubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Name *</Label>
              <Input
                id="companyName"
                value={companyForm.name}
                onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
                required
                placeholder="Company name"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  value={companyForm.industry}
                  onChange={(e) => setCompanyForm({ ...companyForm, industry: e.target.value })}
                  placeholder="e.g. Technology"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="planRate">Plan / Rate</Label>
                <Input
                  id="planRate"
                  value={companyForm.planRate}
                  onChange={(e) => setCompanyForm({ ...companyForm, planRate: e.target.value })}
                  placeholder="e.g. Premium"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contactName">Primary Contact Name</Label>
                <Input
                  id="contactName"
                  value={companyForm.primaryContactName}
                  onChange={(e) => setCompanyForm({ ...companyForm, primaryContactName: e.target.value })}
                  placeholder="Contact name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Primary Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={companyForm.primaryContactEmail}
                  onChange={(e) => setCompanyForm({ ...companyForm, primaryContactEmail: e.target.value })}
                  placeholder="email@company.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="joinDate">Join Date</Label>
                <Input
                  id="joinDate"
                  type="date"
                  value={companyForm.joinDate}
                  onChange={(e) => setCompanyForm({ ...companyForm, joinDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reportingDate">Desired Reporting Date</Label>
                <Input
                  id="reportingDate"
                  type="date"
                  value={companyForm.desiredReportingDate}
                  onChange={(e) => setCompanyForm({ ...companyForm, desiredReportingDate: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="maxUsers">Max Users</Label>
                <Input
                  id="maxUsers"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={companyForm.maxUsers}
                  onChange={(e) => setCompanyForm({ ...companyForm, maxUsers: e.target.value })}
                  placeholder="Unlimited"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={companyForm.status}
                  onValueChange={(val) => setCompanyForm({ ...companyForm, status: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contractStart">Contract Start</Label>
                <Input
                  id="contractStart"
                  type="date"
                  value={companyForm.contractStartDate}
                  onChange={(e) => setCompanyForm({ ...companyForm, contractStartDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contractEnd">Contract End</Label>
                <Input
                  id="contractEnd"
                  type="date"
                  value={companyForm.contractEndDate}
                  onChange={(e) => setCompanyForm({ ...companyForm, contractEndDate: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="renewalDate2">Renewal Date</Label>
                <Input
                  id="renewalDate2"
                  type="date"
                  value={companyForm.renewalDate}
                  onChange={(e) => setCompanyForm({ ...companyForm, renewalDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="billingCycle">Billing Cycle</Label>
                <Select
                  value={companyForm.billingCycle}
                  onValueChange={(val) => setCompanyForm({ ...companyForm, billingCycle: val })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select cycle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="annually">Annually</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="accountManager">Account Manager</Label>
                <Input
                  id="accountManager"
                  value={companyForm.accountManagerName}
                  onChange={(e) => setCompanyForm({ ...companyForm, accountManagerName: e.target.value })}
                  placeholder="Manager name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="accountManagerEmail">Manager Email</Label>
                <Input
                  id="accountManagerEmail"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={companyForm.accountManagerEmail}
                  onChange={(e) => setCompanyForm({ ...companyForm, accountManagerEmail: e.target.value })}
                  placeholder="manager@company.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reportingCadence">Reporting Cadence</Label>
              <Select
                value={companyForm.reportingCadence}
                onValueChange={(val) => setCompanyForm({ ...companyForm, reportingCadence: val })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select cadence" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={companyForm.notes}
                onChange={(e) => setCompanyForm({ ...companyForm, notes: e.target.value })}
                placeholder="Additional notes..."
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowCompanyForm(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createCompanyMutation.isPending || updateCompanyMutation.isPending}
              >
                {editingCompany ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    );
  }

  function renderDeleteCompanyDialog() {
    return (
      <AlertDialog open={!!deleteCompanyId} onOpenChange={() => { setDeleteCompanyId(null); setDeleteCompanyConfirmText(""); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Company</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the company and all associated benefits. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2 py-2">
            <Label htmlFor="deleteCompanyConfirm" className="text-sm font-medium">
              Type <span className="font-bold text-destructive">DELETE</span> to confirm
            </Label>
            <Input
              id="deleteCompanyConfirm"
              value={deleteCompanyConfirmText}
              onChange={(e) => setDeleteCompanyConfirmText(e.target.value)}
              placeholder="DELETE"
              className="font-mono"
              autoComplete="off"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteCompanyId && deleteCompanyMutation.mutate(deleteCompanyId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteCompanyMutation.isPending || deleteCompanyConfirmText !== "DELETE"}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  function renderBenefitDialog() {
    return (
      <Dialog open={showBenefitForm} onOpenChange={setShowBenefitForm}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingBenefit ? "Edit Benefit" : "Add Benefit"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleBenefitSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="benefitTitle">Title *</Label>
              <Input
                id="benefitTitle"
                value={benefitForm.title}
                onChange={(e) => setBenefitForm({ ...benefitForm, title: e.target.value })}
                required
                placeholder="Benefit title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="benefitCategory">Category *</Label>
              <Select
                value={benefitForm.category}
                onValueChange={(val) => setBenefitForm({ ...benefitForm, category: val })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {BENEFIT_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="benefitDesc">Description</Label>
              <textarea
                id="benefitDesc"
                className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={benefitForm.description}
                onChange={(e) => setBenefitForm({ ...benefitForm, description: e.target.value })}
                placeholder="Describe this benefit..."
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="benefitLink">Link</Label>
                <Input
                  id="benefitLink"
                  value={benefitForm.link}
                  onChange={(e) => setBenefitForm({ ...benefitForm, link: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="benefitContact">Contact Info</Label>
                <Input
                  id="benefitContact"
                  value={benefitForm.contactInfo}
                  onChange={(e) => setBenefitForm({ ...benefitForm, contactInfo: e.target.value })}
                  placeholder="Phone or email"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowBenefitForm(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createBenefitMutation.isPending || updateBenefitMutation.isPending || !benefitForm.category}
              >
                {editingBenefit ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    );
  }

  function renderDeleteDeptDialog() {
    return (
      <AlertDialog open={!!deleteDeptId} onOpenChange={() => setDeleteDeptId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Department</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this department? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteDeptId && deleteDeptMutation.mutate(deleteDeptId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteDeptMutation.isPending}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  function renderWellbeingDialog() {
    const canSave = wellbeingForm.name.trim().length > 0 && wellbeingForm.email.trim().length > 0;
    return (
      <Dialog open={showWellbeingForm} onOpenChange={setShowWellbeingForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingWellbeingContact ? "Edit Wellbeing Contact" : "Add Wellbeing Contact"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-xs text-muted-foreground">
              This person receives an email when someone at this company presses the button.
              They can reply to it directly to reach the employee. No health data is ever shared with them.
            </p>
            <div>
              <Label>Name</Label>
              <Input
                value={wellbeingForm.name}
                onChange={(e) => setWellbeingForm({ ...wellbeingForm, name: e.target.value })}
                placeholder="Priya Shah"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Role</Label>
              <Input
                value={wellbeingForm.role}
                onChange={(e) => setWellbeingForm({ ...wellbeingForm, role: e.target.value })}
                placeholder="HR Business Partner"
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">Shown in the app so people know who they're reaching.</p>
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={wellbeingForm.email}
                onChange={(e) => setWellbeingForm({ ...wellbeingForm, email: e.target.value })}
                placeholder="priya@company.com"
                className="mt-1"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Active</Label>
                <p className="text-xs text-muted-foreground">Inactive contacts don't appear in the app.</p>
              </div>
              <Switch
                checked={wellbeingForm.isActive}
                onCheckedChange={(checked) => setWellbeingForm({ ...wellbeingForm, isActive: checked })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowWellbeingForm(false)}>Cancel</Button>
            <Button
              disabled={!canSave || createWellbeingMutation.isPending || updateWellbeingMutation.isPending}
              onClick={() => {
                const data = {
                  name: wellbeingForm.name.trim(),
                  role: wellbeingForm.role.trim() || null,
                  email: wellbeingForm.email.trim(),
                  isActive: wellbeingForm.isActive,
                };
                if (editingWellbeingContact) {
                  updateWellbeingMutation.mutate({ id: editingWellbeingContact.id, data });
                } else {
                  createWellbeingMutation.mutate(data);
                }
              }}
            >
              {editingWellbeingContact ? "Save" : "Add Contact"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  function renderDeleteWellbeingDialog() {
    return (
      <AlertDialog open={!!deleteWellbeingId} onOpenChange={() => setDeleteWellbeingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Wellbeing Contact</AlertDialogTitle>
            <AlertDialogDescription>
              They'll stop appearing in the app straight away. Requests already sent to them are unaffected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => deleteWellbeingId && deleteWellbeingMutation.mutate(deleteWellbeingId)}>
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  function renderDeleteBenefitDialog() {
    return (
      <AlertDialog open={!!deleteBenefitId} onOpenChange={() => setDeleteBenefitId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Benefit</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this benefit? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteBenefitId && deleteBenefitMutation.mutate(deleteBenefitId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteBenefitMutation.isPending}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  function renderAssignUserDialog() {
    return (
      <Dialog open={showAssignUser} onOpenChange={setShowAssignUser}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Assign User to Company</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                placeholder="Search users..."
                value={assignUserSearch}
                onChange={(e) => setAssignUserSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="max-h-[300px] overflow-y-auto space-y-2">
              {filteredUnassigned.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  {assignUserSearch ? "No matching users found." : "No unassigned users available."}
                </p>
              ) : (
                filteredUnassigned.map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-[#b8874a]/50 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {u.firstName || u.lastName
                          ? `${u.firstName || ""} ${u.lastName || ""}`.trim()
                          : u.email || "Unknown"}
                      </p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => assignUserMutation.mutate(u.id)}
                      disabled={assignUserMutation.isPending}
                    >
                      Assign
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  function renderBulkInviteDialog() {
    return (
      <Dialog open={showBulkInvite} onOpenChange={setShowBulkInvite}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Bulk Invite Users</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Enter email addresses, one per line or separated by commas. Each person gets an account in this company and an email with their set-up link and the app download links. The link lasts 7 days. Anyone already invited who has not set up yet gets a new link.</p>
            <textarea
              className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={bulkInviteEmails}
              onChange={(e) => setBulkInviteEmails(e.target.value)}
              placeholder={"user1@company.com\nuser2@company.com\nuser3@company.com"}
            />
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowBulkInvite(false)}>Cancel</Button>
              <Button
                disabled={!bulkInviteEmails.trim() || bulkInviteMutation.isPending}
                onClick={() => {
                  const emails = bulkInviteEmails
                    .split(/[,\n]/)
                    .map(e => e.trim())
                    .filter(e => e && e.includes("@"));
                  if (emails.length > 0) bulkInviteMutation.mutate(emails);
                }}
              >
                {bulkInviteMutation.isPending ? "Sending..." : `Send ${bulkInviteEmails.split(/[,\n]/).filter(e => e.trim() && e.includes("@")).length} Invite(s)`}
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  function renderDeptDialog() {
    return (
      <Dialog open={showDeptForm} onOpenChange={setShowDeptForm}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingDept ? "Edit Department" : "Add Department"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="deptName">Department Name</Label>
              <Input
                id="deptName"
                value={deptName}
                onChange={(e) => setDeptName(e.target.value)}
                placeholder="e.g. Engineering, Marketing"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDeptForm(false)}>Cancel</Button>
              <Button
                disabled={!deptName.trim() || createDeptMutation.isPending || updateDeptMutation.isPending}
                onClick={() => {
                  if (editingDept) {
                    updateDeptMutation.mutate({ id: editingDept.id, name: deptName.trim() });
                  } else {
                    createDeptMutation.mutate(deptName.trim());
                  }
                }}
              >
                {editingDept ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    );
  }
}
