"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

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
   LOCAL WEBSITE ANALYTICS SLIDES
   Independent from API
------------------------------------------------- */

const WEBSITE_ANALYTICS_SLIDES = [
  {
    title: "Website Analytics",
    subtitle: "Total 28.5% Conversion Rate",
    label: "Traffic",
    image: "/analytics/graphic-illustration-1.png",
    metrics: [
      { label: "Sessions", value: "28%" },
      { label: "Leads", value: "1.2k" },
      { label: "Page Views", value: "3.1k" },
      { label: "Conversions", value: "12%" },
    ],
  },
  {
    title: "Website Analytics",
    subtitle: "Spending Overview",
    label: "Spending",
    image: "/analytics/graphic-illustration-2.png",
    metrics: [
      { label: "Spend", value: "12h" },
      { label: "Order", value: "127" },
      { label: "Order Size", value: "18" },
      { label: "Items", value: "2.3k" },
    ],
  },
  {
    title: "Website Analytics",
    subtitle: "Revenue Sources",
    label: "Revenue Sources",
    image: "/analytics/graphic-illustration-3.png",
    metrics: [
      { label: "Direct", value: "268" },
      { label: "Organic", value: "890" },
      { label: "Referral", value: "62" },
      { label: "Campaign", value: "1.2k" },
    ],
  },
];

const ANALYTICS_API = "/api/dashboard/analytics";

/* -------------------------------------------------
   DATA NORMALIZATION
------------------------------------------------- */

