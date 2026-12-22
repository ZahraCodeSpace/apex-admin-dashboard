"use client";

import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import {
  Package,
  Truck,
  CircleCheck,
  Percent,
  Clock3,
  Users,
  TrendingUp,
  TrendingDown,
  MoreVertical,
  MapPin,
  RefreshCw,
  PencilLine,
  Share2,
  Download,
  Trash2,
} from "lucide-react";

/* -------------------- Delivery Performance -------------------- */

const deliveryMetrics = [
  {
    title: "Packages in transit",
    value: "10k",
    trend: "25.8%",
    positive: true,
    icon: Package,
    iconColor: "#7367F0",
    iconBg: "#F0EDFF",
  },
  {
    title: "Packages out for delivery",
    value: "5k",
    trend: "4.3%",
    positive: true,
    icon: Truck,
    iconColor: "#00B8D9",
    iconBg: "#E5F8FB",
  },
  {
    title: "Packages delivered",
    value: "15k",
    trend: "12.5%",
    positive: false,
    icon: CircleCheck,
    iconColor: "#28C76F",
    iconBg: "#E7F8EE",
  },
  {
    title: "Delivery success rate",
    value: "95%",
    trend: "35.6%",
    positive: true,
    icon: Percent,
    iconColor: "#FF9F43",
    iconBg: "#FFF2E5",
  },
  {
    title: "Average delivery time",
    value: "2.5 Days",
    trend: "2.15%",
    positive: false,
    icon: Clock3,
    iconColor: "#A8AAAE",
    iconBg: "#F0F0F1",
  },
  {
    title: "Customer satisfaction",
    value: "4.5/5",
    trend: "5.7%",
    positive: true,
    icon: Users,
    iconColor: "#EA5455",
    iconBg: "#FDEBEC",
  },
];

/* -------------------- Delivery Exceptions -------------------- */

const exceptionTypes = [
  {
    id: 1,
    label: "Incorrect address",
    value: 40,
    color: "#28C76F",
  },
  {
    id: 2,
    label: "Weather conditions",
    value: 13,
    color: "#55C990",
  },
  {
    id: 3,
    label: "Federal Holidays",
    value: 25,
    color: "#81D9B2",
  },
  {
    id: 4,
    label: "Damage during transit",
    value: 22,
    color: "#A9E7CE",
  },
];

const exceptionTotal = exceptionTypes.reduce(
  (total, item) => total + item.value,
  0
);

/* -------------------- Orders by Countries -------------------- */

const ordersByStatus = {
  New: [
    {
      id: 1,
      sender: "Micheal Hughes",
      senderAddress: "101 Boulder, California (CA), 933130",
      receiver: "Daisy Coleman",
      receiverAddress: "939 Orange, California (CA), 910614",
    },
    {
      id: 2,
      sender: "Glenn Todd",
      senderAddress: "1713 Garnet, California (CA), 939573",
      receiver: "Arthur West",
      receiverAddress: "156 Blaze, California (CA), 925878",
    },
  ],

  Preparing: [
    {
      id: 3,
      sender: "David Wilson",
      senderAddress: "24 Market Street, California (CA), 94105",
      receiver: "Emma Carter",
      receiverAddress: "18 King Street, California (CA), 94107",
    },
    {
      id: 4,
      sender: "Olivia Smith",
      senderAddress: "52 Hill Road, California (CA), 90012",
      receiver: "Liam Johnson",
      receiverAddress: "85 Park Avenue, California (CA), 90015",
    },
  ],

  Shipping: [
    {
      id: 5,
      sender: "James Miller",
      senderAddress: "14 Ocean Drive, California (CA), 92101",
      receiver: "Sophia Brown",
      receiverAddress: "27 Lake Street, California (CA), 92103",
    },
    {
      id: 6,
      sender: "Noah Davis",
      senderAddress: "63 Pine Avenue, California (CA), 94016",
      receiver: "Ava Taylor",
      receiverAddress: "91 Sunset Boulevard, California (CA), 94018",
    },
  ],
};

/* -------------------- Menu Components -------------------- */

