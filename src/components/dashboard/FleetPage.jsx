"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import {
  CarFront,
  ChevronRight,
  ChevronDown,
  X,
  Menu,
  CheckCircle2,
  MapPin,
  Clock3,
  PackageCheck,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const FleetMap = dynamic(() => import("./FleetMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-[#f1f3f5] text-sm text-[#8a8697] dark:bg-[#252336] dark:text-[#aaa6bb]">
      Loading map...
    </div>
  ),
});

const vehicles = [
  {
    id: "VOL-342808",
    location: "Chelsea, NY, USA",
    coordinates: [40.7465, -74.0014],
    progress: 88,
    stages: [
      {
        title: "TRACKING NUMBER CREATED",
        person: "Veronica Herman",
        date: "Sep 01, 7:53 AM",
        status: "completed",
      },
      {
        title: "OUT FOR DELIVERY",
        person: "Veronica Herman",
        date: "Sep 03, 8:02 AM",
        status: "completed",
      },
      {
        title: "ARRIVED",
        person: "Helen Jacobs",
        date: "Sep 03, 8:02 AM",
        status: "current",
      },
    ],
  },
  {
    id: "VOL-954784",
    location: "Lincoln Harbor, NY, USA",
    coordinates: [40.7604, -74.0226],
    progress: 65,
    stages: [
      {
        title: "TRACKING NUMBER CREATED",
        person: "Michael Scott",
        date: "Sep 02, 9:15 AM",
        status: "completed",
      },
      {
        title: "IN TRANSIT",
        person: "Michael Scott",
        date: "Sep 03, 10:20 AM",
        status: "current",
      },
      {
        title: "OUT FOR DELIVERY",
        person: "Pending",
        date: "Expected Sep 04",
        status: "pending",
      },
    ],
  },
  {
    id: "VOL-342808",
    location: "Midtown East, NY, USA",
    coordinates: [40.7549, -73.9712],
    progress: 42,
    stages: [
      {
        title: "TRACKING NUMBER CREATED",
        person: "James Wilson",
        date: "Sep 02, 8:30 AM",
        status: "completed",
      },
      {
        title: "IN TRANSIT",
        person: "James Wilson",
        date: "Sep 03, 11:10 AM",
        status: "current",
      },
      {
        title: "ARRIVED",
        person: "Pending",
        date: "Expected Sep 05",
        status: "pending",
      },
    ],
  },
  {
    id: "VOL-343908",
    location: "Hoboken, NY, USA",
    coordinates: [40.744, -74.0324],
    progress: 31,
    stages: [
      {
        title: "TRACKING NUMBER CREATED",
        person: "Helen Jacobs",
        date: "Sep 02, 10:00 AM",
        status: "completed",
      },
      {
        title: "IN TRANSIT",
        person: "Helen Jacobs",
        date: "Sep 03, 12:15 PM",
        status: "current",
      },
      {
        title: "ARRIVED",
        person: "Pending",
        date: "Expected Sep 05",
        status: "pending",
      },
    ],
  },
];

const ANIMATION_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

const OPEN_DURATION = 1000;
const CLOSE_DURATION = 800;

