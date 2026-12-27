"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Wallet,
  Building2,
  CreditCard,
  Plus,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreVertical,
  Eye,
  Download,
  Trash2,
  RefreshCw,
  Check,
  X,
  ArrowUpRight,
  Receipt,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const API_URL = "/api/ecommerce/transactions";

const ROWS_PER_PAGE = 6;
const DISPLAY_OPTIONS = [6, 10, 25, 50];

const cardStyle =
  "min-w-0 gap-0 rounded-lg border-0 bg-white py-0 shadow-[0_3px_15px_rgba(47,43,61,0.10)]";

const FIXED_CARD_HEIGHT = "h-[560px] min-h-[560px] max-h-[560px]";

const transactionIcons = {
  wallet: Wallet,
  bank: Building2,
  paypal: ArrowUpRight,
  card: CreditCard,
};

const transactionColors = {
  wallet: "bg-[#eeeaff] text-[#7367f0]",
  bank: "bg-[#ddf8ed] text-[#28c76f]",
  paypal: "bg-[#ffe5e5] text-[#ea5455]",
  card: "bg-[#f0f0f2] text-[#777481]",
};

const statusStyles = {
  Paid: "border-[#d7f5e6] bg-[#e6f8ef] text-[#28c76f]",
  Pending: "border-[#fff0d9] bg-[#fff4e5] text-[#ff9f43]",
  Overdue: "border-[#ffe0e0] bg-[#fff0f0] text-[#ea5455]",
  Draft: "border-[#e8e7ed] bg-[#f3f2f5] text-[#777481]",
};

function formatMoney(value) {
  return `$${Number(value || 0).toLocaleString("en-US")}`;
}

function downloadCSV(rows, filename) {
  const headers = [
    "Invoice",
    "Customer",
    "Status",
    "Total",
    "Issued Date",
  ];

  const content = [
    headers,
    ...rows.map((row) => [
      `#${row.id}`,
      row.customer,
      row.status,
      row.total,
      row.date,
    ]),
  ]
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + content], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

async function parseResponse(response) {
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || "Request failed.");
  }

  return result;
}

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

// TRANSACTIONS

