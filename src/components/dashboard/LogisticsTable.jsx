
"use client";

import { useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  CarFront,
  MoreVertical,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from "lucide-react";

/* -------------------- Vehicle Data -------------------- */

const vehicles = [
  {
    id: "VOL-468031",
    start: "Cagnes-sur-Mer, France",
    end: "Catania, Italy",
    warning: "No Warnings",
    progress: 49,
  },
  {
    id: "VOL-302781",
    start: "Köln, Germany",
    end: "Laspezia, Italy",
    warning: "Ecu Not Responding",
    progress: 24,
  },
  {
    id: "VOL-715822",
    start: "Chambray-lès-Tours, France",
    end: "Hamm, Germany",
    warning: "Oil Leakage",
    progress: 7,
  },
  {
    id: "VOL-451430",
    start: "Berlin, Germany",
    end: "Gelsenkirchen, Germany",
    warning: "No Warnings",
    progress: 95,
  },
  {
    id: "VOL-921577",
    start: "Cergy-Pontoise, France",
    end: "Berlin, Germany",
    warning: "No Warnings",
    progress: 65,
  },
  {
    id: "VOL-183204",
    start: "Paris, France",
    end: "Munich, Germany",
    warning: "No Warnings",
    progress: 83,
  },
  {
    id: "VOL-583921",
    start: "Lyon, France",
    end: "Stuttgart, Germany",
    warning: "Late Departure",
    progress: 61,
  },
  {
    id: "VOL-228614",
    start: "Nice, France",
    end: "Rome, Italy",
    warning: "Oil Leakage",
    progress: 18,
  },
  {
    id: "VOL-994513",
    start: "Hamburg, Germany",
    end: "Milan, Italy",
    warning: "No Warnings",
    progress: 72,
  },
  {
    id: "VOL-620184",
    start: "Amsterdam, Netherlands",
    end: "Berlin, Germany",
    warning: "Ecu Not Responding",
    progress: 44,
  },
  {
    id: "VOL-523708",
    start: "Albany, USA",
    end: "Wuppertal, Germany",
    warning: "Temperature Not Optimal",
    progress: 66,
  },
  {
    id: "VOL-676485",
    start: "Toledo, USA",
    end: "Magdeburg, Germany",
    warning: "Temperature Not Optimal",
    progress: 7,
  },
  {
    id: "VOL-514437",
    start: "Houston, USA",
    end: "Wiesbaden, Germany",
    warning: "Fuel Problems",
    progress: 27,
  },
  {
    id: "VOL-300198",
    start: "West Palm Beach, USA",
    end: "Dresden, Germany",
    warning: "Temperature Not Optimal",
    progress: 90,
  },
  {
    id: "VOL-960090",
    start: "Fort Lauderdale, USA",
    end: "Kiel, Germany",
    warning: "No Warnings",
    progress: 81,
  },
  {
    id: "VOL-372815",
    start: "Frankfurt, Germany",
    end: "Vienna, Austria",
    warning: "No Warnings",
    progress: 91,
  },
  {
    id: "VOL-841209",
    start: "Bordeaux, France",
    end: "Brussels, Belgium",
    warning: "Oil Leakage",
    progress: 32,
  },
  {
    id: "VOL-517630",
    start: "Düsseldorf, Germany",
    end: "Prague, Czechia",
    warning: "No Warnings",
    progress: 58,
  },
  {
    id: "VOL-294716",
    start: "Marseille, France",
    end: "Zurich, Switzerland",
    warning: "Late Departure",
    progress: 76,
  },
  {
    id: "VOL-730158",
    start: "Antwerp, Belgium",
    end: "Frankfurt, Germany",
    warning: "No Warnings",
    progress: 39,
  },
  {
    id: "VOL-618425",
    start: "Rome, Italy",
    end: "Lyon, France",
    warning: "Ecu Not Responding",
    progress: 12,
  },
  {
    id: "VOL-452801",
    start: "Munich, Germany",
    end: "Amsterdam, Netherlands",
    warning: "No Warnings",
    progress: 88,
  },
  {
    id: "VOL-915372",
    start: "Brussels, Belgium",
    end: "Paris, France",
    warning: "No Warnings",
    progress: 54,
  },
  {
    id: "VOL-328640",
    start: "Stuttgart, Germany",
    end: "Copenhagen, Denmark",
    warning: "Oil Leakage",
    progress: 21,
  },
  {
    id: "VOL-746219",
    start: "Milan, Italy",
    end: "Hamburg, Germany",
    warning: "No Warnings",
    progress: 67,
  },
];

const PAGE_SIZE = 5;

/* -------------------- Warning Badge -------------------- */

function WarningBadge({ warning }) {
  const styles = {
    "No Warnings": "bg-[#DDF5EA] text-[#28C76F]",
    "Ecu Not Responding": "bg-[#FDE4E4] text-[#EA5455]",
    "Oil Leakage": "bg-[#DDF6F8] text-[#00B8D9]",
    "Late Departure": "bg-[#FFF0DC] text-[#FF9F43]",
    "Temperature Not Optimal": "bg-[#FFF0DC] text-[#FF9F43]",
    "Fuel Problems": "bg-[#EAE7FB] text-[#7367F0]",
  };

  return (
    <Badge
      className={`max-w-full whitespace-nowrap rounded-md border-0 px-2.5 py-1 text-[12px] font-medium leading-4 ${
        styles[warning] || "bg-[#F0F0F1] text-[#6F6B7D]"
      }`}
    >
      {warning}
    </Badge>
  );
}

/* -------------------- Vehicle Row -------------------- */

function VehicleRow({ vehicle, selected, onSelect }) {
  return (
    <TableRow className="h-[61px] border-b border-[#E8E7EC] hover:bg-[#FAFAFC]">
      <TableCell className="w-[4.3%] px-2 text-center align-middle">
        <Checkbox
          checked={selected}
          onCheckedChange={onSelect}
          aria-label={`Select ${vehicle.id}`}
          className="mx-auto size-[18px]"
        />
      </TableCell>

      <TableCell className="w-[18%] px-3 align-middle">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#F0F0F1]">
            <CarFront
              size={24}
              strokeWidth={2}
              className="text-[#777783]"
            />
          </div>

          <span className="whitespace-nowrap text-[14px] font-medium text-[#4B465C]">
            {vehicle.id}
          </span>
        </div>
      </TableCell>

      <TableCell className="w-[21.3%] px-3 align-middle">
        <span className="whitespace-nowrap text-[14px] text-[#6F6B7D]">
          {vehicle.start}
        </span>
      </TableCell>

      <TableCell className="w-[19%] px-3 align-middle">
        <span className="whitespace-nowrap text-[14px] text-[#6F6B7D]">
          {vehicle.end}
        </span>
      </TableCell>

      <TableCell className="w-[17%] px-3 align-middle">
        <WarningBadge warning={vehicle.warning} />
      </TableCell>

      <TableCell className="w-[20.4%] px-3 align-middle">
        <div className="flex items-center gap-3">
          <Progress
            value={vehicle.progress}
            aria-label={`Progress ${vehicle.progress}%`}
            className="min-w-0 flex-1"
            trackClassName="!h-[8px] !bg-[#F1F0F2]"
            indicatorClassName="!bg-[#7367F0]"
          />

          <span className="w-[36px] shrink-0 text-right text-[14px] text-[#6F6B7D]">
            {vehicle.progress}%
          </span>
        </div>
      </TableCell>
    </TableRow>
  );
}

/* -------------------- Pagination Button -------------------- */

function PageButton({
  children,
  onClick,
  disabled = false,
  active = false,
  label,
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`!h-10 !w-10 !shrink-0 !rounded-lg !p-0 text-[14px] shadow-none ${
        active
          ? "!bg-[#7367F0] !text-white hover:!bg-[#6558E8]"
          : disabled
            ? "!bg-[#F6F6F7] !text-[#C4C4C8]"
            : "!bg-[#F0F0F1] !text-[#4B465C] hover:!bg-[#E5E4E9]"
      }`}
    >
      {children}
    </Button>
  );
}

