
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Clock3,
  Users,
  ShoppingCart,
  DollarSign,
  ChevronDown,
  PartyPopper,
  ArrowUpRight,
  X,
  Check,
} from "lucide-react";

import OverviewSection from "./OverviewSection";

import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CHARACTER_IMAGE_URL =
  "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/illustrations/characters/8.png";

const YEARS = [2026, 2025, 2024, 2023];

const statIcons = {
  sales: Clock3,
  customers: Users,
  products: ShoppingCart,
  revenue: DollarSign,
};

const statColors = {
  purple: "bg-[#eeeaff] text-[#7367f0]",
  cyan: "bg-[#ddf8fa] text-[#00b8c9]",
  red: "bg-[#ffe5e5] text-[#ea5455]",
  green: "bg-[#ddf8ed] text-[#28c76f]",
};

const cardStyle =
  "rounded-lg border-0 bg-white py-0 shadow-[0_3px_15px_rgba(47,43,61,0.10)] gap-0";

function ProfitChart({ points }) {
  const [straightLine, setStraightLine] = useState(false);

  const coordinates = points.map((point, index) => ({
    x: points.length > 1 ? 5 + (index * 125) / (points.length - 1) : 67.5,
    y: 74 - point * 0.58,
  }));

  const smoothPath = coordinates.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;

    const previous = coordinates[index - 1];
    const beforePrevious = coordinates[index - 2] || previous;
    const next = coordinates[index + 1] || point;

    const cp1x = previous.x + (point.x - beforePrevious.x) / 3;
    const cp1y = previous.y + (point.y - beforePrevious.y) / 3;
    const cp2x = point.x - (next.x - previous.x) / 3;
    const cp2y = point.y - (next.y - previous.y) / 3;

    return `${path} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${point.x} ${point.y}`;
  }, "");

  const straightPath = coordinates
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  return (
    <svg
      viewBox="0 0 135 90"
      preserveAspectRatio="none"
      className="h-[90px] w-full overflow-visible"
    >
      {[15, 42, 69].map((y) => (
        <line
          key={y}
          x1="5"
          y1={y}
          x2="130"
          y2={y}
          stroke="#eeeef2"
          strokeDasharray="5 6"
        />
      ))}

      <path
        d={straightLine ? straightPath : smoothPath}
        fill="none"
        stroke="#00b8c9"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: "all 350ms ease" }}
      />

      {coordinates.map((point, index) => (
        <g
          key={index}
          className="cursor-pointer"
          onClick={() => setStraightLine((current) => !current)}
          role="button"
          tabIndex={0}
          aria-label={`Change Profit chart line style at point ${index + 1}`}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setStraightLine((current) => !current);
            }
          }}
        >
          <circle cx={point.x} cy={point.y} r="10" fill="transparent" />
          <circle
            cx={point.x}
            cy={point.y}
            r="4"
            fill="#00b8c9"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
        </g>
      ))}
    </svg>
  );
}

