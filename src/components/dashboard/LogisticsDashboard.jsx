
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
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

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
      style={{
        borderBottom: `3px solid ${item.color}`,
      }}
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

        <p className="mt-1.5 text-[15px] text-[#6f6b7d]">
          {item.label}
        </p>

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
  return (
    <Card className="gap-0 rounded-lg border-[#eeedf0] bg-white py-0 shadow-[0_2px_8px_#28243d0a]">
      <CardHeader className="flex flex-row items-center justify-between px-5 pt-5 sm:px-6 sm:pt-6">
        <CardTitle className="text-[19px] font-medium text-[#4b465c]">
          Vehicle Overview
        </CardTitle>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Vehicle overview options"
          className="size-8 rounded-full text-[#a5a2ad]"
        >
          <MoreVertical size={19} />
        </Button>
      </CardHeader>

      <CardContent className="px-5 pb-5 pt-6 sm:px-6 sm:pb-6">
        {/* Vehicle labels */}
        <div className="grid grid-cols-4 gap-3 text-[13px] text-[#8a8697] sm:text-[15px]">
          {vehicleStates.map((state) => (
            <div key={state.label} className="min-w-0">
              <p className="truncate">{state.label}</p>

              <div className="mt-2 h-[11px] border-l-2 border-[#e7e7e9]" />
            </div>
          ))}
        </div>

        {/* Segmented progress bar */}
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
              <span className="truncate">
                {state.percentage}
              </span>
            </div>
          ))}
        </div>

        {/* Vehicle status rows */}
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

const shipmentData = [
  { day: "1 Jan", shipment: 37, delivery: 23 },
  { day: "2 Jan", shipment: 44, delivery: 28 },
  { day: "3 Jan", shipment: 33, delivery: 23 },
  { day: "4 Jan", shipment: 38, delivery: 32 },
  { day: "5 Jan", shipment: 32, delivery: 25 },
  { day: "6 Jan", shipment: 47, delivery: 42 },
  { day: "7 Jan", shipment: 44, delivery: 32 },
  { day: "8 Jan", shipment: 40, delivery: 32 },
  { day: "9 Jan", shipment: 42, delivery: 26 },
  { day: "10 Jan", shipment: 37, delivery: 24 },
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

function getChartX(index) {
  return chart.left + 18 + index * 52;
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
  const deliveryPoints = shipmentData.map((item, index) => ({
    x: getChartX(index),
    y: getChartY(item.delivery),
  }));

  const deliveryPath = createSmoothPath(deliveryPoints);

  return (
    <Card className="gap-0 rounded-lg border-[#eeedf0] bg-white py-0 shadow-[0_2px_8px_#28243d0a]">
      <CardHeader className="flex flex-row items-start justify-between px-5 pt-5 sm:px-6 sm:pt-6">
        <div className="min-w-0">
          <CardTitle className="text-[19px] font-medium text-[#4b465c]">
            Shipment Statistics
          </CardTitle>

          <CardDescription className="mt-1 text-sm text-[#a5a2ad]">
            Total number of deliveries 23.8k
          </CardDescription>
        </div>

        <div className="flex shrink-0 overflow-hidden rounded-md border border-[#e7e5ff] bg-[#f3f2ff]">
          <Button
            variant="ghost"
            className="h-[34px] rounded-none px-3 text-sm font-normal text-[#7367f0] hover:bg-[#eae8ff] hover:text-[#7367f0]"
          >
            January
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Select month"
            className="size-[34px] rounded-none border-l border-[#dcd8ff] text-[#7367f0] hover:bg-[#eae8ff]"
          >
            <ChevronDown size={16} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="px-4 pb-5 pt-5 sm:px-6 sm:pb-6">
        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            className="h-auto w-full"
            role="img"
            aria-label="Shipment columns and delivery line chart from January 1 to January 10"
          >
            {/* Horizontal grid and Y-axis labels */}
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

            {/* Shipment bars */}
            {shipmentData.map((item, index) => {
              const x = getChartX(index);
              const y = getChartY(item.shipment);
              const barHeight = chart.bottom - y;

              return (
                <rect
                  key={item.day}
                  x={x - 9}
                  y={y}
                  width="18"
                  height={barHeight}
                  rx="5"
                  fill="#ff9f43"
                />
              );
            })}

            {/* Delivery smooth line */}
            <path
              d={deliveryPath}
              fill="none"
              stroke="#7367f0"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Delivery point markers */}
            {deliveryPoints.map((point, index) => (
              <circle
                key={shipmentData[index].day}
                cx={point.x}
                cy={point.y}
                r="5"
                fill="#ffffff"
                stroke="#7367f0"
                strokeWidth="2.5"
              />
            ))}

            {/* X-axis labels */}
            {shipmentData.map((item, index) => (
              <text
                key={item.day}
                x={getChartX(index)}
                y="263"
                fontSize="11"
                textAnchor="middle"
                fill="#a5a2ad"
              >
                {item.day}
              </text>
            ))}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <div className="flex items-center gap-2 rounded-md border border-[#eeedf0] px-3 py-2 text-sm text-[#5d596c]">
            <span className="size-2.5 rounded-full bg-[#ff9f43]" />
            Shipment
          </div>

          <div className="flex items-center gap-2 rounded-md border border-[#eeedf0] px-3 py-2 text-sm text-[#5d596c]">
            <span className="size-2.5 rounded-full bg-[#7367f0]" />
            Delivery
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LogisticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <StatisticCard key={item.label} item={item} />
        ))}
      </div>

      {/* Vehicle Overview and Shipment Statistics */}
      <div className="grid grid-cols-1 items-start gap-6 2xl:grid-cols-2">
        <VehicleOverview />
        <ShipmentStatistics />
      </div>
    </div>
  );
}
