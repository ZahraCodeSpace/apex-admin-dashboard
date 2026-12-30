"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Activity,
  AlertTriangle,
  Apple,
  Bell,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CreditCard,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Globe2,
  Link2,
  LockKeyhole,
  Mail,
  MapPin,
  Monitor,
  MoreVertical,
  Pencil,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Trash2,
  UserPlus,
  UserRound,
  Users,
  X,
} from "lucide-react";

const API_URL = "/api/ecommerce/users";

const AVATAR_BASE =
  "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/avatars";

const PROFILE_AVATAR = `${AVATAR_BASE}/1.png`;

const avatarUrl = (number) => `${AVATAR_BASE}/${number}.png`;

const tabs = [
  { value: "Overview", label: "Overview", icon: Users },
  { value: "Security", label: "Security", icon: LockKeyhole },
  { value: "Billing & Plans", label: "Billing & Plans", icon: CreditCard },
  { value: "Notifications", label: "Notifications", icon: Bell },
  { value: "Connections", label: "Connections", icon: Link2 },
];

const projectData = [
  {
    id: 1,
    name: "BGC Ecommerce App",
    category: "React Project",
    tasks: "122/150",
    progress: 78,
    hours: "18:42",
    color: "bg-emerald-500",
    icon: "🛍️",
  },
  {
    id: 2,
    name: "Figma Logo Design",
    category: "Figma Project",
    tasks: "82/94",
    progress: 10,
    hours: "20:12",
    color: "bg-rose-500",
    icon: "🎨",
  },
  {
    id: 3,
    name: "Dashboard Design",
    category: "Web Project",
    tasks: "290/320",
    progress: 62,
    hours: "120:87",
    color: "bg-violet-500",
    icon: "📊",
  },
  {
    id: 4,
    name: "Foodies Mobile App",
    category: "Sketch Project",
    tasks: "26/60",
    progress: 8,
    hours: "89:19",
    color: "bg-rose-500",
    icon: "📱",
  },
  {
    id: 5,
    name: "Django React Project",
    category: "Python Project",
    tasks: "120/165",
    progress: 49,
    hours: "230:10",
    color: "bg-orange-500",
    icon: "⚙️",
  },
  {
    id: 6,
    name: "Blockchain Website",
    category: "Web Project",
    tasks: "98/110",
    progress: 92,
    hours: "342:41",
    color: "bg-emerald-500",
    icon: "💎",
  },
  {
    id: 7,
    name: "Fitness Website",
    category: "HTML Project",
    tasks: "88/90",
    progress: 88,
    hours: "12:45",
    color: "bg-emerald-500",
    icon: "🏃",
  },
];

const activityData = [
  {
    id: 1,
    avatar: 2,
    title: "12 invoices have been paid",
    description: "Invoices have been paid by the company",
    date: "12 min ago",
    attachment: true,
  },
  {
    id: 2,
    avatar: 3,
    title: "Client Meeting",
    description: "Project discussion with john@gmail.com",
    date: "45 min ago",
    meeting: true,
  },
  {
    id: 3,
    avatar: 4,
    title: "Project discussion",
    description: "Project discussion with the team",
    date: "2 days ago",
  },
  {
    id: 4,
    avatar: 5,
    title: "Create a new project for client",
    description: "New project has been created",
    date: "2 days ago",
    team: true,
  },
];

const initialInvoices = [
  { id: "#INV-001", status: "Paid", total: "$2,450", date: "13 Dec 2026" },
  { id: "#INV-002", status: "Paid", total: "$1,890", date: "12 Dec 2026" },
  { id: "#INV-003", status: "Draft", total: "$3,240", date: "10 Dec 2026" },
  { id: "#INV-004", status: "Paid", total: "$2,710", date: "09 Dec 2026" },
  { id: "#INV-005", status: "Pending", total: "$1,680", date: "08 Dec 2026" },
  { id: "#INV-006", status: "Paid", total: "$4,120", date: "07 Dec 2026" },
  { id: "#INV-007", status: "Paid", total: "$2,077", date: "05 Dec 2026" },
  { id: "#INV-008", status: "Draft", total: "$3,450", date: "03 Dec 2026" },
  { id: "#INV-009", status: "Paid", total: "$1,390", date: "02 Dec 2026" },
  { id: "#INV-010", status: "Pending", total: "$5,170", date: "01 Dec 2026" },
  { id: "#INV-011", status: "Paid", total: "$2,860", date: "29 Nov 2026" },
  { id: "#INV-012", status: "Paid", total: "$3,120", date: "27 Nov 2026" },
];

const initialPaymentMethods = [
  {
    id: 1,
    holder: "Tony McBride",
    last4: "9865",
    expiry: "12/24",
    type: "mastercard",
    primary: true,
  },
  {
    id: 2,
    holder: "Mildred Wagner",
    last4: "5678",
    expiry: "02/24",
    type: "visa",
    primary: false,
  },
  {
    id: 3,
    holder: "Leslie Jennings",
    last4: "0002",
    expiry: "08/20",
    type: "amex",
    primary: false,
    expired: true,
  },
];

const initialNotifications = [
  {
    id: 1,
    type: "New for you",
    app: false,
    email: true,
    browser: false,
  },
  {
    id: 2,
    type: "Account activity",
    app: true,
    email: false,
    browser: true,
  },
  {
    id: 3,
    type: "A new browser used to sign in",
    app: true,
    email: true,
    browser: true,
  },
  {
    id: 4,
    type: "A new device is linked",
    app: false,
    email: false,
    browser: true,
  },
];

const initialConnectedAccounts = [
  {
    id: "google",
    name: "Google",
    description: "Calendar and Contacts",
    mark: "G",
    color: "text-blue-500",
    background: "bg-white",
    connected: true,
  },
  {
    id: "slack",
    name: "Slack",
    description: "Communications",
    mark: "✣",
    color: "text-emerald-500",
    background: "bg-white",
    connected: false,
  },
  {
    id: "github",
    name: "Github",
    description: "Manage your Git repositories",
    mark: "●",
    color: "text-slate-700",
    background: "bg-slate-100",
    connected: true,
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Email marketing service",
    mark: "M",
    color: "text-amber-600",
    background: "bg-amber-100",
    connected: true,
  },
  {
    id: "asana",
    name: "Asana",
    description: "Task Communication",
    mark: "●",
    color: "text-orange-500",
    background: "bg-orange-100",
    connected: false,
  },
];

const initialSocialAccounts = [
  {
    id: "facebook",
    name: "Facebook",
    detail: "Not Connected",
    mark: "f",
    connected: false,
    color: "text-blue-700",
    background: "bg-blue-50",
  },
  {
    id: "twitter",
    name: "Twitter",
    detail: "@Pixinvent",
    mark: "𝕏",
    connected: true,
    color: "text-sky-500",
    background: "bg-sky-50",
  },
  {
    id: "linkedin",
    name: "Linkedin",
    detail: "@Pixinvent",
    mark: "in",
    connected: true,
    color: "text-sky-700",
    background: "bg-sky-50",
  },
  {
    id: "dribbble",
    name: "Dribbble",
    detail: "Not Connected",
    mark: "●",
    connected: false,
    color: "text-pink-500",
    background: "bg-pink-50",
  },
  {
    id: "behance",
    name: "Behance",
    detail: "Not Connected",
    mark: "Bē",
    connected: false,
    color: "text-blue-600",
    background: "bg-blue-50",
  },
];

const statusStyles = {
  Active: "bg-emerald-500/10 text-emerald-600",
  Pending: "bg-orange-500/10 text-orange-600",
  Inactive: "bg-muted text-muted-foreground",
};

const invoiceStatusStyles = {
  Paid: "bg-emerald-500/10 text-emerald-600",
  Pending: "bg-orange-500/10 text-orange-600",
  Draft: "bg-slate-500/10 text-slate-600",
};

const languageOptions = [
  "English",
  "French",
  "Spanish",
  "German",
  "Italian",
];

