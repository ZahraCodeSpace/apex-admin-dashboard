
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Download,
  Eye,
  Globe,
  Mail,
  Megaphone,
  MoreVertical,
  MousePointerClick,
  RefreshCw,
  Search,
  Share2,
  ShoppingCart,
  Ticket,
  Users,
  Wallet,
  X,
  CheckCircle2,
  Plus,
  UserPlus,
  AlertTriangle,
  UserMinus,
  ShoppingBag,
  Palette,
  LayoutDashboard,
  Smartphone,
  Code2,
  Globe2,
  ChartNoAxesCombined,
  Plane,
  CreditCard,
  Layers,
} from "lucide-react";

/* -------------------------------------------------
   DARK MODE STYLES
------------------------------------------------- */

function AnalyticsDarkModeStyles() {
  return (
    <style>{`
      .dark [data-analytics-dashboard] .bg-white {
        background-color: #2f3349 !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#fcfbfd\\],
      .dark [data-analytics-dashboard] .bg-\\[\\#faf9fc\\],
      .dark [data-analytics-dashboard] .bg-\\[\\#f8f7fa\\],
      .dark [data-analytics-dashboard] .bg-\\[\\#f5f4f8\\],
      .dark [data-analytics-dashboard] .bg-\\[\\#f1eff5\\],
      .dark [data-analytics-dashboard] .bg-\\[\\#f0eff5\\],
      .dark [data-analytics-dashboard] .bg-\\[\\#f1f1f3\\] {
        background-color: #383d53 !important;
      }

      .dark [data-analytics-dashboard] .text-\\[\\#5d596c\\],
      .dark [data-analytics-dashboard] .text-\\[\\#6f6b7d\\] {
        color: #e1def0 !important;
      }

      .dark [data-analytics-dashboard] .text-\\[\\#a5a3ae\\] {
        color: #aaa8bd !important;
      }

      .dark [data-analytics-dashboard] .border-\\[\\#ebe9f1\\],
      .dark [data-analytics-dashboard] .border-\\[\\#dbdade\\] {
        border-color: #484d64 !important;
      }

      .dark [data-analytics-dashboard] .divide-\\[\\#ebe9f1\\] > * + * {
        border-color: #484d64 !important;
      }

      .dark [data-analytics-dashboard] .border-t,
      .dark [data-analytics-dashboard] .border-b,
      .dark [data-analytics-dashboard] .border-y {
        border-color: #484d64;
      }

      .dark [data-analytics-dashboard] .hover\\:bg-\\[\\#f5f4f8\\]:hover,
      .dark [data-analytics-dashboard] .hover\\:bg-\\[\\#faf9fc\\]:hover,
      .dark [data-analytics-dashboard] .hover\\:bg-\\[\\#f1eff5\\]:hover {
        background-color: #41465e !important;
      }

      .dark [data-analytics-dashboard] input {
        background-color: #383d53 !important;
        border-color: #484d64 !important;
        color: #e1def0 !important;
      }

      .dark [data-analytics-dashboard] input::placeholder {
        color: #aaa8bd !important;
      }

      .dark [data-analytics-dashboard] [role="menu"],
      .dark [data-analytics-dashboard] [role="menu"] > *,
      .dark [data-analytics-dashboard] [role="dialog"] > div {
        background-color: #2f3349 !important;
        border-color: #484d64 !important;
        color: #e1def0 !important;
      }

      .dark [data-analytics-dashboard] [role="menuitem"] {
        color: #e1def0 !important;
      }

      .dark [data-analytics-dashboard] [role="menuitem"]:hover,
      .dark [data-analytics-dashboard] [role="menuitem"]:focus {
        background-color: #41465e !important;
      }

      .dark [data-analytics-dashboard] [data-slot="card"] {
        border-color: #484d64;
      }

      .dark [data-analytics-dashboard] .shadow-\\[0_2px_8px_rgba\\(47\\,43\\,61\\,0\\.07\\)\\] {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16) !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#e8f8ef\\] {
        background-color: rgba(40, 199, 111, 0.13) !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#fff0f0\\] {
        background-color: rgba(234, 84, 85, 0.13) !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#f1efff\\] {
        background-color: rgba(115, 103, 240, 0.16) !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#e7fbff\\] {
        background-color: rgba(0, 207, 232, 0.13) !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#fff3e8\\] {
        background-color: rgba(255, 159, 67, 0.13) !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#f1f1f2\\] {
        background-color: #383d53 !important;
      }

      .dark [data-analytics-dashboard] svg text {
        fill: #e1def0;
      }

      .dark [data-analytics-dashboard] svg line[stroke="#ebe9f2"] {
        stroke: #484d64 !important;
      }

      .dark [data-analytics-dashboard] .bg-\\[\\#f0eff5\\] {
        background-color: #484d64 !important;
      }

      /* Website Analytics - dark theme */
      .dark [data-analytics-dashboard] [data-website-analytics] {
        background: linear-gradient(
          135deg,
          #211b4b 0%,
          #292354 55%,
          #30275e 100%
        ) !important;
        border-color: #40386f !important;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.22) !important;
      }

      .dark [data-analytics-dashboard] [data-website-analytics] .website-title,
      .dark [data-analytics-dashboard] [data-website-analytics] .website-value {
        color: #ffffff !important;
      }

      .dark [data-analytics-dashboard] [data-website-analytics] .website-muted {
        color: rgba(255, 255, 255, 0.58) !important;
      }

      .dark [data-analytics-dashboard] [data-website-analytics] .website-label {
        color: rgba(255, 255, 255, 0.78) !important;
      }
    `}</style>
  );
}

const ANALYTICS_API = "/api/dashboard/analytics";

/* -------------------------------------------------
   DATA NORMALIZATION
------------------------------------------------- */

