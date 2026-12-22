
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
    label: "Incorrect address",
    color: "#28C76F",
  },
  {
    label: "Weather conditions",
    color: "#55C990",
  },
  {
    label: "Federal Holidays",
    color: "#81D9B2",
  },
  {
    label: "Damage during transit",
    color: "#A9E7CE",
  },
];

/* -------------------- Orders by Countries -------------------- */

// اطلاعات نمایشی نمونه هستند و بعداً می‌توانیم آن‌ها را به API وصل کنیم.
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

/* -------------------- Small Components -------------------- */

function CardMenuIcon({ onRefresh, onUpdate, onShare }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Delivery performance options"
            className="size-8 rounded-full text-[#A5A3AE] hover:bg-[#F3F2FF] hover:text-[#7367F0]"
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

  const currentOrders = ordersByStatus[activeStatus];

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

      <Card className="flex h-[565px] min-h-0 flex-col border-[#EBE9F1] bg-white text-[#4B465C] shadow-[0_3px_12px_rgba(75,70,92,0.07)]">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 px-6 pb-2 pt-6">
          <CardTitle className="text-[18px] font-medium leading-6 text-[#4B465C]">
            Delivery exceptions
          </CardTitle>

          <MoreVertical
            size={19}
            className="shrink-0 text-[#A5A3AE]"
          />
        </CardHeader>

        <CardContent className="flex flex-1 flex-col items-center justify-center gap-8 px-6 pb-7 pt-3">
          <div
            role="img"
            aria-label="Delivery exceptions chart: four categories, average exceptions 30 percent"
            className="relative aspect-square w-full max-w-[326px] rounded-full"
            style={{
              background:
                "conic-gradient(#28C76F 0% 25%, #55C990 25% 50%, #81D9B2 50% 75%, #A9E7CE 75% 100%)",
            }}
          >
            <div className="absolute inset-[13%] flex flex-col items-center justify-center rounded-full bg-white">
              <span className="text-[27px] font-medium leading-9 text-[#4B465C]">
                30%
              </span>

              <span className="text-[14px] text-[#6F6B7D]">
                AVG. Exceptions
              </span>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-x-4 gap-y-3">
            {exceptionTypes.map((exception) => (
              <div
                key={exception.label}
                className="flex min-w-0 items-center justify-center gap-2"
              >
                <span
                  className="size-[9px] shrink-0 rounded-full"
                  style={{ backgroundColor: exception.color }}
                />

                <span className="text-center text-[12px] leading-4 text-[#6F6B7D]">
                  {exception.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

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

            <MoreVertical
              size={19}
              className="shrink-0 text-[#A5A3AE]"
            />
          </div>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col px-0 pb-5 pt-4">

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
                  className={`h-12 flex-1 rounded-none border-b-2 bg-transparent px-2 text-[14px] font-medium shadow-none hover:bg-transparent ${
                    isActive
                      ? "border-[#7367F0] text-[#7367F0] hover:text-[#7367F0]"
                      : "border-transparent text-[#4B465C] hover:text-[#7367F0]"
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