function VehicleTimeline({ stages }) {
  return (
    <div className="mt-7 space-y-0">
      {stages.map((stage, index) => {
        const completed = stage.status === "completed";
        const current = stage.status === "current";

        return (
          <div
            key={`${stage.title}-${index}`}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {index !== stages.length - 1 && (
              <div className="absolute left-[9px] top-[20px] h-[calc(100%-12px)] border-l border-dashed border-[#e7e7e9] dark:border-[#514d65]" />
            )}

            <div className="relative z-10 shrink-0">
              {completed ? (
                <CheckCircle2
                  size={19}
                  className="text-[#28c76f]"
                  strokeWidth={2.2}
                />
              ) : current ? (
                <MapPin
                  size={19}
                  className="text-[#7367f0]"
                  strokeWidth={2.2}
                />
              ) : (
                <Clock3
                  size={19}
                  className="text-[#c8c5ce] dark:text-[#77738b]"
                  strokeWidth={2}
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p
                className={`text-[12px] font-semibold tracking-[0.3px] ${
                  completed
                    ? "text-[#28c76f]"
                    : current
                      ? "text-[#7367f0]"
                      : "text-[#a5a2ad] dark:text-[#aaa6bb]"
                }`}
              >
                {stage.title}
              </p>

              <p className="mt-1 text-[14px] font-medium text-[#4b465c] dark:text-[#e2dff0]">
                {stage.person}
              </p>

              <p className="mt-1 text-[12px] text-[#a5a2ad] dark:text-[#aaa6bb]">
                {stage.date}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function VehicleItem({ vehicle, selected, expanded, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className={`flex w-full items-center gap-4 rounded-lg px-3 py-4 text-left transition-colors duration-200 ${
        selected
          ? "bg-[#f8f7ff] dark:bg-[#3b3750]"
          : "hover:bg-[#f8f7fa] dark:bg-[#2f2b3d] dark:hover:bg-[#3b3750]"
      }`}
    >
      <span className="flex size-[43px] shrink-0 items-center justify-center rounded-full bg-[#f1f1f3] text-[#85818f] dark:bg-[#48445d] dark:text-[#d2cee2]">
        <CarFront size={24} strokeWidth={1.8} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-medium text-[#4b465c] dark:text-white">
          {vehicle.id}
        </span>

        <span className="mt-1 block truncate text-[14px] text-[#6f6b7d] dark:text-[#c4c1d0]">
          {vehicle.location}
        </span>
      </span>

      {expanded ? (
        <ChevronDown
          size={19}
          className="shrink-0 text-[#7367f0]"
        />
      ) : (
        <ChevronRight
          size={19}
          className="shrink-0 text-[#4b465c] dark:text-[#c4c1d0]"
        />
      )}
    </button>
  );
}

function VehicleDetails({ vehicle, mobile = false }) {
  return (
    <div
      className={`bg-transparent px-3 dark:bg-[#2f2b3d] ${
        mobile ? "pb-4 pt-3" : "pb-5 pt-4"
      }`}
    >
      <div
        className={`flex items-center justify-between text-[#5d596c] dark:text-[#d2cee2] ${
          mobile ? "text-[13px]" : "text-[14px]"
        }`}
      >
        <span>Delivery Process</span>
        <span className="font-medium">{vehicle.progress}%</span>
      </div>

      <div className="mt-2 h-[6px] overflow-hidden rounded-full bg-[#eeedf0] dark:bg-[#514d65]">
        <div
          className="h-full rounded-full bg-[#7367f0] transition-all duration-500"
          style={{ width: `${vehicle.progress}%` }}
        />
      </div>

      <VehicleTimeline stages={vehicle.stages} />
    </div>
  );
}

function AnimatedVehicleDetails({ vehicle, expanded, mobile = false }) {
  return (
    <div
      aria-hidden={!expanded}
      className="grid"
      style={{
        gridTemplateRows: expanded ? "1fr" : "0fr",
        transition: `grid-template-rows ${
          expanded ? OPEN_DURATION : CLOSE_DURATION
        }ms ${ANIMATION_EASING}`,
      }}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          style={{
            opacity: expanded ? 1 : 0,
            transform: expanded ? "translateY(0)" : "translateY(-8px)",
            transition: `opacity ${
              expanded ? 650 : 400
            }ms ${ANIMATION_EASING}, transform ${
              expanded ? OPEN_DURATION : CLOSE_DURATION
            }ms ${ANIMATION_EASING}`,
            transitionDelay: expanded ? "50ms" : "0ms",
          }}
        >
          <VehicleDetails vehicle={vehicle} mobile={mobile} />
        </div>
      </div>
    </div>
  );
}

export default function FleetPage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(0);

  const [desktopPanelOpen, setDesktopPanelOpen] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);

  const selectedVehicle = vehicles[selectedIndex];

  function selectVehicle(index) {
    setSelectedIndex(index);

    setExpandedIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  }

  function renderVehicleList(mobile = false) {
    return vehicles.map((vehicle, index) => {
      const expanded = expandedIndex === index;

      return (
        <div key={`${vehicle.id}-${index}`}>
          <VehicleItem
            vehicle={vehicle}
            selected={selectedIndex === index}
            expanded={expanded}
            onClick={() => selectVehicle(index)}
          />

          <AnimatedVehicleDetails
            vehicle={vehicle}
            expanded={expanded}
            mobile={mobile}
          />
        </div>
      );
    });
  }

  return (
    <div className="relative isolate h-[calc(100svh-155px)] min-h-[520px] w-full overflow-hidden rounded-xl border border-[#eeedf0] bg-white shadow-[0_3px_12px_#28243d0a] dark:border-[#3b3750] dark:bg-[#252336]">
      <div className="flex h-full w-full">
        {/* Desktop Fleet Panel */}
        <aside
          aria-hidden={!desktopPanelOpen}
          style={{
            width: desktopPanelOpen ? 388 : 0,
            flexBasis: desktopPanelOpen ? 388 : 0,
            minWidth: 0,
            transition: `width ${
              desktopPanelOpen ? OPEN_DURATION : CLOSE_DURATION
            }ms ${ANIMATION_EASING}, flex-basis ${
              desktopPanelOpen ? OPEN_DURATION : CLOSE_DURATION
            }ms ${ANIMATION_EASING}`,
            borderRightWidth: desktopPanelOpen ? 1 : 0,
          }}
          className="relative z-10 hidden h-full shrink-0 flex-col overflow-hidden border-[#eeedf0] bg-[#f8f7fa] dark:border-[#3b3750] dark:bg-[#252336] lg:flex"
        >
          <div
            style={{
              width: 388,
              minWidth: 388,
              opacity: desktopPanelOpen ? 1 : 0,
              transition: `opacity ${
                desktopPanelOpen ? 650 : 450
              }ms ${ANIMATION_EASING}`,
              transitionDelay: desktopPanelOpen ? "150ms" : "0ms",
              pointerEvents: desktopPanelOpen ? "auto" : "none",
            }}
            className="flex h-full flex-col"
          >
            <div className="flex items-center justify-between px-6 pb-3 pt-6">
              <h1 className="text-[20px] font-medium text-[#4b465c] dark:text-white">
                Fleet
              </h1>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable] px-3 pb-5">
              {renderVehicleList()}
            </div>
          </div>
        </aside>

        {/* Map */}
        <div className="relative min-w-0 flex-1">
          <FleetMap
            vehicles={vehicles}
            selectedIndex={selectedIndex}
            onSelectVehicle={(index) => {
              setSelectedIndex(index);
              setExpandedIndex(index);
            }}
          />
        </div>
      </div>

      {/* Desktop Panel Toggle */}
      <button
        type="button"
        onClick={() => setDesktopPanelOpen((open) => !open)}
        aria-label={
          desktopPanelOpen ? "Collapse fleet panel" : "Expand fleet panel"
        }
        aria-expanded={desktopPanelOpen}
        style={{
          left: desktopPanelOpen ? 400 : 12,
          transition: `left ${
            desktopPanelOpen ? OPEN_DURATION : CLOSE_DURATION
          }ms ${ANIMATION_EASING}, background-color 200ms ease`,
        }}
        className="absolute top-3 z-[450] hidden size-10 items-center justify-center rounded-lg border border-[#eeedf0] bg-white text-[#4b465c] shadow-md hover:bg-[#f8f7fa] dark:border-[#514d65] dark:bg-[#3b3750] dark:text-white dark:hover:bg-[#514d65] lg:flex"
      >
        {desktopPanelOpen ? (
          <PanelLeftClose size={19} />
        ) : (
          <PanelLeftOpen size={19} />
        )}
      </button>

      {/* Mobile Fleet Panel */}
      <div
        aria-hidden={!panelOpen}
        style={{
          transform: panelOpen ? "translateX(0)" : "translateX(-100%)",
          opacity: panelOpen ? 1 : 0.96,
          transition: `transform ${
            panelOpen ? OPEN_DURATION : CLOSE_DURATION
          }ms ${ANIMATION_EASING}, opacity ${
            panelOpen ? 650 : 450
          }ms ${ANIMATION_EASING}`,
          pointerEvents: panelOpen ? "auto" : "none",
          visibility: "visible",
        }}
        className="absolute inset-0 z-[500] flex h-full w-full flex-col overflow-hidden bg-white dark:bg-[#252336] lg:hidden"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#eeedf0] px-5 pb-3 pt-5 dark:border-[#3b3750]">
          <h1 className="text-[20px] font-medium text-[#4b465c] dark:text-white">
            Fleet
          </h1>

          <button
            type="button"
            onClick={() => setPanelOpen(false)}
            aria-label="Close fleet panel"
            className="flex size-9 items-center justify-center rounded-full text-[#85818f] transition-colors duration-200 hover:bg-[#f5f4f8] dark:text-[#c4c1d0] dark:hover:bg-[#3b3750]"
          >
            <X size={21} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable] px-3 pb-5 pt-2">
          {renderVehicleList(true)}
        </div>
      </div>

      {/* Reopen Mobile Fleet Panel */}
      <button
        type="button"
        onClick={() => setPanelOpen(true)}
        aria-label="Open fleet panel"
        style={{
          opacity: panelOpen ? 0 : 1,
          transform: panelOpen ? "translateX(-12px)" : "translateX(0)",
          transition: `opacity ${
            panelOpen ? 450 : 650
          }ms ${ANIMATION_EASING}, transform ${
            panelOpen ? CLOSE_DURATION : OPEN_DURATION
          }ms ${ANIMATION_EASING}`,
          pointerEvents: panelOpen ? "none" : "auto",
        }}
        className="absolute left-3 top-3 z-[450] flex items-center gap-2 rounded-lg border border-[#eeedf0] bg-white px-4 py-3 text-sm font-medium text-[#4b465c] shadow-lg hover:bg-[#f8f7fa] dark:border-[#514d65] dark:bg-[#3b3750] dark:text-white dark:hover:bg-[#514d65] lg:hidden"
      >
        <Menu size={18} />
        Fleet
        <ChevronDown size={16} />
      </button>

      {/* Selected Vehicle Indicator */}
      <div className="absolute bottom-4 right-4 z-[400] hidden rounded-lg border border-[#eeedf0] bg-white/95 px-3 py-2 shadow-md dark:border-[#514d65] dark:bg-[#2f2b3d]/95 sm:block">
        <div className="flex items-center gap-2 text-xs text-[#6f6b7d] dark:text-[#d2cee2]">
          <PackageCheck size={16} className="text-[#7367f0]" />
          <span>{selectedVehicle.id}</span>
        </div>
      </div>
    </div>
  );
}