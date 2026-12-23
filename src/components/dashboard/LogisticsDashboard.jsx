
"use client";

import { useEffect, useState } from "react";

import {
  Truck,
  AlertTriangle,
  GitBranch,
  Clock3,
  Car,
  ArrowDownCircle,
  ArrowUpCircle,
  MoreVertical,
  ChevronDown,
  RefreshCw,
  PencilLine,
  Share2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const statistics = [
  {
    label: "On route vehicles",
    value: "42",
    change: "+18.2%",
    icon: Truck,
    color: "#7367f0",
    background: "#f0eeff",
  },
  {
    label: "Vehicles with errors",
    value: "8",
    change: "-8.7%",
    icon: AlertTriangle,
    color: "#ff9f43",
    background: "#fff2e4",
  },
  {
    label: "Deviated from route",
    value: "27",
    change: "+4.3%",
    icon: GitBranch,
    color: "#ea5455",
    background: "#fff0f0",
  },
  {
    label: "Late vehicles",
    value: "13",
    change: "+2.5%",
    icon: Clock3,
    color: "#00cfe8",
    background: "#e5faff",
  },
];

const vehicleStates = [
  {
    label: "On the way",
    time: "2hr 10min",
    percentage: "39.7%",
    width: "39.7%",
    barColor: "#f1f0f2",
    textColor: "#4b465c",
    icon: Car,
  },
  {
    label: "Unloading",
    time: "3hr 15min",
    percentage: "28.3%",
    width: "28.3%",
    barColor: "#7367f0",
    textColor: "#ffffff",
    icon: ArrowDownCircle,
  },
  {
    label: "Loading",
    time: "1hr 24min",
    percentage: "17.4%",
    width: "17.4%",
    barColor: "#00b8d9",
    textColor: "#ffffff",
    icon: ArrowUpCircle,
  },
  {
    label: "Waiting",
    time: "5hr 19min",
    percentage: "14.6%",
    width: "14.6%",
    barColor: "#312d4b",
    textColor: "#ffffff",
    icon: Clock3,
  },
];

function StatisticCard({ item }) {
  const Icon = item.icon;

  return (
    <Card
      className="gap-0 rounded-lg border border-[#eeedf0] bg-white py-0 shadow-[0_2px_8px_#28243d0a]"
      style={{ borderBottom: `3px solid ${item.color}` }}
    >
      <CardContent className="p-5 sm:px-6 sm:py-6">
        <div className="flex items-center gap-4">
          <div
            className="flex size-[43px] shrink-0 items-center justify-center rounded-lg"
            style={{
              backgroundColor: item.background,
              color: item.color,
            }}
          >
            <Icon size={25} strokeWidth={1.8} />
          </div>

          <span className="text-[27px] font-medium leading-none tracking-tight text-[#4b465c]">
            {item.value}
          </span>
        </div>

        <p className="mt-1.5 text-[15px] text-[#6f6b7d]">{item.label}</p>

        <p className="mt-2 text-sm text-[#a5a2ad]">
          <span className="mr-1 font-medium text-[#4b465c]">
            {item.change}
          </span>
          than last week
        </p>
      </CardContent>
    </Card>
  );
}

function VehicleOverview() {
  const [actionMessage, setActionMessage] = useState("");

  function handleRefresh() {
    setActionMessage("Vehicle overview refreshed");
  }

  function handleUpdate() {
    setActionMessage("Vehicle overview is up to date");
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
    <Card className="gap-0 rounded-lg border-[#eeedf0] bg-white py-0 shadow-[0_2px_8px_#28243d0a]">
      <CardHeader className="flex flex-row items-center justify-between px-5 pt-5 sm:px-6 sm:pt-6">
        <div className="min-w-0">
          <CardTitle className="text-[19px] font-medium text-[#4b465c]">
            Vehicle Overview
          </CardTitle>

          {actionMessage && (
            <p role="status" className="mt-1 text-xs text-[#7367f0]">
              {actionMessage}
            </p>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Vehicle overview options"
                className="size-8 rounded-full text-[#a5a2ad] hover:bg-[#f3f2ff] hover:text-[#7367f0]"
              />
            }
          >
            <MoreVertical size={19} />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="min-w-[130px] rounded-md border border-[#eeedf0] bg-white p-1 shadow-lg"
          >
            <DropdownMenuItem
              onClick={handleRefresh}
              className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm text-[#4b465c] focus:bg-[#f3f2ff] focus:text-[#7367f0]"
            >
              <RefreshCw size={16} />
              Refresh
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={handleUpdate}
              className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm text-[#4b465c] focus:bg-[#f3f2ff] focus:text-[#7367f0]"
            >
              <PencilLine size={16} />
              Update
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={handleShare}
              className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm text-[#4b465c] focus:bg-[#f3f2ff] focus:text-[#7367f0]"
            >
              <Share2 size={16} />
              Share
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="px-5 pb-5 pt-6 sm:px-6 sm:pb-6">
        <div className="grid grid-cols-4 gap-3 text-[13px] text-[#8a8697] sm:text-[15px]">
          {vehicleStates.map((state) => (
            <div key={state.label} className="min-w-0">
              <p className="truncate">{state.label}</p>
              <div className="mt-2 h-[11px] border-l-2 border-[#e7e7e9]" />
            </div>
          ))}
        </div>

        <div className="mt-2 flex h-[49px] w-full overflow-hidden rounded-lg">
          {vehicleStates.map((state) => (
            <div
              key={state.label}
              className="flex min-w-0 items-center overflow-hidden px-1.5 text-[11px] font-medium sm:px-2 sm:text-sm"
              style={{
                width: state.width,
                backgroundColor: state.barColor,
                color: state.textColor,
              }}
            >
              <span className="truncate">{state.percentage}</span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          {vehicleStates.map((state) => {
            const Icon = state.icon;

            return (
              <div
                key={state.label}
                className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-t border-[#e7e7e9] py-[14px] text-sm sm:gap-5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Icon
                    size={21}
                    strokeWidth={1.9}
                    className="shrink-0 text-[#4b465c]"
                  />
                  <span className="truncate text-[#5d596c]">
                    {state.label}
                  </span>
                </div>

                <span className="whitespace-nowrap font-medium text-[#4b465c]">
                  {state.time}
                </span>

                <span className="w-[48px] text-right text-[#8a8697]">
                  {state.percentage}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const chart = {
  width: 610,
  height: 300,
  left: 52,
  right: 590,
  top: 24,
  bottom: 238,
};

function getChartY(value) {
  return chart.bottom - (value / 50) * (chart.bottom - chart.top);
}

function getChartX(index, count) {
  if (count <= 1) return (chart.left + chart.right) / 2;

  return (
    chart.left +
    18 +
    index * ((chart.right - chart.left - 36) / (count - 1))
  );
}

function createSmoothPath(points) {
  if (!points.length) return "";

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];

    const controlX1 = previous.x + (current.x - previous.x) * 0.45;
    const controlX2 = current.x - (current.x - previous.x) * 0.45;

    path += ` C ${controlX1} ${previous.y}, ${controlX2} ${current.y}, ${current.x} ${current.y}`;
  }

  return path;
}

function ShipmentStatistics() {
  const [selectedMonth, setSelectedMonth] = useState("January");
  const [shipmentData, setShipmentData] = useState([]);
  const [totalDeliveries, setTotalDeliveries] = useState("23.8k");
  const [showShipment, setShowShipment] = useState(true);
  const [showDelivery, setShowDelivery] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredShipmentIndex, setHoveredShipmentIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadShipmentData() {
      setLoading(true);
      setError("");
      setActiveIndex(null);
      setHoveredShipmentIndex(null);

      try {
        const response = await fetch(
          `/api/logistics/shipment-statistics?month=${selectedMonth}`,
          { signal: controller.signal, cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Could not load shipment statistics.");
        }

        const result = await response.json();

        setShipmentData(Array.isArray(result.data) ? result.data : []);
        setTotalDeliveries(result.totalDeliveries ?? "0");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load chart data. Please try again.");
          setShipmentData([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadShipmentData();

    return () => controller.abort();
  }, [selectedMonth]);

  const deliveryPoints = shipmentData.map((item, index) => ({
    x: getChartX(index, shipmentData.length),
    y: getChartY(Number(item.delivery) || 0),
  }));

  const deliveryPath = createSmoothPath(deliveryPoints);

  const activeItem =
    activeIndex !== null ? shipmentData[activeIndex] : null;

  const activeX =
    activeIndex !== null
      ? getChartX(activeIndex, shipmentData.length)
      : 0;

  const activeY =
    activeItem && showDelivery
      ? getChartY(Number(activeItem.delivery) || 0)
      : activeItem
        ? getChartY(Number(activeItem.shipment) || 0)
        : 0;

  const tooltipX = Math.max(
    65,
    Math.min(activeX - 65, chart.right - 145)
  );

  const tooltipY = Math.max(28, activeY - 83);

  function toggleShipment() {
    setShowShipment((current) => !current);
    setHoveredShipmentIndex(null);
  }

  function toggleDelivery() {
    setShowDelivery((current) => !current);
  }

  function handleChartMouseLeave() {
    setActiveIndex(null);
    setHoveredShipmentIndex(null);
  }

  return (
    <Card className="gap-0 rounded-lg border-[#eeedf0] bg-white py-0 shadow-[0_2px_8px_#28243d0a]">
      <CardHeader className="flex flex-row items-start justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
        <div className="min-w-0">
          <CardTitle className="text-[19px] font-medium text-[#4b465c]">
            Shipment Statistics
          </CardTitle>

          <CardDescription className="mt-1 text-sm text-[#a5a2ad]">
            Total number of deliveries {totalDeliveries}
          </CardDescription>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                aria-label="Select month"
                className="h-[36px] shrink-0 gap-3 rounded-md border border-[#e7e5ff] bg-[#f3f2ff] px-3 text-sm font-normal text-[#7367f0] hover:bg-[#eae8ff] hover:text-[#7367f0]"
              />
            }
          >
            {selectedMonth}
            <span className="ml-1 border-l border-[#dcd8ff] pl-3">
              <ChevronDown size={16} />
            </span>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={6}
            className="max-h-[320px] min-w-[145px] overflow-y-auto rounded-md border border-[#eeedf0] bg-white p-1 shadow-lg"
          >
            {months.map((month) => (
              <DropdownMenuItem
                key={month}
                onClick={() => setSelectedMonth(month)}
                className={`cursor-pointer px-3 py-2.5 text-sm ${
                  selectedMonth === month
                    ? "bg-[#f0eeff] text-[#7367f0]"
                    : "text-[#4b465c] focus:bg-[#f3f2ff] focus:text-[#7367f0]"
                }`}
              >
                {month}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="px-4 pb-5 pt-5 sm:px-6 sm:pb-6">
        {error ? (
          <div className="flex min-h-[280px] items-center justify-center text-sm text-[#ea5455]">
            {error}
          </div>
        ) : loading ? (
          <div className="flex min-h-[280px] items-center justify-center text-sm text-[#a5a2ad]">
            Loading {selectedMonth} statistics...
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${chart.width} ${chart.height}`}
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label={`${selectedMonth} shipment and delivery statistics chart`}
              onMouseLeave={handleChartMouseLeave}
            >
              {[0, 10, 20, 30, 40, 50].map((value) => {
                const y = getChartY(value);

                return (
                  <g key={value}>
                    <text
                      x="36"
                      y={y + 4}
                      textAnchor="end"
                      fontSize="12"
                      fill="#a5a2ad"
                    >
                      {value}
                    </text>

                    <line
                      x1={chart.left}
                      y1={y}
                      x2={chart.right}
                      y2={y}
                      stroke="#e9e8ec"
                      strokeWidth="1"
                      strokeDasharray="5 6"
                    />
                  </g>
                );
              })}

              {showShipment &&
                shipmentData.map((item, index) => {
                  const x = getChartX(index, shipmentData.length);
                  const y = getChartY(Number(item.shipment) || 0);
                  const barHeight = chart.bottom - y;
                  const isHovered = hoveredShipmentIndex === index;

                  return (
                    <g
                      key={`${item.day}-shipment`}
                      onMouseEnter={() => {
                        setActiveIndex(index);
                        setHoveredShipmentIndex(index);
                      }}
                      onFocus={() => {
                        setActiveIndex(index);
                        setHoveredShipmentIndex(index);
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`${item.day}: Shipment ${item.shipment}`}
                      className="cursor-pointer outline-none"
                    >
                      <rect
                        x={x - 15}
                        y={chart.top}
                        width="30"
                        height={chart.bottom - chart.top}
                        fill="transparent"
                      />

                      <rect
                        x={x - 9}
                        y={y}
                        width="18"
                        height={barHeight}
                        rx="5"
                        fill={isHovered ? "#ffc36e" : "#ff9f43"}
                        className="transition-colors duration-200"
                      />
                    </g>
                  );
                })}

              {showDelivery && (
                <>
                  <path
                    d={deliveryPath}
                    fill="none"
                    stroke="#7367f0"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {deliveryPoints.map((point, index) => (
                    <g
                      key={`${shipmentData[index].day}-delivery`}
                      onMouseEnter={() => {
                        setActiveIndex(index);
                        setHoveredShipmentIndex(null);
                      }}
                      onFocus={() => {
                        setActiveIndex(index);
                        setHoveredShipmentIndex(null);
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`${shipmentData[index].day}: Delivery ${shipmentData[index].delivery}`}
                      className="cursor-pointer outline-none"
                    >
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r="11"
                        fill="transparent"
                      />
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={activeIndex === index ? "6.5" : "5"}
                        fill="#ffffff"
                        stroke="#7367f0"
                        strokeWidth="2.5"
                        className="transition-all duration-200"
                      />
                    </g>
                  ))}
                </>
              )}

              {shipmentData.map((item, index) => (
                <text
                  key={`${item.day}-label`}
                  x={getChartX(index, shipmentData.length)}
                  y="263"
                  fontSize="11"
                  textAnchor="middle"
                  fill="#a5a2ad"
                >
                  {item.day}
                </text>
              ))}

              {activeItem && (
                <g pointerEvents="none">
                  <rect
                    x={tooltipX}
                    y={tooltipY}
                    width="145"
                    height="76"
                    rx="7"
                    fill="#ffffff"
                    stroke="#e9e8ec"
                    strokeWidth="1"
                    filter="drop-shadow(0px 3px 8px #28243d18)"
                  />

                  <text
                    x={tooltipX + 12}
                    y={tooltipY + 18}
                    fontSize="11"
                    fontWeight="600"
                    fill="#4b465c"
                  >
                    {activeItem.day}
                  </text>

                  {showShipment && (
                    <>
                      <circle
                        cx={tooltipX + 17}
                        cy={tooltipY + 39}
                        r="5"
                        fill="#ff9f43"
                      />
                      <text
                        x={tooltipX + 30}
                        y={tooltipY + 43}
                        fontSize="11"
                        fill="#6f6b7d"
                      >
                        Shipment:
                      </text>
                      <text
                        x={tooltipX + 119}
                        y={tooltipY + 43}
                        fontSize="11"
                        textAnchor="end"
                        fontWeight="600"
                        fill="#4b465c"
                      >
                        {activeItem.shipment}
                      </text>
                    </>
                  )}

                  {showDelivery && (
                    <>
                      <circle
                        cx={tooltipX + 17}
                        cy={tooltipY + (showShipment ? 62 : 42)}
                        r="5"
                        fill="#7367f0"
                      />
                      <text
                        x={tooltipX + 30}
                        y={tooltipY + (showShipment ? 66 : 46)}
                        fontSize="11"
                        fill="#6f6b7d"
                      >
                        Delivery:
                      </text>
                      <text
                        x={tooltipX + 119}
                        y={tooltipY + (showShipment ? 66 : 46)}
                        fontSize="11"
                        textAnchor="end"
                        fontWeight="600"
                        fill="#4b465c"
                      >
                        {activeItem.delivery}
                      </text>
                    </>
                  )}
                </g>
              )}
            </svg>
          </div>
        )}

        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={toggleShipment}
            aria-pressed={showShipment}
            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-all ${
              showShipment
                ? "border-[#eeedf0] text-[#5d596c]"
                : "border-[#eeedf0] text-[#c8c5ce] opacity-60"
            }`}
          >
            <span
              className={`size-2.5 rounded-full ${
                showShipment ? "bg-[#ff9f43]" : "bg-[#f6d8b9]"
              }`}
            />
            Shipment
          </button>

          <button
            type="button"
            onClick={toggleDelivery}
            aria-pressed={showDelivery}
            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-all ${
              showDelivery
                ? "border-[#eeedf0] text-[#5d596c]"
                : "border-[#eeedf0] text-[#c8c5ce] opacity-60"
            }`}
          >
            <span
              className={`size-2.5 rounded-full ${
                showDelivery ? "bg-[#7367f0]" : "bg-[#dcd8ff]"
              }`}
            />
            Delivery
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LogisticsDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <StatisticCard key={item.label} item={item} />
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 2xl:grid-cols-2">
        <VehicleOverview />
        <ShipmentStatistics />
      </div>
    </div>
  );
}
