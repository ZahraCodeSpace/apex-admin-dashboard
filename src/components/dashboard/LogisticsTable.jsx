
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
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import {
  CarFront,
  MoreVertical,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  RefreshCw,
  Download,
  Share2,
} from "lucide-react";

/* -------------------- Vehicle Data -------------------- */

const vehicles = [
  { id: "VOL-468031", start: "Cagnes-sur-Mer, France", end: "Catania, Italy", warning: "No Warnings", progress: 49 },
  { id: "VOL-302781", start: "Köln, Germany", end: "Laspezia, Italy", warning: "Ecu Not Responding", progress: 24 },
  { id: "VOL-715822", start: "Chambray-lès-Tours, France", end: "Hamm, Germany", warning: "Oil Leakage", progress: 7 },
  { id: "VOL-451430", start: "Berlin, Germany", end: "Gelsenkirchen, Germany", warning: "No Warnings", progress: 95 },
  { id: "VOL-921577", start: "Cergy-Pontoise, France", end: "Berlin, Germany", warning: "No Warnings", progress: 65 },
  { id: "VOL-183204", start: "Paris, France", end: "Munich, Germany", warning: "No Warnings", progress: 83 },
  { id: "VOL-583921", start: "Lyon, France", end: "Stuttgart, Germany", warning: "Late Departure", progress: 61 },
  { id: "VOL-228614", start: "Nice, France", end: "Rome, Italy", warning: "Oil Leakage", progress: 18 },
  { id: "VOL-994513", start: "Hamburg, Germany", end: "Milan, Italy", warning: "No Warnings", progress: 72 },
  { id: "VOL-620184", start: "Amsterdam, Netherlands", end: "Berlin, Germany", warning: "Ecu Not Responding", progress: 44 },
  { id: "VOL-523708", start: "Albany, USA", end: "Wuppertal, Germany", warning: "Temperature Not Optimal", progress: 66 },
  { id: "VOL-676485", start: "Toledo, USA", end: "Magdeburg, Germany", warning: "Temperature Not Optimal", progress: 7 },
  { id: "VOL-514437", start: "Houston, USA", end: "Wiesbaden, Germany", warning: "Fuel Problems", progress: 27 },
  { id: "VOL-300198", start: "West Palm Beach, USA", end: "Dresden, Germany", warning: "Temperature Not Optimal", progress: 90 },
  { id: "VOL-960090", start: "Fort Lauderdale, USA", end: "Kiel, Germany", warning: "No Warnings", progress: 81 },
  { id: "VOL-372815", start: "Frankfurt, Germany", end: "Vienna, Austria", warning: "No Warnings", progress: 91 },
  { id: "VOL-841209", start: "Bordeaux, France", end: "Brussels, Belgium", warning: "Oil Leakage", progress: 32 },
  { id: "VOL-517630", start: "Düsseldorf, Germany", end: "Prague, Czechia", warning: "No Warnings", progress: 58 },
  { id: "VOL-294716", start: "Marseille, France", end: "Zurich, Switzerland", warning: "Late Departure", progress: 76 },
  { id: "VOL-730158", start: "Antwerp, Belgium", end: "Frankfurt, Germany", warning: "No Warnings", progress: 39 },
  { id: "VOL-618425", start: "Rome, Italy", end: "Lyon, France", warning: "Ecu Not Responding", progress: 12 },
  { id: "VOL-452801", start: "Munich, Germany", end: "Amsterdam, Netherlands", warning: "No Warnings", progress: 88 },
  { id: "VOL-915372", start: "Brussels, Belgium", end: "Paris, France", warning: "No Warnings", progress: 54 },
  { id: "VOL-328640", start: "Stuttgart, Germany", end: "Copenhagen, Denmark", warning: "Oil Leakage", progress: 21 },
  { id: "VOL-746219", start: "Milan, Italy", end: "Hamburg, Germany", warning: "No Warnings", progress: 67 },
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
      className={`whitespace-nowrap rounded-md border-0 px-2.5 py-1 text-[11px] font-medium leading-4 xl:text-[12px] ${
        styles[warning] || "bg-[#F0F0F1] text-[#6F6B7D]"
      }`}
    >
      {warning}
    </Badge>
  );
}

/* -------------------- Progress Bar -------------------- */