/* -------------------- Main Component -------------------- */

export default function LogisticsTable() {
  const [currentPage, setCurrentPage] = useState(3);
  const [selectedIds, setSelectedIds] = useState([]);

  const totalPages = Math.ceil(vehicles.length / PAGE_SIZE);

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const currentVehicles = vehicles.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const startEntry = startIndex + 1;

  const endEntry = Math.min(
    startIndex + PAGE_SIZE,
    vehicles.length
  );

  const currentPageIds = currentVehicles.map(
    (vehicle) => vehicle.id
  );

  const allCurrentSelected =
    currentPageIds.length > 0 &&
    currentPageIds.every((id) => selectedIds.includes(id));

  const someCurrentSelected =
    currentPageIds.some((id) => selectedIds.includes(id));

  function toggleVehicle(id) {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function toggleCurrentPage(checked) {
    if (checked) {
      setSelectedIds((previous) =>
        [...new Set([...previous, ...currentPageIds])]
      );
    } else {
      setSelectedIds((previous) =>
        previous.filter((id) => !currentPageIds.includes(id))
      );
    }
  }

  function changePage(page) {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  }

  return (
    <>
      {/* Vehicles Table */}

      <section className="mt-6 w-full">
        <Card className="!flex !w-full !flex-col !gap-0 !overflow-hidden !rounded-lg !border !border-[#EBE9F1] !bg-white !p-0 !text-[#4B465C] !shadow-[0_3px_12px_rgba(75,70,92,0.07)]">

          {/* Table Title */}

          <CardHeader className="!flex !h-[84px] !min-h-[84px] !flex-row !items-center !justify-between !gap-0 !border-b !border-[#E8E7EC] !px-6 !py-0">
            <CardTitle className="!text-[18px] !font-medium !leading-6 !text-[#4B465C]">
              Course you are taking
            </CardTitle>

            <MoreVertical
              size={19}
              className="shrink-0 text-[#A5A3AE]"
            />
          </CardHeader>

          <CardContent className="!w-full !p-0">

            {/* Table */}

            <div className="w-full overflow-hidden">
              <Table className="w-full table-fixed border-collapse">

                <TableHeader>
                  <TableRow className="!h-[60px] !border-b !border-[#E8E7EC] hover:!bg-transparent">

                    <TableHead className="w-[4.3%] !px-2 text-center align-middle">
                      <Checkbox
                        checked={allCurrentSelected}
                        indeterminate={
                          someCurrentSelected && !allCurrentSelected
                        }
                        onCheckedChange={toggleCurrentPage}
                        aria-label="Select all vehicles on this page"
                        className="mx-auto size-[18px]"
                      />
                    </TableHead>

                    <TableHead className="w-[18%] !px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Location
                    </TableHead>

                    <TableHead className="w-[21.3%] !px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Starting Route
                    </TableHead>

                    <TableHead className="w-[19%] !px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Ending Route
                    </TableHead>

                    <TableHead className="w-[17%] !px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Warnings
                    </TableHead>

                    <TableHead className="w-[20.4%] !px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Progress
                    </TableHead>

                  </TableRow>
                </TableHeader>

                <TableBody>
                  {currentVehicles.map((vehicle) => (
                    <VehicleRow
                      key={vehicle.id}
                      vehicle={vehicle}
                      selected={selectedIds.includes(vehicle.id)}
                      onSelect={() => toggleVehicle(vehicle.id)}
                    />
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}

            <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 px-6 py-3">

              <p className="text-[14px] text-[#A5A3AE]">
                Showing {startEntry} to {endEntry} of {vehicles.length} entries
              </p>

              <div className="flex flex-wrap items-center gap-2">

                <PageButton
                  label="First page"
                  disabled={currentPage === 1}
                  onClick={() => changePage(1)}
                >
                  <ChevronsLeft size={18} />
                </PageButton>

                <PageButton
                  label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => changePage(currentPage - 1)}
                >
                  <ChevronLeft size={18} />
                </PageButton>

                {Array.from({ length: totalPages }, (_, index) => {
                  const page = index + 1;

                  return (
                    <PageButton
                      key={page}
                      active={currentPage === page}
                      onClick={() => changePage(page)}
                      label={`Page ${page}`}
                    >
                      {page}
                    </PageButton>
                  );
                })}

                <PageButton
                  label="Next page"
                  disabled={currentPage === totalPages}
                  onClick={() => changePage(currentPage + 1)}
                >
                  <ChevronRight size={18} />
                </PageButton>

                <PageButton
                  label="Last page"
                  disabled={currentPage === totalPages}
                  onClick={() => changePage(totalPages)}
                >
                  <ChevronsRight size={18} />
                </PageButton>

              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Dashboard Footer */}

      <footer className="mt-10 flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-6 text-[14px] text-[#A5A3AE]">

        <p>
          © 2026, Made with{" "}
          <span className="text-[#EA5455]">♥</span> by{" "}
          <span className="font-medium text-[#7367F0]">
            PIXINVENT
          </span>
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="cursor-pointer hover:text-[#7367F0]">
            License
          </span>

          <span className="cursor-pointer hover:text-[#7367F0]">
            More Themes
          </span>

          <span className="cursor-pointer hover:text-[#7367F0]">
            Documentation
          </span>

          <span className="cursor-pointer hover:text-[#7367F0]">
            Support
          </span>
        </div>
      </footer>
    </>
  );
}