function normalizeAnalyticsData(raw) {
  const campaignStyles = {
    emails: { icon: "email", color: "#28c76f", background: "#e8f8ef" },
    opened: { icon: "opened", color: "#00cfe8", background: "#e7fbff" },
    clicked: { icon: "clicked", color: "#ff9f43", background: "#fff3e8" },
    subscribe: { icon: "subscribe", color: "#7367f0", background: "#f1efff" },
    complaints: { icon: "complaints", color: "#8592a3", background: "#f1f1f2" },
    unsubscribe: { icon: "unsubscribe", color: "#ea5455", background: "#fff0f0" },
  };

  const countryCodes = {
    "United States": "us",
    Brazil: "br",
    India: "in",
    Australia: "au",
    France: "fr",
    China: "cn",
  };

  const projectIconTypes = [
    "shopping",
    "design",
    "dashboard",
    "mobile",
    "code",
    "website",
    "social",
    "analytics",
    "travel",
    "finance",
  ];

  const projectColors = [
    ["#7367f0", "#f1efff"],
    ["#ff9f43", "#fff3e8"],
    ["#00cfe8", "#e7fbff"],
    ["#28c76f", "#e8f8ef"],
    ["#ea5455", "#fff0f0"],
  ];

  const safeArray = (value) => (Array.isArray(value) ? value : []);

  return {
    averageDailySales: {
      value: raw?.averageDailySales?.total || "$0",
      subtitle: raw?.averageDailySales?.subtitle || "Total Sales This Month",
      chart: safeArray(raw?.averageDailySales?.chart).map(Number),
    },

    salesOverview: {
      title: "Sales Overview",
      change: raw?.salesOverview?.growth || "0%",
      total: raw?.salesOverview?.total || "$0",
      order: {
        value: raw?.salesOverview?.orders?.percentage || "0%",
        count: raw?.salesOverview?.orders?.count || "0",
        progress:
          Number.parseFloat(raw?.salesOverview?.orders?.percentage || "0") || 0,
      },
      visits: {
        value: raw?.salesOverview?.visits?.percentage || "0%",
        count: raw?.salesOverview?.visits?.count || "0",
        progress:
          Number.parseFloat(raw?.salesOverview?.visits?.percentage || "0") || 0,
      },
    },

    earnings: {
      title: "Earning Reports",
      subtitle: "Weekly Earnings Overview",
      value: raw?.earningReports?.total || "$0",
      change: raw?.earningReports?.growth || "0%",
      description: raw?.earningReports?.description || "Compared to last week",
      chart: safeArray(raw?.earningReports?.chart).map((item) => ({
        day: item.day || "",
        value: Number(item.value) || 0,
      })),
      metrics: safeArray(raw?.earningReports?.summaries).map((item) => ({
        title: item.label || "",
        value: item.value || "$0",
        color: item.color || "#7367f0",
        change: item.change || "0%",
      })),
    },

    supportTracker: {
      title: "Support Tracker",
      subtitle: "Last 7 Days",
      tickets: raw?.supportTracker?.total || "0",
      completed: Number(raw?.supportTracker?.percentage) || 0,
      items: safeArray(raw?.supportTracker?.stats).map((item, index) => {
        const icons = ["plus", "open", "clock"];
        const backgrounds = ["#f1efff", "#e7fbff", "#fff3e8"];

        return {
          title: item.label || "",
          value: item.value || "0",
          color: item.color || "#7367f0",
          background: backgrounds[index] || "#f1f1f3",
          icon: icons[index] || "clock",
        };
      }),
    },

    countries: safeArray(raw?.countries).map((item) => ({
      flag: item.flag || "ًںŒچ",
      country: item.name || "",
      countryCode: countryCodes[item.name] || "",
      sales: item.value || "$0",
      change: String(item.growth || "0%").replace(/[+-]/g, ""),
      positive: Boolean(item.positive),
    })),

    totalEarning: {
      title: "Total Earning",
      percent: raw?.totalEarning?.percentage || "0%",
      change: raw?.totalEarning?.growth || "0%",
      chart: safeArray(raw?.totalEarning?.chart).map((item) => ({
        primary: Number(item.revenue) || 0,
        secondary: Number(item.sales) || 0,
      })),
      items: safeArray(raw?.totalEarning?.summaries).map((item, index) => ({
        title: item.label || "",
        subtitle: item.subtitle || "",
        change: item.value || "$0",
        color: item.color || "#7367f0",
        icon: index === 0 ? "revenue" : "sales",
      })),
    },

    campaignState: {
      title: "Monthly Campaign State",
      subtitle: raw?.campaignState?.visitors || "Social Visitors",
      items: safeArray(raw?.campaignState?.items).map((item) => ({
        title: item.label || "",
        value: item.value || "0",
        change: item.growth || "0%",
        positive: Boolean(item.positive),
        ...(campaignStyles[item.id] || {
          icon: "email",
          color: "#7367f0",
          background: "#f1efff",
        }),
      })),
    },

    sourceVisits: {
      title: "Source Visits",
      subtitle: raw?.sourceVisits?.visitors || "Visitors",
      items: safeArray(raw?.sourceVisits?.items).map((item) => ({
        title: item.label || "",
        subtitle: item.subtitle || "",
        value: item.value || "0",
        change: item.growth || "0%",
        positive: Boolean(item.positive),
        icon: item.id === "ads" ? "advt" : item.id || "other",
      })),
    },

    projects: safeArray(raw?.projects).map((project, index) => {
      const colors = projectColors[index % projectColors.length];

      return {
        ...project,
        category: project.type || "Project",
        icon: (project.name || "P").charAt(0),
        iconType: projectIconTypes[index % projectIconTypes.length],
        iconColor: colors[0],
        iconBackground: colors[1],
        team: safeArray(project.team),
        progress: Number(project.progress) || 0,
      };
    }),
  };
}

/* -------------------------------------------------
   HELPERS
------------------------------------------------- */