function ExpensesGauge({ percentage }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative mx-auto mt-0.5 h-[62px] w-[116px] overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg viewBox="0 0 130 75" className="h-full w-full">
        <path
          d="M 8 68 A 57 57 0 0 1 122 68"
          fill="none"
          stroke="#e9e9ed"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <path
          d="M 8 68 A 57 57 0 0 1 122 68"
          fill="none"
          stroke={isHovered ? "#ffc078" : "#ff9f43"}
          strokeWidth="9"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${percentage} 100`}
          style={{ transition: "stroke 250ms ease" }}
        />
      </svg>

      <div className="absolute inset-x-0 bottom-[-2px] text-center text-[22px] font-medium text-[#444050]">
        {percentage}%
      </div>
    </div>
  );
}

function LeadsDonut({ percentage, total }) {
  const [activeSegment, setActiveSegment] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState(null);
  const donutRef = useRef(null);

  const segments = [
    { label: "Website Leads", value: 42, color: "#28c76f", percentage: 18 },
    { label: "Social Media", value: 36, color: "#48d597", percentage: 15 },
    { label: "Referral Leads", value: 28, color: "#71dfa9", percentage: 14 },
    { label: "Campaign Leads", value: 45, color: "#9cebc3", percentage: 13 },
    { label: "Other Sources", value: 33, color: "#c5f3da", percentage: 12 },
  ];

  const circumference = 2 * Math.PI * 46;
  const gap = 3.5;
  let currentOffset = 0;

  const segmentElements = segments.map((segment, index) => {
    const segmentLength =
      (segment.percentage / 100) * circumference - gap;

    const offset = currentOffset;
    currentOffset += (segment.percentage / 100) * circumference;

    const middleAngle =
      -90 + ((offset + segmentLength / 2) / circumference) * 360;

    const radians = (middleAngle * Math.PI) / 180;

    return {
      ...segment,
      index,
      dashArray: `${segmentLength} ${circumference - segmentLength}`,
      dashOffset: -offset,
      anchorX: 54 + Math.cos(radians) * 46,
      anchorY: 54 + Math.sin(radians) * 46,
    };
  });

  const activeData =
    activeSegment !== null ? segmentElements[activeSegment] : null;

  function handleSegmentHover(segment) {
    if (!donutRef.current) return;

    const rect = donutRef.current.getBoundingClientRect();

    const anchorX = rect.left + (segment.anchorX / 108) * rect.width;
    const anchorY = rect.top + (segment.anchorY / 108) * rect.height;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const horizontalDistance = Math.abs(anchorX - centerX);
    const verticalDistance = Math.abs(anchorY - centerY);

    const tooltipWidth = 170;
    const tooltipHeight = 88;
    const gapFromDonut = 13;

    let left;
    let top;

    if (horizontalDistance >= verticalDistance) {
      left =
        anchorX >= centerX
          ? anchorX + gapFromDonut
          : anchorX - tooltipWidth - gapFromDonut;

      top = anchorY - tooltipHeight / 2;
    } else {
      left = anchorX - tooltipWidth / 2;

      top =
        anchorY >= centerY
          ? anchorY + gapFromDonut
          : anchorY - tooltipHeight - gapFromDonut;
    }

    left = Math.max(8, Math.min(left, window.innerWidth - tooltipWidth - 8));
    top = Math.max(8, Math.min(top, window.innerHeight - tooltipHeight - 8));

    setActiveSegment(segment.index);
    setTooltipPosition({ left, top });
  }

  function handleDonutLeave() {
    setActiveSegment(null);
    setTooltipPosition(null);
  }

  return (
    <>
      <div
        ref={donutRef}
        className="relative flex h-[108px] w-[108px] shrink-0 items-center justify-center"
        onMouseLeave={handleDonutLeave}
      >
        <svg viewBox="0 0 108 108" className="h-full w-full overflow-visible">
          <circle
            cx="54"
            cy="54"
            r="46"
            fill="none"
            stroke="#e5f7ed"
            strokeWidth="12"
          />

          <g transform="rotate(-90 54 54)">
            {segmentElements.map((segment) => (
              <circle
                key={segment.label}
                cx="54"
                cy="54"
                r="46"
                fill="none"
                stroke={segment.color}
                strokeWidth={activeSegment === segment.index ? "14" : "12"}
                strokeDasharray={segment.dashArray}
                strokeDashoffset={segment.dashOffset}
                strokeLinecap="butt"
                className="cursor-pointer"
                style={{
                  opacity:
                    activeSegment === null || activeSegment === segment.index
                      ? 1
                      : 0.55,
                  transition:
                    "opacity 180ms ease, stroke-width 180ms ease",
                }}
                onMouseEnter={() => handleSegmentHover(segment)}
                onClick={() => handleSegmentHover(segment)}
              />
            ))}
          </g>

          {/* DONUT CENTER BACKGROUND */}
          <circle
            cx="54"
            cy="54"
            r="35"
            fill="#eeeaff"
            pointerEvents="none"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[24px] font-medium leading-none text-[#444050]">
            {activeData ? activeData.value : total}
          </span>

          <span className="mt-1 text-xs text-[#7367f0]">
            {activeData ? "Leads" : "Total"}
          </span>
        </div>
      </div>

      {activeData && tooltipPosition && (
        <div
          className="pointer-events-none fixed z-[9999] w-[170px] rounded-lg border border-[#eeeef2] bg-white p-3 shadow-[0_5px_20px_rgba(47,43,61,0.18)]"
          style={{
            left: tooltipPosition.left,
            top: tooltipPosition.top,
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: activeData.color }}
            />

            <span className="text-xs font-medium text-[#444050]">
              {activeData.label}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-[#aaa8b3]">Leads</span>
            <span className="text-sm font-semibold text-[#444050]">
              {activeData.value}
            </span>
          </div>

          <div className="mt-1 flex items-center justify-between">
            <span className="text-xs text-[#aaa8b3]">Percentage</span>
            <span className="text-xs font-semibold text-[#7367f0]">
              {activeData.percentage}%
            </span>
          </div>
        </div>
      )}
    </>
  );
}

function RevenueBars({ months }) {
  return (
    <div className="flex h-[267px] min-w-0 flex-col">
      <div className="flex min-w-0 flex-1">
        <div className="flex w-[34px] shrink-0 flex-col justify-between pb-1 pt-1 text-[10px] text-[#aaa8b3] sm:w-[42px] sm:text-xs">
          <span>300</span>
          <span>200</span>
          <span>100</span>
          <span>0</span>
          <span>-100</span>
          <span>-200</span>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col">
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="border-t border-dashed border-[#eeeef2]"
              />
            ))}
          </div>

          <div className="relative z-10 grid h-full flex-1 grid-cols-9 gap-0.5 sm:gap-2">
            {months.map((item) => (
              <div
                key={item.month}
                className="relative flex h-full min-w-0 flex-col items-center"
              >
                <div className="flex h-1/2 w-full items-end justify-center">
                  <div
                    title={`Earning: ${item.earning}`}
                    className="w-[9px] max-w-full rounded-full bg-[#7367f0] sm:w-[14px]"
                    style={{
                      height: `${Math.min(100, (item.earning / 300) * 100)}%`,
                    }}
                  />
                </div>

                <div className="flex h-1/2 w-full items-start justify-center">
                  <div
                    title={`Expense: ${item.expense}`}
                    className="w-[9px] max-w-full rounded-full bg-[#ff9f43] sm:w-[14px]"
                    style={{
                      height: `${Math.min(100, (item.expense / 200) * 100)}%`,
                    }}
                  />
                </div>

                <span className="absolute -bottom-6 whitespace-nowrap text-[8px] text-[#aaa8b3] sm:text-[11px]">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BudgetTrend({ points }) {
  const line = points
    .map((point, index) => `${index * 22},${65 - point * 0.65}`)
    .join(" ");

  const secondaryLine = points
    .map((point, index) => `${index * 22},${90 - point * 0.35}`)
    .join(" ");

  return (
    <svg viewBox="0 0 220 100" className="mt-1 h-[90px] w-full">
      <polyline
        points={line}
        fill="none"
        stroke="#7367f0"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <polyline
        points={secondaryLine}
        fill="none"
        stroke="#e5e3eb"
        strokeWidth="1.5"
        strokeDasharray="4 5"
      />
    </svg>
  );
}

function StatisticsCard({ statistics }) {
  return (
    <Card className={`h-[203px] ${cardStyle}`}>
      <CardContent className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium text-[#444050]">
            Statistics
          </CardTitle>

          <span className="text-xs text-[#aaa8b3]">
            Updated 1 month ago
          </span>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 sm:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = statIcons[stat.icon];

            const colors = {
              purple: "bg-[#7367f0] text-white",
              cyan: "bg-[#00b8d9] text-white",
              red: "bg-[#ea5455] text-white",
              green: "bg-[#28c76f] text-white",
            };

            return (
              <div key={stat.label} className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
                    colors[stat.color] || colors.purple
                  }`}
                >
                  <Icon size={20} />
                </div>

                <div className="min-w-0">
                  <p className="whitespace-nowrap text-lg font-medium text-[#444050]">
                    {stat.value}
                  </p>

                  <p className="text-sm text-[#777481]">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