const countryOptions = [
  "France",
  "United States",
  "United Kingdom",
  "Germany",
  "Spain",
  "Canada",
  "Italy",
];

const initialCardForm = {
  holder: "",
  number: "",
  expiry: "",
  cvv: "",
};

const initialAddress = {
  name: "John Doe",
  billingEmail: "johndoe@gmail.com",
  taxId: "TAX-875623",
  vatNumber: "SDF7547K7",
  billingAddress: "100 Walker Plant Avenue, Building 1303 Walker Island",
  contact: "+1 (609) 933-44-22",
  landmark: "Near Water Park",
  city: "New York",
  country: "US",
  state: "California",
  zipCode: "403134",
};

const initialEditForm = {
  firstName: "",
  lastName: "",
  username: "",
  billingEmail: "",
  status: "Active",
  taxId: "",
  contact: "",
  language: "English",
  country: "France",
  useAsBillingAddress: true,
};

function getEditForm(profile) {
  if (!profile) return initialEditForm;

  const nameParts = (profile.name || "").split(/\s+/);

  return {
    firstName: profile.firstName || nameParts[0] || "",
    lastName: profile.lastName || nameParts.slice(1).join(" "),
    username: profile.username || "",
    billingEmail: profile.billingEmail || "",
    status: profile.status || "Active",
    taxId: profile.taxId || "",
    contact: profile.contact || "",
    language: profile.language || "English",
    country: profile.country || "France",
    useAsBillingAddress: profile.useAsBillingAddress ?? true,
  };
}

function FormField({ label, children, className = "" }) {
  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label className="block text-sm font-semibold text-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

function ProfileInfo({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5 text-sm">
      <Icon className="mt-0.5 size-[17px] shrink-0 text-muted-foreground" />

      <div className="min-w-0 flex-1 break-words">
        <span className="font-semibold text-muted-foreground">
          {label}:
        </span>{" "}
        <span className="font-medium">{value || "—"}</span>
      </div>
    </div>
  );
}

function SwitchControl({ checked, onChange, label }) {
  return (
    <Button
      type="button"
      variant="ghost"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-[22px] w-[38px] min-w-[38px] rounded-full p-0 transition-colors ${
        checked
          ? "bg-violet-600 hover:bg-violet-700"
          : "bg-muted-foreground/30 hover:bg-muted-foreground/40"
      }`}
    >
      <span
        className={`absolute top-[3px] size-4 rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-[17px]" : "translate-x-[3px]"
        }`}
      />
    </Button>
  );
}

function ProjectProgress({ project }) {
  return (
    <div className="flex min-w-[145px] items-center gap-2.5">
      <span className="w-10 shrink-0 text-sm font-semibold tabular-nums">
        {project.progress}%
      </span>

      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full ${project.color}`}
          style={{ width: `${project.progress}%` }}
        />
      </div>
    </div>
  );
}

function ProjectIcon({ icon }) {
  return (
    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-lg">
      {icon}
    </div>
  );
}

