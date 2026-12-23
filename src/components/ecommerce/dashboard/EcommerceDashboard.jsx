
"use client";

import { useEffect, useState } from "react";
import {
  Clock3,
  Users,
  ShoppingCart,
  DollarSign,
  ChevronDown,
  PartyPopper,
  ArrowUpRight,
} from "lucide-react";

import OverviewSection from "./OverviewSection";

import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
  const coordinates = points
    .map((point, index) => `${5 + index * 24},${65 - point * 0.65}`)
    .join(" ");

  return (
    <svg viewBox="0 0 135 75" className="h-[55px] w-full">
      {[15, 40, 65].map((y) => (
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

      <polyline
        points={coordinates}
        fill="none"
        stroke="#00b8c9"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {points.map((point, index) => (
        <circle
          key={index}
          cx={5 + index * 24}
          cy={65 - point * 0.65}
          r="3.5"
          fill="#00b8c9"
        />
      ))}
    </svg>
  );
}

function ExpensesGauge({ percentage }) {
  return (
    <div className="relative mx-auto mt-0.5 h-[62px] w-[116px] overflow-hidden">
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
          stroke="#ff9f43"
          strokeWidth="9"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${percentage} 100`}
        />
      </svg>

      <div className="absolute inset-x-0 bottom-[-2px] text-center text-[22px] font-medium text-[#444050]">
        {percentage}%
      </div>
    </div>
  );
}

function LeadsDonut({ percentage, total }) {
  return (
    <div
      className="relative flex h-[108px] w-[108px] shrink-0 items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(#28c76f 0% ${percentage}%, #d9f4e8 ${percentage}% 100%)`,
      }}
    >
      <div className="flex h-[84px] w-[84px] flex-col items-center justify-center rounded-full bg-white">
        <span className="text-[24px] font-medium leading-none text-[#444050]">
          {total}
        </span>
        <span className="mt-1 text-xs text-[#28c76f]">Total</span>
      </div>
    </div>
  );
}

function RevenueBars({ months }) {
  return (
    <div className="flex h-[267px] min-w-0 flex-col">
      <div className="flex flex-1">
        <div className="flex w-[42px] shrink-0 flex-col justify-between pb-1 pt-1 text-xs text-[#aaa8b3]">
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

          <div className="relative z-10 grid h-full flex-1 grid-cols-9 gap-2">
            {months.map((item) => (
              <div
                key={item.month}
                className="relative flex h-full min-w-0 flex-col items-center"
              >
                <div className="flex h-1/2 w-full items-end justify-center">
                  <div
                    title={`Earning: ${item.earning}`}
                    className="w-[10px] max-w-full rounded-full bg-[#7367f0]"
                    style={{
                      height: `${(item.earning / 300) * 100}%`,
                    }}
                  />
                </div>

                <div className="flex h-1/2 w-full items-start justify-center">
                  <div
                    title={`Expense: ${item.expense}`}
                    className="w-[10px] max-w-full rounded-full bg-[#ff9f43]"
                    style={{
                      height: `${(item.expense / 200) * 100}%`,
                    }}
                  />
                </div>

                <span className="absolute -bottom-6 whitespace-nowrap text-[11px] text-[#aaa8b3]">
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

            return (
              <div key={stat.label} className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${statColors[stat.color]}`}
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

export default function EcommerceDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2026);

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

            {CHARACTER_IMAGE_URL && (
              <img
                src={CHARACTER_IMAGE_URL}
                alt="Congratulations character"
                className="pointer-events-none absolute bottom-0 right-2 h-[150px] w-[38%] object-contain object-bottom"
              />
            )}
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

              <p className="mt-0.5 text-sm text-[#aaa8b3]">
                Expenses
              </p>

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
            <div className="min-w-0 p-6">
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

              <div className="mt-[26px] overflow-hidden">
                <RevenueBars months={data.revenue.months} />
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="flex min-h-0 flex-col border-t border-[#eeeef2] p-5 pt-[68px] pb-[63px] lg:border-l lg:border-t-0">
              <div className="flex justify-center">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="secondary"
                        size="sm"
                        className="h-10 gap-2 bg-[#eeeaff] px-4 text-[#7367f0] hover:bg-[#e4e0ff]"
                      />
                    }
                  >
                    {selectedYear}
                    <ChevronDown size={16} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="center" className="min-w-[110px]">
                    {YEARS.map((year) => (
                      <DropdownMenuItem
                        key={year}
                        onClick={() => setSelectedYear(year)}
                        className={
                          selectedYear === year
                            ? "bg-[#eeeaff] font-medium text-[#7367f0]"
                            : ""
                        }
                      >
                        {year}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mt-8 text-center">
                <p className="text-[30px] font-medium leading-tight text-[#444050]">
                  {data.revenue.total}
                </p>

                <p className="mt-1 text-sm text-[#777481]">
                  <span className="font-medium text-[#444050]">
                    Budget:
                  </span>{" "}
                  {data.revenue.budget}
                </p>
              </div>

              <BudgetTrend points={data.revenue.trend} />

              <div className="mt-auto flex justify-center pt-3">
                <Button className="h-12 w-full max-w-[195px] bg-[#7367f0] text-base font-medium text-white shadow-md hover:bg-[#685dd8]">
                  Increase Budget
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* OVERVIEW SECTION - FULL WIDTH */}
      <OverviewSection />
    </div>
  );
}
