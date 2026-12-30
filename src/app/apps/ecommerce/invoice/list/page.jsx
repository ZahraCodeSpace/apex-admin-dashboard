"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  Search,
  Users,
  FileText,
  CheckCheck,
  Ban,
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Check,
  ArrowDownToLine,
  Play,
  Mail,
  MoreVertical,
  Trash2,
  Eye,
  Copy,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusConfig = {
  accepted: {
    label: "Accepted",
    icon: Check,
    color: "bg-[#d9f7e8] text-[#28c76f]",
  },
  downloaded: {
    label: "Downloaded",
    icon: ArrowDownToLine,
    color: "bg-[#d9f5f8] text-[#00cfe8]",
  },
  draft: {
    label: "Draft",
    icon: Play,
    color: "bg-[#eeeeef] text-[#82868b]",
  },
  sent: {
    label: "Sent",
    icon: Mail,
    color: "bg-[#eee8ff] text-[#7367f0]",
  },
};

const statusOptions = [
  { label: "All Status", value: "all" },
  { label: "Accepted", value: "accepted" },
  { label: "Downloaded", value: "downloaded" },
  { label: "Draft", value: "draft" },
  { label: "Sent", value: "sent" },
];

const stats = [
  { key: "clients", label: "Clients", icon: Users, type: "number" },
  { key: "invoices", label: "Invoices", icon: FileText, type: "number" },
  { key: "paid", label: "Paid", icon: CheckCheck, type: "currency" },
  { key: "unpaid", label: "Unpaid", icon: Ban, type: "currency" },
];

function formatAmount(value) {
  const amount = Number(value || 0);

  return amount < 0
    ? `-$${Math.abs(amount).toLocaleString("en-US")}`
    : `$${amount.toLocaleString("en-US")}`;
}