function downloadCSV(filename, rows) {
  if (!rows || rows.length === 0) return;

  const csv = rows
    .map((row) =>
      row
        .map((cell) => {
          const value = String(cell ?? "").replaceAll('"', '""');
          return `"${value}"`;
        })
        .join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${filename.toLowerCase().replaceAll(" ", "-")}.csv`;

  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function SparklineChart({ values, color = "#28c76f" }) {
  const safeValues =
    Array.isArray(values) && values.length > 0
      ? values
      : [0, 0, 0, 0, 0, 0, 0];

  const width = 300;
  const height = 88;
  const padding = 5;

  const minimum = Math.min(...safeValues);
  const maximum = Math.max(...safeValues);
  const range = maximum - minimum || 1;

  const points = safeValues.map((value, index) => {
    const x =
      padding +
      (index / Math.max(safeValues.length - 1, 1)) *
        (width - padding * 2);

    const y =
      height -
      padding -
      ((value - minimum) / range) * (height - padding * 2);

    return { x, y };
  });

  const line = points.map((point) => `${point.x},${point.y}`).join(" ");

  const area = [
    `M ${points[0].x} ${height}`,
    ...points.map((point) => `L ${point.x} ${point.y}`),
    `L ${points[points.length - 1].x} ${height}`,
    "Z",
  ].join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-[60px] w-full overflow-visible"
      preserveAspectRatio="none"
      role="img"
      aria-label="Sales trend chart"
    >
      <path d={area} fill={color} fillOpacity="0.10" />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* -------------------------------------------------
   SHARED UI
------------------------------------------------- */

function DashboardCard({
  children,
  className = "",
  contentClassName = "",
}) {
  return (
    <Card
      className={`min-w-0 rounded-[6px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.07)] ${className}`}
    >
      <CardContent
        className={`min-w-0 p-5 sm:p-6 ${contentClassName}`}
      >
        {children}
      </CardContent>
    </Card>
  );
}

function CardHeading({
  title,
  subtitle,
  menu,
  right,
  titleClassName = "text-[16px]",
  subtitleClassName = "text-[12px]",
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h3
          className={`${titleClassName} font-semibold leading-6 text-[#5d596c]`}
        >
          {title}
        </h3>

        {subtitle && (
          <p
            className={`mt-1 ${subtitleClassName} leading-5 text-[#a5a3ae]`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {right || menu}
    </div>
  );
}

function DashboardCardMenu({ title, rows, onRefresh, onDetails }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        type="button"
        aria-label={`More options for ${title}`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] text-[#a5a3ae] transition-colors hover:bg-[#f5f4f8] hover:text-[#5d596c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7367f0]/25"
      >
        <MoreVertical className="h-[18px] w-[18px]" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={5}
        className="z-[500] min-w-[175px] rounded-[5px] border border-[#ebe9f1] bg-white p-1 shadow-[0_5px_20px_rgba(47,43,61,0.12)]"
      >
        <DropdownMenuItem
          onSelect={onRefresh}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[13px] text-[#5d596c]"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </DropdownMenuItem>

        <DropdownMenuItem
          onSelect={() => downloadCSV(title, rows)}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[13px] text-[#5d596c]"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </DropdownMenuItem>

        <DropdownMenuItem
          onSelect={onDetails}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[13px] text-[#5d596c]"
        >
          <Eye className="h-4 w-4" />
          View details
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function StatusToast({ message, onClose }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-[700] flex max-w-[calc(100vw-32px)] items-center gap-3 rounded-[6px] border border-[#d9f0e2] bg-white px-4 py-3.5 text-[13px] text-[#28a76f] shadow-lg"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0" />
      <span>{message}</span>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onClose}
        aria-label="Close notification"
        className="h-7 w-7 text-[#a5a3ae]"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}

function DetailsDialog({ details, onClose }) {
  if (!details) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[650] flex items-center justify-center bg-[#29263d]/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[440px] rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
        <div className="flex items-center justify-between border-b border-[#ebe9f1] px-6 py-5">
          <h3 className="text-[17px] font-semibold text-[#5d596c]">
            {details.title}
          </h3>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close details"
            className="h-8 w-8 text-[#a5a3ae]"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="px-6 py-6">
          <p className="text-[14px] leading-7 text-[#6f6b7d]">
            {details.description}
          </p>
        </div>

        <div className="flex justify-end border-t border-[#ebe9f1] px-6 py-4">
          <Button
            type="button"
            onClick={onClose}
            className="h-9 rounded-[4px] bg-[#7367f0] px-5 text-[13px] text-white hover:bg-[#6257df]"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

function TrendBadge({ value, positive = true, className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-0.5 text-[11px] font-medium ${
        positive ? "text-[#28c76f]" : "text-[#ea5455]"
      } ${className}`}
    >
      {positive ? (
        <ArrowUpRight className="h-3.5 w-3.5" />
      ) : (
        <ArrowDownRight className="h-3.5 w-3.5" />
      )}
      {value}
    </span>
  );
}

/* -------------------------------------------------
   WEBSITE ANALYTICS
------------------------------------------------- */






function WebsiteAnalyticsCard() {
  const metrics = [
    { label: "Visitors", value: "48.2K", change: "+18.6%", color: "#7367f0" },
    { label: "Page Views", value: "126.8K", change: "+24.3%", color: "#00b8d9" },
    { label: "Conversion", value: "8.42%", change: "+12.8%", color: "#28c76f" },
  ];

  return (
    <>
      <style>{`
        @keyframes websiteGlobeFloat {
          0%, 100% { transform: translateY(0) rotateY(-12deg) rotateX(8deg); }
          50% { transform: translateY(-9px) rotateY(12deg) rotateX(-5deg); }
        }

        @keyframes websiteRingOne {
          from { transform: rotateX(68deg) rotateZ(0deg); }
          to { transform: rotateX(68deg) rotateZ(360deg); }
        }

        @keyframes websiteRingTwo {
          from { transform: rotateY(65deg) rotateZ(360deg); }
          to { transform: rotateY(65deg) rotateZ(0deg); }
        }

        @keyframes websiteGlow {
          0%, 100% { opacity: .45; transform: scale(.9); }
          50% { opacity: 1; transform: scale(1.12); }
        }

        @keyframes websiteShine {
          0% { transform: translateX(-150%) rotate(25deg); }
          100% { transform: translateX(250%) rotate(25deg); }
        }

        @keyframes websiteParticle {
          0%, 100% { transform: translateY(0); opacity: .35; }
          50% { transform: translateY(-12px); opacity: 1; }
        }

        [data-website-analytics] {
          background: #ffffff !important;
          border-color: #ebe9f1 !important;
          color: #5d596c !important;
          isolation: isolate;
        }

        [data-website-analytics] .website-globe {
          animation: websiteGlobeFloat 5s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        [data-website-analytics] .website-ring-one {
          animation: websiteRingOne 13s linear infinite;
        }

        [data-website-analytics] .website-ring-two {
          animation: websiteRingTwo 17s linear infinite;
        }

        [data-website-analytics] .website-glow {
          animation: websiteGlow 3s ease-in-out infinite;
        }

        [data-website-analytics] .website-shine {
          animation: websiteShine 6s ease-in-out infinite;
        }

        [data-website-analytics] .website-particle {
          animation: websiteParticle 3s ease-in-out infinite;
        }

        [data-website-analytics] .website-title {
          color: #5d596c;
        }

        [data-website-analytics] .website-muted {
          color: #a5a3ae;
        }

        [data-website-analytics] .website-divider {
          border-color: #ebe9f1;
        }

        [data-website-analytics] .website-live-badge {
          background: #faf9fc;
          border-color: #ebe9f1;
          color: #6f6b7d;
        }

        [data-website-analytics] .website-growth-badge {
          background: rgba(255,255,255,.94);
          border-color: #ebe9f1;
          color: #7367f0;
        }

        [data-website-analytics] .website-globe-halo {
          background: radial-gradient(circle, rgba(115,103,240,.13), transparent 70%);
        }

        .dark [data-website-analytics] {
          background: #25213f !important;
          border-color: #393253 !important;
          color: #e5e3eb !important;
        }

        .dark [data-website-analytics] .website-title {
          color: #f1eff7;
        }

        .dark [data-website-analytics] .website-muted {
          color: #aaa6bb;
        }

        .dark [data-website-analytics] .website-divider {
          border-color: #45405c;
        }

        .dark [data-website-analytics] .website-live-badge {
          background: #302b4b;
          border-color: #4b4567;
          color: #ddd9eb;
        }

        .dark [data-website-analytics] .website-growth-badge {
          background: #302b4b;
          border-color: #4b4567;
          color: #c4b5fd;
        }

        .dark [data-website-analytics] .website-globe-halo {
          background: radial-gradient(circle, rgba(129,140,248,.19), transparent 70%);
        }

        @media (prefers-reduced-motion: reduce) {
          [data-website-analytics] .website-globe,
          [data-website-analytics] .website-ring-one,
          [data-website-analytics] .website-ring-two,
          [data-website-analytics] .website-glow,
          [data-website-analytics] .website-shine,
          [data-website-analytics] .website-particle {
            animation: none !important;
          }
        }
      `}</style>

      <Card
        data-website-analytics
        className="relative h-full min-h-[205px] overflow-hidden rounded-[6px] border shadow-[0_2px_8px_rgba(47,43,61,0.07)]"
      >
        <CardContent className="relative flex h-full min-h-[205px] flex-col !p-0">
          <div className="relative z-10 flex flex-1 flex-col px-5 pb-4 pt-4">

            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="website-title text-[16px] font-semibold tracking-[-0.3px]">
                  Website Analytics
                </h3>
                <p className="website-muted mt-1 text-[11px]">
                  Digital performance overview
                </p>
              </div>

              <div className="website-live-badge flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#28c76f] shadow-[0_0_7px_rgba(40,199,111,0.7)]" />
                <span className="text-[10px] font-medium">Live Data</span>
              </div>
            </div>

            {/* Main content */}
            <div className="mt-1 grid flex-1 grid-cols-[minmax(0,1fr)_minmax(125px,160px)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_190px]">
              <div className="min-w-0">
                <p className="website-muted text-[11px] font-medium">
                  Total Website Traffic
                </p>

                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <h2 className="website-title text-[29px] font-semibold tracking-[-1.5px]">
                    48,294
                  </h2>
                  <span className="rounded-full bg-[#28c76f]/10 px-2 py-0.5 text-[10px] font-semibold text-[#28c76f]">
                    +18.6%
                  </span>
                </div>

                <p className="website-muted mt-1 max-w-[200px] text-[10px] leading-[1.6]">
                  Your website performance is growing this month.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <div className="h-[5px] w-[100px] overflow-hidden rounded-full bg-[#ebe9f1] dark:bg-[#45405c]">
                    <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-[#7367f0] to-[#00cfe8]" />
                  </div>
                  <span className="text-[9px] font-medium text-[#7367f0]">
                    76% target
                  </span>
                </div>
              </div>

              {/* 3D Globe */}
              <div className="relative flex h-[145px] items-center justify-center overflow-visible">
                <div className="website-globe-halo absolute h-[145px] w-[145px] rounded-full blur-xl" />

                <div
                  className="website-globe relative flex h-[115px] w-[115px] items-center justify-center"
                  style={{ perspective: "700px", transformStyle: "preserve-3d" }}
                >
                  <div className="website-glow absolute h-[95px] w-[95px] rounded-full bg-[#7367f0]/15 blur-xl" />

                  <div className="website-ring-one absolute h-[112px] w-[112px] rounded-full border border-[#7367f0]/50"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#00cfe8] shadow-[0_0_14px_#00cfe8]" />
                  </div>

                  <div className="website-ring-two absolute h-[105px] w-[105px] rounded-full border border-[#00cfe8]/50"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#7367f0] shadow-[0_0_14px_#7367f0]" />
                  </div>

                  <div className="absolute h-[84px] w-[84px] rounded-full border border-dashed border-[#7367f0]/35" />

                  <div
                    className="relative flex h-[67px] w-[67px] items-center justify-center overflow-hidden rounded-full border border-white/70 shadow-[0_0_30px_rgba(115,103,240,.3)]"
                    style={{
                      background: "radial-gradient(circle at 28% 22%, #ffffff 0%, #d6d0ff 12%, #a99aff 28%, #7367f0 60%, #4436a7 100%)",
                      boxShadow: "inset -12px -12px 24px rgba(35,20,105,.4), inset 7px 7px 17px rgba(255,255,255,.6), 0 0 30px rgba(115,103,240,.3)",
                    }}
                  >
                    <div className="website-shine absolute -left-1/2 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                    <svg
                      viewBox="0 0 48 48"
                      className="relative z-10 h-10 w-10 text-white drop-shadow-md"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <circle cx="24" cy="24" r="18" opacity=".85" />
                      <ellipse cx="24" cy="24" rx="8" ry="18" />
                      <path d="M7 18h34M7 30h34" />
                      <path d="M24 6v36" opacity=".5" />
                    </svg>
                  </div>

                  <span className="website-particle absolute -right-3 top-5 h-2 w-2 rounded-full bg-[#00cfe8] shadow-[0_0_10px_#00cfe8]" />
                  <span className="website-particle absolute -bottom-1 left-1 h-1.5 w-1.5 rounded-full bg-[#7367f0] shadow-[0_0_8px_#7367f0]" />
                  <span className="website-particle absolute -left-3 top-9 h-1.5 w-1.5 rounded-full bg-[#28c76f] shadow-[0_0_8px_#28c76f]" />
                </div>

                <div className="website-growth-badge absolute bottom-0 right-0 rounded-lg border px-2 py-1 shadow-sm backdrop-blur-sm">
                  <span className="text-[9px] font-semibold">
                    Website Growth
                  </span>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="website-divider mt-2 grid grid-cols-3 gap-2 border-t pt-2.5">
              {metrics.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: metric.color }}
                    />
                    <span className="website-muted truncate text-[9px] font-medium">
                      {metric.label}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-baseline gap-1">
                    <span className="website-title text-[13px] font-semibold">
                      {metric.value}
                    </span>
                    <span
                      className="text-[9px] font-medium"
                      style={{ color: metric.color }}
                    >
                      {metric.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </CardContent>
      </Card>
    </>
  );
}





/* -------------------------------------------------
   AVERAGE DAILY SALES
------------------------------------------------- */

function AverageDailySalesCard({ data, menu }) {
  const chartValues = Array.isArray(data.chart)
    ? data.chart
    : [35, 48, 42, 65, 52, 78, 68];

  const maxValue = Math.max(...chartValues, 1);

  return (
    <>
      <style>{`
        @keyframes salesCoinFloat {
          0%, 100% {
            transform: translateY(0) rotateY(-15deg);
          }
          50% {
            transform: translateY(-9px) rotateY(15deg);
          }
        }

        @keyframes salesCoinSpin {
          from {
            transform: rotateY(0deg);
          }
          to {
            transform: rotateY(360deg);
          }
        }

        @keyframes salesGlowPulse {
          0%, 100% {
            opacity: 0.45;
            transform: scale(0.9);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.1);
          }
        }

        .daily-sales-coin {
          animation: salesCoinFloat 4s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        .daily-sales-coin-inner {
          animation: salesCoinSpin 8s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        .daily-sales-glow {
          animation: salesGlowPulse 3s ease-in-out infinite;
        }

        .dark .daily-sales-card {
          background:
            radial-gradient(circle at 85% 30%, rgba(40,199,111,.13), transparent 38%),
            #2f3349 !important;
          border-color: #484d64 !important;
        }

        .dark .daily-sales-card .daily-sales-text {
          color: #e1def0 !important;
        }

        .dark .daily-sales-card .daily-sales-muted {
          color: #aaa8bd !important;
        }
      `}</style>

      <DashboardCard
        className="daily-sales-card h-full min-h-[205px] overflow-hidden"
        contentClassName="relative flex h-full min-h-[205px] flex-col !p-4 sm:!p-5"
      >
        <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[#28c76f]/[0.06] blur-3xl" />

        <div className="relative z-10 flex items-start justify-between">
          <div>
            <h3 className="daily-sales-text text-[15px] font-semibold text-[#5d596c]">
              Average Daily Sales
            </h3>
            <p className="daily-sales-muted mt-1 text-[11px] text-[#a5a3ae]">
              {data.subtitle || "Daily performance"}
            </p>
          </div>

          {menu}
        </div>

        <div className="relative z-10 mt-2 flex flex-1 items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="daily-sales-muted text-[10px] font-medium text-[#a5a3ae]">
              Average revenue
            </p>

            <p className="daily-sales-text mt-1 text-[27px] font-semibold tracking-[-1px] text-[#5d596c]">
              {data.value}
            </p>

            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#28c76f]/10 px-2 py-1">
              <ArrowUpRight className="h-3 w-3 text-[#28c76f]" />
              <span className="text-[10px] font-semibold text-[#28c76f]">
                Sales growth
              </span>
            </div>

            <p className="daily-sales-muted mt-2 text-[10px] text-[#a5a3ae]">
              Compared with previous period
            </p>
          </div>

          <div className="relative flex h-[112px] w-[120px] shrink-0 items-center justify-center">
            <div className="daily-sales-glow absolute h-[90px] w-[90px] rounded-full bg-[#28c76f]/15 blur-xl" />

            <div className="absolute h-[94px] w-[94px] rounded-full border border-dashed border-[#28c76f]/30" />

            <div
              className="daily-sales-coin relative flex h-[72px] w-[72px] items-center justify-center rounded-full border-[5px] border-[#8de8b3]"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #d8ffe6 0%, #65d995 30%, #28c76f 68%, #168b4b 100%)",
                boxShadow:
                  "inset -8px -8px 15px rgba(0,70,35,.28), inset 5px 5px 12px rgba(255,255,255,.55), 0 12px 25px rgba(40,199,111,.24)",
              }}
            >
              <div className="daily-sales-coin-inner flex h-[47px] w-[47px] items-center justify-center rounded-full border border-white/60">
                <span className="text-[26px] font-bold text-white drop-shadow-md">
                  $
                </span>
              </div>
            </div>

            <div className="absolute right-0 top-2 rounded-lg border border-[#d9f4e4] bg-white px-2 py-1 shadow-sm">
              <span className="text-[9px] font-semibold text-[#28c76f]">
                Revenue
              </span>
            </div>

            <div className="absolute bottom-1 left-0 h-3 w-3 rounded-full bg-[#28c76f] shadow-[0_0_12px_#28c76f]" />
          </div>
        </div>

        <div className="relative z-10 mt-2 border-t border-[#ebe9f1] pt-2">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="daily-sales-muted text-[10px] text-[#a5a3ae]">
              Weekly sales activity
            </span>
            <span className="text-[10px] font-semibold text-[#28c76f]">
              7 days
            </span>
          </div>

          <div className="flex h-[29px] items-end gap-1.5">
            {chartValues.map((value, index) => (
              <div
                key={index}
                className="flex flex-1 items-end"
                style={{ height: "100%" }}
              >
                <div
                  className="w-full rounded-t-[3px] transition-all duration-500"
                  style={{
                    height: `${Math.max(12, (value / maxValue) * 100)}%`,
                    background:
                      index === chartValues.length - 1
                        ? "linear-gradient(180deg,#65e89b,#28c76f)"
                        : "linear-gradient(180deg,#b5edcb,#72d99d)",
                    boxShadow:
                      index === chartValues.length - 1
                        ? "0 0 10px rgba(40,199,111,.2)"
                        : "none",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </DashboardCard>
    </>
  );
}
/* -------------------------------------------------
   SALES OVERVIEW
------------------------------------------------- */

function SalesOverviewCard({ data, menu }) {
  const orderProgress = Math.max(
    0,
    Math.min(100, Number(data.order.progress) || 0)
  );

  const visitsProgress = Math.max(
    0,
    Math.min(100, Number(data.visits.progress) || 0)
  );

  const totalProgress = orderProgress + visitsProgress || 1;
  const orderAngle = (orderProgress / totalProgress) * 360;

  return (
    <>
      <style>{`
        @keyframes overviewRingRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes overviewRingPulse {
          0%, 100% {
            filter: drop-shadow(0 0 3px rgba(115,103,240,.12));
          }
          50% {
            filter: drop-shadow(0 0 9px rgba(115,103,240,.4));
          }
        }

        @keyframes overviewDot {
          0%, 100% {
            transform: scale(.85);
            opacity: .6;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        .overview-ring {
          animation: overviewRingPulse 3s ease-in-out infinite;
        }

        .overview-ring-decoration {
          animation: overviewRingRotate 18s linear infinite;
        }

        .overview-dot {
          animation: overviewDot 2s ease-in-out infinite;
        }

        .dark .sales-overview-card {
          background:
            radial-gradient(circle at 80% 35%, rgba(115,103,240,.14), transparent 40%),
            #2f3349 !important;
          border-color: #484d64 !important;
        }

        .dark .sales-overview-card .overview-text {
          color: #e1def0 !important;
        }

        .dark .sales-overview-card .overview-muted {
          color: #aaa8bd !important;
        }

        .dark .sales-overview-card .overview-track {
          background: #484d64 !important;
        }
      `}</style>

      <DashboardCard
        className="sales-overview-card h-full min-h-[205px] overflow-hidden"
        contentClassName="relative flex h-full min-h-[205px] flex-col !p-4 sm:!p-5"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#7367f0]/[0.06] blur-3xl" />

        <div className="relative z-10 flex items-start justify-between gap-2">
          <div>
            <h3 className="overview-text text-[15px] font-semibold text-[#5d596c]">
              {data.title || "Sales Overview"}
            </h3>
            <p className="overview-muted mt-1 text-[11px] text-[#a5a3ae]">
              Orders & website visits
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {data.change && <TrendBadge value={data.change} />}
            {menu}
          </div>
        </div>

        <div className="relative z-10 mt-2 flex flex-1 items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="overview-muted text-[10px] text-[#a5a3ae]">
              Total performance
            </p>

            <p className="overview-text mt-1 text-[26px] font-semibold tracking-[-1px] text-[#5d596c]">
              {data.total}
            </p>

            <div className="mt-3 space-y-3">
              <div>
                <div className="mb-1 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#7367f0]" />
                    <span className="overview-muted text-[10px] text-[#a5a3ae]">
                      Orders
                    </span>
                  </div>

                  <span className="overview-text text-[11px] font-semibold text-[#5d596c]">
                    {data.order.value}
                  </span>
                </div>

                <div className="overview-track h-[5px] overflow-hidden rounded-full bg-[#f1eff5]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#a99aff] to-[#7367f0] transition-all duration-700"
                    style={{ width: `${orderProgress}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#00cfe8]" />
                    <span className="overview-muted text-[10px] text-[#a5a3ae]">
                      Visits
                    </span>
                  </div>

                  <span className="overview-text text-[11px] font-semibold text-[#5d596c]">
                    {data.visits.value}
                  </span>
                </div>

                <div className="overview-track h-[5px] overflow-hidden rounded-full bg-[#f1eff5]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#65e4f1] to-[#00cfe8] transition-all duration-700"
                    style={{ width: `${visitsProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex h-[120px] w-[115px] shrink-0 items-center justify-center">
            <div className="absolute h-[100px] w-[100px] rounded-full bg-[#7367f0]/10 blur-xl" />

            <div className="overview-ring-decoration absolute h-[108px] w-[108px] rounded-full border border-dashed border-[#7367f0]/30" />

            <svg
              viewBox="0 0 120 120"
              className="overview-ring relative h-[104px] w-[104px] overflow-visible"
            >
              <defs>
                <linearGradient
                  id="overviewOrderGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#b9adff" />
                  <stop offset="100%" stopColor="#7367f0" />
                </linearGradient>

                <linearGradient
                  id="overviewVisitGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#65e4f1" />
                  <stop offset="100%" stopColor="#00cfe8" />
                </linearGradient>
              </defs>

              <circle
                cx="60"
                cy="60"
                r="43"
                fill="none"
                stroke="#f1eff5"
                strokeWidth="11"
              />

              <circle
                cx="60"
                cy="60"
                r="43"
                fill="none"
                stroke="url(#overviewOrderGradient)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={`${(orderProgress / 100) * 270} 270`}
                transform="rotate(-90 60 60)"
              />

              <circle
                cx="60"
                cy="60"
                r="31"
                fill="none"
                stroke="#f1eff5"
                strokeWidth="7"
              />

              <circle
                cx="60"
                cy="60"
                r="31"
                fill="none"
                stroke="url(#overviewVisitGradient)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${(visitsProgress / 100) * 195} 195`}
                transform="rotate(-90 60 60)"
              />

              <circle
                cx="60"
                cy="60"
                r="4"
                fill="#7367f0"
                className="overview-dot"
              />
            </svg>

            <div className="absolute -right-1 top-1 rounded-lg border border-[#ebe9f1] bg-white px-2 py-1 shadow-sm">
              <span className="text-[9px] font-semibold text-[#7367f0]">
                Activity
              </span>
            </div>

            <div className="absolute -bottom-1 left-0 rounded-lg border border-[#ebe9f1] bg-white px-2 py-1 shadow-sm">
              <span className="text-[9px] font-semibold text-[#00bcd4]">
                Overview
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-2 flex items-center justify-between border-t border-[#ebe9f1] pt-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#7367f0]" />
            <span className="overview-muted text-[9px] text-[#a5a3ae]">
              Orders: {data.order.count}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#00cfe8]" />
            <span className="overview-muted text-[9px] text-[#a5a3ae]">
              Visits: {data.visits.count}
            </span>
          </div>
        </div>
      </DashboardCard>
    </>
  );
}

/* -------------------------------------------------
   EARNING REPORTS
------------------------------------------------- */

function EarningsBarChart({ data }) {
  const safeData = Array.isArray(data) ? data : [];
  const maximum = Math.max(
    1,
    ...safeData.map((item) => Number(item.value) || 0)
  );

  const highlightedIndex = safeData.reduce(
    (bestIndex, item, index, list) =>
      Number(item.value) > Number(list[bestIndex]?.value ?? -Infinity)
        ? index
        : bestIndex,
    0
  );

  return (
    <div className="flex h-[170px] items-end justify-between gap-3 sm:gap-4">
      {safeData.map((item, index) => {
        const isHighlighted = index === highlightedIndex;
        const barHeight = Math.max((item.value / maximum) * 100, 8);

        return (
          <div
            key={`${item.day}-${index}`}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex h-full w-full items-end justify-center">
              <div
                className={`w-full max-w-[23px] rounded-t-[5px] transition-all duration-500 ${
                  isHighlighted
                    ? "bg-[#7367f0] shadow-[0_3px_9px_rgba(115,103,240,0.2)]"
                    : "bg-[#7367f0]/20"
                }`}
                style={{ height: `${barHeight}%` }}
              />
            </div>
            <span
              className={`text-[12px] font-medium ${
                isHighlighted ? "text-[#7367f0]" : "text-[#a5a3ae]"
              }`}
            >
              {item.day}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function EarningsReportsCard({ data, menu }) {
  return (
    <DashboardCard className="h-full min-h-[380px]">
      <CardHeading
        title={data.title}
        subtitle={data.subtitle}
        titleClassName="text-[18px]"
        subtitleClassName="text-[13px]"
        menu={menu}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(240px,1.1fr)] md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-[34px] font-semibold tracking-[-0.9px] text-[#5d596c]">
              {data.value}
            </p>
            <span className="rounded-[5px] bg-[#e8f8ef] px-2.5 py-1.5 text-[12px] font-semibold text-[#28c76f]">
              {data.change}
            </span>
          </div>
          <p className="mt-3 max-w-[270px] text-[13px] leading-6 text-[#a5a3ae]">
            {data.description}
          </p>
        </div>

        <EarningsBarChart data={data.chart} />
      </div>

      <div className="mt-6 grid grid-cols-3 divide-x divide-[#ebe9f1] border-t border-[#ebe9f1] pt-5">
        {data.metrics.map((metric) => (
          <div
            key={metric.title}
            className="min-w-0 px-3 first:pl-0 last:pr-0 sm:px-4"
          >
            <div className="mb-2.5 flex items-center gap-2">
              <span
                className="h-3 w-3 shrink-0 rounded-[4px]"
                style={{ backgroundColor: metric.color }}
              />
              <span className="truncate text-[13px] font-medium text-[#6f6b7d]">
                {metric.title}
              </span>
            </div>
            <p className="text-[18px] font-semibold tracking-[-0.3px] text-[#5d596c] sm:text-[20px]">
              {metric.value}
            </p>
            <div
              className="mt-2.5 h-[4px] w-full rounded-full"
              style={{ backgroundColor: metric.color }}
            />
            <p className="mt-2 text-[11px] font-medium text-[#a5a3ae]">
              {metric.change}
            </p>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   SUPPORT TRACKER
------------------------------------------------- */


function SegmentedSupportGauge({ value }) {
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0));
  const totalSegments = 26;
  const filledSegments = Math.round((safeValue / 100) * totalSegments);
  const centerX = 120;
  const centerY = 116;
  const innerRadius = 77;
  const outerRadius = 96;
  const startAngle = 145;
  const sweepAngle = 250;

  const segments = Array.from({ length: totalSegments }, (_, index) => {
    const angle =
      (startAngle + (index / (totalSegments - 1)) * sweepAngle) *
      (Math.PI / 180);

    return {
      x1: centerX + Math.cos(angle) * innerRadius,
      y1: centerY + Math.sin(angle) * innerRadius,
      x2: centerX + Math.cos(angle) * outerRadius,
      y2: centerY + Math.sin(angle) * outerRadius,
      filled: index < filledSegments,
    };
  });

  return (
    <div className="w-full max-w-[260px]">
      <svg
        viewBox="0 0 240 190"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`${safeValue}% of support tasks completed`}
      >
        <defs>
          <linearGradient
            id="support-gauge-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="55%" stopColor="#8878f2" />
            <stop offset="100%" stopColor="#7367f0" />
          </linearGradient>
        </defs>

        {segments.map((segment, index) => (
          <line
            key={index}
            x1={segment.x1}
            y1={segment.y1}
            x2={segment.x2}
            y2={segment.y2}
            stroke={
              segment.filled
                ? "url(#support-gauge-gradient)"
                : undefined
            }
            strokeWidth="8"
            strokeLinecap="butt"
            className={`transition-colors duration-500 ${
              segment.filled
                ? ""
                : "stroke-[#ebe9f2] dark:stroke-[#55556f]"
            }`}
          />
        ))}

        <text
          x={centerX}
          y="119"
          textAnchor="middle"
          className="fill-[#5d596c] dark:fill-white"
          fontSize="37"
          fontWeight="600"
          letterSpacing="-1.2"
        >
          {safeValue}%
        </text>

        <text
          x={centerX}
          y="143"
          textAnchor="middle"
          className="fill-[#a5a3ae] dark:fill-[#c0bfd0]"
          fontSize="12"
          fontWeight="500"
        >
          Completed Task
        </text>
      </svg>
    </div>
  );
}

function SupportTrackerCard({ data, menu }) {
  return (
    <DashboardCard className="h-full min-h-[380px]">
      <CardHeading
        title={data.title}
        subtitle={data.subtitle}
        titleClassName="text-[18px]"
        subtitleClassName="text-[13px]"
        menu={menu}
      />

      <div className="grid min-h-[285px] grid-cols-1 items-center gap-5 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-6">
          <div>
            <p className="text-[34px] font-semibold tracking-[-0.8px] text-[#5d596c] dark:text-white">
              {data.tickets}
            </p>

            <p className="mt-1.5 text-[13px] text-[#a5a3ae] dark:text-[#b9b8ca]">
              Total Tickets
            </p>
          </div>

          <div className="space-y-5">
            {data.items.map((item) => {
              const ItemIcon =
                item.icon === "plus"
                  ? Plus
                  : item.icon === "open"
                    ? Ticket
                    : Clock3;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] transition-all duration-300 hover:scale-105 dark:!bg-[color-mix(in_srgb,var(--support-item-color)_22%,#303044)] dark:!text-[color-mix(in_srgb,var(--support-item-color)_78%,white)]"
                    style={{
                      backgroundColor: item.background,
                      color: item.color,
                      "--support-item-color": item.color,
                    }}
                  >
                    <ItemIcon className="h-[19px] w-[19px]" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-[#5d596c] dark:text-[#f1f0fa]">
                      {item.title}
                    </p>

                    <p className="mt-1 text-[12px] text-[#a5a3ae] dark:text-[#b9b8ca]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex min-w-0 items-center justify-center sm:pl-2">
          <SegmentedSupportGauge value={data.completed} />
        </div>
      </div>
    </DashboardCard>
  );
}


/* -------------------------------------------------
   SALES BY COUNTRIES
------------------------------------------------- */

function SalesByCountriesCard({ data, menu }) {
  return (
    <DashboardCard className="h-full min-h-[365px]">
      <CardHeading
        title="Sales by Countries"
        subtitle="Monthly Sales Overview"
        titleClassName="text-[18px]"
        subtitleClassName="text-[13px]"
        menu={menu}
      />

      <div className="space-y-[17px]">
        {data.map((country) => (
          <div
            key={country.country}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <Avatar className="h-10 w-10 shrink-0 border border-[#ebe9f1] bg-[#f8f7fa] shadow-sm">
                {country.countryCode ? (
                  <AvatarImage
                    src={`https://flagcdn.com/w80/${country.countryCode}.png`}
                    alt={`${country.country} flag`}
                    className="object-cover"
                  />
                ) : null}
                <AvatarFallback className="bg-[#f8f7fa] text-[21px]">
                  {country.flag}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <p className="text-[14px] font-semibold tracking-[-0.2px] text-[#5d596c]">
                  {country.sales}
                </p>
                <p className="mt-0.5 truncate text-[12px] text-[#a5a3ae]">
                  {country.country}
                </p>
              </div>
            </div>

            <TrendBadge
              value={country.change}
              positive={country.positive}
              className="text-[12px]"
            />
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   TOTAL EARNING
------------------------------------------------- */

function TotalEarningCard({ data, menu }) {
  return (
    <DashboardCard className="h-full min-h-[365px]">
      <CardHeading
        title={data.title}
        titleClassName="text-[18px]"
        menu={menu}
      />

      <div className="flex items-center gap-3">
        <p className="text-[34px] font-semibold tracking-[-0.8px] text-foreground">
          {data.percent}
        </p>
        <TrendBadge value={data.change} className="text-[12px]" />
      </div>

      <div className="mt-5 flex h-[112px] items-end justify-between gap-2.5">
        {data.chart.map((item, index) => (
          <div
            key={index}
            className="flex h-full flex-1 items-end justify-center gap-[6px]"
          >
            <div
              className="w-[8px] max-w-[11px] rounded-t-full bg-[#7367f0] transition-all duration-300"
              style={{ height: `${item.primary}%` }}
            />
            <div
              className="w-[8px] max-w-[11px] rounded-t-full bg-[#a5a3ae] transition-all duration-300"
              style={{ height: `${item.secondary}%` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-5 border-t border-border pt-5">
        {data.items.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px] border border-black/5 shadow-sm dark:border-white/10"
                style={{
                  color: item.color,
                  backgroundColor:
                    item.icon === "revenue"
                      ? "color-mix(in srgb, #7367f0 16%, var(--card))"
                      : "color-mix(in srgb, #a5a3ae 18%, var(--card))",
                }}
              >
                {item.icon === "revenue" ? (
                  <Wallet className="h-[19px] w-[19px]" />
                ) : (
                  <CircleDollarSign className="h-[19px] w-[19px]" />
                )}
              </span>

              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
            </div>

            <span className="shrink-0 text-[12px] font-semibold text-[#28c76f]">
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
/* -------------------------------------------------
   MONTHLY CAMPAIGN STATE
------------------------------------------------- */

function CampaignIcon({ type }) {
  const Icon =
    type === "email"
      ? Mail
      : type === "opened"
        ? Eye
        : type === "clicked"
          ? MousePointerClick
          : type === "subscribe"
            ? UserPlus
            : type === "complaints"
              ? AlertTriangle
              : UserMinus;

  return <Icon className="h-4 w-4" />;
}

function MonthlyCampaignCard({ data, menu }) {
  return (
    <DashboardCard className="h-full min-h-[365px]">
      <CardHeading
        title={data.title}
        subtitle={data.subtitle}
        titleClassName="text-[18px]"
        subtitleClassName="text-[13px]"
        menu={menu}
      />

      <div className="space-y-[15px]">
        {data.items.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px] border border-black/5 shadow-sm dark:border-white/10"
                style={{
                  color: item.color,
                  backgroundColor: `color-mix(in srgb, ${item.color} 16%, var(--card))`,
                }}
              >
                <CampaignIcon type={item.icon} />
              </span>

              <span className="truncate text-[13px] font-medium text-foreground">
                {item.title}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="text-[12px] font-semibold text-foreground">
                {item.value}
              </span>

              <TrendBadge
                value={item.change}
                positive={item.positive}
                className="text-[12px]"
              />
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   SOURCE VISITS
------------------------------------------------- */

function SourceIcon({ type }) {
  const Icon =
    type === "direct"
      ? MousePointerClick
      : type === "social"
        ? Users
        : type === "email"
          ? Mail
          : type === "referrals"
            ? Share2
            : type === "advt"
              ? Megaphone
              : Globe;

  return <Icon className="h-4 w-4" />;
}

function SourceVisitsCard({ data, menu }) {
  return (
    <DashboardCard
      className="h-full min-h-[430px]"
      contentClassName="flex h-full min-h-[430px] flex-col"
    >
      <CardHeading
        title={data.title}
        subtitle={data.subtitle}
        titleClassName="text-[18px]"
        subtitleClassName="text-[13px]"
        menu={menu}
      />

      <div className="flex flex-1 flex-col justify-between gap-3">
        {data.items.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px] bg-[#f1f1f3]"
                style={{ color: item.color || "#7367f0" }}
              >
                <SourceIcon type={item.icon} />
              </span>

              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#5d596c]">
                  {item.title}
                </p>
                <p className="mt-1 truncate text-[12px] text-[#a5a3ae]">
                  {item.subtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1.5">
              <span className="text-[13px] font-semibold text-[#5d596c]">
                {item.value}
              </span>
              <span
                className={`rounded-[4px] px-2 py-1 text-[11px] font-semibold ${
                  item.positive
                    ? "bg-[#e8f8ef] text-[#28c76f]"
                    : "bg-[#fff0f0] text-[#ea5455]"
                }`}
              >
                {item.positive ? "+" : "-"}
                {String(item.change).replace(/[+-]/g, "")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   PROJECT LIST
------------------------------------------------- */

function ProjectLogo({ type, color, background }) {
  const iconMap = {
    shopping: ShoppingBag,
    design: Palette,
    dashboard: LayoutDashboard,
    mobile: Smartphone,
    code: Code2,
    website: Globe2,
    social: Users,
    analytics: ChartNoAxesCombined,
    travel: Plane,
    finance: CreditCard,
  };

  const Icon = iconMap[type] || Layers;

  return (
    <span
      className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[9px] border border-border shadow-sm"
      style={{
        backgroundColor: `color-mix(in srgb, ${background} 75%, var(--card))`,
        color,
      }}
    >
      <span
        className="absolute -right-2 -top-2 h-7 w-7 rounded-full opacity-40"
        style={{ backgroundColor: color }}
      />
      <Icon className="relative z-10 h-[18px] w-[18px] stroke-[2.1]" />
    </span>
  );
}

function ProjectAvatarGroup({ team }) {
  return (
    <div className="flex items-center -space-x-2">
      {team.slice(0, 3).map((member, index) => (
        <Avatar
          key={`${member.name}-${index}`}
          className="h-[27px] w-[27px] border-2 border-card"
          title={member.name}
        >
          <AvatarImage src={member.avatar} alt={member.name} />
          <AvatarFallback className="bg-[#7367f0]/15 text-[9px] text-[#958bff]">
            {(member.name || "?").slice(0, 1)}
          </AvatarFallback>
        </Avatar>
      ))}

      {team.length > 3 && (
        <span className="ml-1 flex h-[25px] w-[25px] items-center justify-center rounded-full border-2 border-card bg-[#7367f0]/15 text-[9px] font-semibold text-[#958bff]">
          +{team.length - 3}
        </span>
      )}
    </div>
  );
}

function ProjectListCard({ data, menu, onNotify }) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProjects, setSelectedProjects] = useState([]);

  const pageSize = 5;

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return data;

    return data.filter((project) =>
      [project.name, project.category, project.leader]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [data, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const visibleProjects = filteredProjects.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const visibleIds = visibleProjects.map((project) => project.id);

  const allVisibleSelected =
    visibleIds.length > 0 &&
    visibleIds.every((id) => selectedProjects.includes(id));

  const toggleProject = (id, checked) => {
    setSelectedProjects((current) => {
      if (checked) {
        return current.includes(id) ? current : [...current, id];
      }
      return current.filter((projectId) => projectId !== id);
    });
  };

  const toggleAllVisible = (checked) => {
    setSelectedProjects((current) => {
      if (checked) {
        return Array.from(new Set([...current, ...visibleIds]));
      }
      return current.filter((id) => !visibleIds.includes(id));
    });
  };

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const showProjectDetails = (project) => {
    onNotify(`${project.name} selected.`);
  };

  return (
    <DashboardCard
      className="h-full min-h-[430px]"
      contentClassName="p-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3 pt-4 sm:px-6 sm:pt-5">
        <div>
          <h3 className="text-[18px] font-semibold leading-6 text-foreground">
            Project List
          </h3>
          <p className="mt-1 text-[12px] text-muted-foreground">
            Latest project activity
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-[190px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search Projects"
              aria-label="Search projects"
              className="h-[36px] rounded-[4px] border-border bg-background pl-9 text-[12px] text-foreground placeholder:text-muted-foreground focus-visible:ring-[#7367f0]/30"
            />
          </div>
          {menu}
        </div>
      </div>

      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="min-w-[720px]">
          <div className="grid grid-cols-[36px_minmax(185px,1.5fr)_minmax(85px,.75fr)_112px_minmax(100px,.8fr)_36px] items-center border-y border-border bg-muted/40 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3px] text-muted-foreground sm:px-5">
            <div>
              <Checkbox
                checked={allVisibleSelected}
                onCheckedChange={(checked) =>
                  toggleAllVisible(Boolean(checked))
                }
                aria-label="Select all projects on this page"
              />
            </div>
            <span>Project</span>
            <span>Leader</span>
            <span>Team</span>
            <span>Progress</span>
            <span className="text-center">Actions</span>
          </div>

          {visibleProjects.length > 0 ? (
            visibleProjects.map((project) => (
              <div
                key={project.id}
                className="grid grid-cols-[36px_minmax(185px,1.5fr)_minmax(85px,.75fr)_112px_minmax(100px,.8fr)_36px] items-center border-b border-border px-4 py-[9px] transition-colors hover:bg-muted/40 sm:px-5"
              >
                <div>
                  <Checkbox
                    checked={selectedProjects.includes(project.id)}
                    onCheckedChange={(checked) =>
                      toggleProject(project.id, Boolean(checked))
                    }
                    aria-label={`Select ${project.name}`}
                  />
                </div>

                <div className="flex min-w-0 items-center gap-2.5">
                  <ProjectLogo
                    type={project.iconType}
                    color={project.iconColor}
                    background={project.iconBackground}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-foreground">
                      {project.name}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      {project.category}
                    </p>
                  </div>
                </div>

                <span className="truncate text-[12px] font-medium text-foreground/80">
                  {project.leader}
                </span>

                <ProjectAvatarGroup team={project.team} />

                <div className="flex items-center gap-2 pr-2">
                  <div className="h-[5px] min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-[#7367f0]"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="w-[34px] shrink-0 text-right text-[11px] font-medium text-muted-foreground">
                    {project.progress}%
                  </span>
                </div>

                <div className="flex justify-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      type="button"
                      aria-label={`Actions for ${project.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-[5px] text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align="end"
                      className="z-[500] min-w-[155px] rounded-[5px] border border-border bg-popover p-1 text-popover-foreground shadow-lg"
                    >
                      <DropdownMenuItem
                        onSelect={() => showProjectDetails(project)}
                        className="flex h-9 cursor-pointer items-center gap-2 text-[12px]"
                      >
                        <Eye className="h-4 w-4" />
                        View project
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onSelect={() =>
                          downloadCSV(project.name, [
                            ["Project", "Category", "Leader", "Progress"],
                            [
                              project.name,
                              project.category,
                              project.leader,
                              `${project.progress}%`,
                            ],
                          ])
                        }
                        className="flex h-9 cursor-pointer items-center gap-2 text-[12px]"
                      >
                        <Download className="h-4 w-4" />
                        Export details
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))
          ) : (
            <div className="flex min-h-[150px] items-center justify-center px-5 text-[13px] text-muted-foreground">
              No projects found.
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
        <p className="text-[11px] text-muted-foreground">
          Showing{" "}
          {filteredProjects.length === 0
            ? 0
            : (safePage - 1) * pageSize + 1}
          {" to "}
          {Math.min(safePage * pageSize, filteredProjects.length)} of{" "}
          {filteredProjects.length} entries
          {selectedProjects.length > 0 && (
            <span className="ml-2 font-medium text-[#958bff]">
              ({selectedProjects.length} selected)
            </span>
          )}
        </p>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={safePage === 1}
            onClick={() => setCurrentPage(1)}
            aria-label="First page"
            className="h-7 w-7 rounded-[4px] text-muted-foreground"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <ChevronLeft className="-ml-2 h-3.5 w-3.5" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={safePage === 1}
            onClick={() =>
              setCurrentPage((page) => Math.max(1, page - 1))
            }
            aria-label="Previous page"
            className="h-7 w-7 rounded-[4px] text-muted-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (
            <Button
              key={page}
              type="button"
              variant={safePage === page ? "default" : "ghost"}
              onClick={() => setCurrentPage(page)}
              className={`h-7 min-w-7 rounded-[4px] px-2 text-[11px] ${
                safePage === page
                  ? "bg-[#7367f0] text-white hover:bg-[#6257df]"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {page}
            </Button>
          ))}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={safePage === totalPages}
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1)
              )
            }
            aria-label="Next page"
            className="h-7 w-7 rounded-[4px] text-muted-foreground"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage(totalPages)}
            aria-label="Last page"
            className="h-7 w-7 rounded-[4px] text-muted-foreground"
          >
            <ChevronRight className="h-3.5 w-3.5" />
            <ChevronRight className="-ml-2 h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   MAIN ANALYTICS DASHBOARD
------------------------------------------------- */

export default function AnalyticsDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [details, setDetails] = useState(null);

  const loadDashboard = useCallback(
    async (showMessage = false, signal = undefined) => {
      let lastError = null;

      setLoading(true);
      setError("");

      try {
        for (let attempt = 0; attempt < 3; attempt += 1) {
          if (signal?.aborted) return;

          try {
            const response = await fetch(ANALYTICS_API, {
              cache: "no-store",
              ...(signal ? { signal } : {}),
            });

            if (!response.ok) {
              throw new Error(
                `Unable to load analytics dashboard data (${response.status}).`
              );
            }

            const result = await response.json();
            const normalizedData = normalizeAnalyticsData(result);

            if (signal?.aborted) return;

            setData(normalizedData);
            setError("");

            if (showMessage) {
              setToast("Dashboard data refreshed successfully.");
            }

            return;
          } catch (requestError) {
            if (
              signal?.aborted ||
              requestError.name === "AbortError"
            ) {
              return;
            }

            lastError = requestError;

            if (attempt < 2) {
              const delay = attempt === 0 ? 500 : 1000;
              await new Promise((resolve) =>
                window.setTimeout(resolve, delay)
              );
            }
          }
        }

        if (!signal?.aborted) {
          setError(
            lastError?.message ||
              "Something went wrong while loading dashboard data."
          );

          if (showMessage) {
            setToast("Unable to refresh dashboard data.");
          }
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    loadDashboard(false, controller.signal);

    return () => controller.abort();
  }, [loadDashboard]);

  const refreshMenu = () => loadDashboard(true);

  const showDetails = (title, description) => {
    setDetails({ title, description });
  };

  const cardMenu = (title, rows, description) => (
    <DashboardCardMenu
      title={title}
      rows={rows}
      onRefresh={refreshMenu}
      onDetails={() => showDetails(title, description)}
    />
  );

  const notify = (message) => setToast(message);

  if (!data && loading) {
    return (
      <DashboardLayout>
        <AnalyticsDarkModeStyles />

       <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="xl:col-span-2">
            <WebsiteAnalyticsCard />
          </div>

          <div className="flex min-h-[215px] items-center justify-center rounded-[6px] border border-[#ebe9f1] bg-white xl:col-span-2">
            <div className="text-center">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-[#7367f0]/20 border-t-[#7367f0]" />
              <p className="mt-4 text-[13px] text-[#a5a3ae]">
                Loading analytics data...
              </p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!data && error) {
    return (
      <DashboardLayout>
        <AnalyticsDarkModeStyles />

        <div
          data-analytics-dashboard="true"
          className="grid grid-cols-1 gap-5 xl:grid-cols-4"
        >
          <div className="xl:col-span-2">
            <WebsiteAnalyticsCard />
          </div>

          <div className="flex min-h-[215px] flex-col items-center justify-center rounded-[6px] border border-[#ebe9f1] bg-white p-6 text-center xl:col-span-2">
            <p className="text-[14px] font-semibold text-[#ea5455]">
              Unable to load dashboard
            </p>
            <p className="mt-2 text-[13px] text-[#6f6b7d]">
              {error}
            </p>
            <Button
              type="button"
              onClick={() => loadDashboard()}
              className="mt-4 bg-[#7367f0] text-white hover:bg-[#6257df]"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Try again
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!data) return null;

  return (
    <DashboardLayout>
      <AnalyticsDarkModeStyles />

      <div
        data-analytics-dashboard="true"
        className="space-y-5"
      >
        {/* TOP ROW */}
        <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-4">
          <div className="min-w-0 xl:col-span-2">
            <WebsiteAnalyticsCard />
          </div>

          <div className="min-w-0">
            <AverageDailySalesCard
              data={data.averageDailySales}
              menu={cardMenu(
                "Average Daily Sales",
                [
                  ["Metric", "Value"],
                  [
                    "Average Daily Sales",
                    data.averageDailySales.value,
                  ],
                  [
                    "Description",
                    data.averageDailySales.subtitle,
                  ],
                ],
                "Average daily sales trend and performance."
              )}
            />
          </div>

          <div className="min-w-0">
            <SalesOverviewCard
              data={data.salesOverview}
              menu={cardMenu(
                "Sales Overview",
                [
                  ["Metric", "Value", "Count"],
                  [
                    "Order",
                    data.salesOverview.order.value,
                    data.salesOverview.order.count,
                  ],
                  [
                    "Visits",
                    data.salesOverview.visits.value,
                    data.salesOverview.visits.count,
                  ],
                ],
                "Overview of current order and website visit performance."
              )}
            />
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <EarningsReportsCard
            data={data.earnings}
            menu={cardMenu(
              "Earning Reports",
              [
                ["Metric", "Value", "Change"],
                ...data.earnings.metrics.map((item) => [
                  item.title,
                  item.value,
                  item.change,
                ]),
              ],
              "Weekly earning, profit and expense overview."
            )}
          />

          <SupportTrackerCard
            data={data.supportTracker}
            menu={cardMenu(
              "Support Tracker",
              [
                ["Metric", "Value"],
                ["Total Tickets", data.supportTracker.tickets],
                [
                  "Completed",
                  `${data.supportTracker.completed}%`,
                ],
                ...data.supportTracker.items.map((item) => [
                  item.title,
                  item.value,
                ]),
              ],
              "Support ticket volume, completion rate and response time."
            )}
          />
        </div>

        {/* THIRD ROW */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
          <SalesByCountriesCard
            data={data.countries}
            menu={cardMenu(
              "Sales by Countries",
              [
                ["Country", "Sales", "Change"],
                ...data.countries.map((country) => [
                  country.country,
                  country.sales,
                  country.change,
                ]),
              ],
              "Monthly sales distribution by country."
            )}
          />

          <TotalEarningCard
            data={data.totalEarning}
            menu={cardMenu(
              "Total Earning",
              [
                ["Metric", "Value"],
                ["Total Earning", data.totalEarning.percent],
                ...data.totalEarning.items.map((item) => [
                  item.title,
                  item.change,
                ]),
              ],
              "Total earning performance and revenue breakdown."
            )}
          />

          <MonthlyCampaignCard
            data={data.campaignState}
            menu={cardMenu(
              "Monthly Campaign State",
              [
                ["Campaign", "Value", "Change"],
                ...data.campaignState.items.map((item) => [
                  item.title,
                  item.value,
                  item.change,
                ]),
              ],
              "Monthly campaign activity and social visitor statistics."
            )}
          />
        </div>

        {/* FOURTH ROW */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(260px,0.9fr)_minmax(0,2.1fr)]">
          <SourceVisitsCard
            data={data.sourceVisits}
            menu={cardMenu(
              "Source Visits",
              [
                ["Source", "Visitors", "Change"],
                ...data.sourceVisits.items.map((item) => [
                  item.title,
                  item.value,
                  item.change,
                ]),
              ],
              "Website visitor sources and referral performance."
            )}
          />

          <ProjectListCard
            data={data.projects}
            menu={cardMenu(
              "Project List",
              [
                ["Project", "Category", "Leader", "Progress"],
                ...data.projects.map((project) => [
                  project.name,
                  project.category,
                  project.leader,
                  `${project.progress}%`,
                ]),
              ],
              "Project members, assigned leaders and completion progress."
            )}
            onNotify={notify}
          />
        </div>
      </div>

      <StatusToast
        message={toast}
        onClose={() => setToast("")}
      />

      <DetailsDialog
        details={details}
        onClose={() => setDetails(null)}
      />
    </DashboardLayout>
  );
}