function normalizeAnalyticsData(raw) {
  const campaignStyles = {
    emails: {
      icon: "email",
      color: "#28c76f",
      background: "#e8f8ef",
    },
    opened: {
      icon: "opened",
      color: "#00cfe8",
      background: "#e7fbff",
    },
    clicked: {
      icon: "clicked",
      color: "#ff9f43",
      background: "#fff3e8",
    },
    subscribe: {
      icon: "subscribe",
      color: "#7367f0",
      background: "#f1efff",
    },
    complaints: {
      icon: "complaints",
      color: "#8592a3",
      background: "#f1f1f2",
    },
    unsubscribe: {
      icon: "unsubscribe",
      color: "#ea5455",
      background: "#fff0f0",
    },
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
      subtitle:
        raw?.averageDailySales?.subtitle || "Total Sales This Month",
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
          Number.parseFloat(
            raw?.salesOverview?.orders?.percentage || "0"
          ) || 0,
      },

      visits: {
        value: raw?.salesOverview?.visits?.percentage || "0%",
        count: raw?.salesOverview?.visits?.count || "0",
        progress:
          Number.parseFloat(
            raw?.salesOverview?.visits?.percentage || "0"
          ) || 0,
      },
    },

    earnings: {
      title: "Earning Reports",
      subtitle: "Weekly Earnings Overview",
      value: raw?.earningReports?.total || "$0",
      change: raw?.earningReports?.growth || "0%",
      description:
        raw?.earningReports?.description || "Compared to last week",

      chart: safeArray(raw?.earningReports?.chart).map((item) => ({
        day: item.day || "",
        value: Number(item.value) || 0,
      })),

      metrics: safeArray(raw?.earningReports?.summaries).map(
        (item) => ({
          title: item.label || "",
          value: item.value || "$0",
          color: item.color || "#7367f0",
          change: item.change || "0%",
        })
      ),
    },

    supportTracker: {
      title: "Support Tracker",
      subtitle: "Last 7 Days",
      tickets: raw?.supportTracker?.total || "0",
      completed: Number(raw?.supportTracker?.percentage) || 0,

      items: safeArray(raw?.supportTracker?.stats).map(
        (item, index) => {
          const icons = ["plus", "open", "clock"];
          const backgrounds = [
            "#f1efff",
            "#e7fbff",
            "#fff3e8",
          ];

          return {
            title: item.label || "",
            value: item.value || "0",
            color: item.color || "#7367f0",
            background: backgrounds[index] || "#f1f1f3",
            icon: icons[index] || "clock",
          };
        }
      ),
    },

    countries: safeArray(raw?.countries).map((item) => ({
      flag: item.flag || "🌍",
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

      items: safeArray(raw?.totalEarning?.summaries).map(
        (item, index) => ({
          title: item.label || "",
          subtitle: item.subtitle || "",
          change: item.value || "$0",
          color: item.color || "#7367f0",
          icon: index === 0 ? "revenue" : "sales",
        })
      ),
    },

    campaignState: {
      title: "Monthly Campaign State",
      subtitle:
        raw?.campaignState?.visitors || "Social Visitors",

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
      ((value - minimum) / range) *
        (height - padding * 2);

    return { x, y };
  });

  const line = points
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const area = [
    `M ${points[0].x} ${height}`,
    ...points.map((point) => `L ${point.x} ${point.y}`),
    `L ${points[points.length - 1].x} ${height}`,
    "Z",
  ].join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-[88px] w-full overflow-visible"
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
      <CardContent className={`min-w-0 p-5 sm:p-6 ${contentClassName}`}>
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
    <div className="mb-5 flex items-start justify-between gap-3">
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

function DashboardCardMenu({
  title,
  rows,
  onRefresh,
  onDetails,
}) {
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
   WEBSITE ANALYTICS SLIDER
------------------------------------------------- */

function WebsiteAnalyticsCard() {
  const slides = WEBSITE_ANALYTICS_SLIDES;
  const slideCount = slides.length;

  const [activeIndex, setActiveIndex] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const dragStart = useRef(null);

  const renderedSlides =
    slideCount > 1
      ? [slides[slideCount - 1], ...slides, slides[0]]
      : slides;

  // Preload all local slide images immediately.
  useEffect(() => {
    slides.forEach((slide) => {
      if (!slide.image) return;

      const image = new window.Image();
      image.decoding = "async";
      image.src = slide.image;
    });
  }, []);

  useEffect(() => {
    if (slideCount < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => current + 1);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [slideCount]);

  const snapWithoutAnimation = (nextIndex) => {
    setTransitionEnabled(false);
    setActiveIndex(nextIndex);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });
  };

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;

    if (activeIndex === slideCount + 1) {
      snapWithoutAnimation(1);
      return;
    }

    if (activeIndex === 0) {
      snapWithoutAnimation(slideCount);
    }
  };

  const goToPrevious = () => {
    if (slideCount < 2) return;
    setActiveIndex((current) => current - 1);
  };

  const goToNext = () => {
    if (slideCount < 2) return;
    setActiveIndex((current) => current + 1);
  };

  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;

    dragStart.current = event.clientX;

    if (event.currentTarget.setPointerCapture) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerUp = (event) => {
    if (dragStart.current === null) return;

    const difference = event.clientX - dragStart.current;
    dragStart.current = null;

    if (Math.abs(difference) < 40) return;

    if (difference < 0) {
      goToNext();
    } else {
      goToPrevious();
    }
  };

  if (slideCount === 0) {
    return (
      <Card className="h-full min-h-[225px] rounded-[6px] border-0 bg-[#7367f0]">
        <CardContent className="flex h-full items-center justify-center text-white">
          Website Analytics
        </CardContent>
      </Card>
    );
  }

  const trackSize = renderedSlides.length;

  const activeDotIndex =
    slideCount > 1
      ? activeIndex === 0
        ? slideCount - 1
        : activeIndex === slideCount + 1
          ? 0
          : activeIndex - 1
      : 0;

  return (
    <Card
      className="relative h-full min-h-[225px] overflow-hidden rounded-[6px] border-0 bg-[#7367f0] text-white shadow-[0_3px_10px_rgba(115,103,240,0.23)]"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStart.current = null;
      }}
      style={{ touchAction: "pan-y" }}
      aria-roledescription="carousel"
      aria-label="Website analytics slides"
    >
      <CardContent className="relative h-full min-h-[225px] overflow-hidden p-0">
        <div
          onTransitionEnd={handleTransitionEnd}
          className="flex h-full min-h-[225px]"
          style={{
            width: `${trackSize * 100}%`,
            transform: `translateX(-${(activeIndex * 100) / trackSize}%)`,
            transition: transitionEnabled
              ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
        >
          {renderedSlides.map((slide, index) => (
            <div
              key={`analytics-slide-${index}-${slide.image}`}
              className="relative flex h-full min-h-[225px] min-w-0 flex-col justify-between overflow-hidden p-5 sm:p-6"
              style={{
                flex: `0 0 ${100 / trackSize}%`,
                background:
                  index % 2 === 0
                    ? "linear-gradient(112deg, #7367f0 0%, #8065ed 58%, #6656d8 100%)"
                    : "linear-gradient(112deg, #6656d8 0%, #8065ed 58%, #7367f0 100%)",
              }}
              aria-hidden={
                index !== activeIndex ||
                (slideCount > 1 && (index === 0 || index === slideCount + 1))
              }
            >
              <div className="relative z-10 flex items-start justify-between gap-4 pr-16">
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold text-white">
                    {slide.title}
                  </h3>

                  <p className="mt-1 text-[11px] text-white/75">
                    {slide.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-5 max-w-[66%]">
                <p className="mb-3 text-[12px] font-semibold text-white">
                  {slide.label}
                </p>

                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {slide.metrics.map((metric, metricIndex) => (
                    <div
                      key={`${metric.label}-${metricIndex}`}
                      className="flex min-w-0 items-center gap-2"
                    >
                      <span className="flex h-[25px] min-w-[39px] items-center justify-center rounded-[4px] bg-white/15 px-2 text-[11px] font-semibold text-white">
                        {metric.value}
                      </span>

                      <span className="truncate text-[11px] font-medium text-white/90">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="pointer-events-none absolute bottom-1 right-2 top-7 z-0 w-[36%] bg-contain bg-center bg-no-repeat sm:right-5 sm:w-[38%]"
                style={{
                  backgroundImage: `url("${slide.image}")`,
                  backgroundSize: "70%",
                  backgroundPosition: "center calc(50% + 20px)",
                  backgroundRepeat: "no-repeat",
                }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        {slideCount > 1 && (
          <div className="absolute right-5 top-5 z-20 flex items-center gap-1.5">
            {slides.map((slide, index) => (
              <Button
                key={`slide-dot-${index}`}
                type="button"
                variant="ghost"
                size="icon"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex(index + 1);
                }}
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={activeDotIndex === index}
                className={`h-3 w-3 min-w-0 rounded-full p-0 transition-all duration-300 ${
                  activeDotIndex === index
                    ? "scale-110 bg-white"
                    : "bg-white/35 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* -------------------------------------------------
   AVERAGE DAILY SALES
------------------------------------------------- */

function AverageDailySalesCard({ data, menu }) {
  return (
    <DashboardCard className="h-full min-h-[225px]">
      <CardHeading
        title="Average Daily Sales"
        subtitle={data.subtitle || "Last 7 Days"}
        menu={menu}
      />

      <div className="mb-1">
        <p className="text-[25px] font-semibold tracking-[-0.5px] text-[#5d596c]">
          {data.value}
        </p>
      </div>

      <div className="mt-3">
        <SparklineChart values={data.chart} color="#28c76f" />
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   SALES OVERVIEW
------------------------------------------------- */

function SalesOverviewCard({ data, menu }) {
  return (
    <DashboardCard className="h-full min-h-[225px]">
      <CardHeading
        title={data.title}
        menu={
          <div className="flex items-start gap-1">
            {data.change && <TrendBadge value={data.change} />}
            {menu}
          </div>
        }
      />

      <p className="mb-4 text-[24px] font-semibold tracking-[-0.5px] text-[#5d596c]">
        {data.total}
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[11px] text-[#a5a3ae]">
            <ShoppingCart className="h-3.5 w-3.5 text-[#7367f0]" />
            Order
          </div>

          <p className="text-[16px] font-semibold text-[#5d596c]">
            {data.order.value}
          </p>

          <p className="mt-0.5 text-[10px] text-[#a5a3ae]">
            {data.order.count}
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[11px] text-[#a5a3ae]">
            <Users className="h-3.5 w-3.5 text-[#00cfe8]" />
            Visits
          </div>

          <p className="text-[16px] font-semibold text-[#5d596c]">
            {data.visits.value}
          </p>

          <p className="mt-0.5 text-[10px] text-[#a5a3ae]">
            {data.visits.count}
          </p>
        </div>
      </div>

      <div className="mt-4 flex h-[6px] w-full overflow-hidden rounded-full bg-[#f1eff5]">
        <div
          className="h-full rounded-l-full bg-[#00cfe8]"
          style={{ width: `${data.order.progress}%` }}
        />

        <div
          className="h-full rounded-r-full bg-[#7367f0]"
          style={{ width: `${data.visits.progress}%` }}
        />
      </div>
    </DashboardCard>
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
                : "#ebe9f2"
            }
            strokeWidth="8"
            strokeLinecap="butt"
            className="transition-colors duration-500"
          />
        ))}

        <text
          x={centerX}
          y="119"
          textAnchor="middle"
          fill="#5d596c"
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
          fill="#a5a3ae"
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
            <p className="text-[34px] font-semibold tracking-[-0.8px] text-[#5d596c]">
              {data.tickets}
            </p>

            <p className="mt-1.5 text-[13px] text-[#a5a3ae]">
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
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px]"
                    style={{
                      backgroundColor: item.background,
                      color: item.color,
                    }}
                  >
                    <ItemIcon className="h-[19px] w-[19px]" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-[#5d596c]">
                      {item.title}
                    </p>

                    <p className="mt-1 text-[12px] text-[#a5a3ae]">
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
        <p className="text-[34px] font-semibold tracking-[-0.8px] text-[#5d596c]">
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

      <div className="mt-5 space-y-5 border-t border-[#ebe9f1] pt-5">
        {data.items.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px]"
                style={{
                  color: item.color,
                  backgroundColor:
                    item.icon === "revenue" ? "#f1efff" : "#f1f1f3",
                }}
              >
                {item.icon === "revenue" ? (
                  <Wallet className="h-[19px] w-[19px]" />
                ) : (
                  <CircleDollarSign className="h-[19px] w-[19px]" />
                )}
              </span>

              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-[#5d596c]">
                  {item.title}
                </p>

                <p className="mt-0.5 truncate text-[12px] text-[#a5a3ae]">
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
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px]"
                style={{
                  color: item.color,
                  backgroundColor: item.background,
                }}
              >
                <CampaignIcon type={item.icon} />
              </span>

              <span className="truncate text-[13px] font-medium text-[#6f6b7d]">
                {item.title}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="text-[12px] font-semibold text-[#5d596c]">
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
      className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[9px] border border-white/80 shadow-sm"
      style={{ backgroundColor: background, color }}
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
          className="h-[27px] w-[27px] border-2 border-white"
          title={member.name}
        >
          <AvatarImage src={member.avatar} alt={member.name} />

          <AvatarFallback className="bg-[#f1efff] text-[9px] text-[#7367f0]">
            {(member.name || "?").slice(0, 1)}
          </AvatarFallback>
        </Avatar>
      ))}

      {team.length > 3 && (
        <span className="ml-1 flex h-[25px] w-[25px] items-center justify-center rounded-full border-2 border-white bg-[#f1efff] text-[9px] font-semibold text-[#7367f0]">
          +{team.length - 3}
        </span>
      )}
    </div>
  );
}

function ProjectListCard({
  data,
  menu,
  onNotify,
}) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProjects, setSelectedProjects] = useState([]);

  const pageSize = 5;

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return data;

    return data.filter((project) =>
      [
        project.name,
        project.category,
        project.leader,
      ]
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
          <h3 className="text-[18px] font-semibold leading-6 text-[#5d596c]">
            Project List
          </h3>

          <p className="mt-1 text-[12px] text-[#a5a3ae]">
            Latest project activity
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-[190px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a5a3ae]" />

            <Input
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search Projects"
              aria-label="Search projects"
              className="h-[36px] rounded-[4px] border-[#dbdade] bg-white pl-9 text-[12px] text-[#5d596c] placeholder:text-[#a5a3ae] focus-visible:ring-[#7367f0]/20"
            />
          </div>

          {menu}
        </div>
      </div>

      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="min-w-[720px]">
          <div className="grid grid-cols-[36px_minmax(185px,1.5fr)_minmax(85px,.75fr)_112px_minmax(100px,.8fr)_36px] items-center border-y border-[#ebe9f1] bg-[#fcfbfd] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3px] text-[#a5a3ae] sm:px-5">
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
                className="grid grid-cols-[36px_minmax(185px,1.5fr)_minmax(85px,.75fr)_112px_minmax(100px,.8fr)_36px] items-center border-b border-[#ebe9f1] px-4 py-[9px] transition-colors hover:bg-[#faf9fc] sm:px-5"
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
                    <p className="truncate text-[13px] font-semibold text-[#5d596c]">
                      {project.name}
                    </p>

                    <p className="mt-0.5 truncate text-[11px] text-[#a5a3ae]">
                      {project.category}
                    </p>
                  </div>
                </div>

                <span className="truncate text-[12px] font-medium text-[#6f6b7d]">
                  {project.leader}
                </span>

                <ProjectAvatarGroup team={project.team} />

                <div className="flex items-center gap-2 pr-2">
                  <div className="h-[5px] min-w-0 flex-1 overflow-hidden rounded-full bg-[#f0eff5]">
                    <div
                      className="h-full rounded-full bg-[#7367f0]"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>

                  <span className="w-[34px] shrink-0 text-right text-[11px] font-medium text-[#6f6b7d]">
                    {project.progress}%
                  </span>
                </div>

                <div className="flex justify-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      type="button"
                      aria-label={`Actions for ${project.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-[5px] text-[#a5a3ae] hover:bg-[#f1eff5] hover:text-[#5d596c]"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align="end"
                      className="z-[500] min-w-[155px] rounded-[5px] border border-[#ebe9f1] bg-white p-1 shadow-lg"
                    >
                      <DropdownMenuItem
                        onSelect={() => showProjectDetails(project)}
                        className="flex h-9 cursor-pointer items-center gap-2 text-[12px] text-[#5d596c]"
                      >
                        <Eye className="h-4 w-4" />
                        View project
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onSelect={() =>
                          downloadCSV(
                            project.name,
                            [
                              ["Project", "Category", "Leader", "Progress"],
                              [
                                project.name,
                                project.category,
                                project.leader,
                                `${project.progress}%`,
                              ],
                            ]
                          )
                        }
                        className="flex h-9 cursor-pointer items-center gap-2 text-[12px] text-[#5d596c]"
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
            <div className="flex min-h-[150px] items-center justify-center px-5 text-[13px] text-[#a5a3ae]">
              No projects found.
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
        <p className="text-[11px] text-[#a5a3ae]">
          Showing{" "}
          {filteredProjects.length === 0
            ? 0
            : (safePage - 1) * pageSize + 1}
          {" to "}
          {Math.min(safePage * pageSize, filteredProjects.length)} of{" "}
          {filteredProjects.length} entries
          {selectedProjects.length > 0 && (
            <span className="ml-2 font-medium text-[#7367f0]">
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
            className="h-7 w-7 rounded-[4px] text-[#6f6b7d]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <ChevronLeft className="-ml-2 h-3.5 w-3.5" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            aria-label="Previous page"
            className="h-7 w-7 rounded-[4px] text-[#6f6b7d]"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <Button
                key={page}
                type="button"
                variant={safePage === page ? "default" : "ghost"}
                onClick={() => setCurrentPage(page)}
                className={`h-7 min-w-7 rounded-[4px] px-2 text-[11px] ${
                  safePage === page
                    ? "bg-[#7367f0] text-white hover:bg-[#6257df]"
                    : "text-[#6f6b7d]"
                }`}
              >
                {page}
              </Button>
            )
          )}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={safePage === totalPages}
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            aria-label="Next page"
            className="h-7 w-7 rounded-[4px] text-[#6f6b7d]"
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
            className="h-7 w-7 rounded-[4px] text-[#6f6b7d]"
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
        // Retry brief network/server hiccups automatically on first load.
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
            if (signal?.aborted || requestError.name === "AbortError") {
              return;
            }

            lastError = requestError;

            if (attempt < 2) {
              const delay = attempt === 0 ? 500 : 1000;
              await new Promise((resolve) => window.setTimeout(resolve, delay));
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

  const notify = (message) => {
    setToast(message);
  };

  // The local slider is displayed immediately while API data is loading.
  if (!data && loading) {
    return (
      <DashboardLayout>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
          <div className="xl:col-span-2">
            <WebsiteAnalyticsCard />
          </div>

          <div className="xl:col-span-2 flex min-h-[225px] items-center justify-center rounded-[6px] border border-[#ebe9f1] bg-white">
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

  // The local slider remains visible even if the API request fails.
  if (!data && error) {
    return (
      <DashboardLayout>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
          <div className="xl:col-span-2">
            <WebsiteAnalyticsCard />
          </div>

          <div className="xl:col-span-2 flex min-h-[225px] flex-col items-center justify-center rounded-[6px] border border-[#ebe9f1] bg-white p-6 text-center">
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
      <div className="space-y-5">
        {/* TOP ROW */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
          <div className="xl:col-span-2">
            <WebsiteAnalyticsCard />
          </div>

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
                ["Completed", `${data.supportTracker.completed}%`],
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