function CardMenuIcon({ onRefresh, onUpdate, onShare }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Card options"
            className="size-8 rounded-full text-[#A5A3AE] shadow-none outline-none hover:bg-[#F3F2FF] hover:text-[#7367F0] focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        }
      >
        <MoreVertical size={19} />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-[150px] rounded-md border border-[#EBE9F1] bg-white p-1 shadow-lg"
      >
        <DropdownMenuItem onClick={onRefresh}>
          <RefreshCw size={16} />
          Refresh
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onUpdate}>
          <PencilLine size={16} />
          Update
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onShare}>
          <Share2 size={16} />
          Share
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ExceptionMenu({ onRefresh, onDownload, onShare, onRemove }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Delivery exceptions options"
            className="size-8 rounded-full text-[#A5A3AE] shadow-none outline-none hover:bg-[#F3F2FF] hover:text-[#7367F0] focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        }
      >
        <MoreVertical size={19} />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-[160px] rounded-md border border-[#EBE9F1] bg-white p-1 shadow-lg"
      >
        <DropdownMenuItem onClick={onRefresh}>
          <RefreshCw size={16} />
          Refresh
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onDownload}>
          <Download size={16} />
          Download
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onShare}>
          <Share2 size={16} />
          Share
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={onRemove}
          className="text-[#EA5455] focus:bg-[#FDEBEC] focus:text-[#EA5455]"
        >
          <Trash2 size={16} />
          Remove
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* -------------------- Delivery Metric -------------------- */

function DeliveryMetric({ metric }) {
  const Icon = metric.icon;
  const TrendIcon = metric.positive ? TrendingUp : TrendingDown;

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-4">
        <div
          className="flex size-[42px] shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: metric.iconBg }}
        >
          <Icon
            size={23}
            strokeWidth={2}
            style={{ color: metric.iconColor }}
          />
        </div>

        <div className="min-w-0">
          <p className="text-[14px] leading-5 text-[#4B465C]">
            {metric.title}
          </p>

          <div
            className={`mt-0.5 flex items-center gap-1 text-[13px] ${
              metric.positive ? "text-[#28C76F]" : "text-[#EA5455]"
            }`}
          >
            <TrendIcon size={15} strokeWidth={2.5} />
            <span>{metric.trend}</span>
          </div>
        </div>
      </div>

      <span className="shrink-0 text-[15px] font-medium text-[#4B465C]">
        {metric.value}
      </span>
    </div>
  );
}

/* -------------------- Delivery Exceptions Chart -------------------- */