function parseAmount(value) {
  const parsed = Number(String(value ?? "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatAmount(value, originalValue) {
  const formatted = Math.round(value).toLocaleString("en-US");

  if (typeof originalValue === "string" && originalValue.includes("$")) {
    return `$${formatted}`;
  }

  return formatted;
}

export default function EcommerceDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [selectedYear, setSelectedYear] = useState(2026);
  const [yearMenuOpen, setYearMenuOpen] = useState(false);

  const [budgetEditorOpen, setBudgetEditorOpen] = useState(false);
  const [budgetIncrease, setBudgetIncrease] = useState("");
  const [budgetOverrides, setBudgetOverrides] = useState({});

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const response = await fetch("/api/ecommerce/dashboard");

        if (!response.ok) {
          throw new Error("Dashboard request failed");
        }

        const result = await response.json();

        if (active) {
          setData(result);
          setSelectedYear(result.revenue.year);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[250px] items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#7367f0] border-t-transparent" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <Card className={`${cardStyle} p-8 text-center`}>
        <CardContent className="space-y-3">
          <p className="text-sm text-destructive">
            Dashboard data could not be loaded.
          </p>

          <Button onClick={() => window.location.reload()}>
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  const selectedRevenue =
    data.revenueByYear?.[selectedYear] ??
    (data.revenue.year === selectedYear ? data.revenue : null) ??
    data.revenue;

  const displayedBudget =
    budgetOverrides[selectedYear] ?? selectedRevenue.budget;

  function handleSaveBudget(event) {
    event.preventDefault();

    const increase = parseAmount(budgetIncrease);

    if (increase <= 0) return;

    const currentBudget = parseAmount(displayedBudget);

    setBudgetOverrides((current) => ({
      ...current,
      [selectedYear]: formatAmount(
        currentBudget + increase,
        selectedRevenue.budget
      ),
    }));

    setBudgetIncrease("");
    setBudgetEditorOpen(false);
  }

  return (
    <div className="space-y-6 pb-5">
      {/* TOP ROW */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <Card
          className={`relative h-[203px] min-h-0 overflow-hidden xl:col-span-4 ${cardStyle}`}
        >
          <CardContent className="relative flex h-full min-h-0 p-5">
            <div className="relative z-10 flex flex-col items-start">
              <h2 className="flex items-center gap-2 text-lg font-medium text-[#444050]">
                Congratulations {data.greeting.name}
                <PartyPopper size={19} className="text-amber-500" />
              </h2>

              <p className="mt-1 text-sm text-[#aaa8b3]">
                {data.greeting.subtitle}
              </p>

              <p className="mt-3 text-[27px] font-medium leading-tight text-[#7367f0]">
                {data.greeting.sales}
              </p>

              <Button className="mt-2 h-9 bg-[#7367f0] px-5 text-white hover:bg-[#685dd8]">
                View Sales
              </Button>
            </div>

            <img
              src={CHARACTER_IMAGE_URL}
              alt="Congratulations character"
              className="pointer-events-none absolute bottom-0 right-2 h-[150px] w-[38%] object-contain object-bottom"
            />
          </CardContent>
        </Card>

        <div className="xl:col-span-8">
          <StatisticsCard statistics={data.statistics} />
        </div>
      </div>

      {/* SECOND ROW */}

      <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-12">
        <div className="grid grid-cols-2 grid-rows-[220px_175px] gap-6 xl:col-span-4">
          {/* PROFIT */}

          <Card className={`h-[220px] ${cardStyle}`}>
            <CardContent className="flex h-full flex-col p-4">
              <CardTitle className="text-lg font-medium text-[#444050]">
                Profit
              </CardTitle>

              <p className="mt-0.5 text-sm text-[#aaa8b3]">
                {data.profit.period}
              </p>

              <div className="mt-2">
                <ProfitChart points={data.profit.points} />
              </div>

              <div className="mt-auto flex items-center justify-between gap-1">
                <span className="text-[23px] font-medium text-[#444050]">
                  {data.profit.value}
                </span>

                <span className="text-xs font-medium text-[#28c76f]">
                  {data.profit.change}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* EXPENSES */}

          <Card className={`h-[220px] ${cardStyle}`}>
            <CardContent className="flex h-full flex-col p-4">
              <p className="text-[20px] font-medium text-[#444050]">
                {data.expenses.value}
              </p>

              <p className="mt-0.5 text-sm text-[#aaa8b3]">Expenses</p>

              <ExpensesGauge percentage={data.expenses.percentage} />

              <p className="mt-auto text-xs leading-[18px] text-[#aaa8b3]">
                {data.expenses.description}
              </p>
            </CardContent>
          </Card>

          {/* GENERATED LEADS */}

          <Card className={`col-span-2 h-[175px] ${cardStyle}`}>
            <CardContent className="flex h-full items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <CardTitle className="text-lg font-medium text-[#444050]">
                  Generated Leads
                </CardTitle>

                <p className="mt-0.5 text-sm text-[#aaa8b3]">
                  {data.leads.period}
                </p>

                <p className="mt-2 text-[26px] font-medium leading-tight text-[#444050]">
                  {data.leads.value}
                </p>

                <p className="mt-1 flex items-center gap-1 text-sm font-medium text-[#28c76f]">
                  <ArrowUpRight size={16} />
                  {data.leads.change}
                </p>
              </div>

              <LeadsDonut
                percentage={data.leads.percentage}
                total={data.leads.total}
              />
            </CardContent>
          </Card>
        </div>

        {/* REVENUE REPORT */}

        <Card
          className={`h-full min-h-[419px] min-w-0 overflow-hidden xl:col-span-8 ${cardStyle}`}
        >
          <div className="grid h-full grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
            {/* LEFT CHART */}

            <div className="min-w-0 p-4 sm:p-6">
              <CardTitle className="text-lg font-medium text-[#444050]">
                Revenue Report
              </CardTitle>

              <div className="mt-7 flex items-center gap-5 text-sm text-[#777481]">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#7367f0]" />
                  Earning
                </span>

                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff9f43]" />
                  Expense
                </span>
              </div>

              <div className="mt-[26px] overflow-visible">
                <RevenueBars months={selectedRevenue.months} />
              </div>
            </div>

            {/* RIGHT PANEL */}

            <div className="relative flex min-h-0 flex-col border-t border-[#eeeef2] p-5 pt-8 pb-8 lg:border-l lg:border-t-0 lg:pt-[68px] lg:pb-[63px]">
              <div className="relative flex justify-center">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setYearMenuOpen((current) => !current);
                    setBudgetEditorOpen(false);
                  }}
                  aria-expanded={yearMenuOpen}
                  className="h-10 gap-2 bg-[#eeeaff] px-4 text-[#7367f0] hover:bg-[#e4e0ff]"
                >
                  {selectedYear}
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      yearMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>

                {yearMenuOpen && (
                  <div className="absolute top-12 z-30 w-[120px] rounded-lg border border-[#eeeef2] bg-white p-1.5 shadow-[0_5px_20px_rgba(47,43,61,0.15)]">
                    {YEARS.map((year) => (
                      <Button
                        key={year}
                        type="button"
                        variant="ghost"
                        onClick={() => {
                          setSelectedYear(year);
                          setYearMenuOpen(false);
                          setBudgetEditorOpen(false);
                        }}
                        className={`h-9 w-full justify-center text-sm ${
                          selectedYear === year
                            ? "bg-[#eeeaff] font-medium text-[#7367f0]"
                            : "text-[#777481]"
                        }`}
                      >
                        {year}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 text-center">
                <p className="text-[30px] font-medium leading-tight text-[#444050]">
                  {selectedRevenue.total}
                </p>

                <p className="mt-1 text-sm text-[#777481]">
                  <span className="font-medium text-[#444050]">
                    Budget:
                  </span>{" "}
                  {displayedBudget}
                </p>
              </div>

              <BudgetTrend points={selectedRevenue.trend} />

              <div className="mt-auto flex justify-center pt-3">
                <Button
                  type="button"
                  onClick={() => {
                    setBudgetEditorOpen(true);
                    setYearMenuOpen(false);
                  }}
                  className="h-12 w-full max-w-[195px] bg-[#7367f0] text-base font-medium text-white shadow-md hover:bg-[#685dd8]"
                >
                  Increase Budget
                </Button>
              </div>

              {/* DESKTOP BUDGET EDITOR - OVERLAY INSIDE SAME PANEL */}

              {budgetEditorOpen && (
                <div className="absolute inset-3 z-20 flex flex-col justify-center rounded-lg border border-[#eeeef2] bg-white p-5 shadow-[0_5px_24px_rgba(47,43,61,0.14)] lg:inset-3">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-[#444050]">
                        Increase Budget
                      </h3>
                      <p className="mt-1 text-xs text-[#aaa8b3]">
                        Update {selectedYear} budget
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setBudgetEditorOpen(false);
                        setBudgetIncrease("");
                      }}
                      className="h-8 w-8 text-[#777481]"
                    >
                      <X size={17} />
                    </Button>
                  </div>

                  <form onSubmit={handleSaveBudget} className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#777481]">
                        Additional amount
                      </label>

                      <Input
                        type="number"
                        min="1"
                        step="any"
                        value={budgetIncrease}
                        onChange={(event) =>
                          setBudgetIncrease(event.target.value)
                        }
                        placeholder="Enter amount"
                        required
                        className="h-11"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button
                        type="submit"
                        className="h-10 flex-1 bg-[#7367f0] text-white hover:bg-[#685dd8]"
                      >
                        <Check size={16} />
                        Save
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setBudgetEditorOpen(false);
                          setBudgetIncrease("");
                        }}
                        className="h-10 flex-1"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* OVERVIEW SECTION */}

      <OverviewSection />
    </div>
  );
}
