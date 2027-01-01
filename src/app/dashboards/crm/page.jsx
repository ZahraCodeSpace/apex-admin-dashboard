"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  ShoppingCart,
  ChartNoAxesCombined,
  Wallet,
  Banknote,
  Plus,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Video,
  Download,
  RefreshCw,
  Eye,
  X,
  DollarSign,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

const CRM_API = "/api/dashboard/crm";

/* -------------------------------------------------
   UTILITIES
------------------------------------------------- */

function makeLinePoints(values, width, height, padding = 5) {
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = maximum - minimum || 1;

  return values.map((value, index) => {
    const x =
      padding +
      (index / Math.max(values.length - 1, 1)) *
        (width - padding * 2);

    const y =
      height -
      padding -
      ((value - minimum) / range) *
        (height - padding * 2);

    return { x, y };
  });
}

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

async function fetchCrmDashboard() {
  const response = await fetch(CRM_API, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to load CRM dashboard data.");
  }

  return response.json();
}

/* -------------------------------------------------
   SHARED UI
------------------------------------------------- */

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
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] text-[#a5a3ae] transition-colors hover:bg-[#f5f4f8] hover:text-[#5d596c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7367f0]/25 dark:text-[#aaa6bb] dark:hover:bg-[#343044] dark:hover:text-white"
      >
        <MoreVertical className="h-[19px] w-[19px]" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={5}
        className="z-[500] min-w-[180px] rounded-[5px] border border-[#ebe9f1] bg-white p-1 shadow-[0_5px_20px_rgba(47,43,61,0.12)] dark:border-[#444054] dark:bg-[#2f2b3d] dark:text-[#e7e3fc]"
      >
        <DropdownMenuItem
          onSelect={onRefresh}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[14px] text-[#5d596c] dark:text-[#d0cde0] dark:focus:bg-[#403b52] dark:focus:text-white"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </DropdownMenuItem>

        <DropdownMenuItem
          onSelect={() => downloadCSV(title, rows)}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[14px] text-[#5d596c] dark:text-[#d0cde0] dark:focus:bg-[#403b52] dark:focus:text-white"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </DropdownMenuItem>

        <DropdownMenuItem
          onSelect={onDetails}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[14px] text-[#5d596c] dark:text-[#d0cde0] dark:focus:bg-[#403b52] dark:focus:text-white"
        >
          <Eye className="h-4 w-4" />
          View details
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function CardHeading({
  title,
  subtitle,
  menu,
  children,
}) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h3 className="text-[16px] font-semibold leading-6 text-[#5d596c] dark:text-[#e7e3fc]">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1 text-[13px] leading-5 text-[#a5a3ae] dark:text-[#aaa6bb]">
            {subtitle}
          </p>
        )}
      </div>

      {children || menu}
    </div>
  );
}

function DashboardCard({
  children,
  className = "",
  contentClassName = "",
}) {
  return (
    <Card
      className={`min-w-0 rounded-[8px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.07)] dark:border-[#444054] dark:bg-[#2f2b3d] dark:shadow-[0_3px_12px_rgba(0,0,0,0.18)] ${className}`}
    >
      <CardContent className={`min-w-0 p-5 sm:p-6 ${contentClassName}`}>
        {children}
      </CardContent>
    </Card>
  );
}

function StatusToast({ message, onClose }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-[600] flex max-w-[calc(100vw-40px)] items-center gap-3 rounded-[6px] border border-[#d9f0e2] bg-white px-4 py-3.5 text-[14px] text-[#28a76f] shadow-lg dark:border-[#315b49] dark:bg-[#2f2b3d]"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0" />
      <span>{message}</span>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="ml-1 rounded p-1 text-[#a5a3ae] hover:bg-[#f5f4f8] dark:hover:bg-[#403b52]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

function DetailsDialog({ details, onClose }) {
  if (!details) return null;

  return (
    <div className="fixed inset-0 z-[550] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-[450px] rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.18)] dark:border-[#444054] dark:bg-[#2f2b3d]">
        <div className="flex items-center justify-between border-b border-[#ebe9f1] px-6 py-5 dark:border-[#444054]">
          <h3 className="text-[18px] font-semibold text-[#5d596c] dark:text-[#e7e3fc]">
            {details.title}
          </h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="flex h-9 w-9 items-center justify-center rounded-[5px] text-[#8a8697] hover:bg-[#f5f4f8] dark:hover:bg-[#403b52]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="text-[14px] leading-7 text-[#6f6b7d] dark:text-[#c5c1d5]">
            {details.description}
          </p>
        </div>

        <div className="flex justify-end border-t border-[#ebe9f1] px-6 py-4 dark:border-[#444054]">
          <Button
            type="button"
            onClick={onClose}
            className="h-[40px] rounded-[4px] bg-[#7367f0] px-5 text-[14px] text-white hover:bg-[#6257df]"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------
   TOP MINI CHARTS
------------------------------------------------- */

function Sparkline({
  values,
  color = "#28c76f",
  fill = "#28c76f",
}) {
  const width = 180;
  const height = 72;
  const points = makeLinePoints(values, width, height, 5);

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
      className="h-[72px] w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient
          id="crmSparkGradient"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={fill} stopOpacity="0.28" />
          <stop offset="100%" stopColor={fill} stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <path d={area} fill="url(#crmSparkGradient)" />

      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniBarChart({ values, color = "#28c76f" }) {
  const maximum = Math.max(...values);

  return (
    <div className="flex h-[76px] items-end justify-between gap-2">
      {values.map((value, index) => (
        <div
          key={index}
          className="flex h-full flex-1 items-end justify-center"
        >
          <div
            className="w-full max-w-[16px] rounded-t-[4px] transition-all duration-300"
            style={{
              height: `${Math.max((value / maximum) * 100, 8)}%`,
              backgroundColor: color,
              opacity: index === values.length - 1 ? 1 : 0.2 + index * 0.09,
            }}
          />
        </div>
      ))}
    </div>
  );
}

function MetricCard({ metric }) {
  const icon =
    metric.iconType === "wallet" ? (
      <Wallet className="h-[17px] w-[17px]" />
    ) : metric.iconType === "dollar" ? (
      <DollarSign className="h-[17px] w-[17px]" />
    ) : null;

  const iconClass =
    metric.iconType === "wallet"
      ? "bg-[#fff0f0] text-[#ea5455] dark:bg-[#51343f] dark:text-[#ff8585]"
      : "bg-[#e8f8ef] text-[#28c76f] dark:bg-[#24483c] dark:text-[#50d995]";

  return (
    <DashboardCard className="h-full">
      <div className="flex h-full min-h-[145px] flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[15px] font-semibold text-[#5d596c] dark:text-[#e7e3fc]">
              {metric.title}
            </h3>

            <p className="mt-1 text-[12px] text-[#a5a3ae] dark:text-[#aaa6bb]">
              {metric.subtitle}
            </p>
          </div>

          {icon && (
            <div
              className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] ${iconClass}`}
            >
              {icon}
            </div>
          )}
        </div>

        {metric.chart && (
          <div className="my-1">
            {metric.chartType === "bars" ? (
              <MiniBarChart
                values={metric.chart}
                color={metric.positive ? "#28c76f" : "#7367f0"}
              />
            ) : (
              <Sparkline
                values={metric.chart}
                color={metric.positive ? "#28c76f" : "#ea5455"}
                fill={metric.positive ? "#28c76f" : "#ea5455"}
              />
            )}
          </div>
        )}

        <div className="flex items-end justify-between gap-2">
          <p className="text-[22px] font-semibold tracking-[-0.5px] text-[#5d596c] dark:text-white">
            {metric.value}
          </p>

          {metric.change && (
            <span
              className={`mb-1 inline-flex items-center gap-0.5 text-[12px] font-medium ${
                metric.positive ? "text-[#28c76f]" : "text-[#ea5455]"
              }`}
            >
              {metric.positive ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {metric.change}
            </span>
          )}
        </div>
      </div>
    </DashboardCard>
  );
}

function RevenueGrowthCard({
  data,
  onRefresh,
  onDetails,
}) {
  return (
    <DashboardCard className="h-full">
      <CardHeading
        title={data.title}
        subtitle={data.subtitle}
        menu={
          <DashboardCardMenu
            title="Revenue Growth"
            rows={[
              ["Day", "Revenue"],
              ...data.days.map((day, index) => [
                day,
                data.chart[index],
              ]),
            ]}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[27px] font-semibold tracking-[-0.6px] text-[#5d596c] dark:text-white">
            {data.value}
          </p>

          <span className="mt-1 inline-flex rounded-[4px] bg-[#e8f8ef] px-2.5 py-1 text-[11px] font-medium text-[#28c76f] dark:bg-[#24483c] dark:text-[#50d995]">
            {data.change}
          </span>
        </div>

        <div className="w-[48%] min-w-[115px]">
          <MiniBarChart
            values={data.chart}
            color="#28c76f"
          />

          <div className="mt-1 flex justify-between text-[10px] text-[#a5a3ae] dark:text-[#aaa6bb]">
            {data.days.map((day, index) => (
              <span key={index}>{day}</span>
            ))}
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   EARNING REPORTS
------------------------------------------------- */

function EarningsBarChart({
  values,
  months,
}) {
  const chartHeight = 265;
  const chartWidth = 720;
  const left = 58;
  const right = 12;
  const top = 12;
  const bottom = 38;
  const plotHeight = chartHeight - top - bottom;
  const plotWidth = chartWidth - left - right;

  const maximum = 50;
  const slot = plotWidth / values.length;
  const barWidth = Math.min(38, slot * 0.66);

  return (
    <div className="w-full overflow-hidden">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-[265px] w-full"
        preserveAspectRatio="none"
        role="img"
        aria-label="Monthly earnings bar chart"
      >
        {[0, 10, 20, 30, 40, 50].map((tick) => {
          const y = top + plotHeight - (tick / maximum) * plotHeight;

          return (
            <g key={tick}>
              <line
                x1={left}
                x2={chartWidth - right}
                y1={y}
                y2={y}
                stroke="#f0eff4"
                strokeWidth="1"
                strokeDasharray="3 4"
                className="dark:opacity-30"
              />

              <text
                x={left - 10}
                y={y + 4}
                textAnchor="end"
                fill="#a5a3ae"
                fontSize="11"
              >
                ${tick}k
              </text>
            </g>
          );
        })}

        {values.map((value, index) => {
          const barHeight = (value / maximum) * plotHeight;
          const x =
            left + slot * index + (slot - barWidth) / 2;
          const y = top + plotHeight - barHeight;

          return (
            <g key={months[index]}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="5"
                fill={index === 2 ? "#7367f0" : "#ebe9fb"}
                className="transition-all duration-300 dark:[fill:#514b70]"
              />

              <text
                x={x + barWidth / 2}
                y={Math.max(y - 8, 10)}
                textAnchor="middle"
                fill="#aaa6bb"
                fontSize="11"
                fontWeight="500"
              >
                {value}k
              </text>

              <text
                x={x + barWidth / 2}
                y={chartHeight - 10}
                textAnchor="middle"
                fill="#a5a3ae"
                fontSize="11"
              >
                {months[index]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function EarningsReportsCard({
  reports,
  months,
  selectedReport,
  setSelectedReport,
  onRefresh,
  onDetails,
}) {
  const tabs = [
    { name: "Orders", icon: <ShoppingCart className="h-[19px] w-[19px]" /> },
    { name: "Sales", icon: <ChartNoAxesCombined className="h-[19px] w-[19px]" /> },
    { name: "Profit", icon: <Wallet className="h-[19px] w-[19px]" /> },
    { name: "Income", icon: <Banknote className="h-[19px] w-[19px]" /> },
  ];

  const rows = [
    ["Month", selectedReport],
    ...months.map((month, index) => [
      month,
      `${reports[selectedReport][index]}k`,
    ]),
  ];

  return (
    <DashboardCard className="h-full">
      <CardHeading
        title="Earning Reports"
        subtitle="Yearly Earnings Overview"
        menu={
          <DashboardCardMenu
            title="Earning Reports"
            rows={rows}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="mb-6 grid grid-cols-5 gap-3">
        {tabs.map((tab) => {
          const isActive = selectedReport === tab.name;

          return (
            <Button
              key={tab.name}
              type="button"
              variant="outline"
              onClick={() => setSelectedReport(tab.name)}
              className={`h-[72px] w-full min-w-0 flex-col gap-1.5 rounded-[5px] px-1 text-[11px] font-medium shadow-none transition-colors sm:h-[76px] sm:gap-2 sm:px-2 sm:text-[12px] ${
                isActive
                  ? "border-[#7367f0] bg-white text-[#7367f0] ring-1 ring-[#7367f0]/10 dark:bg-[#403b52] dark:text-[#a99fff]"
                  : "border-dashed border-[#dbdade] bg-white text-[#6f6b7d] hover:border-[#7367f0] hover:bg-[#f8f7ff] dark:border-[#514b61] dark:bg-[#343044] dark:text-[#c5c1d5] dark:hover:bg-[#403b52]"
              }`}
            >
              {tab.icon}
              <span className="truncate">{tab.name}</span>
            </Button>
          );
        })}

        <Button
          type="button"
          variant="outline"
          onClick={() =>
            onDetails({
              title: "Add report",
              description:
                "Choose one of the available report types to explore its monthly performance. The four report tabs above update the chart immediately.",
            })
          }
          className="h-[72px] w-full min-w-0 flex-col gap-1.5 rounded-[5px] border-dashed border-[#dbdade] px-1 text-[#a5a3ae] shadow-none hover:border-[#7367f0] hover:bg-[#f8f7ff] hover:text-[#7367f0] dark:border-[#514b61] dark:bg-[#343044] dark:hover:bg-[#403b52] sm:h-[76px] sm:gap-2 sm:px-2"
          aria-label="Add report"
        >
          <Plus className="h-[19px] w-[19px]" />
        </Button>
      </div>

      <EarningsBarChart
        values={reports[selectedReport]}
        months={months}
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#f0eff4] pt-4 dark:border-[#484357]">
        <p className="text-[13px] text-[#a5a3ae] dark:text-[#aaa6bb]">
          Showing monthly {selectedReport.toLowerCase()}
        </p>

        <span className="rounded-[4px] bg-[#f1efff] px-2.5 py-1.5 text-[12px] font-medium text-[#7367f0] dark:bg-[#403b5c] dark:text-[#b4aaff]">
          {selectedReport}
        </span>
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   RADAR CHART
------------------------------------------------- */

function radarPolygon(values, centerX, centerY, radius, maxValue) {
  return values
    .map((value, index) => {
      const angle =
        -Math.PI / 2 + (index * Math.PI * 2) / values.length;

      const distance = (value / maxValue) * radius;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;

      return `${x},${y}`;
    })
    .join(" ");
}

function SalesRadarCard({
  data,
  onRefresh,
  onDetails,
}) {
  const [showSales, setShowSales] = useState(true);
  const [showVisits, setShowVisits] = useState(true);

  const centerX = 200;
  const centerY = 165;
  const radius = 120;

  const labels = [
    { name: data.months[0], x: 200, y: 22 },
    { name: data.months[1], x: 332, y: 96 },
    { name: data.months[2], x: 332, y: 242 },
    { name: data.months[3], x: 200, y: 326 },
    { name: data.months[4], x: 68, y: 242 },
    { name: data.months[5], x: 68, y: 96 },
  ];

  const salesPoints = data.sales.map((value, index) => {
    const angle =
      -Math.PI / 2 + (index * Math.PI * 2) / data.sales.length;

    const distance = (value / 100) * radius;

    return {
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance,
    };
  });

  const visitsPoints = data.visits.map((value, index) => {
    const angle =
      -Math.PI / 2 + (index * Math.PI * 2) / data.visits.length;

    const distance = (value / 100) * radius;

    return {
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance,
    };
  });

  return (
    <DashboardCard className="h-full">
      <CardHeading
        title="Sales"
        subtitle="Last 6 Months"
        menu={
          <DashboardCardMenu
            title="Sales"
            rows={[
              ["Month", "Sales", "Visits"],
              ...data.months.map((month, index) => [
                month,
                data.sales[index],
                data.visits[index],
              ]),
            ]}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="flex min-h-[330px] w-full items-center justify-center">
        <svg
          viewBox="0 0 400 340"
          className="h-[320px] w-full max-w-[480px] sm:h-[340px]"
          role="img"
          aria-label="Sales and visits radar chart"
        >
          {[25, 50, 75, 100].map((level) => {
            const points = Array.from({ length: 6 }, (_, index) => {
              const angle =
                -Math.PI / 2 + (index * Math.PI * 2) / 6;

              const distance = (level / 100) * radius;

              return `${centerX + Math.cos(angle) * distance},${
                centerY + Math.sin(angle) * distance
              }`;
            }).join(" ");

            return (
              <polygon
                key={level}
                points={points}
                fill="none"
                stroke="#e9e7ef"
                strokeWidth="1.2"
                className="dark:[stroke:#514b61]"
              />
            );
          })}

          {Array.from({ length: 6 }, (_, index) => {
            const angle =
              -Math.PI / 2 + (index * Math.PI * 2) / 6;

            return (
              <line
                key={index}
                x1={centerX}
                y1={centerY}
                x2={centerX + Math.cos(angle) * radius}
                y2={centerY + Math.sin(angle) * radius}
                stroke="#e9e7ef"
                strokeWidth="1.2"
                className="dark:[stroke:#514b61]"
              />
            );
          })}

          {showSales && (
            <>
              <polygon
                points={radarPolygon(
                  data.sales,
                  centerX,
                  centerY,
                  radius,
                  100
                )}
                fill="#7367f0"
                fillOpacity="0.22"
                stroke="#7367f0"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />

              {salesPoints.map((point, index) => (
                <circle
                  key={`sales-${index}`}
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="#7367f0"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              ))}
            </>
          )}

          {showVisits && (
            <>
              <polygon
                points={radarPolygon(
                  data.visits,
                  centerX,
                  centerY,
                  radius,
                  100
                )}
                fill="#00cfe8"
                fillOpacity="0.18"
                stroke="#00cfe8"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />

              {visitsPoints.map((point, index) => (
                <circle
                  key={`visits-${index}`}
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="#00cfe8"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              ))}
            </>
          )}

          {labels.map((label) => (
            <text
              key={label.name}
              x={label.x}
              y={label.y}
              textAnchor="middle"
              fill="#6f6b7d"
              fontSize="13"
              fontWeight="500"
              className="dark:[fill:#c5c1d5]"
            >
              {label.name}
            </text>
          ))}
        </svg>
      </div>

      <div className="mt-3 flex items-center justify-center gap-8 border-t border-[#f0eff4] pt-5 dark:border-[#484357]">
        <button
          type="button"
          onClick={() => setShowSales((value) => !value)}
          aria-pressed={showSales}
          className={`flex items-center gap-2.5 rounded-[5px] px-3 py-2 text-[14px] font-medium transition-colors ${
            showSales
              ? "bg-[#f1efff] text-[#7367f0] dark:bg-[#403b5c] dark:text-[#b4aaff]"
              : "bg-[#f8f8fa] text-[#b8b7bd] dark:bg-[#393548] dark:text-[#858094]"
          }`}
        >
          <span
            className={`h-[11px] w-[11px] rounded-full ${
              showSales ? "bg-[#7367f0]" : "bg-[#c5c3cc]"
            }`}
          />
          Sales
        </button>

        <button
          type="button"
          onClick={() => setShowVisits((value) => !value)}
          aria-pressed={showVisits}
          className={`flex items-center gap-2.5 rounded-[5px] px-3 py-2 text-[14px] font-medium transition-colors ${
            showVisits
              ? "bg-[#e7fbff] text-[#00a9c5] dark:bg-[#21434b] dark:text-[#55dff0]"
              : "bg-[#f8f8fa] text-[#b8b7bd] dark:bg-[#393548] dark:text-[#858094]"
          }`}
        >
          <span
            className={`h-[11px] w-[11px] rounded-full ${
              showVisits ? "bg-[#00cfe8]" : "bg-[#c5c3cc]"
            }`}
          />
          Visits
        </button>
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   SALES BY COUNTRIES
------------------------------------------------- */

function SalesByCountriesCard({
  countries,
  onRefresh,
  onDetails,
}) {
  return (
    <DashboardCard className="h-full">
      <CardHeading
        title="Sales by Countries"
        subtitle="Weekly Sales Overview"
        menu={
          <DashboardCardMenu
            title="Sales by Countries"
            rows={[
              ["Country", "Sales", "Change"],
              ...countries.map((country) => [
                country.country,
                country.sales,
                country.change,
              ]),
            ]}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="space-y-4">
        {countries.map((country) => (
          <div
            key={country.country}
            className="flex items-center justify-between gap-2"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full border border-[#f0eff4] bg-white text-[18px] dark:border-[#514b61] dark:bg-[#393548]">
                {country.flag}
              </span>

              <div className="min-w-0">
                <p className="text-[14px] font-medium text-[#5d596c] dark:text-[#e7e3fc]">
                  {country.sales}
                </p>

                <p className="truncate text-[12px] text-[#a5a3ae] dark:text-[#aaa6bb]">
                  {country.country}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex shrink-0 items-center gap-0.5 text-[12px] font-medium ${
                country.positive
                  ? "text-[#28c76f]"
                  : "text-[#ea5455]"
              }`}
            >
              {country.positive ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5" />
              )}
              {country.change}
            </span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   PROJECT STATUS
------------------------------------------------- */

function ProjectStatusCard({
  data,
  onRefresh,
  onDetails,
}) {
  const linePoints = makeLinePoints(
    data.values,
    360,
    145,
    6
  );

  const linePath = linePoints
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const areaPath = [
    linePath,
    `L ${linePoints[linePoints.length - 1].x} 145`,
    "L 6 145 Z",
  ].join(" ");

  const rows = [
    ["Category", "Amount", "Change"],
    ...data.items.map((item) => [
      item.name,
      item.amount,
      item.change,
    ]),
  ];

  return (
    <DashboardCard className="h-full">
      <CardHeading
        title="Project Status"
        subtitle="Current project overview"
        menu={
          <DashboardCardMenu
            title="Project Status"
            rows={rows}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[7px] bg-[#fff4e8] text-[#ff9f43] dark:bg-[#4b3b32] dark:text-[#ffb36b]">
          <DollarSign className="h-[18px] w-[18px]" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-[#5d596c] dark:text-[#e7e3fc]">
            {data.earnings}
          </p>

          <p className="text-[12px] text-[#a5a3ae] dark:text-[#aaa6bb]">
            Your Earnings
          </p>
        </div>

        <span className="flex items-center gap-0.5 text-[12px] font-medium text-[#28c76f]">
          <TrendingUp className="h-3.5 w-3.5" />
          {data.change}
        </span>
      </div>

      <div className="relative my-3">
        <svg
          viewBox="0 0 360 155"
          className="h-[135px] w-full"
          preserveAspectRatio="none"
          role="img"
          aria-label="Project earnings trend"
        >
          {[35, 75, 115].map((y) => (
            <line
              key={y}
              x1="4"
              x2="356"
              y1={y}
              y2={y}
              stroke="#f1eff4"
              strokeDasharray="3 4"
              className="dark:opacity-30"
            />
          ))}

          <defs>
            <linearGradient
              id="crmProjectStatusGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#ff9f43"
                stopOpacity="0.16"
              />
              <stop
                offset="100%"
                stopColor="#ff9f43"
                stopOpacity="0.01"
              />
            </linearGradient>
          </defs>

          <path
            d={areaPath}
            fill="url(#crmProjectStatusGradient)"
          />

          <path
            d={linePath}
            fill="none"
            stroke="#ff9f43"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="space-y-3.5 border-t border-[#f0eff4] pt-4 dark:border-[#484357]">
        {data.items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2"
          >
            <span className="text-[13px] text-[#6f6b7d] dark:text-[#c5c1d5]">
              {item.name}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[13px] text-[#5d596c] dark:text-[#e7e3fc]">
                {item.amount}
              </span>

              <span
                className={`text-[12px] font-medium ${
                  item.positive ? "text-[#28c76f]" : "text-[#ea5455]"
                }`}
              >
                {item.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   ACTIVE PROJECTS
------------------------------------------------- */

function ActiveProjectsCard({
  projects,
  onRefresh,
  onDetails,
}) {
  const rows = [
    ["Project", "Progress"],
    ...projects.map((project) => [
      project.name,
      `${project.progress}%`,
    ]),
  ];

  return (
    <DashboardCard className="h-full">
      <CardHeading
        title="Active Projects"
        subtitle="Average 72% completed"
        menu={
          <DashboardCardMenu
            title="Active Projects"
            rows={rows}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.name}
            className="flex items-center gap-3"
          >
            <span
              className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[7px] text-[14px] font-semibold ring-1 ring-black/[0.04] dark:ring-white/10"
              style={{
                backgroundColor: `${project.color}20`,
                color: project.color,
              }}
            >
              {project.icon}
            </span>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-[#5d596c] dark:text-[#e7e3fc]">
                {project.name}
              </p>

              <p className="truncate text-[11px] text-[#a5a3ae] dark:text-[#aaa6bb]">
                {project.category}
              </p>
            </div>

            <div className="flex w-[90px] shrink-0 items-center gap-2">
              <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#f0eff4] dark:bg-[#484357]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${project.progress}%`,
                    backgroundColor: project.color,
                  }}
                />
              </div>

              <span className="w-[29px] text-right text-[11px] text-[#8a8697] dark:text-[#aaa6bb]">
                {project.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
/* -------------------------------------------------
   LAST TRANSACTIONS
------------------------------------------------- */

function TransactionStatus({ status }) {
  const styles = {
    Verified: "bg-[#e8f8ef] text-[#28c76f] dark:bg-[#24483c] dark:text-[#50d995]",
    Rejected: "bg-[#fff0f0] text-[#ea5455] dark:bg-[#51343f] dark:text-[#ff8585]",
    Pending: "bg-[#fff4e8] text-[#ff9f43] dark:bg-[#4b3b32] dark:text-[#ffb36b]",
  };

  return (
    <span
      className={`inline-flex rounded-[4px] px-2 py-1.5 text-[10px] font-medium sm:text-[11px] ${styles[status] || "bg-[#f5f4f8] text-[#6f6b7d] dark:bg-[#403b52] dark:text-[#c5c1d5]"}`}
    >
      {status}
    </span>
  );
}

function PaymentBrand({ brand }) {
  if (brand === "MC") {
    return (
      <span className="inline-flex h-[23px] w-[36px] shrink-0 items-center justify-center rounded-[3px] border border-[#ebe9f1] bg-white dark:border-[#514b61] dark:bg-[#f8f8fa]">
        <span className="flex -space-x-1">
          <span className="h-[11px] w-[11px] rounded-full bg-[#eb001b]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#f79e1b]" />
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex h-[23px] w-[36px] shrink-0 items-center justify-center rounded-[3px] border border-[#ebe9f1] bg-white text-[10px] font-bold italic text-[#1761a0] dark:border-[#514b61] dark:bg-[#f8f8fa]">
      VISA
    </span>
  );
}

function LastTransactionsCard({
  transactions,
  onRefresh,
  onDetails,
}) {
  const rows = [
    ["Card", "Date", "Status", "Trend"],
    ...transactions.map((item) => [
      `${item.brand} ${item.number}`,
      item.date,
      item.status,
      item.trend,
    ]),
  ];

  return (
    <DashboardCard className="h-full">
      <CardHeading
        title="Last Transaction"
        menu={
          <DashboardCardMenu
            title="Last Transaction"
            rows={rows}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="w-full overflow-hidden">
        <table className="w-full table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[29%]" />
            <col className="w-[24%]" />
            <col className="w-[23%]" />
            <col className="w-[24%]" />
          </colgroup>

          <thead>
            <tr className="border-y border-[#ebe9f1] text-[10px] font-medium uppercase tracking-[0.2px] text-[#8a8697] dark:border-[#514b61] dark:text-[#aaa6bb] sm:text-[11px]">
              <th className="py-3 pr-1 font-medium sm:pr-2">Card</th>
              <th className="px-1 py-3 font-medium sm:px-2">Date</th>
              <th className="px-1 py-3 font-medium sm:px-2">Status</th>
              <th className="py-3 pl-1 text-right font-medium sm:pl-2">
                Trend
              </th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-[#f0eff4] last:border-b-0 dark:border-[#484357]"
              >
                <td className="py-3 pr-1 sm:py-3.5 sm:pr-2">
                  <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                    <PaymentBrand brand={transaction.brand} />

                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium text-[#5d596c] dark:text-[#e7e3fc] sm:text-[12px]">
                        {transaction.number}
                      </p>

                      <p className="truncate text-[10px] text-[#a5a3ae] dark:text-[#aaa6bb]">
                        {transaction.type}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="break-words px-1 py-3 text-[10px] leading-4 text-[#8a8697] dark:text-[#aaa6bb] sm:px-2 sm:py-3.5 sm:text-[11px]">
                  {transaction.date}
                </td>

                <td className="px-1 py-3 sm:px-2 sm:py-3.5">
                  <TransactionStatus status={transaction.status} />
                </td>

                <td className="break-words py-3 pl-1 text-right text-[11px] font-medium text-[#5d596c] dark:text-[#e7e3fc] sm:py-3.5 sm:pl-2 sm:text-[12px]">
                  {transaction.trend}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   ACTIVITY TIMELINE
------------------------------------------------- */

function TimelineDot({ color }) {
  return (
    <span
      className="absolute left-0 top-[6px] h-[10px] w-[10px] rounded-full border-2 border-white ring-1 ring-white dark:border-[#2f2b3d] dark:ring-[#2f2b3d]"
      style={{ backgroundColor: color }}
    />
  );
}

function ActivityTimelineCard({
  activities,
  onRefresh,
  onDetails,
}) {
  const activityRows = [
    ["Activity", "Time"],
    [activities.invoice.title, activities.invoice.time],
    [activities.meeting.title, activities.meeting.time],
    [activities.project.title, activities.project.time],
  ];

  return (
    <DashboardCard className="h-full">
      <CardHeading
        title="Activity Timeline"
        menu={
          <DashboardCardMenu
            title="Activity Timeline"
            rows={activityRows}
            onRefresh={onRefresh}
            onDetails={onDetails}
          />
        }
      />

      <div className="relative ml-1 space-y-6 border-l border-[#e5e3eb] pl-5 dark:border-[#514b61]">
        <div className="relative">
          <TimelineDot color="#7367f0" />

          <div className="flex items-start justify-between gap-3">
            <p className="text-[14px] font-medium text-[#5d596c] dark:text-[#e7e3fc]">
              {activities.invoice.title}
            </p>

            <span className="shrink-0 text-[11px] text-[#a5a3ae] dark:text-[#aaa6bb]">
              {activities.invoice.time}
            </span>
          </div>

          <p className="mt-1.5 text-[12px] leading-5 text-[#8a8697] dark:text-[#aaa6bb]">
            {activities.invoice.description}
          </p>

          <button
            type="button"
            onClick={() =>
              downloadCSV("invoice", [
                ["Invoice", "Status"],
                [activities.invoice.fileName, "Paid"],
              ])
            }
            className="mt-2 inline-flex items-center gap-2 rounded-[4px] border border-[#ebe9f1] bg-[#fafafa] px-3 py-2 text-[12px] text-[#6f6b7d] hover:bg-[#f5f4f8] dark:border-[#514b61] dark:bg-[#393548] dark:text-[#d0cde0] dark:hover:bg-[#403b52]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-[3px] bg-[#fff0f0] text-[#ea5455] dark:bg-[#51343f] dark:text-[#ff8585]">
              <FileText className="h-3.5 w-3.5" />
            </span>

            {activities.invoice.fileName}

            <Download className="ml-1 h-3.5 w-3.5 text-[#a5a3ae] dark:text-[#aaa6bb]" />
          </button>
        </div>

        <div className="relative">
          <TimelineDot color="#28c76f" />

          <div className="flex items-start justify-between gap-3">
            <p className="text-[14px] font-medium text-[#5d596c] dark:text-[#e7e3fc]">
              {activities.meeting.title}
            </p>

            <span className="shrink-0 text-[11px] text-[#a5a3ae] dark:text-[#aaa6bb]">
              {activities.meeting.time}
            </span>
          </div>

          <p className="mt-1.5 text-[12px] leading-5 text-[#8a8697] dark:text-[#aaa6bb]">
            {activities.meeting.description}
          </p>

          <div className="mt-3 flex items-center gap-3">
            <Avatar className="h-[36px] w-[36px] shrink-0 border-2 border-white shadow-sm dark:border-[#514b61]">
              <AvatarImage
                src={activities.meeting.avatar}
                alt={activities.meeting.name}
              />
              <AvatarFallback className="bg-[#f1efff] text-[11px] font-semibold text-[#7367f0] dark:bg-[#403b5c] dark:text-[#b4aaff]">
                JC
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium text-[#5d596c] dark:text-[#e7e3fc]">
                {activities.meeting.name}
              </p>

              <p className="text-[11px] text-[#a5a3ae] dark:text-[#aaa6bb]">
                {activities.meeting.role}
              </p>
            </div>

            <span className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eafaf1] text-[#28c76f] dark:bg-[#24483c] dark:text-[#50d995]">
              <Video className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div className="relative">
          <TimelineDot color="#00cfe8" />

          <div className="flex items-start justify-between gap-3">
            <p className="text-[14px] font-medium text-[#5d596c] dark:text-[#e7e3fc]">
              {activities.project.title}
            </p>

            <span className="shrink-0 text-[11px] text-[#a5a3ae] dark:text-[#aaa6bb]">
              {activities.project.time}
            </span>
          </div>

          <p className="mt-1.5 text-[12px] leading-5 text-[#8a8697] dark:text-[#aaa6bb]">
            {activities.project.description}
          </p>

          <div className="mt-3 flex items-center">
            {activities.project.members.map((member) => (
              <Avatar
                key={member.name}
                className="-ml-1 h-[32px] w-[32px] shrink-0 border-2 border-white shadow-sm first:ml-0 dark:border-[#514b61]"
              >
                <AvatarImage
                  src={member.avatar}
                  alt={member.name}
                />
                <AvatarFallback className="bg-[#f1efff] text-[9px] text-[#7367f0] dark:bg-[#403b5c] dark:text-[#b4aaff]">
                  {member.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            ))}

            <span className="ml-1 flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#f5f4f8] text-[11px] font-medium text-[#6f6b7d] dark:bg-[#403b52] dark:text-[#d0cde0]">
              +{activities.project.extraMembers}
            </span>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

/* -------------------------------------------------
   MAIN CRM DASHBOARD
------------------------------------------------- */

export default function CrmDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedReport, setSelectedReport] = useState("Orders");
  const [details, setDetails] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const data = await fetchCrmDashboard();

        if (active) {
          setDashboardData(data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err.message || "Unable to load CRM dashboard data."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  async function refreshCard(title) {
    try {
      const data = await fetchCrmDashboard();

      setDashboardData(data);
      setError("");
      setNotice(`${title} refreshed successfully.`);
    } catch (err) {
      setError(
        err.message || "Unable to refresh CRM dashboard data."
      );
    }
  }

  function showDetails(title, description) {
    setDetails({
      title,
      description,
    });
  }

  function showCardDetails(title) {
    showDetails(
      title,
      `${title} overview. This dashboard section currently displays sample CRM dashboard data. Its charts and available interactions are active, and the card menu allows you to refresh the section or export its displayed data as a CSV file.`
    );
  }

  return (
    <DashboardLayout>
      <div className="min-w-0 space-y-5 pb-8">
        {loading ? (
          <Card className="rounded-[6px] border border-[#ebe9f1] bg-white dark:border-[#444054] dark:bg-[#2f2b3d]">
            <CardContent className="flex min-h-[300px] items-center justify-center gap-3 text-[14px] text-[#8a8697] dark:text-[#aaa6bb]">
              <LoaderCircle className="h-5 w-5 animate-spin text-[#7367f0]" />
              Loading CRM dashboard...
            </CardContent>
          </Card>
        ) : error && !dashboardData ? (
          <Card className="rounded-[6px] border border-[#f5caca] bg-white dark:border-[#68414b] dark:bg-[#2f2b3d]">
            <CardContent className="flex min-h-[220px] flex-col items-center justify-center gap-3 text-center">
              <p className="text-[14px] text-[#ea5455]">{error}</p>

              <Button
                type="button"
                onClick={() => refreshCard("CRM Dashboard")}
                className="h-[40px] rounded-[4px] bg-[#7367f0] px-5 text-[13px] text-white hover:bg-[#6257df]"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Try again
              </Button>
            </CardContent>
          </Card>
        ) : dashboardData ? (
          <>
            <section className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[repeat(4,minmax(0,1fr))_minmax(245px,1.5fr)]">
              {dashboardData.metrics.map((metric) => (
                <MetricCard
                  key={metric.title}
                  metric={metric}
                />
              ))}

              <RevenueGrowthCard
                data={dashboardData.revenueGrowth}
                onRefresh={() => refreshCard("Revenue Growth")}
                onDetails={() => showCardDetails("Revenue Growth")}
              />
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.75fr)_minmax(310px,.9fr)]">
              <EarningsReportsCard
                reports={dashboardData.reports}
                months={dashboardData.reportMonths}
                selectedReport={selectedReport}
                setSelectedReport={setSelectedReport}
                onRefresh={() => refreshCard("Earning Reports")}
                onDetails={() => showCardDetails("Earning Reports")}
              />

              <SalesRadarCard
                data={dashboardData.radar}
                onRefresh={() => refreshCard("Sales")}
                onDetails={() => showCardDetails("Sales")}
              />
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <SalesByCountriesCard
                countries={dashboardData.countries}
                onRefresh={() => refreshCard("Sales by Countries")}
                onDetails={() => showCardDetails("Sales by Countries")}
              />

              <ProjectStatusCard
                data={dashboardData.projectStatus}
                onRefresh={() => refreshCard("Project Status")}
                onDetails={() => showCardDetails("Project Status")}
              />

              <ActiveProjectsCard
                projects={dashboardData.activeProjects}
                onRefresh={() => refreshCard("Active Projects")}
                onDetails={() => showCardDetails("Active Projects")}
              />
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
              <LastTransactionsCard
                transactions={dashboardData.transactions}
                onRefresh={() => refreshCard("Last Transaction")}
                onDetails={() => showCardDetails("Last Transaction")}
              />

              <ActivityTimelineCard
                activities={dashboardData.activities}
                onRefresh={() => refreshCard("Activity Timeline")}
                onDetails={() => showCardDetails("Activity Timeline")}
              />
            </section>
          </>
        ) : null}
      </div>

      <StatusToast
        message={notice}
        onClose={() => setNotice("")}
      />

      <DetailsDialog
        details={details}
        onClose={() => setDetails(null)}
      />
    </DashboardLayout>
  );
}