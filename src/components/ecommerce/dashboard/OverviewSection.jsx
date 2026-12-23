
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  MoreVertical,
  TrendingUp,
  DollarSign,
  CreditCard,
  Download,
  RefreshCw,
  Share2,
  CheckCircle2,
  MapPin,
  Check,
} from "lucide-react";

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

const cardStyle =
  "h-[566px] min-w-0 gap-0 rounded-lg border-0 bg-white py-0 shadow-[0_3px_15px_rgba(47,43,61,0.10)]";

const statColorMap = {
  purple: "bg-[#eeeaff] text-[#7367f0]",
  green: "bg-[#ddf8ed] text-[#28c76f]",
  gray: "bg-[#f0f0f2] text-[#777481]",
};

function CardMenu({ children }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-[#aaa8b3] hover:bg-[#f5f5f7] hover:text-[#7367f0]"
          />
        }
      >
        <MoreVertical size={19} />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-[155px]">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function WeeklyChart({ data }) {
  return (
    <div className="mt-auto pt-8">
      <div className="flex h-[165px] items-end justify-between gap-3 px-1">
        {data.map((item) => (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col items-center justify-end gap-3"
          >
            <div className="flex h-full w-full items-end justify-center">
              <div
                className={`w-full max-w-[32px] rounded-t-md ${
                  item.day === "Fr" ? "bg-[#7367f0]" : "bg-[#e9e6fb]"
                }`}
                style={{ height: `${item.value}%` }}
              />
            </div>

            <span className="text-xs text-[#aaa8b3]">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EarningReports({ data, onRefresh }) {
  const statIcons = {
    profit: TrendingUp,
    income: DollarSign,
    expenses: CreditCard,
  };

  const downloadReport = () => {
    const rows = [
      ["Report", "Subtitle", "Value", "Change"],
      ...data.stats.map((item) => [
        item.title,
        item.subtitle,
        item.value,
        item.change,
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "earning-reports.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const shareReport = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Earning Reports",
        text: "Weekly Earnings Overview",
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Card className={cardStyle}>
      <CardContent className="flex h-full flex-col p-[26px]">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-medium text-[#444050]">
              Earning Reports
            </CardTitle>
            <p className="mt-1 text-sm text-[#aaa8b3]">
              {data.subtitle}
            </p>
          </div>

          <CardMenu>
            <DropdownMenuItem onClick={downloadReport}>
              <Download size={16} />
              Download
            </DropdownMenuItem>

            <DropdownMenuItem onClick={onRefresh}>
              <RefreshCw size={16} />
              Refresh
            </DropdownMenuItem>

            <DropdownMenuItem onClick={shareReport}>
              <Share2 size={16} />
              Share
            </DropdownMenuItem>
          </CardMenu>
        </div>

        <div className="mt-7 space-y-[27px]">
          {data.stats.map((item) => {
            const Icon = statIcons[item.icon] || TrendingUp;

            return (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${statColorMap[item.color] || statColorMap.gray}`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-medium text-[#444050]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#777481]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-medium text-[#777481]">
                    {item.value}
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-xs text-[#28c76f]">
                    <TrendingUp size={14} />
                    {item.change}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <WeeklyChart data={data.weekly} />
      </CardContent>
    </Card>
  );
}

function PopularProducts({ data, onRefresh }) {
  const [period, setPeriod] = useState("Last 28 Days");

  const shareProducts = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Popular Products",
        text: `Popular products - ${period}`,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Card className={cardStyle}>
      <CardContent className="flex h-full flex-col p-[26px]">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-medium text-[#444050]">
              Popular Products
            </CardTitle>
            <p className="mt-1 text-sm text-[#aaa8b3]">
              {data.subtitle}
            </p>
          </div>

          <CardMenu>
            {["Last 28 Days", "Last Month", "Last Year"].map((item) => (
              <DropdownMenuItem
                key={item}
                onClick={() => setPeriod(item)}
                className={
                  period === item
                    ? "bg-[#eeeaff] font-medium text-[#7367f0]"
                    : ""
                }
              >
                {period === item && <Check size={15} />}
                {item}
              </DropdownMenuItem>
            ))}

            <DropdownMenuItem onClick={onRefresh}>
              <RefreshCw size={16} />
              Refresh
            </DropdownMenuItem>

            <DropdownMenuItem onClick={shareProducts}>
              <Share2 size={16} />
              Share
            </DropdownMenuItem>
          </CardMenu>
        </div>

        <div className="mt-6 flex-1">
          {data.products.map((product) => (
            <div
              key={product.id}
              className="flex min-h-[77px] items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#f7f7f9]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-[15px] font-medium text-[#444050]">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#777481]">
                    Item: {product.sku}
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-sm font-medium text-[#777481]">
                {product.price}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function OrdersByCountries({ data, onRefresh }) {
  const [activeTab, setActiveTab] = useState("New");
  const [selectedOrders, setSelectedOrders] = useState([]);

  const currentOrders = data.orders[activeTab] || [];

  const toggleSelectAll = () => {
    if (selectedOrders.length === currentOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(currentOrders.map((order) => order.id));
    }
  };

  const shareOrders = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Orders by Countries",
        text: `${data.subtitle} - ${activeTab}`,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Card className={cardStyle}>
      <CardContent className="flex h-full flex-col p-0">
        <div className="flex items-start justify-between px-[26px] pt-[26px]">
          <div>
            <CardTitle className="text-lg font-medium text-[#444050]">
              Orders by Countries
            </CardTitle>
            <p className="mt-1 text-sm text-[#aaa8b3]">
              {data.subtitle}
            </p>
          </div>

          <CardMenu>
            <DropdownMenuItem onClick={toggleSelectAll}>
              <Check size={16} />
              {selectedOrders.length === currentOrders.length
                ? "Deselect All"
                : "Select All"}
            </DropdownMenuItem>

            <DropdownMenuItem onClick={onRefresh}>
              <RefreshCw size={16} />
              Refresh
            </DropdownMenuItem>

            <DropdownMenuItem onClick={shareOrders}>
              <Share2 size={16} />
              Share
            </DropdownMenuItem>
          </CardMenu>
        </div>

        <div className="mt-6 grid grid-cols-3 border-b border-[#eeeef2]">
          {data.tabs.map((tab) => (
            <Button
              key={tab}
              variant="ghost"
              onClick={() => {
                setActiveTab(tab);
                setSelectedOrders([]);
              }}
              className={`relative h-10 rounded-none border-0 border-b-2 bg-transparent text-sm font-medium shadow-none outline-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 active:scale-100 ${
                activeTab === tab
                  ? "border-b-[#7367f0] text-[#7367f0] hover:bg-transparent"
                  : "border-b-transparent text-[#444050] hover:bg-transparent"
              }`}
            >
              {tab}
            </Button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-[26px]">
          {currentOrders.map((order, index) => (
            <div
              key={order.id}
              className={`relative py-6 ${
                index !== currentOrders.length - 1
                  ? "border-b border-dashed border-[#e8e8ec]"
                  : ""
              }`}
            >
              <div className="absolute bottom-0 left-[8px] top-[39px] border-l border-dashed border-[#e8e8ec]" />

              <div className="relative flex gap-4">
                <div className="z-10 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-white">
                  <CheckCircle2
                    size={18}
                    className="text-[#28c76f]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-[#28c76f]">
                    Sender
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#444050]">
                    {order.sender}
                  </p>

                  <p className="mt-1 text-sm leading-5 text-[#777481]">
                    {order.senderAddress}
                  </p>
                </div>
              </div>

              <div className="relative mt-5 flex gap-4">
                <div className="z-10 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-white">
                  <MapPin size={18} className="text-[#7367f0]" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-[#7367f0]">
                    Receiver
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#444050]">
                    {order.receiver}
                  </p>

                  <p className="mt-1 text-sm leading-5 text-[#777481]">
                    {order.receiverAddress}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function OverviewSection() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadOverview = useCallback(async () => {
    try {
      const response = await fetch("/api/ecommerce/overview");

      if (!response.ok) {
        throw new Error("Overview request failed");
      }

      const result = await response.json();

      setData(result);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#7367f0] border-t-transparent" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <Card className="p-8 text-center">
        <CardContent className="space-y-3">
          <p className="text-sm text-destructive">
            Dashboard overview could not be loaded.
          </p>
          <Button onClick={loadOverview}>Try again</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-3">
      <EarningReports
        data={data.earningReports}
        onRefresh={loadOverview}
      />

      <PopularProducts
        data={data.popularProducts}
        onRefresh={loadOverview}
      />

      <OrdersByCountries
        data={data.ordersByCountries}
        onRefresh={loadOverview}
      />
    </div>
  );
}