function TimelineItem({ item, last }) {
  return (
    <div className="relative flex gap-3 pb-7 last:pb-0 sm:gap-4">
      <div className="relative flex w-10 shrink-0 justify-center">
        <Avatar className="relative z-10 size-9 border-2 border-background shadow-sm">
          <AvatarImage src={avatarUrl(item.avatar)} alt={item.title} />
          <AvatarFallback className="bg-violet-500/10 text-xs font-semibold text-violet-600">
            {item.title.slice(0, 2)}
          </AvatarFallback>
        </Avatar>

        {!last && (
          <div className="absolute top-9 bottom-0 w-px bg-border" />
        )}
      </div>

      <div className="min-w-0 flex-1 pb-1">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
          <p className="text-sm font-semibold sm:text-[15px]">
            {item.title}
          </p>

          <span className="shrink-0 text-xs font-medium text-muted-foreground">
            {item.date}
          </span>
        </div>

        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {item.description}
        </p>

        {item.attachment && (
          <div className="mt-3 flex items-center gap-3 rounded-lg border p-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500">
              <FileText className="size-5" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                Invoice #INV-001
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                PDF document
              </p>
            </div>

            <Badge className="border-0 bg-emerald-500/10 text-xs font-semibold text-emerald-600">
              Paid
            </Badge>
          </div>
        )}

        {item.meeting && (
          <div className="mt-3 flex items-center gap-2.5">
            <Avatar className="size-8">
              <AvatarImage src={avatarUrl(6)} alt="John Doe" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>

            <div>
              <p className="text-xs font-semibold">John Doe</p>
              <p className="text-xs text-muted-foreground">Client</p>
            </div>
          </div>
        )}

        {item.team && (
          <div className="mt-3 flex items-center gap-2">
            <div className="flex -space-x-2.5">
              {[2, 3, 4, 6].map((number) => (
                <Avatar
                  key={number}
                  className="size-8 border-2 border-background"
                >
                  <AvatarImage
                    src={avatarUrl(number)}
                    alt={`Team member ${number}`}
                  />
                  <AvatarFallback className="text-[10px]">U</AvatarFallback>
                </Avatar>
              ))}
            </div>

            <span className="text-xs font-medium text-muted-foreground">
              Project team
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function PaymentBrand({ type }) {
  if (type === "mastercard") {
    return (
      <div className="flex items-center">
        <span className="size-5 rounded-full bg-red-500" />
        <span className="-ml-2 size-5 rounded-full bg-amber-400/90" />
      </div>
    );
  }

  if (type === "visa") {
    return (
      <span className="text-[22px] font-black italic tracking-tight text-blue-700">
        VISA
      </span>
    );
  }

  return (
    <span className="text-[12px] font-extrabold leading-tight tracking-wide text-sky-700">
      AMERICAN
      <br />
      EXPRESS
    </span>
  );
}

function PaymentMethodCard({ method, onEdit, onDelete }) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        <div className="flex h-12 w-[66px] shrink-0 items-center justify-center rounded-md border bg-background">
          <PaymentBrand type={method.type} />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-base font-semibold">{method.holder}</p>

            {method.primary && (
              <Badge className="border-0 bg-violet-500/10 text-xs font-semibold text-violet-600">
                Primary
              </Badge>
            )}

            {method.expired && (
              <Badge className="border-0 bg-rose-500/10 text-xs font-semibold text-rose-600">
                Expired
              </Badge>
            )}
          </div>

          <p className="mt-1.5 text-sm font-medium text-muted-foreground">
            **** **** **** {method.last4}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            className="h-9 border-violet-200 px-4 text-sm font-semibold text-violet-600 hover:bg-violet-500/10"
            onClick={() => onEdit(method)}
          >
            Edit
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="h-9 border-rose-200 px-4 text-sm font-semibold text-rose-600 hover:bg-rose-500/10"
            onClick={() => onDelete(method.id)}
          >
            Delete
          </Button>
        </div>

        <p className="text-xs font-medium text-muted-foreground">
          Card expires at {method.expiry}
        </p>
      </div>
    </div>
  );
}

function BillingAddressRow({ label, value }) {
  return (
    <div className="grid grid-cols-[125px_minmax(0,1fr)] gap-2 text-sm">
      <span className="font-semibold text-muted-foreground">
        {label}:
      </span>
      <span className="break-words font-medium text-foreground">
        {value || "—"}
      </span>
    </div>
  );
}

/* -------------------------------------------------------
   OVERVIEW TAB
------------------------------------------------------- */

function OverviewTab({
  invoices,
  onInvoiceDownload,
  onInvoiceView,
  onInvoiceDelete,
  onInvoiceExport,
}) {
  const [projectSearch, setProjectSearch] = useState("");
  const [projectLimit, setProjectLimit] = useState("7");

  const [invoicePage, setInvoicePage] = useState(1);
  const [invoiceLimit, setInvoiceLimit] = useState("10");
  const [invoiceSearch, setInvoiceSearch] = useState("");
  const [invoiceSelected, setInvoiceSelected] = useState([]);

  const filteredProjects = useMemo(() => {
    return projectData
      .filter((project) =>
        `${project.name} ${project.category}`
          .toLowerCase()
          .includes(projectSearch.toLowerCase())
      )
      .slice(0, Number(projectLimit));
  }, [projectSearch, projectLimit]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) =>
      `${invoice.id} ${invoice.status} ${invoice.total} ${invoice.date}`
        .toLowerCase()
        .includes(invoiceSearch.toLowerCase())
    );
  }, [invoices, invoiceSearch]);

  const invoiceTotalPages = Math.max(
    1,
    Math.ceil(filteredInvoices.length / Number(invoiceLimit))
  );

  const visibleInvoices = useMemo(() => {
    const start = (invoicePage - 1) * Number(invoiceLimit);
    return filteredInvoices.slice(start, start + Number(invoiceLimit));
  }, [filteredInvoices, invoicePage, invoiceLimit]);

  const invoicePageNumbers = useMemo(() => {
    const start = Math.max(
      1,
      Math.min(invoicePage - 2, invoiceTotalPages - 4)
    );

    const end = Math.min(invoiceTotalPages, start + 4);

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    );
  }, [invoicePage, invoiceTotalPages]);

  const toggleInvoice = (id, checked) => {
    setInvoiceSelected((current) =>
      checked
        ? [...current, id]
        : current.filter((item) => item !== id)
    );
  };

  const toggleAllInvoices = (checked) => {
    setInvoiceSelected(
      checked ? visibleInvoices.map((invoice) => invoice.id) : []
    );
  };

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden rounded-lg border bg-card shadow-sm">
        <div className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="text-lg font-bold">User&apos;s Project List</h2>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              Projects assigned to this user
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              Show
            </span>

            <Select value={projectLimit} onValueChange={setProjectLimit}>
              <SelectTrigger className="h-9 w-[76px] text-sm font-medium">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["5", "7", "10"].map((value) => (
                  <SelectItem key={value} value={value}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span className="text-sm font-semibold text-muted-foreground">
            Project Overview
          </span>

          <div className="relative w-full sm:w-[210px]">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={projectSearch}
              onChange={(event) => setProjectSearch(event.target.value)}
              placeholder="Search Project"
              className="h-9 pl-8 text-sm font-medium"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table className="min-w-[700px]">
            <TableHeader>
              <TableRow className="h-11 hover:bg-transparent">
                <TableHead className="pl-5 text-xs font-bold uppercase">
                  Project
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Total Task
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Progress
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Hours
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredProjects.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center text-sm">
                    No projects found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredProjects.map((project) => (
                  <TableRow key={project.id} className="h-[66px]">
                    <TableCell className="pl-5">
                      <div className="flex min-w-[210px] items-center gap-3">
                        <ProjectIcon icon={project.icon} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {project.name}
                          </p>
                          <p className="mt-1 truncate text-xs font-medium text-muted-foreground">
                            {project.category}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-sm font-semibold tabular-nums">
                      {project.tasks}
                    </TableCell>

                    <TableCell>
                      <ProjectProgress project={project} />
                    </TableCell>

                    <TableCell className="text-sm font-semibold tabular-nums text-muted-foreground">
                      {project.hours}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="border-t px-5 py-3">
          <p className="text-xs font-medium text-muted-foreground">
            Showing 1 to {filteredProjects.length} of {projectData.length} entries
          </p>
        </div>
      </Card>

      <Card className="rounded-lg border bg-card p-4 shadow-sm sm:p-5">
        <div className="mb-5">
          <h2 className="text-lg font-bold">User Activity Timeline</h2>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            Recent activity and updates
          </p>
        </div>

        <div className="mt-5">
          {activityData.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              last={index === activityData.length - 1}
            />
          ))}
        </div>
      </Card>

      <Card className="overflow-hidden rounded-lg border bg-card shadow-sm">
        <div className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="text-lg font-bold">Invoice List</h2>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              User billing history
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              Show
            </span>

            <Select
              value={invoiceLimit}
              onValueChange={(value) => {
                setInvoiceLimit(value);
                setInvoicePage(1);
                setInvoiceSelected([]);
              }}
            >
              <SelectTrigger className="h-9 w-[76px] text-sm font-medium">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["5", "10", "25"].map((value) => (
                  <SelectItem key={value} value={value}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={onInvoiceExport}
              className="h-9 gap-1.5 text-xs font-semibold"
            >
              <Download className="size-4" />
              Export
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-sm font-medium text-muted-foreground">
            {invoiceSelected.length > 0
              ? `${invoiceSelected.length} selected`
              : "All invoices"}
          </p>

          <div className="relative w-full sm:w-[210px]">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={invoiceSearch}
              onChange={(event) => {
                setInvoiceSearch(event.target.value);
                setInvoicePage(1);
              }}
              placeholder="Search Invoice"
              className="h-9 pl-8 text-sm font-medium"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table className="min-w-[670px]">
            <TableHeader>
              <TableRow className="h-11 hover:bg-transparent">
                <TableHead className="w-10 pl-4">
                  <Checkbox
                    checked={
                      visibleInvoices.length > 0 &&
                      visibleInvoices.every((invoice) =>
                        invoiceSelected.includes(invoice.id)
                      )
                    }
                    onCheckedChange={toggleAllInvoices}
                    aria-label="Select all invoices"
                  />
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  #
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Status
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Total
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Issued Date
                </TableHead>
                <TableHead className="w-[110px] text-xs font-bold uppercase">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {visibleInvoices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-sm">
                    No invoices found.
                  </TableCell>
                </TableRow>
              ) : (
                visibleInvoices.map((invoice) => (
                  <TableRow key={invoice.id} className="h-[56px]">
                    <TableCell className="pl-4">
                      <Checkbox
                        checked={invoiceSelected.includes(invoice.id)}
                        onCheckedChange={(checked) =>
                          toggleInvoice(invoice.id, checked)
                        }
                        aria-label={`Select ${invoice.id}`}
                      />
                    </TableCell>

                    <TableCell>
                      <button
                        type="button"
                        onClick={() => onInvoiceView(invoice)}
                        className="text-sm font-semibold text-violet-600 hover:underline"
                      >
                        {invoice.id}
                      </button>
                    </TableCell>

                    <TableCell>
                      <Badge
                        className={`border-0 px-2.5 py-1 text-xs font-semibold ${invoiceStatusStyles[invoice.status]}`}
                      >
                        {invoice.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-sm font-semibold tabular-nums">
                      {invoice.total}
                    </TableCell>

                    <TableCell className="text-sm font-medium text-muted-foreground">
                      {invoice.date}
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-0.5">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 text-muted-foreground"
                          onClick={() => onInvoiceDownload(invoice)}
                          title="Download invoice"
                        >
                          <Download className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 text-muted-foreground"
                          onClick={() => onInvoiceView(invoice)}
                          title="View invoice"
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 text-muted-foreground"
                          onClick={() => onInvoiceDelete(invoice.id)}
                          title="More actions"
                        >
                          <MoreVertical className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-xs font-medium text-muted-foreground">
            Showing{" "}
            {filteredInvoices.length === 0
              ? 0
              : (invoicePage - 1) * Number(invoiceLimit) + 1}{" "}
            to{" "}
            {Math.min(
              invoicePage * Number(invoiceLimit),
              filteredInvoices.length
            )}{" "}
            of {filteredInvoices.length} entries
          </p>

          <div className="flex items-center justify-end gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              disabled={invoicePage === 1}
              onClick={() => setInvoicePage(1)}
            >
              <ChevronsLeft className="size-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              disabled={invoicePage === 1}
              onClick={() => setInvoicePage((current) => current - 1)}
            >
              <ChevronLeft className="size-4" />
            </Button>

            {Array.from(
              { length: invoiceTotalPages },
              (_, index) => index + 1
            )
              .slice(
                Math.max(0, Math.min(invoicePage - 3, invoiceTotalPages - 5)),
                Math.max(0, Math.min(invoicePage - 3, invoiceTotalPages - 5)) + 5
              )
              .map((number) => (
                <Button
                  key={number}
                  variant={invoicePage === number ? "default" : "ghost"}
                  size="icon"
                  className={`size-8 text-xs font-semibold ${
                    invoicePage === number
                      ? "bg-violet-600 text-white hover:bg-violet-700"
                      : ""
                  }`}
                  onClick={() => setInvoicePage(number)}
                >
                  {number}
                </Button>
              ))}

            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              disabled={invoicePage === invoiceTotalPages}
              onClick={() => setInvoicePage((current) => current + 1)}
            >
              <ChevronRight className="size-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              disabled={invoicePage === invoiceTotalPages}
              onClick={() => setInvoicePage(invoiceTotalPages)}
            >
              <ChevronsRight className="size-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* -------------------------------------------------------
   SECURITY TAB
------------------------------------------------------- */

function SecurityTab() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const [phone, setPhone] = useState("");
  const [phoneDraft, setPhoneDraft] = useState("");
  const [phoneDialogOpen, setPhoneDialogOpen] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const passwordValid =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[^A-Za-z0-9]/.test(password);

  const passwordsMatch =
    password.length > 0 && password === confirmPassword;

  const handleChangePassword = (event) => {
    event.preventDefault();
    setPasswordMessage("");
    setPasswordSuccess(false);

    if (!passwordValid) {
      setPasswordMessage(
        "Password must contain at least 8 characters, an uppercase letter and a symbol."
      );
      return;
    }

    if (!passwordsMatch) {
      setPasswordMessage("Password confirmation does not match.");
      return;
    }

    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPasswordSuccess(true);
  };

  return (
    <div className="space-y-5">
      <Card className="rounded-lg border bg-card p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold">Change Password</h2>

        <div className="mt-4 flex items-start gap-2.5 rounded-md border border-orange-200 bg-orange-500/10 px-4 py-3.5 text-orange-700">
          <AlertTriangle className="mt-0.5 size-[18px] shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold sm:text-base">
              Ensure that these requirements are met.
            </p>
            <p className="mt-1 text-sm font-medium">
              Minimum 8 characters long, uppercase &amp; symbol.
            </p>
          </div>
        </div>

        {passwordMessage && (
          <div className="mt-3 rounded-md border border-rose-200 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-600">
            {passwordMessage}
          </div>
        )}

        {passwordSuccess && (
          <div className="mt-3 rounded-md border border-emerald-200 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-600">
            Password updated successfully.
          </div>
        )}

        <form
          onSubmit={handleChangePassword}
          className="mt-5"
          autoComplete="off"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Password">
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter new password"
                  autoComplete="off"
                  data-1p-ignore="true"
                  data-lpignore="true"
                  data-bwignore="true"
                  spellCheck={false}
                  className="h-11 pr-11 text-base font-medium placeholder:text-muted-foreground/70"
                />

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 size-9 -translate-y-1/2 text-muted-foreground"
                  onClick={() => setShowPassword((value) => !value)}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </Button>
              </div>
            </FormField>

            <FormField label="Confirm Password">
              <div className="relative">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirm-new-password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Confirm new password"
                  autoComplete="off"
                  data-1p-ignore="true"
                  data-lpignore="true"
                  data-bwignore="true"
                  spellCheck={false}
                  className="h-11 pr-11 text-base font-medium placeholder:text-muted-foreground/70"
                />

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 size-9 -translate-y-1/2 text-muted-foreground"
                  onClick={() =>
                    setShowConfirmPassword((value) => !value)
                  }
                  title={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </Button>
              </div>
            </FormField>
          </div>

          <Button
            type="submit"
            disabled={!passwordValid || !passwordsMatch}
            className="mt-5 h-10 bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Change Password
          </Button>
        </form>
      </Card>

      <Card className="rounded-lg border bg-card p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold">Two-step verification</h2>

        <p className="mt-1 text-sm font-medium text-muted-foreground">
          Keep your account secure with authentication step.
        </p>

        <div className="mt-6">
          <label className="mb-2.5 block text-sm font-semibold">SMS</label>

          <div className="flex items-center gap-2">
            <Input
              value={phone}
              placeholder="+1 (968) 819-2547"
              readOnly
              autoComplete="off"
              className="h-11 min-w-0 flex-1 cursor-default text-base font-medium placeholder:text-muted-foreground/60"
              aria-label="SMS phone number"
            />

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-10 shrink-0 text-muted-foreground"
              onClick={() => {
                setPhoneDraft(phone);
                setPhoneDialogOpen(true);
              }}
              title="Edit phone number"
            >
              <Pencil className="size-[18px]" />
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={`size-10 shrink-0 ${
                twoFactorEnabled
                  ? "text-emerald-600"
                  : "text-muted-foreground"
              }`}
              onClick={() => setTwoFactorEnabled((value) => !value)}
            >
              <UserPlus className="size-[18px]" />
            </Button>
          </div>

          <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">
            Two-factor authentication adds an additional layer of security
            to your account by requiring more than just a password to log
            in.{" "}
            <button
              type="button"
              className="font-semibold text-violet-600 hover:underline"
              onClick={() => setTwoFactorEnabled((value) => !value)}
            >
              Learn more.
            </button>
          </p>

          <p className="mt-2 text-xs font-semibold">
            Two-step verification:{" "}
            <span
              className={
                twoFactorEnabled
                  ? "text-emerald-600"
                  : "text-muted-foreground"
              }
            >
              {twoFactorEnabled ? "Enabled" : "Disabled"}
            </span>
          </p>
        </div>
      </Card>

      <Card className="overflow-hidden rounded-lg border bg-card shadow-sm">
        <div className="border-b px-5 py-4 sm:px-6">
          <h2 className="text-lg font-bold">Recent Devices</h2>
        </div>

        <div className="overflow-x-auto">
          <Table className="min-w-[700px]">
            <TableHeader>
              <TableRow className="h-12 hover:bg-transparent">
                <TableHead className="pl-5 text-xs font-bold uppercase">
                  Browser
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Device
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Location
                </TableHead>
                <TableHead className="text-xs font-bold uppercase">
                  Recent Activities
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              <TableRow className="h-[62px]">
                <TableCell className="pl-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold">
                    <Monitor className="size-[19px] text-cyan-500" />
                    Chrome on Windows
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium">
                  Dell XPS 15
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  United States
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  10 Jan 2020 20:07
                </TableCell>
              </TableRow>

              <TableRow className="h-[62px]">
                <TableCell className="pl-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold">
                    <Smartphone className="size-[19px] text-emerald-500" />
                    Chrome on Android
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium">
                  Google Pixel 3a
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  Ghana
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  11 Jan 2020 10:16
                </TableCell>
              </TableRow>

              <TableRow className="h-[62px]">
                <TableCell className="pl-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold">
                    <Apple className="size-[19px] text-muted-foreground" />
                    Chrome on MacOS
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium">
                  Apple iMac
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  Mayotte
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  11 Jan 2020 12:10
                </TableCell>
              </TableRow>

              <TableRow className="h-[62px]">
                <TableCell className="pl-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold">
                    <Smartphone className="size-[19px] text-rose-500" />
                    Chrome on iPhone
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium">
                  Apple iPhone XR
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  Mauritania
                </TableCell>
                <TableCell className="text-sm font-medium text-muted-foreground">
                  12 Jan 2020 8:29
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </Card>

      <Dialog open={phoneDialogOpen} onOpenChange={setPhoneDialogOpen}>
        <DialogContent className="max-w-[430px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Update SMS Number
            </DialogTitle>
            <DialogDescription>
              Change the phone number used for two-step verification.
            </DialogDescription>
          </DialogHeader>

          <FormField label="Phone Number">
            <Input
              value={phoneDraft}
              onChange={(event) => setPhoneDraft(event.target.value)}
              className="h-11 text-base"
              placeholder="+1 (968) 819-2547"
              autoComplete="off"
            />
          </FormField>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setPhoneDialogOpen(false)}
            >
              Cancel
            </Button>

            <Button
              className="bg-violet-600 text-white hover:bg-violet-700"
              onClick={() => {
                setPhone(phoneDraft.trim());
                setPhoneDialogOpen(false);
              }}
            >
              Save Number
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* -------------------------------------------------------
   BILLING & PLANS TAB
------------------------------------------------------- */

function BillingTab() {
  const [subscription, setSubscription] = useState({
    name: "Basic",
    price: 99,
    cancelled: false,
  });

  const [paymentMethods, setPaymentMethods] = useState(initialPaymentMethods);

  const [cardDialogOpen, setCardDialogOpen] = useState(false);
  const [cardForm, setCardForm] = useState(initialCardForm);
  const [editingCardId, setEditingCardId] = useState(null);
  const [cardError, setCardError] = useState("");

  const [address, setAddress] = useState(initialAddress);
  const [addressDraft, setAddressDraft] = useState(initialAddress);
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);

  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  const handleCardSubmit = (event) => {
    event.preventDefault();

    const digits = cardForm.number.replace(/\D/g, "");
    const existingCard = paymentMethods.find(
      (method) => method.id === editingCardId
    );

    if (editingCardId && !digits.length && existingCard) {
      setPaymentMethods((current) =>
        current.map((method) =>
          method.id === editingCardId
            ? {
                ...method,
                holder: cardForm.holder.trim(),
                expiry: cardForm.expiry,
              }
            : method
        )
      );
    } else {
      if (digits.length < 12) {
        setCardError("Please enter a valid card number.");
        return;
      }

      const newCard = {
        id: editingCardId || Date.now(),
        holder: cardForm.holder.trim(),
        last4: digits.slice(-4),
        expiry: cardForm.expiry,
        type: "visa",
        primary: false,
        expired: false,
      };

      if (editingCardId) {
        setPaymentMethods((current) =>
          current.map((method) =>
            method.id === editingCardId ? newCard : method
          )
        );
      } else {
        setPaymentMethods((current) => [...current, newCard]);
      }
    }

    setCardForm(initialCardForm);
    setEditingCardId(null);
    setCardError("");
    setCardDialogOpen(false);
  };

  const openAddCard = () => {
    setCardForm(initialCardForm);
    setEditingCardId(null);
    setCardError("");
    setCardDialogOpen(true);
  };

  const openEditCard = (method) => {
    setCardForm({
      holder: method.holder,
      number: "",
      expiry: method.expiry,
      cvv: "",
    });

    setEditingCardId(method.id);
    setCardError("");
    setCardDialogOpen(true);
  };

  const handleAddressSave = (event) => {
    event.preventDefault();
    setAddress(addressDraft);
    setAddressDialogOpen(false);
  };

  return (
    <div className="space-y-5">
      <Card className="rounded-lg border bg-card p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold">Current Plan</h2>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_0.95fr]">
          <div className="space-y-4">
            <div>
              <p className="text-base font-semibold">
                Your Current Plan is {subscription.name}
              </p>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                A simple start for all users
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-sm font-semibold">
                Active until Dec 03, 2026
              </p>
              <p className="text-sm leading-6 text-muted-foreground">
                We will send you a notification upon subscription expiration.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <p className="text-base font-bold">
                ${subscription.price} Per Month
              </p>
              <Badge className="border-0 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-600">
                Popular
              </Badge>
            </div>

            <p className="text-sm font-medium text-muted-foreground">
              Standard plan for small to medium businesses
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                size="sm"
                className="h-10 bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-700"
                onClick={() => setUpgradeOpen(true)}
              >
                Upgrade plan
              </Button>

              <Button
                size="sm"
                variant="outline"
                className="h-10 border-rose-200 px-5 text-sm font-semibold text-rose-600 hover:bg-rose-500/10"
                onClick={() => setCancelOpen(true)}
              >
                Cancel Subscription
              </Button>
            </div>

            {subscription.cancelled && (
              <p className="text-sm font-semibold text-orange-600">
                Cancellation requested for this demo subscription.
              </p>
            )}
          </div>

          <div className="rounded-lg border border-orange-200 bg-orange-500/10 p-4 sm:p-5">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-orange-600" />
              <div>
                <p className="text-sm font-bold text-orange-700">
                  We need your attention!
                </p>
                <p className="mt-1 text-sm font-medium text-orange-700/80">
                  Your plan requires an update
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-semibold">Days</span>
                <span className="font-semibold">26 of 30 Days</span>
              </div>

              <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-orange-200">
                <div className="h-full w-[87%] rounded-full bg-violet-600" />
              </div>

              <p className="mt-2.5 text-xs font-medium text-muted-foreground">
                Your plan requires updates.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden rounded-lg border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Payment Methods</h2>

          <Button
            size="sm"
            className="h-10 gap-1.5 bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700"
            onClick={openAddCard}
          >
            <Plus className="size-4" />
            Add Card
          </Button>
        </div>

        <div className="space-y-4">
          {paymentMethods.map((method) => (
            <PaymentMethodCard
              key={method.id}
              method={method}
              onEdit={openEditCard}
              onDelete={(id) =>
                setPaymentMethods((current) =>
                  current.filter((item) => item.id !== id)
                )
              }
            />
          ))}

          {paymentMethods.length === 0 && (
            <div className="rounded-lg border border-dashed p-10 text-center">
              <CreditCard className="mx-auto size-9 text-muted-foreground" />
              <p className="mt-3 text-base font-semibold">
                No payment methods
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add a card to manage your payments.
              </p>
              <Button
                className="mt-4 bg-violet-600 text-white hover:bg-violet-700"
                onClick={openAddCard}
              >
                <Plus className="mr-2 size-4" />
                Add Card
              </Button>
            </div>
          )}
        </div>
      </Card>

      <Card className="rounded-lg border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Billing Address</h2>

          <Button
            size="sm"
            className="h-10 gap-1.5 bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700"
            onClick={() => {
              setAddressDraft(address);
              setAddressDialogOpen(true);
            }}
          >
            <Pencil className="size-4" />
            Edit Address
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
          <div className="space-y-3.5">
            <BillingAddressRow label="Name" value={address.name} />
            <BillingAddressRow
              label="Billing Email"
              value={address.billingEmail}
            />
            <BillingAddressRow label="Tax ID" value={address.taxId} />
            <BillingAddressRow
              label="VAT Number"
              value={address.vatNumber}
            />
            <BillingAddressRow
              label="Billing Address"
              value={address.billingAddress}
            />
          </div>

          <div className="space-y-3.5">
            <BillingAddressRow label="Contact" value={address.contact} />
            <BillingAddressRow label="Landmark" value={address.landmark} />
            <BillingAddressRow label="City" value={address.city} />
            <BillingAddressRow label="Country" value={address.country} />
            <BillingAddressRow label="State" value={address.state} />
            <BillingAddressRow label="Zip Code" value={address.zipCode} />
          </div>
        </div>
      </Card>

      <Dialog open={cardDialogOpen} onOpenChange={setCardDialogOpen}>
        <DialogContent className="max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              {editingCardId ? "Edit Payment Method" : "Add New Card"}
            </DialogTitle>
            <DialogDescription className="text-sm">
              Enter the payment card details below.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCardSubmit} className="space-y-4">
            <FormField label="Card Holder">
              <Input
                value={cardForm.holder}
                onChange={(event) =>
                  setCardForm((current) => ({
                    ...current,
                    holder: event.target.value,
                  }))
                }
                placeholder="Name on card"
                className="h-11 text-base"
                required
              />
            </FormField>

            <FormField label="Card Number">
              <Input
                value={cardForm.number}
                onChange={(event) =>
                  setCardForm((current) => ({
                    ...current,
                    number: event.target.value,
                  }))
                }
                placeholder={
                  editingCardId
                    ? "Leave blank to keep current card"
                    : "1234 5678 9012 3456"
                }
                className="h-11 text-base"
                required={!editingCardId}
              />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Expiry Date">
                <Input
                  value={cardForm.expiry}
                  onChange={(event) =>
                    setCardForm((current) => ({
                      ...current,
                      expiry: event.target.value,
                    }))
                  }
                  placeholder="MM/YY"
                  className="h-11 text-base"
                  required
                />
              </FormField>

              <FormField label="CVV">
                <Input
                  value={cardForm.cvv}
                  onChange={(event) =>
                    setCardForm((current) => ({
                      ...current,
                      cvv: event.target.value,
                    }))
                  }
                  placeholder="123"
                  className="h-11 text-base"
                  required={!editingCardId}
                />
              </FormField>
            </div>

            {cardError && (
              <p className="text-sm font-semibold text-rose-600">
                {cardError}
              </p>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCardDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-violet-600 font-semibold text-white hover:bg-violet-700"
              >
                {editingCardId ? "Save Changes" : "Add Card"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={addressDialogOpen}
        onOpenChange={setAddressDialogOpen}
      >
        <DialogContent className="max-h-[90vh] max-w-[650px] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Edit Billing Address
            </DialogTitle>
            <DialogDescription className="text-sm">
              Update the billing contact and address details.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddressSave} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                ["name", "Name"],
                ["billingEmail", "Billing Email"],
                ["taxId", "Tax ID"],
                ["vatNumber", "VAT Number"],
                ["contact", "Contact"],
                ["landmark", "Landmark"],
                ["city", "City"],
                ["country", "Country"],
                ["state", "State"],
                ["zipCode", "Zip Code"],
              ].map(([field, label]) => (
                <FormField key={field} label={label}>
                  <Input
                    value={addressDraft[field] || ""}
                    onChange={(event) =>
                      setAddressDraft((current) => ({
                        ...current,
                        [field]: event.target.value,
                      }))
                    }
                    className="h-11 text-base"
                  />
                </FormField>
              ))}
            </div>

            <FormField label="Billing Address">
              <Input
                value={addressDraft.billingAddress || ""}
                onChange={(event) =>
                  setAddressDraft((current) => ({
                    ...current,
                    billingAddress: event.target.value,
                  }))
                }
                className="h-11 text-base"
              />
            </FormField>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddressDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-violet-600 font-semibold text-white hover:bg-violet-700"
              >
                Save Address
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={upgradeOpen} onOpenChange={setUpgradeOpen}>
        <DialogContent className="max-w-[430px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Upgrade Plan
            </DialogTitle>
            <DialogDescription>
              Select a subscription plan.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {[
              { name: "Basic", price: 49 },
              { name: "Standard", price: 99 },
              { name: "Business", price: 199 },
              { name: "Enterprise", price: 399 },
            ].map((plan) => (
              <div
                key={plan.name}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div>
                  <p className="text-sm font-semibold">{plan.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    ${plan.price} / month
                  </p>
                </div>

                {subscription.name === plan.name ? (
                  <Badge className="border-0 bg-violet-500/10 text-violet-600">
                    Current
                  </Badge>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSubscription({
                        name: plan.name,
                        price: plan.price,
                        cancelled: false,
                      });
                      setUpgradeOpen(false);
                    }}
                  >
                    Select
                  </Button>
                )}
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setUpgradeOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
        <DialogContent className="max-w-[420px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Cancel Subscription
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your current subscription?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCancelOpen(false)}
            >
              Keep Plan
            </Button>
            <Button
              className="bg-rose-600 font-semibold text-white hover:bg-rose-700"
              onClick={() => {
                setSubscription((current) => ({
                  ...current,
                  cancelled: true,
                }));
                setCancelOpen(false);
              }}
            >
              Cancel Subscription
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* -------------------------------------------------------
   NOTIFICATIONS TAB
------------------------------------------------------- */

function NotificationsTab() {
  const [settings, setSettings] = useState(initialNotifications);
  const [savedSettings, setSavedSettings] = useState(initialNotifications);
  const [saved, setSaved] = useState(false);

  const updateSetting = (id, field, checked) => {
    setSettings((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: checked } : item
      )
    );

    setSaved(false);
  };

  const handleSave = () => {
    const updated = settings.map((item) => ({ ...item }));

    setSavedSettings(updated);
    setSettings(updated);
    setSaved(true);
  };

  const handleDiscard = () => {
    setSettings(savedSettings.map((item) => ({ ...item })));
    setSaved(true);
  };

  return (
    <Card className="overflow-hidden rounded-lg border bg-card shadow-sm">
      <div className="border-b px-5 py-5 sm:px-6 sm:py-6">
        <h2 className="text-xl font-bold tracking-tight">
          Notifications
        </h2>

        <p className="mt-1.5 text-base font-medium text-muted-foreground">
          You will receive notification for the below selected items
        </p>
      </div>

      <div className="overflow-x-auto">
        <Table className="min-w-[620px]">
          <TableHeader>
            <TableRow className="h-[54px] hover:bg-transparent">
              <TableHead className="w-[42%] pl-5 text-sm font-bold uppercase sm:pl-6">
                Type
              </TableHead>

              <TableHead className="text-center text-sm font-bold uppercase">
                App
              </TableHead>

              <TableHead className="text-center text-sm font-bold uppercase">
                Email
              </TableHead>

              <TableHead className="text-center text-sm font-bold uppercase">
                Browser
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {settings.map((item) => (
              <TableRow key={item.id} className="h-[66px]">
                <TableCell className="pl-5 text-base font-semibold sm:pl-6">
                  {item.type}
                </TableCell>

                {["app", "email", "browser"].map((field) => (
                  <TableCell key={field} className="text-center">
                    <div className="flex justify-center">
                      <Checkbox
                        checked={item[field]}
                        onCheckedChange={(checked) =>
                          updateSetting(item.id, field, checked === true)
                        }
                        aria-label={`${item.type} ${field} notification`}
                        className="size-[18px]"
                      />
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t px-5 py-5 sm:px-6">
        <Button
          onClick={handleSave}
          className="h-11 bg-violet-600 px-6 text-sm font-semibold text-white hover:bg-violet-700"
        >
          {saved ? "Saved" : "Save Changes"}
        </Button>

        <Button
          variant="secondary"
          onClick={handleDiscard}
          className="h-11 px-6 text-sm font-semibold"
        >
          Discard
        </Button>
      </div>
    </Card>
  );
}

/* -------------------------------------------------------
   CONNECTIONS TAB
------------------------------------------------------- */

function BrandMark({ mark, color, background }) {
  return (
    <div
      className={`flex size-12 shrink-0 items-center justify-center rounded-full text-2xl font-extrabold ${color} ${background}`}
    >
      {mark}
    </div>
  );
}

function ConnectionsTab() {
  const [connectedAccounts, setConnectedAccounts] = useState(
    initialConnectedAccounts
  );

  const [socialAccounts, setSocialAccounts] = useState(
    initialSocialAccounts
  );

  const toggleConnectedAccount = (id, checked) => {
    setConnectedAccounts((current) =>
      current.map((account) =>
        account.id === id
          ? { ...account, connected: checked }
          : account
      )
    );
  };

  const toggleSocialAccount = (id) => {
    setSocialAccounts((current) =>
      current.map((account) =>
        account.id === id
          ? {
              ...account,
              connected: !account.connected,
              detail: account.connected ? "Not Connected" : "@Pixinvent",
            }
          : account
      )
    );
  };

  return (
    <div className="space-y-5">
      {/* Connected Accounts */}
      <Card className="rounded-lg border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold tracking-tight">
            Connected Accounts
          </h2>

          <p className="mt-1.5 text-base font-medium text-muted-foreground">
            Display content from your connected accounts on your site
          </p>
        </div>

        <div className="space-y-5">
          {connectedAccounts.map((account) => (
            <div
              key={account.id}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex min-w-0 items-center gap-4">
                <BrandMark
                  mark={account.mark}
                  color={account.color}
                  background={account.background}
                />

                <div className="min-w-0">
                  <p className="text-base font-bold">
                    {account.name}
                  </p>

                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {account.description}
                  </p>
                </div>
              </div>

              <SwitchControl
                checked={account.connected}
                onChange={(checked) =>
                  toggleConnectedAccount(account.id, checked)
                }
                label={`${account.name} connection`}
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Social Accounts */}
      <Card className="rounded-lg border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold tracking-tight">
            Social Accounts
          </h2>

          <p className="mt-1.5 text-base font-medium text-muted-foreground">
            Display content from social accounts on your site
          </p>
        </div>

        <div className="space-y-5">
          {socialAccounts.map((account) => (
            <div
              key={account.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-4">
                <BrandMark
                  mark={account.mark}
                  color={account.color}
                  background={account.background}
                />

                <div className="min-w-0">
                  <p className="text-base font-bold">
                    {account.name}
                  </p>

                  <p
                    className={`mt-1 text-sm font-medium ${
                      account.connected
                        ? "text-violet-600"
                        : "text-muted-foreground"
                    }`}
                  >
                    {account.connected ? account.detail : "Not Connected"}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => toggleSocialAccount(account.id)}
                title={
                  account.connected
                    ? `Disconnect ${account.name}`
                    : `Connect ${account.name}`
                }
                className={`size-11 shrink-0 rounded-md ${
                  account.connected
                    ? "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {account.connected ? (
                  <Trash2 className="size-5" />
                ) : (
                  <Link2 className="size-5" />
                )}
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* -------------------------------------------------------
   EDIT PROFILE DIALOG
------------------------------------------------------- */

function EditUserDialog({
  open,
  onOpenChange,
  profile,
  onSave,
}) {
  const [form, setForm] = useState(initialEditForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open && profile) {
      setForm(getEditForm(profile));
    }
  }, [open, profile]);

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.username.trim()
    ) {
      return;
    }

    setSaving(true);

    try {
      await onSave(form);
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-[calc(100%-24px)] max-w-[920px] overflow-y-auto rounded-lg border bg-background p-0 shadow-2xl sm:w-[calc(100%-48px)]">
        <div className="px-5 pb-7 pt-8 sm:px-8 sm:pb-8 sm:pt-9 lg:px-10">
          <DialogHeader className="mb-7 text-center sm:text-center">
            <DialogTitle className="text-center text-[22px] font-semibold tracking-tight sm:text-[25px]">
              Edit User Information
            </DialogTitle>

            <DialogDescription className="mt-2 text-center text-sm font-medium sm:text-base">
              Updating user details will receive a privacy audit.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={submit} className="space-y-5">
            <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
              <FormField label="First Name">
                <Input
                  value={form.firstName}
                  onChange={(event) =>
                    updateField("firstName", event.target.value)
                  }
                  className="h-[43px] text-sm font-medium"
                  required
                />
              </FormField>

              <FormField label="Last Name">
                <Input
                  value={form.lastName}
                  onChange={(event) =>
                    updateField("lastName", event.target.value)
                  }
                  className="h-[43px] text-sm font-medium"
                  required
                />
              </FormField>
            </div>

            <FormField label="User Name">
              <Input
                value={form.username}
                onChange={(event) =>
                  updateField("username", event.target.value)
                }
                className="h-[43px] text-sm font-medium"
                required
              />
            </FormField>

            <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
              <FormField label="Billing Email">
                <Input
                  type="email"
                  value={form.billingEmail}
                  onChange={(event) =>
                    updateField("billingEmail", event.target.value)
                  }
                  className="h-[43px] text-sm font-medium"
                />
              </FormField>

              <FormField label="Status">
                <Select
                  value={form.status}
                  onValueChange={(value) => updateField("status", value)}
                >
                  <SelectTrigger className="h-[43px] w-full text-sm font-medium">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {["Active", "Pending", "Inactive"].map((value) => (
                      <SelectItem key={value} value={value}>
                        {value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
              <FormField label="Tax ID">
                <Input
                  value={form.taxId}
                  onChange={(event) =>
                    updateField("taxId", event.target.value)
                  }
                  className="h-[43px] text-sm font-medium"
                />
              </FormField>

              <FormField label="Contact">
                <Input
                  value={form.contact}
                  onChange={(event) =>
                    updateField("contact", event.target.value)
                  }
                  className="h-[43px] text-sm font-medium"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
              <FormField label="Language">
                <Select
                  value={form.language}
                  onValueChange={(value) => updateField("language", value)}
                >
                  <SelectTrigger className="h-[43px] w-full text-sm font-medium">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {languageOptions.map((value) => (
                      <SelectItem key={value} value={value}>
                        {value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Country">
                <Select
                  value={form.country}
                  onValueChange={(value) => updateField("country", value)}
                >
                  <SelectTrigger className="h-[43px] w-full text-sm font-medium">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {countryOptions.map((value) => (
                      <SelectItem key={value} value={value}>
                        {value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormField>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <SwitchControl
                checked={form.useAsBillingAddress}
                onChange={(value) =>
                  updateField("useAsBillingAddress", value)
                }
                label="Use as a billing address"
              />

              <span className="text-sm font-medium">
                Use as a billing address?
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <Button
                type="submit"
                disabled={saving}
                className="h-[43px] min-w-[98px] bg-violet-600 px-6 text-sm font-semibold text-white shadow-sm hover:bg-violet-700"
              >
                {saving ? "Saving..." : "Submit"}
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={() => onOpenChange(false)}
                className="h-[43px] min-w-[95px] px-6 text-sm font-semibold"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InvoiceDetailsDialog({ invoice, onClose, onDownload }) {
  return (
    <Dialog
      open={Boolean(invoice)}
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogContent className="max-w-[430px]">
        {invoice && (
          <>
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold">
                Invoice Details
              </DialogTitle>

              <DialogDescription>{invoice.id}</DialogDescription>
            </DialogHeader>

            <div className="space-y-4 rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Invoice number
                </span>
                <span className="text-sm font-semibold">{invoice.id}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge
                  className={`border-0 ${invoiceStatusStyles[invoice.status]}`}
                >
                  {invoice.status}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-base font-bold">{invoice.total}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Issued date
                </span>
                <span className="text-sm font-semibold">{invoice.date}</span>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>

              <Button
                className="bg-violet-600 text-white hover:bg-violet-700"
                onClick={() => onDownload(invoice)}
              >
                <Download className="mr-2 size-4" />
                Download
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------
   MAIN USER VIEW PAGE
------------------------------------------------------- */

export default function UserViewPage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("Overview");
  const [editOpen, setEditOpen] = useState(false);
  const [invoiceView, setInvoiceView] = useState(null);
  const [suspending, setSuspending] = useState(false);

  const [invoices] = useState(initialInvoices);

  const loadProfile = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams(window.location.search);
      const requestedId = params.get("id");

      const response = await fetch(`${API_URL}?page=1&limit=50`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load user.");
      }

      const selectedUser =
        data.users.find(
          (user) => String(user.id) === String(requestedId)
        ) || data.users[0];

      if (!selectedUser) {
        setProfile(null);
        return;
      }

      const nameParts = (selectedUser.name || "").split(/\s+/);

      setProfile({
        ...selectedUser,
        firstName: selectedUser.firstName || nameParts[0] || "",
        lastName:
          selectedUser.lastName || nameParts.slice(1).join(" "),
        billingEmail:
          selectedUser.billingEmail ||
          `${selectedUser.username}@gmail.com`,
        taxId: selectedUser.taxId || "Tax-8894",
        contact: selectedUser.contact || "+1 (234) 464-0600",
        language: selectedUser.language || "English",
        country: selectedUser.country || "France",
        useAsBillingAddress: selectedUser.useAsBillingAddress ?? true,
        avatar: PROFILE_AVATAR,
        tasksDone: "1.23k",
        projectsDone: "568",
      });
    } catch (error) {
      console.error(error);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleSaveProfile = async (form) => {
    if (!profile) return;

    const fullName =
      `${form.firstName.trim()} ${form.lastName.trim()}`.trim();

    const response = await fetch(API_URL, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: profile.id,
        name: fullName,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username: form.username.trim(),
        billingEmail: form.billingEmail.trim(),
        status: form.status,
        taxId: form.taxId.trim(),
        contact: form.contact.trim(),
        language: form.language,
        country: form.country,
        useAsBillingAddress: form.useAsBillingAddress,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to save profile.");
    }

    setProfile((current) => ({
      ...current,
      ...data,
      avatar: PROFILE_AVATAR,
      tasksDone: current.tasksDone,
      projectsDone: current.projectsDone,
    }));
  };

  const handleSuspend = async () => {
    if (!profile) return;

    const nextStatus =
      profile.status === "Inactive" ? "Active" : "Inactive";

    setSuspending(true);

    try {
      const response = await fetch(API_URL, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: profile.id,
          status: nextStatus,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status.");
      }

      setProfile((current) => ({
        ...current,
        ...data,
        avatar: PROFILE_AVATAR,
      }));
    } catch (error) {
      window.alert(error.message);
    } finally {
      setSuspending(false);
    }
  };

  const handleInvoiceExport = () => {
    const rows = [
      ["Invoice", "Status", "Total", "Issued Date"],
      ...invoices.map((invoice) => [
        invoice.id,
        invoice.status,
        invoice.total,
        invoice.date,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "user-invoices.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleInvoiceDownload = (invoice) => {
    const content = [
      `Invoice: ${invoice.id}`,
      `Status: ${invoice.status}`,
      `Total: ${invoice.total}`,
      `Issued Date: ${invoice.date}`,
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${invoice.id.replace("#", "")}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleDeleteInvoice = (id) => {
    window.alert(
      `Invoice ${id} is demo data. No actual invoice was deleted.`
    );
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[420px] items-center justify-center">
          <p className="text-sm font-medium text-muted-foreground">
            Loading user profile...
          </p>
        </div>
      </DashboardLayout>
    );
  }

  if (!profile) {
    return (
      <DashboardLayout>
        <Card className="flex min-h-[320px] flex-col items-center justify-center gap-3 p-6">
          <UserRound className="size-10 text-muted-foreground" />

          <h2 className="text-lg font-semibold">User not found</h2>

          <p className="text-sm text-muted-foreground">
            No user profile is available.
          </p>

          <Button
            onClick={() => {
              window.location.href = "/apps/ecommerce/users/list";
            }}
            className="bg-violet-600 text-white hover:bg-violet-700"
          >
            Back to User List
          </Button>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="w-full space-y-5 pb-7">
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[350px_minmax(0,1fr)] 2xl:grid-cols-[365px_minmax(0,1fr)]">
          {/* Left Profile Column */}
          <aside className="space-y-5">
            <Card className="rounded-lg border bg-card p-5 shadow-sm sm:p-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="size-[116px] border-2 border-background shadow-md">
                  <AvatarImage
                    src={PROFILE_AVATAR}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                  />

                  <AvatarFallback className="bg-violet-500/10 text-2xl font-bold text-violet-600">
                    {profile.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>

                <h1 className="mt-4 text-xl font-bold tracking-tight">
                  {profile.name}
                </h1>

                <Badge className="mt-2 border-0 bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {profile.role}
                </Badge>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-b pb-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600">
                    <CheckCircle2 className="size-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-lg font-bold">{profile.tasksDone}</p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      Task Done
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600">
                    <FileText className="size-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-lg font-bold">
                      {profile.projectsDone}
                    </p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      Project Done
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3.5 pt-5">
                <h3 className="text-base font-bold">Details</h3>

                <ProfileInfo
                  icon={UserRound}
                  label="Username"
                  value={`@${profile.username}`}
                />
                <ProfileInfo
                  icon={Mail}
                  label="Billing Email"
                  value={profile.billingEmail}
                />
                <ProfileInfo
                  icon={CheckCircle2}
                  label="Status"
                  value={profile.status}
                />
                <ProfileInfo
                  icon={ShieldCheck}
                  label="Role"
                  value={profile.role}
                />
                <ProfileInfo
                  icon={FileText}
                  label="Tax ID"
                  value={profile.taxId}
                />
                <ProfileInfo
                  icon={Phone}
                  label="Contact"
                  value={profile.contact}
                />
                <ProfileInfo
                  icon={Globe2}
                  label="Language"
                  value={profile.language}
                />
                <ProfileInfo
                  icon={MapPin}
                  label="Country"
                  value={profile.country}
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <Button
                  className="h-10 bg-violet-600 font-semibold text-white hover:bg-violet-700"
                  onClick={() => setEditOpen(true)}
                >
                  <Edit3 className="mr-1.5 size-4" />
                  Edit
                </Button>

                <Button
                  variant="outline"
                  className={`h-10 font-semibold ${
                    profile.status === "Inactive"
                      ? "border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10"
                      : "border-rose-500/30 text-rose-600 hover:bg-rose-500/10"
                  }`}
                  onClick={handleSuspend}
                  disabled={suspending}
                >
                  {profile.status === "Inactive" ? (
                    <>
                      <Check className="mr-1.5 size-4" />
                      Activate
                    </>
                  ) : (
                    <>
                      <X className="mr-1.5 size-4" />
                      Suspend
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Subscription Card */}
            <Card className="rounded-lg border border-violet-500/80 bg-card p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <Badge className="border-0 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-600">
                  Standard
                </Badge>

                <div className="text-right">
                  <div className="flex items-start justify-end">
                    <span className="mt-1 text-lg font-semibold">$</span>
                    <span className="text-[38px] font-bold leading-none tracking-tight">
                      99
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    /month
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  "10 Users",
                  "Up to 10 GB storage",
                  "Basic Support",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 text-sm font-medium"
                  >
                    <span className="size-1.5 rounded-full bg-muted-foreground" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">Days</span>
                  <span className="font-semibold text-muted-foreground">
                    26 of 30 Days
                  </span>
                </div>

                <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[87%] rounded-full bg-violet-600" />
                </div>

                <p className="mt-2 text-[11px] font-medium text-muted-foreground">
                  4 days remaining
                </p>
              </div>

              <Button
                className="mt-5 h-10 w-full bg-violet-600 text-sm font-semibold text-white hover:bg-violet-700"
                onClick={() => setActiveTab("Billing & Plans")}
              >
                Upgrade Plan
              </Button>
            </Card>
          </aside>

          {/* Right Content Column */}
          <section className="min-w-0 space-y-5">
            <div className="flex w-full items-center gap-1 overflow-x-auto rounded-lg border bg-card p-1.5 shadow-sm">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.value;

                return (
                  <Button
                    key={tab.value}
                    variant={active ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab.value)}
                    className={`h-10 shrink-0 gap-1.5 px-3 text-xs font-semibold sm:px-4 sm:text-sm ${
                      active
                        ? "bg-violet-600 text-white hover:bg-violet-700"
                        : "text-muted-foreground"
                    }`}
                  >
                    <Icon className="size-4" />
                    {tab.label}
                  </Button>
                );
              })}
            </div>

            {activeTab === "Overview" && (
              <OverviewTab
                invoices={invoices}
                onInvoiceDownload={handleInvoiceDownload}
                onInvoiceView={setInvoiceView}
                onInvoiceDelete={handleDeleteInvoice}
                onInvoiceExport={handleInvoiceExport}
              />
            )}

            {activeTab === "Security" && <SecurityTab />}

            {activeTab === "Billing & Plans" && <BillingTab />}

            {activeTab === "Notifications" && <NotificationsTab />}

            {activeTab === "Connections" && <ConnectionsTab />}
          </section>
        </div>
      </div>

      <EditUserDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        profile={profile}
        onSave={handleSaveProfile}
      />

      <InvoiceDetailsDialog
        invoice={invoiceView}
        onClose={() => setInvoiceView(null)}
        onDownload={handleInvoiceDownload}
      />
    </DashboardLayout>
  );
}