function VehicleProgress({ value }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <Progress
        value={value}
        aria-label={`Progress ${value}%`}
        className="min-w-0 flex-1"
        trackClassName="!h-[8px] !bg-[#F1F0F2]"
        indicatorClassName="!bg-[#7367F0]"
      />

      <span className="w-[36px] shrink-0 text-right text-[13px] text-[#6F6B7D]">
        {value}%
      </span>
    </div>
  );
}

/* -------------------- Vehicle Row -------------------- */

function VehicleRow({ vehicle, selected, onSelect }) {
  return (
    <TableRow className="h-[61px] border-b border-[#E8E7EC] hover:bg-[#FAFAFC]">
      <TableCell className="px-2 text-center align-middle">
        <Checkbox
          checked={selected}
          onCheckedChange={onSelect}
          aria-label={`Select ${vehicle.id}`}
          className="mx-auto size-[18px]"
        />
      </TableCell>

      <TableCell className="px-3 align-middle">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#F0F0F1]">
            <CarFront
              size={24}
              strokeWidth={2}
              className="text-[#777783]"
            />
          </div>

          <span className="whitespace-nowrap text-[13px] font-medium text-[#4B465C] xl:text-[14px]">
            {vehicle.id}
          </span>
        </div>
      </TableCell>

      <TableCell className="px-3 align-middle">
        <span className="whitespace-nowrap text-[13px] text-[#6F6B7D] xl:text-[14px]">
          {vehicle.start}
        </span>
      </TableCell>

      <TableCell className="px-3 align-middle">
        <span className="whitespace-nowrap text-[13px] text-[#6F6B7D] xl:text-[14px]">
          {vehicle.end}
        </span>
      </TableCell>

      <TableCell className="px-3 align-middle">
        <WarningBadge warning={vehicle.warning} />
      </TableCell>

      <TableCell className="px-3 align-middle">
        <VehicleProgress value={vehicle.progress} />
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
      className={`!h-8 !w-8 !shrink-0 !rounded-lg !p-0 text-[12px] shadow-none sm:!h-9 sm:!w-9 sm:text-[13px] lg:!h-10 lg:!w-10 ${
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
  const [actionMessage, setActionMessage] = useState("");

  const totalPages = Math.ceil(vehicles.length / PAGE_SIZE);

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const currentVehicles = vehicles.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const startEntry = startIndex + 1;
  const endEntry = Math.min(startIndex + PAGE_SIZE, vehicles.length);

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
    if (checked === true) {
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

  /* -------------------- Menu Actions -------------------- */

  function handleRefresh() {
    setCurrentPage(1);
    setSelectedIds([]);
    setActionMessage("Vehicle table refreshed.");
  }

  function handleDownload() {
    const headers = [
      "Vehicle ID",
      "Starting Route",
      "Ending Route",
      "Warning",
      "Progress",
    ];

    const rows = vehicles.map((vehicle) => [
      vehicle.id,
      vehicle.start,
      vehicle.end,
      vehicle.warning,
      `${vehicle.progress}%`,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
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
    link.download = "vehicles-report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    setActionMessage("Vehicle report downloaded.");
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setActionMessage("Page link copied to clipboard.");
    } catch {
      setActionMessage("Could not copy the page link.");
    }
  }

  return (
    <>
      <section className="mt-6 w-full min-w-0 max-w-full">
        <Card className="!flex !w-full !min-w-0 !max-w-full !flex-col !gap-0 !overflow-hidden !rounded-lg !border !border-[#EBE9F1] !bg-white !p-0 !text-[#4B465C] !shadow-[0_3px_12px_rgba(75,70,92,0.07)]">

          {/* Header */}

          <CardHeader className="!flex !h-[72px] !min-h-[72px] !flex-row !items-center !justify-between !gap-0 !border-b !border-[#E8E7EC] !px-4 !py-0 sm:!h-[84px] sm:!min-h-[84px] sm:!px-6">
            <CardTitle className="!text-[17px] !font-medium !leading-6 !text-[#4B465C] sm:!text-[18px]">
              Course you are taking
            </CardTitle>

            <DropdownMenu>
             <DropdownMenuTrigger
  aria-label="Vehicle table options"
  className="flex size-9 items-center justify-center rounded-lg text-[#A5A3AE] outline-none transition-colors hover:bg-[#F5F5F7] hover:text-[#7367F0] focus-visible:ring-2 focus-visible:ring-[#7367F0]/30"
>
  <MoreVertical size={19} />
</DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-44 rounded-lg border border-[#EBE9F1] bg-white p-1.5 shadow-lg"
              >
                <DropdownMenuItem
                  onSelect={handleRefresh}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2.5 text-[13px] text-[#4B465C] focus:bg-[#F5F4FF] focus:text-[#7367F0]"
                >
                  <RefreshCw size={16} />
                  Refresh
                </DropdownMenuItem>

                <DropdownMenuItem
                  onSelect={handleDownload}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2.5 text-[13px] text-[#4B465C] focus:bg-[#F5F4FF] focus:text-[#7367F0]"
                >
                  <Download size={16} />
                  Download
                </DropdownMenuItem>

                <DropdownMenuItem
                  onSelect={handleShare}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2.5 text-[13px] text-[#4B465C] focus:bg-[#F5F4FF] focus:text-[#7367F0]"
                >
                  <Share2 size={16} />
                  Share
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>

          <CardContent className="!w-full !min-w-0 !p-0">

            {/* Table Scroll Area */}

            <div
              className="w-full min-w-0 overflow-x-auto overflow-y-hidden overscroll-x-contain"
              style={{
                WebkitOverflowScrolling: "touch",
                scrollbarWidth: "thin",
                scrollbarColor: "#A5A3AE #F1F0F2",
              }}
              role="region"
              aria-label="Vehicles table, scroll horizontally to see all columns"
              tabIndex={0}
            >
              <Table className="w-full min-w-[1050px] table-fixed border-collapse">
                <colgroup>
                  <col style={{ width: "4.3%" }} />
                  <col style={{ width: "18%" }} />
                  <col style={{ width: "21.3%" }} />
                  <col style={{ width: "19%" }} />
                  <col style={{ width: "17%" }} />
                  <col style={{ width: "20.4%" }} />
                </colgroup>

                <TableHeader>
                  <TableRow className="!h-[60px] !border-b !border-[#E8E7EC] hover:!bg-transparent">
                    <TableHead className="!px-2 text-center align-middle">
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

                    <TableHead className="!px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Location
                    </TableHead>

                    <TableHead className="!px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Starting Route
                    </TableHead>

                    <TableHead className="!px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Ending Route
                    </TableHead>

                    <TableHead className="!px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
                      Warnings
                    </TableHead>

                    <TableHead className="!px-3 text-left align-middle text-[13px] font-medium uppercase text-[#4B465C]">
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

            {/* Action Feedback */}

            {actionMessage && (
              <div
                role="status"
                aria-live="polite"
                className="border-t border-[#E8E7EC] px-4 py-2 text-[12px] text-[#7367F0] sm:px-6"
              >
                {actionMessage}
              </div>
            )}

            {/* Pagination */}

            <div className="flex min-w-0 flex-col items-center gap-3 px-3 py-4 sm:flex-row sm:justify-between sm:px-6">
              <p className="text-[12px] text-[#A5A3AE] sm:text-[14px]">
                Showing {startEntry} to {endEntry} of {vehicles.length} entries
              </p>

              <div className="flex w-full items-center justify-center gap-1 sm:w-auto sm:gap-1.5">
                <PageButton
                  label="First page"
                  disabled={currentPage === 1}
                  onClick={() => changePage(1)}
                >
                  <ChevronsLeft size={15} />
                </PageButton>

                <PageButton
                  label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => changePage(currentPage - 1)}
                >
                  <ChevronLeft size={15} />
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
                  <ChevronRight size={15} />
                </PageButton>

                <PageButton
                  label="Last page"
                  disabled={currentPage === totalPages}
                  onClick={() => changePage(totalPages)}
                >
                  <ChevronsRight size={15} />
                </PageButton>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}

      <footer className="mt-8 flex w-full min-w-0 flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-6 text-[13px] text-[#A5A3AE] sm:text-[14px]">
        <p>
          © 2026, Made with{" "}
          <span className="text-[#EA5455]">♥</span> by{" "}
          <span className="font-medium text-[#7367F0]">
            PIXINVENT
          </span>
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