function DeliveryExceptionsChart({
  hoveredException,
  setHoveredException,
  selectedException,
  setSelectedException,
}) {
  const radius = 135;
  const strokeWidth = 42;
  const circumference = 2 * Math.PI * radius;
  const gap = 3;

  const activeException = hoveredException ?? selectedException;

  const activeData = exceptionTypes.find(
    (item) => item.id === activeException
  );

  const centerValue = activeData ? activeData.value : "30%";
  const centerLabel = activeData ? activeData.label : "AVG. Exceptions";

  let currentOffset = 0;

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative w-full max-w-[326px]">
        {activeData && (
          <div
            className="absolute left-1/2 top-[-8px] z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-medium text-white shadow-md"
            style={{
              backgroundColor: activeData.color,
            }}
          >
            <span>{activeData.label}:</span>
            <span className="font-semibold">{activeData.value}</span>
          </div>
        )}

        <svg
          viewBox="0 0 360 360"
          className="block h-auto w-full overflow-visible"
          role="img"
          aria-label="Delivery exceptions chart. Incorrect address 40, Weather conditions 13, Federal Holidays 25, Damage during transit 22."
        >
          {exceptionTypes.map((exception) => {
            const segmentLength =
              (exception.value / exceptionTotal) * circumference;

            const dashLength = Math.max(0, segmentLength - gap);

            const isSelected = selectedException === exception.id;
            const isHovered = hoveredException === exception.id;
            const isActive = isSelected || isHovered;

            const isDimmed =
              activeException !== null && !isActive;

            const offset = currentOffset;

            currentOffset += segmentLength;

            return (
              <circle
                key={exception.id}
                cx="180"
                cy="180"
                r={radius}
                fill="none"
                stroke={exception.color}
                strokeWidth={
                  isActive ? strokeWidth + 5 : strokeWidth
                }
                strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 180 180)"
                opacity={isDimmed ? 0.2 : 1}
                className="cursor-pointer transition-all duration-200"
                role="button"
                tabIndex={0}
                aria-label={`${exception.label}: ${exception.value}`}
                aria-pressed={isSelected}
                onMouseEnter={() =>
                  setHoveredException(exception.id)
                }
                onMouseLeave={() =>
                  setHoveredException(null)
                }
                onClick={() =>
                  setSelectedException(
                    selectedException === exception.id
                      ? null
                      : exception.id
                  )
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();

                    setSelectedException(
                      selectedException === exception.id
                        ? null
                        : exception.id
                    );
                  }
                }}
              />
            );
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
          <span
            className={`font-medium leading-9 text-[#4B465C] ${
              activeData ? "text-[29px]" : "text-[27px]"
            }`}
          >
            {centerValue}
          </span>

          <span
            className="mt-0.5 max-w-full text-[14px] leading-5"
            style={{
              color: activeData ? activeData.color : "#6F6B7D",
            }}
          >
            {centerLabel}
          </span>
        </div>
      </div>

      {/* Legend */}

      <div className="mt-8 grid w-full grid-cols-2 gap-x-3 gap-y-3">
        {exceptionTypes.map((exception) => {
          const isActive = activeException === exception.id;
          const isSelected = selectedException === exception.id;

          const isDimmed =
            activeException !== null && !isActive;

          return (
            <button
              key={exception.id}
              type="button"
              aria-pressed={isSelected}
              onMouseEnter={() =>
                setHoveredException(exception.id)
              }
              onMouseLeave={() =>
                setHoveredException(null)
              }
              onClick={() =>
                setSelectedException(
                  selectedException === exception.id
                    ? null
                    : exception.id
                )
              }
              className={`flex min-w-0 items-center justify-center gap-2 rounded-md px-1 py-1 text-left outline-none transition-all duration-200 focus-visible:outline-none ${
                isActive ? "bg-[#F5F4FA]" : "bg-transparent"
              }`}
              style={{
                opacity: isDimmed ? 0.35 : 1,
              }}
            >
              <span
                className="size-[10px] shrink-0 rounded-full transition-transform duration-200"
                style={{
                  backgroundColor: exception.color,
                  transform: isActive ? "scale(1.3)" : "scale(1)",
                }}
              />

              <span
                className={`truncate text-[12px] leading-4 transition-colors ${
                  isActive
                    ? "font-semibold text-[#4B465C]"
                    : "text-[#6F6B7D]"
                }`}
              >
                {exception.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------- Order Components -------------------- */

function OrderStop({ type, name, address }) {
  const isSender = type === "SENDER";
  const Icon = isSender ? CircleCheck : MapPin;

  return (
    <div className="relative flex gap-4">
      <div className="absolute -left-[31px] top-0 flex size-5 items-center justify-center bg-white">
        <Icon
          size={19}
          strokeWidth={2}
          className={isSender ? "text-[#28C76F]" : "text-[#7367F0]"}
        />
      </div>

      <div className="min-w-0">
        <p
          className={`mb-1 text-[13px] font-medium ${
            isSender ? "text-[#28C76F]" : "text-[#7367F0]"
          }`}
        >
          {type}
        </p>

        <p className="text-[14px] font-medium leading-5 text-[#4B465C]">
          {name}
        </p>

        <p className="mt-1 text-[14px] leading-5 text-[#6F6B7D]">
          {address}
        </p>
      </div>
    </div>
  );
}

function OrderJourney({ order, isLast }) {
  return (
    <div
      className={`relative pl-8 ${
        isLast ? "" : "border-b border-dashed border-[#E8E7EC] pb-6"
      }`}
    >
      <div className="absolute bottom-[62px] left-[9px] top-3 border-l border-dotted border-[#E5E4E9]" />

      <div className="space-y-5">
        <OrderStop
          type="SENDER"
          name={order.sender}
          address={order.senderAddress}
        />

        <OrderStop
          type="RECEIVER"
          name={order.receiver}
          address={order.receiverAddress}
        />
      </div>
    </div>
  );
}

/* -------------------- Main Component -------------------- */

export default function LogisticsInsights() {
  const [activeStatus, setActiveStatus] = useState("New");

  const [actionMessage, setActionMessage] = useState("");
  const [exceptionMessage, setExceptionMessage] = useState("");
  const [ordersMessage, setOrdersMessage] = useState("");

  const [hoveredException, setHoveredException] = useState(null);
  const [selectedException, setSelectedException] = useState(null);

  const [showExceptionsCard, setShowExceptionsCard] = useState(true);

  const currentOrders = ordersByStatus[activeStatus];

  /* Delivery Performance Actions */

  function handleRefresh() {
    setActionMessage("Delivery performance refreshed");
  }

  function handleUpdate() {
    setActionMessage("Delivery performance is up to date");
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setActionMessage("Link copied successfully");
    } catch {
      setActionMessage("Unable to copy link");
    }
  }

  /* Delivery Exceptions Actions */

  function handleExceptionRefresh() {
    setHoveredException(null);
    setSelectedException(null);
    setExceptionMessage("Delivery exceptions refreshed");
  }

  function handleExceptionDownload() {
    const rows = [
      ["Exception", "Count"],
      ...exceptionTypes.map((item) => [
        item.label,
        item.value,
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "delivery-exceptions.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    setExceptionMessage("Delivery exceptions downloaded");
  }

  async function handleExceptionShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setExceptionMessage("Delivery exceptions link copied");
    } catch {
      setExceptionMessage("Unable to copy link");
    }
  }

  function handleExceptionRemove() {
    setShowExceptionsCard(false);
    setExceptionMessage("");
  }

  /* Orders by Countries Actions */

  function handleOrdersRefresh() {
    setOrdersMessage("Orders refreshed");
  }

  function handleOrdersUpdate() {
    setOrdersMessage("Orders are up to date");
  }

  async function handleOrdersShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setOrdersMessage("Orders link copied successfully");
    } catch {
      setOrdersMessage("Unable to copy link");
    }
  }

  return (
    <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">

      {/* Delivery Performance */}

      <Card className="flex h-[565px] min-h-0 flex-col border-[#EBE9F1] bg-white text-[#4B465C] shadow-[0_3px_12px_rgba(75,70,92,0.07)]">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 px-6 pb-2 pt-6">
          <div>
            <CardTitle className="text-[18px] font-medium leading-6 text-[#4B465C]">
              Delivery Performance
            </CardTitle>

            <CardDescription className="mt-1 text-[14px] text-[#A5A3AE]">
              12% increase in this month
            </CardDescription>
          </div>

          <CardMenuIcon
            onRefresh={handleRefresh}
            onUpdate={handleUpdate}
            onShare={handleShare}
          />
        </CardHeader>

        <CardContent className="flex flex-1 flex-col justify-between gap-5 px-6 pb-6 pt-5">
          {actionMessage && (
            <p
              role="status"
              className="rounded-md bg-[#F3F2FF] px-3 py-2 text-[12px] text-[#7367F0]"
            >
              {actionMessage}
            </p>
          )}

          {deliveryMetrics.map((metric) => (
            <DeliveryMetric
              key={metric.title}
              metric={metric}
            />
          ))}
        </CardContent>
      </Card>

      {/* Delivery Exceptions */}

      {showExceptionsCard && (
        <Card className="flex h-[565px] min-h-0 flex-col border-[#EBE9F1] bg-white text-[#4B465C] shadow-[0_3px_12px_rgba(75,70,92,0.07)]">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 px-6 pb-2 pt-6">
            <CardTitle className="text-[18px] font-medium leading-6 text-[#4B465C]">
              Delivery exceptions
            </CardTitle>

            <ExceptionMenu
              onRefresh={handleExceptionRefresh}
              onDownload={handleExceptionDownload}
              onShare={handleExceptionShare}
              onRemove={handleExceptionRemove}
            />
          </CardHeader>

          <CardContent className="flex flex-1 flex-col items-center justify-center gap-3 px-6 pb-7 pt-3">
            {exceptionMessage && (
              <p
                role="status"
                className="w-full rounded-md bg-[#F3F2FF] px-3 py-2 text-center text-[12px] text-[#7367F0]"
              >
                {exceptionMessage}
              </p>
            )}

            <DeliveryExceptionsChart
              hoveredException={hoveredException}
              setHoveredException={setHoveredException}
              selectedException={selectedException}
              setSelectedException={setSelectedException}
            />
          </CardContent>
        </Card>
      )}

      {/* Orders by Countries */}

      <Card className="flex h-[565px] min-h-0 flex-col overflow-hidden border-[#EBE9F1] bg-white text-[#4B465C] shadow-[0_3px_12px_rgba(75,70,92,0.07)]">
        <CardHeader className="px-6 pb-2 pt-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle className="text-[18px] font-medium leading-6 text-[#4B465C]">
                Orders by Countries
              </CardTitle>

              <CardDescription className="mt-1 text-[14px] text-[#A5A3AE]">
                62 deliveries in progress
              </CardDescription>
            </div>

            <CardMenuIcon
              onRefresh={handleOrdersRefresh}
              onUpdate={handleOrdersUpdate}
              onShare={handleOrdersShare}
            />
          </div>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col px-0 pb-5 pt-4">

          {ordersMessage && (
            <p
              role="status"
              className="mx-6 mb-3 rounded-md bg-[#F3F2FF] px-3 py-2 text-center text-[12px] text-[#7367F0]"
            >
              {ordersMessage}
            </p>
          )}

          {/* Status Tabs */}

          <div className="flex border-b border-[#EBE9F1] px-0">
            {["New", "Preparing", "Shipping"].map((status) => {
              const isActive = activeStatus === status;

              return (
                <Button
                  key={status}
                  type="button"
                  variant="ghost"
                  onClick={() => setActiveStatus(status)}
                  aria-pressed={isActive}
                  className={`h-12 flex-1 rounded-none border-0 border-b-2 border-solid bg-transparent px-2 text-[14px] font-medium shadow-none outline-none ring-0 hover:bg-transparent focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 ${
                    isActive
                      ? "border-b-[#7367F0] text-[#7367F0] hover:text-[#7367F0]"
                      : "border-b-transparent text-[#4B465C] hover:text-[#7367F0]"
                  }`}
                >
                  {status}
                </Button>
              );
            })}
          </div>

          {/* Orders Timeline */}

          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            {currentOrders.map((order, index) => (
              <OrderJourney
                key={order.id}
                order={order}
                isLast={index === currentOrders.length - 1}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}