function TransactionsCard({ transactions, onRefresh }) {
  const downloadTransactions = () => {
    const rows = transactions.map((item) => ({
      id: item.id,
      customer: `${item.title} - ${item.subtitle}`,
      status: Number(item.amount) >= 0 ? "Income" : "Expense",
      total: Math.abs(Number(item.amount)),
      date: "December 2026",
    }));

    downloadCSV(rows, "transactions.csv");
  };

  return (
    <Card className={`${cardStyle} ${FIXED_CARD_HEIGHT} overflow-hidden`}>
      <CardContent className="flex h-full flex-col p-5">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-lg font-medium text-[#444050]">
              Transactions
            </CardTitle>

            <p className="mt-1 text-xs text-[#aaa8b3]">
              Total {transactions.length} transactions this month
            </p>
          </div>

          <CardMenu>
            <DropdownMenuItem onClick={onRefresh}>
              <RefreshCw size={15} />
              Refresh
            </DropdownMenuItem>

            <DropdownMenuItem onClick={downloadTransactions}>
              <Download size={15} />
              Download CSV
            </DropdownMenuItem>
          </CardMenu>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-between">
          {transactions.map((item) => {
            const Icon = transactionIcons[item.type] || Wallet;
            const positive = Number(item.amount) >= 0;

            return (
              <div
                key={item.id}
                className="group flex items-center justify-between gap-3 rounded-md py-2 transition-colors duration-200 hover:bg-[#f8f7ff]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                      transactionColors[item.type] || transactionColors.wallet
                    }`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-[#444050]">
                      {item.title}
                    </p>

                    <p className="mt-0.5 truncate text-xs text-[#aaa8b3]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`shrink-0 text-right text-[13px] font-medium ${
                    positive ? "text-[#28c76f]" : "text-[#ea5455]"
                  }`}
                >
                  {positive ? "+" : ""}
                  {formatMoney(item.amount)}
                </div>
              </div>
            );
          })}

          {transactions.length === 0 && (
            <p className="py-6 text-center text-sm text-[#aaa8b3]">
              No transactions found.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// INVOICE STATUS

function InvoiceStatus({ status }) {
  const dotColors = {
    Paid: "bg-[#28c76f]",
    Pending: "bg-[#ff9f43]",
    Overdue: "bg-[#ea5455]",
    Draft: "bg-[#aaa8b3]",
  };

  return (
    <Badge
      variant="outline"
      className={`gap-1.5 rounded-full px-2 py-1 text-[10px] font-medium ${
        statusStyles[status] || statusStyles.Draft
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          dotColors[status] || dotColors.Draft
        }`}
      />

      {status}
    </Badge>
  );
}

// INVOICE ROW

function InvoiceRow({
  invoice,
  selected,
  onSelect,
  onView,
  onDelete,
  onDownload,
}) {
  return (
    <tr className="group border-b border-[#eeeef2] transition-colors duration-150 hover:bg-[#f8f7ff]">
      <td className="w-10 px-3 py-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={selected ? "Deselect invoice" : "Select invoice"}
          onClick={onSelect}
          className={`h-[17px] w-[17px] rounded-[4px] p-0 ${
            selected
              ? "border-[#7367f0] bg-[#7367f0] text-white hover:bg-[#685dd8]"
              : "border-[#d6d5dc] bg-white"
          }`}
        >
          {selected && <Check size={12} />}
        </Button>
      </td>

      <td className="whitespace-nowrap px-3 py-3 text-[12px] font-medium text-[#7367f0]">
        #{invoice.id}
      </td>

      <td className="px-3 py-3">
        <InvoiceStatus status={invoice.status} />
      </td>

      <td className="whitespace-nowrap px-3 py-3 text-[12px] text-[#777481]">
        {formatMoney(invoice.total)}
      </td>

      <td className="whitespace-nowrap px-3 py-3 text-[12px] text-[#777481]">
        {invoice.date}
      </td>

      <td className="px-3 py-3">
        <div className="flex items-center justify-end gap-0.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="View invoice"
            onClick={onView}
            className="h-7 w-7 text-[#777481] hover:bg-[#eeeaff] hover:text-[#7367f0]"
          >
            <Eye size={15} />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Download invoice"
            onClick={onDownload}
            className="h-7 w-7 text-[#777481] hover:bg-[#eeeaff] hover:text-[#7367f0]"
          >
            <Download size={15} />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="More invoice actions"
                  className="h-7 w-7 text-[#777481] hover:bg-[#eeeaff] hover:text-[#7367f0]"
                />
              }
            >
              <MoreVertical size={15} />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onView}>
                <Eye size={15} />
                View details
              </DropdownMenuItem>

              <DropdownMenuItem onClick={onDownload}>
                <Download size={15} />
                Download
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={onDelete}
                className="text-[#ea5455] focus:text-[#ea5455]"
              >
                <Trash2 size={15} />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}

// INVOICE DETAILS

function InvoiceDetails({ invoice, onClose }) {
  if (!invoice) return null;

  return (
    <div className="mt-4 rounded-lg border border-[#eeeef2] bg-[#faf9ff] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Receipt size={17} className="text-[#7367f0]" />

          <p className="text-sm font-semibold text-[#444050]">
            Invoice #{invoice.id}
          </p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-7 w-7 text-[#aaa8b3]"
        >
          <X size={16} />
        </Button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
        <div>
          <p className="text-[#aaa8b3]">Customer</p>
          <p className="mt-1 font-medium text-[#444050]">
            {invoice.customer}
          </p>
        </div>

        <div>
          <p className="text-[#aaa8b3]">Amount</p>
          <p className="mt-1 font-medium text-[#444050]">
            {formatMoney(invoice.total)}
          </p>
        </div>

        <div>
          <p className="text-[#aaa8b3]">Status</p>
          <div className="mt-1">
            <InvoiceStatus status={invoice.status} />
          </div>
        </div>

        <div>
          <p className="text-[#aaa8b3]">Issued date</p>
          <p className="mt-1 font-medium text-[#444050]">
            {invoice.date}
          </p>
        </div>
      </div>
    </div>
  );
}

// MAIN COMPONENT

export default function TransactionsInvoicesSection() {
  const [transactions, setTransactions] = useState([]);
  const [invoices, setInvoices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [actionError, setActionError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [displayLimit, setDisplayLimit] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState([]);
  const [viewInvoice, setViewInvoice] = useState(null);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadTransactions = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        cache: "no-store",
      });

      const result = await parseResponse(response);

      setTransactions(
        Array.isArray(result.transactions) ? result.transactions : []
      );

      setInvoices(
        Array.isArray(result.invoices) ? result.invoices : []
      );

      setError(false);
      setActionError("");
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const filteredInvoices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return invoices.filter((invoice) => {
      const customerName = String(invoice.customer || "").toLowerCase();
      const status = String(invoice.status || "").toLowerCase();
      const id = String(invoice.id || "");
      const date = String(invoice.date || "").toLowerCase();

      const matchesSearch =
        !query ||
        id.includes(query) ||
        customerName.includes(query) ||
        status.includes(query) ||
        date.includes(query);

      const matchesStatus =
        statusFilter === "All" || invoice.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, search, statusFilter]);

  const limitedInvoices = useMemo(() => {
    return filteredInvoices.slice(0, displayLimit);
  }, [filteredInvoices, displayLimit]);

  const totalPages = Math.max(
    1,
    Math.ceil(limitedInvoices.length / ROWS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const visibleInvoices = useMemo(() => {
    const start = (safePage - 1) * ROWS_PER_PAGE;

    return limitedInvoices.slice(
      start,
      start + ROWS_PER_PAGE
    );
  }, [limitedInvoices, safePage]);

  const allVisibleSelected =
    visibleInvoices.length > 0 &&
    visibleInvoices.every((invoice) =>
      selectedIds.includes(invoice.id)
    );

  function changePage(nextPage) {
    setCurrentPage(
      Math.max(1, Math.min(nextPage, totalPages))
    );
  }

  function changeDisplayLimit(limit) {
    setDisplayLimit(limit);
    setCurrentPage(1);
    setSelectedIds([]);
    setViewInvoice(null);
  }

  function toggleInvoice(id) {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function toggleAllVisible() {
    if (allVisibleSelected) {
      setSelectedIds((previous) =>
        previous.filter(
          (id) => !visibleInvoices.some((invoice) => invoice.id === id)
        )
      );
    } else {
      setSelectedIds((previous) => [
        ...new Set([
          ...previous,
          ...visibleInvoices.map((invoice) => invoice.id),
        ]),
      ]);
    }
  }

  async function createInvoice(event) {
    event.preventDefault();

    const parsedAmount = Number(amount);

    if (
      !customer.trim() ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0
    ) {
      setActionError("Please enter a valid customer and amount.");
      return;
    }

    try {
      setSaving(true);
      setActionError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: customer.trim(),
          amount: parsedAmount,
        }),
      });

      const result = await parseResponse(response);

      setInvoices((previous) => [
        result.invoice,
        ...previous,
      ]);

      setCurrentPage(1);
      setSearch("");
      setStatusFilter("All");
      setSelectedIds([]);

      setCustomer("");
      setAmount("");
      setShowCreateForm(false);
    } catch (error) {
      setActionError(error.message || "Could not create invoice.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteInvoice(id) {
    try {
      setActionError("");

      const response = await fetch(API_URL, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ids: [id],
        }),
      });

      const result = await parseResponse(response);

      const deletedIds = result.deletedIds || [];

      setInvoices((previous) =>
        previous.filter((invoice) => !deletedIds.includes(invoice.id))
      );

      setSelectedIds((previous) =>
        previous.filter((item) => !deletedIds.includes(item))
      );

      if (viewInvoice?.id === id) {
        setViewInvoice(null);
      }
    } catch (error) {
      setActionError(error.message || "Could not delete invoice.");
    }
  }

  async function deleteSelected() {
    if (selectedIds.length === 0) return;

    try {
      setDeleting(true);
      setActionError("");

      const response = await fetch(API_URL, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ids: selectedIds,
        }),
      });

      const result = await parseResponse(response);

      const deletedIds = result.deletedIds || [];

      setInvoices((previous) =>
        previous.filter((invoice) => !deletedIds.includes(invoice.id))
      );

      setSelectedIds([]);
      setViewInvoice(null);
    } catch (error) {
      setActionError(error.message || "Could not delete invoices.");
    } finally {
      setDeleting(false);
    }
  }

  function downloadInvoice(invoice) {
    downloadCSV([invoice], `invoice-${invoice.id}.csv`);
  }

  if (loading) {
    return (
      <div className="flex min-h-[220px] items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#7367f0] border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className={`${cardStyle} p-8 text-center`}>
        <CardContent className="space-y-3">
          <p className="text-sm text-[#ea5455]">
            Transactions and invoices could not be loaded.
          </p>

          <Button
            onClick={loadTransactions}
            className="bg-[#7367f0] text-white hover:bg-[#685dd8]"
          >
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 pb-5 xl:grid-cols-12">

      {/* TRANSACTIONS COLUMN */}

      <div className="h-full min-w-0 xl:col-span-4">
        <TransactionsCard
          transactions={transactions}
          onRefresh={loadTransactions}
        />
      </div>

      {/* INVOICES COLUMN */}

      <div className="h-full min-w-0 xl:col-span-8">
        <Card className={`${cardStyle} ${FIXED_CARD_HEIGHT} overflow-hidden`}>
          <CardContent className="flex h-full min-h-0 flex-col overflow-hidden p-0">

            {/* HEADER */}

            <div className="shrink-0 px-5 pb-3 pt-5">
              <CardTitle className="text-lg font-medium text-[#444050]">
                Invoices
              </CardTitle>

              <p className="mt-1 text-xs text-[#aaa8b3]">
                Manage and track your invoices
              </p>
            </div>

            {/* TOOLBAR */}

            <div className="flex shrink-0 flex-col gap-3 border-b border-[#eeeef2] px-5 py-3 xl:flex-row xl:items-center xl:justify-between">

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="whitespace-nowrap text-xs text-[#777481]">
                  Show
                </span>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 min-w-[65px] justify-between gap-2 border-[#e5e5eb] bg-white text-xs text-[#777481]"
                      />
                    }
                  >
                    {displayLimit}
                    <ChevronDown size={14} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="start">
                    {DISPLAY_OPTIONS.map((size) => (
                      <DropdownMenuItem
                        key={size}
                        onClick={() => changeDisplayLimit(size)}
                        className={
                          displayLimit === size
                            ? "bg-[#eeeaff] font-medium text-[#7367f0]"
                            : ""
                        }
                      >
                        {size} rows
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  onClick={() => {
                    setShowCreateForm((previous) => !previous);
                    setActionError("");
                  }}
                  className="h-8 gap-1.5 bg-[#7367f0] px-3 text-xs text-white shadow-sm hover:bg-[#685dd8]"
                >
                  {showCreateForm ? <X size={14} /> : <Plus size={14} />}
                  {showCreateForm ? "Close" : "Create Invoice"}
                </Button>

                {selectedIds.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={deleteSelected}
                    disabled={deleting}
                    className="h-8 gap-1 border-[#ffe0e0] px-2 text-xs text-[#ea5455] hover:bg-[#fff0f0]"
                  >
                    <Trash2 size={13} />
                    {deleting
                      ? "Deleting..."
                      : `Delete (${selectedIds.length})`}
                  </Button>
                )}
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <div className="relative min-w-[150px] flex-1 sm:w-[185px] sm:flex-none">
                  <Search
                    size={15}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#aaa8b3]"
                  />

                  <Input
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setCurrentPage(1);
                      setSelectedIds([]);
                    }}
                    placeholder="Search invoice"
                    className="h-8 pl-8 text-xs"
                  />
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 min-w-[125px] justify-between gap-2 border-[#e5e5eb] bg-white text-xs text-[#777481]"
                      />
                    }
                  >
                    {statusFilter === "All"
                      ? "Invoice Status"
                      : statusFilter}
                    <ChevronDown size={14} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end">
                    {["All", "Paid", "Pending", "Overdue", "Draft"].map(
                      (status) => (
                        <DropdownMenuItem
                          key={status}
                          onClick={() => {
                            setStatusFilter(status);
                            setCurrentPage(1);
                            setSelectedIds([]);
                          }}
                          className={
                            statusFilter === status
                              ? "bg-[#eeeaff] font-medium text-[#7367f0]"
                              : ""
                          }
                        >
                          {statusFilter === status && <Check size={14} />}
                          {status === "All" ? "All statuses" : status}
                        </DropdownMenuItem>
                      )
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* ACTION MESSAGE */}

            {actionError && (
              <div className="mx-5 mt-3 shrink-0 rounded-md border border-[#ffe0e0] bg-[#fff5f5] px-3 py-2 text-xs text-[#ea5455]">
                {actionError}
              </div>
            )}

            {/* CREATE INVOICE FORM */}

            {showCreateForm && (
              <form
                onSubmit={createInvoice}
                className="mx-5 my-4 shrink-0 rounded-lg border border-[#eeeef2] bg-[#faf9ff] p-4"
              >
                <p className="mb-3 text-sm font-medium text-[#444050]">
                  Create a new invoice
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_150px_auto]">
                  <Input
                    value={customer}
                    onChange={(event) => setCustomer(event.target.value)}
                    placeholder="Customer name"
                    required
                    className="h-9 bg-white text-xs"
                  />

                  <Input
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="Amount ($)"
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    className="h-9 bg-white text-xs"
                  />

                  <Button
                    type="submit"
                    disabled={saving}
                    className="h-9 bg-[#7367f0] text-xs text-white hover:bg-[#685dd8]"
                  >
                    {saving ? "Saving..." : "Save Invoice"}
                  </Button>
                </div>
              </form>
            )}

            {/* INVOICE TABLE */}

            <div className="min-h-0 w-full flex-1 overflow-auto">
              <table className="w-full min-w-[610px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#eeeef2] bg-[#fafafa]">
                    <th className="w-10 px-3 py-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Select all visible invoices"
                        onClick={toggleAllVisible}
                        className={`h-[17px] w-[17px] rounded-[4px] p-0 ${
                          allVisibleSelected
                            ? "border-[#7367f0] bg-[#7367f0] text-white hover:bg-[#685dd8]"
                            : "border-[#d6d5dc] bg-white"
                        }`}
                      >
                        {allVisibleSelected && <Check size={12} />}
                      </Button>
                    </th>

                    {["#", "STATUS", "TOTAL", "ISSUED DATE", "ACTION"].map(
                      (heading) => (
                        <th
                          key={heading}
                          className={`whitespace-nowrap px-3 py-3 text-[10px] font-semibold tracking-wide text-[#777481] ${
                            heading === "ACTION" ? "text-right" : ""
                          }`}
                        >
                          {heading}
                        </th>
                      )
                    )}
                  </tr>
                </thead>

                <tbody>
                  {visibleInvoices.map((invoice) => (
                    <InvoiceRow
                      key={invoice.id}
                      invoice={invoice}
                      selected={selectedIds.includes(invoice.id)}
                      onSelect={() => toggleInvoice(invoice.id)}
                      onView={() => setViewInvoice(invoice)}
                      onDelete={() => deleteInvoice(invoice.id)}
                      onDownload={() => downloadInvoice(invoice)}
                    />
                  ))}

                  {visibleInvoices.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-10 text-center text-sm text-[#aaa8b3]"
                      >
                        No invoices found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}

            <div className="mt-auto flex shrink-0 flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-[#aaa8b3]">
                Showing{" "}
                {limitedInvoices.length === 0
                  ? 0
                  : (safePage - 1) * ROWS_PER_PAGE + 1}{" "}
                to{" "}
                {Math.min(
                  safePage * ROWS_PER_PAGE,
                  limitedInvoices.length
                )}{" "}
                of {limitedInvoices.length} entries
              </p>

              <div className="flex flex-wrap items-center justify-end gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="First page"
                  disabled={safePage === 1}
                  onClick={() => changePage(1)}
                  className="h-7 w-7 border-[#e5e5eb] text-[#777481] disabled:opacity-40"
                >
                  <ChevronsLeft size={14} />
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous page"
                  disabled={safePage === 1}
                  onClick={() => changePage(safePage - 1)}
                  className="h-7 w-7 border-[#e5e5eb] text-[#777481] disabled:opacity-40"
                >
                  <ChevronLeft size={14} />
                </Button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <Button
                    key={page}
                    variant={safePage === page ? "default" : "outline"}
                    size="icon"
                    onClick={() => changePage(page)}
                    className={`h-7 w-7 text-xs ${
                      safePage === page
                        ? "bg-[#7367f0] text-white hover:bg-[#685dd8]"
                        : "border-[#e5e5eb] text-[#777481]"
                    }`}
                  >
                    {page}
                  </Button>
                ))}

                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next page"
                  disabled={safePage === totalPages}
                  onClick={() => changePage(safePage + 1)}
                  className="h-7 w-7 border-[#e5e5eb] text-[#777481] disabled:opacity-40"
                >
                  <ChevronRight size={14} />
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Last page"
                  disabled={safePage === totalPages}
                  onClick={() => changePage(totalPages)}
                  className="h-7 w-7 border-[#e5e5eb] text-[#777481] disabled:opacity-40"
                >
                  <ChevronsRight size={14} />
                </Button>
              </div>
            </div>

            {/* INVOICE DETAILS */}

            <div className="shrink-0 px-5 pb-4">
              <InvoiceDetails
                invoice={viewInvoice}
                onClose={() => setViewInvoice(null)}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}