function formatStat(value, type) {
  if (type === "number") {
    return Number(value || 0).toLocaleString("en-US");
  }

  const amount = Number(value || 0);

  return amount >= 1000
    ? `$${(amount / 1000).toFixed(2)}k`
    : formatAmount(amount);
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StatCard({ item, value }) {
  const Icon = item.icon;

  return (
    <div className="flex min-w-0 flex-1 items-center justify-between gap-3 px-5 py-5 lg:px-6">
      <div className="min-w-0">
        <p className="text-[24px] font-medium leading-8 text-[#444050]">
          {formatStat(value, item.type)}
        </p>
        <p className="mt-1 text-[15px] text-[#6d6b77]">
          {item.label}
        </p>
      </div>

      <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[#f1f0f2] text-[#55535c]">
        <Icon size={21} strokeWidth={1.8} />
      </div>
    </div>
  );
}

function SelectionButton({ checked, onClick, label }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={onClick}
      aria-label={label}
      className={`size-[19px] rounded-[4px] border p-0 shadow-none ${
        checked
          ? "border-[#7367f0] bg-[#7367f0] text-white hover:bg-[#685dd8]"
          : "border-[#c9c8ce] bg-white hover:bg-gray-50"
      }`}
    >
      {checked && <Check size={13} strokeWidth={3} />}
    </Button>
  );
}

function InvoiceStatusIcon({ status }) {
  const config = statusConfig[status] || statusConfig.draft;
  const Icon = config.icon;

  return (
    <span
      title={config.label}
      aria-label={config.label}
      className={`flex size-[32px] items-center justify-center rounded-full ${config.color}`}
    >
      <Icon size={15} strokeWidth={2.2} />
    </span>
  );
}

function InvoiceRow({
  invoice,
  selected,
  onSelect,
  onView,
  onDelete,
  onMarkPaid,
  onCopy,
}) {
  const isPaid = Number(invoice.balance) === 0;

  return (
    <tr className="h-[62px] border-b border-[#e6e6e8] transition-colors hover:bg-[#fafafa]">
      <td className="w-[46px] px-4 py-2">
        <SelectionButton
          checked={selected}
          onClick={onSelect}
          label={selected ? "Unselect invoice" : "Select invoice"}
        />
      </td>

      <td className="whitespace-nowrap px-3 py-2">
        <button
          type="button"
          onClick={onView}
          className="text-[14px] font-medium text-[#7367f0] hover:underline"
        >
          #{invoice.id}
        </button>
      </td>

      <td className="whitespace-nowrap px-3 py-2">
        <InvoiceStatusIcon status={invoice.status} />
      </td>

      <td className="min-w-[230px] px-3 py-2">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-[36px] shrink-0">
            <AvatarImage
              src={invoice.client.avatar}
              alt={invoice.client.name}
            />
            <AvatarFallback className="bg-[#eeeef0] text-[12px] text-[#55535c]">
              {getInitials(invoice.client.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium leading-5 text-[#444050]">
              {invoice.client.name}
            </p>
            <p className="truncate text-[13px] leading-[18px] text-[#8a8894]">
              {invoice.client.email}
            </p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-3 py-2 text-[14px] text-[#55535c]">
        {formatAmount(invoice.total)}
      </td>

      <td className="whitespace-nowrap px-3 py-2 text-[14px] text-[#6d6b77]">
        {invoice.issuedDate}
      </td>

      <td className="whitespace-nowrap px-3 py-2">
        {isPaid ? (
          <span className="inline-flex rounded-[3px] bg-[#dcf7e9] px-2 py-1 text-[12px] font-medium text-[#28c76f]">
            Paid
          </span>
        ) : (
          <span className="text-[14px] text-[#55535c]">
            {formatAmount(invoice.balance)}
          </span>
        )}
      </td>

      <td className="whitespace-nowrap px-2 py-1">
        <div className="flex items-center justify-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Delete invoice"
            onClick={onDelete}
            className="size-8 rounded-md text-[#6d6b77] hover:bg-[#f1f0f2] hover:text-red-500"
          >
            <Trash2 size={17} strokeWidth={1.8} />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="View invoice"
            onClick={onView}
            className="size-8 rounded-md text-[#6d6b77] hover:bg-[#f1f0f2] hover:text-[#7367f0]"
          >
            <Eye size={17} strokeWidth={1.8} />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="More invoice actions"
              className="inline-flex size-8 items-center justify-center rounded-md text-[#6d6b77] hover:bg-[#f1f0f2] focus-visible:outline-none"
            >
              <MoreVertical size={18} />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem onClick={onView}>
                <Eye size={15} className="mr-2" />
                View Details
              </DropdownMenuItem>

              {!isPaid && Number(invoice.balance) > 0 && (
                <DropdownMenuItem onClick={onMarkPaid}>
                  <CheckCheck size={15} className="mr-2" />
                  Mark as Paid
                </DropdownMenuItem>
              )}

              <DropdownMenuItem onClick={onCopy}>
                <Copy size={15} className="mr-2" />
                Copy Invoice ID
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={onDelete}
                className="text-red-600 focus:text-red-600"
              >
                <Trash2 size={15} className="mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}

function InvoiceDetails({ invoice, onClose }) {
  if (!invoice) return null;

  const details = [
    ["Invoice Number", `#${invoice.id}`],
    ["Issued Date", invoice.issuedDate],
    ["Due Date", invoice.dueDate || "—"],
    ["Client", invoice.client.name],
    ["Email", invoice.client.email],
    ["Total", formatAmount(invoice.total)],
    [
      "Balance",
      Number(invoice.balance) === 0
        ? "Paid"
        : formatAmount(invoice.balance),
    ],
    [
      "Invoice Status",
      statusConfig[invoice.status]?.label || "Draft",
    ],
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <Card className="w-full max-w-[480px] overflow-hidden rounded-xl border-0 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e6e6e8] px-5 py-4">
          <h2 className="text-[19px] font-semibold text-[#444050]">
            Invoice Details
          </h2>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close invoice details"
            className="size-8 text-[#6d6b77]"
          >
            <X size={19} />
          </Button>
        </div>

        <CardContent className="space-y-4 p-5">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarImage
                src={invoice.client.avatar}
                alt={invoice.client.name}
              />
              <AvatarFallback>
                {getInitials(invoice.client.name)}
              </AvatarFallback>
            </Avatar>

            <div>
              <p className="text-[16px] font-medium text-[#444050]">
                {invoice.client.name}
              </p>
              <p className="text-[14px] text-[#8a8894]">
                {invoice.client.email}
              </p>
            </div>
          </div>

          <div className="space-y-3 rounded-lg bg-[#f8f7fa] p-4">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4"
              >
                <span className="text-[14px] text-[#8a8894]">
                  {label}
                </span>
                <span className="text-right text-[14px] font-medium text-[#444050]">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <Button
            onClick={onClose}
            className="w-full bg-[#7367f0] text-white hover:bg-[#685dd8]"
          >
            Close
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function InvoiceListPage() {
  const [invoices, setInvoices] = useState([]);
  const [statsData, setStatsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState([]);
  const [viewInvoice, setViewInvoice] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInvoices() {
      try {
        const response = await fetch("/api/ecommerce/invoice/list", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load invoices");
        }

        const data = await response.json();

        setInvoices(data.invoices || []);
        setStatsData(data.stats || {});
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          console.error("Invoice loading error:", loadError);
          setError("Unable to load invoices. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadInvoices();

    return () => controller.abort();
  }, []);

  const filteredInvoices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return invoices.filter((invoice) => {
      const matchesSearch =
        !query ||
        String(invoice.id).toLowerCase().includes(query) ||
        invoice.client.name.toLowerCase().includes(query) ||
        invoice.client.email.toLowerCase().includes(query) ||
        String(invoice.total).includes(query) ||
        String(invoice.balance).includes(query);

      const matchesStatus =
        statusFilter === "all" || invoice.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, search, statusFilter]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredInvoices.length / pageSize)
  );

  const currentPage = Math.min(page, pageCount);

  const visibleInvoices = filteredInvoices.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const allVisibleSelected =
    visibleInvoices.length > 0 &&
    visibleInvoices.every((invoice) =>
      selected.includes(invoice.id)
    );

  function toggleInvoice(id) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function toggleAllVisible() {
    if (allVisibleSelected) {
      setSelected((current) =>
        current.filter(
          (id) => !visibleInvoices.some((invoice) => invoice.id === id)
        )
      );
    } else {
      setSelected((current) => [
        ...new Set([
          ...current,
          ...visibleInvoices.map((invoice) => invoice.id),
        ]),
      ]);
    }
  }

  async function deleteInvoice(id) {
    const confirmed = window.confirm(
      `Are you sure you want to delete invoice #${id}?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch("/api/ecommerce/invoice/list", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error("Could not delete invoice");
      }

      const data = await response.json();

      setInvoices((current) =>
        current.filter((invoice) => invoice.id !== id)
      );

      setStatsData(data.stats || statsData);
      setSelected((current) =>
        current.filter((item) => item !== id)
      );

      if (viewInvoice?.id === id) {
        setViewInvoice(null);
      }
    } catch (deleteError) {
      console.error("Invoice deletion error:", deleteError);
      window.alert("Unable to delete this invoice.");
    }
  }

  async function markAsPaid(id) {
    try {
      const response = await fetch("/api/ecommerce/invoice/list", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "mark-paid" }),
      });

      if (!response.ok) {
        throw new Error("Could not update invoice");
      }

      const data = await response.json();

      setInvoices((current) =>
        current.map((invoice) =>
          invoice.id === id ? data.invoice : invoice
        )
      );

      setStatsData(data.stats || statsData);
      setViewInvoice((current) =>
        current?.id === id ? data.invoice : current
      );
    } catch (updateError) {
      console.error("Invoice update error:", updateError);
      window.alert("Unable to update this invoice.");
    }
  }

  async function copyInvoiceId(id) {
    try {
      await navigator.clipboard.writeText(`#${id}`);
    } catch (copyError) {
      console.error("Copy invoice ID error:", copyError);
      window.alert("Unable to copy invoice ID.");
    }
  }

  function changePage(nextPage) {
    setPage(Math.max(1, Math.min(pageCount, nextPage)));
    setSelected([]);
  }

  return (
    <DashboardLayout>
      <div className="space-y-4 pb-5">
        <Card className="overflow-hidden rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
          <CardContent className="p-0">
            <div className="flex flex-col divide-y divide-[#e6e6e8] sm:flex-row sm:divide-x sm:divide-y-0">
              {stats.map((item) => (
                <StatCard
                  key={item.key}
                  item={item}
                  value={statsData[item.key]}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#e6e6e8] px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[14px] text-[#6d6b77]">Show</span>

                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex h-[40px] min-w-[68px] items-center justify-between gap-2 rounded-md border border-[#d8d7dc] bg-white px-3 text-[14px] font-normal text-[#6d6b77] hover:bg-gray-50 focus-visible:outline-none">
                    {pageSize}
                    <ChevronDown size={15} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="start">
                    {[10, 25, 50].map((size) => (
                      <DropdownMenuItem
                        key={size}
                        onClick={() => {
                          setPageSize(size);
                          setPage(1);
                          setSelected([]);
                        }}
                      >
                        {size}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <Button
                nativeButton={false}
                render={<Link href="/apps/ecommerce/invoice/add" />}
                className="h-[40px] gap-2 rounded-md bg-[#7367f0] px-4 text-[14px] font-medium text-white shadow-sm hover:bg-[#685dd8]"
              >
                <Plus size={16} />
                Create Invoice
              </Button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-[235px]">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a5a3ae]"
                />

                <Input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search Invoice"
                  className="h-[40px] rounded-md border-[#d8d7dc] pl-9 text-[14px] shadow-none placeholder:text-[#aaa8b1] focus-visible:ring-[#7367f0]"
                />
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger className="inline-flex h-[40px] min-w-[150px] items-center justify-between gap-2 rounded-md border border-[#d8d7dc] bg-white px-3 text-[14px] font-normal text-[#6d6b77] hover:bg-gray-50 focus-visible:outline-none">
                  {statusOptions.find(
                    (item) => item.value === statusFilter
                  )?.label || "Invoice Status"}
                  <ChevronDown size={15} />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="min-w-[160px]">
                  {statusOptions.map((item) => (
                    <DropdownMenuItem
                      key={item.value}
                      onClick={() => {
                        setStatusFilter(item.value);
                        setPage(1);
                      }}
                    >
                      {item.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="h-[45px] border-b border-[#e6e6e8] text-[12px] font-medium uppercase tracking-[0.25px] text-[#55535c]">
                  <th className="w-[46px] px-4">
                    <SelectionButton
                      checked={allVisibleSelected}
                      onClick={toggleAllVisible}
                      label="Select all visible invoices"
                    />
                  </th>
                  <th className="w-[90px] px-3 font-medium">#</th>
                  <th className="w-[90px] px-3 font-medium">Status</th>
                  <th className="px-3 font-medium">Client</th>
                  <th className="w-[110px] px-3 font-medium">Total</th>
                  <th className="w-[135px] px-3 font-medium">Issued Date</th>
                  <th className="w-[110px] px-3 font-medium">Balance</th>
                  <th className="w-[125px] px-2 text-center font-medium">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} className="h-40 text-center text-[15px] text-[#8a8894]">
                      Loading invoices...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={8} className="h-40 text-center text-[15px] text-red-500">
                      {error}
                    </td>
                  </tr>
                ) : visibleInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="h-40 text-center text-[15px] text-[#8a8894]">
                      No invoices found.
                    </td>
                  </tr>
                ) : (
                  visibleInvoices.map((invoice) => (
                    <InvoiceRow
                      key={invoice.id}
                      invoice={invoice}
                      selected={selected.includes(invoice.id)}
                      onSelect={() => toggleInvoice(invoice.id)}
                      onView={() => setViewInvoice(invoice)}
                      onDelete={() => deleteInvoice(invoice.id)}
                      onMarkPaid={() => markAsPaid(invoice.id)}
                      onCopy={() => copyInvoiceId(invoice.id)}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#e6e6e8] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14px] text-[#8a8894]">
              Showing{" "}
              {filteredInvoices.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to{" "}
              {Math.min(currentPage * pageSize, filteredInvoices.length)}{" "}
              of {filteredInvoices.length} entries
            </p>

            <div className="flex flex-wrap items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => changePage(1)}
                aria-label="First page"
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronsLeft size={17} />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => changePage(currentPage - 1)}
                aria-label="Previous page"
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </Button>

              {Array.from(
                { length: Math.min(pageCount, 5) },
                (_, index) => {
                  const number =
                    pageCount <= 5
                      ? index + 1
                      : currentPage <= 3
                        ? index + 1
                        : currentPage >= pageCount - 2
                          ? pageCount - 4 + index
                          : currentPage - 2 + index;

                  return (
                    <Button
                      key={number}
                      variant="ghost"
                      size="icon"
                      onClick={() => changePage(number)}
                      className={`size-[36px] rounded-md text-[14px] ${
                        currentPage === number
                          ? "bg-[#7367f0] text-white shadow-sm hover:bg-[#685dd8] hover:text-white"
                          : "text-[#6d6b77] hover:bg-[#f1f0f2]"
                      }`}
                    >
                      {number}
                    </Button>
                  );
                }
              )}

              {pageCount > 5 && (
                <>
                  <span className="px-1 text-[14px] text-[#8a8894]">...</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => changePage(pageCount)}
                    className="size-[36px] rounded-md text-[14px] text-[#6d6b77]"
                  >
                    {pageCount}
                  </Button>
                </>
              )}

              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === pageCount}
                onClick={() => changePage(currentPage + 1)}
                aria-label="Next page"
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === pageCount}
                onClick={() => changePage(pageCount)}
                aria-label="Last page"
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronsRight size={17} />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {viewInvoice && (
        <InvoiceDetails
          invoice={viewInvoice}
          onClose={() => setViewInvoice(null)}
        />
      )}
    </DashboardLayout>
  );
}