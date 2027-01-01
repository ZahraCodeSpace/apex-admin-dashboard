"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  ChevronDown,
  Plus,
  X,
  Send,
  Eye,
  Save,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const DRAFT_KEY = "apex-invoice-preview-draft";

const itemOptions = [
  "App Design",
  "Web Design",
  "Web Development",
  "Mobile App Development",
  "Customization",
  "Bug Fixes",
  "Consulting",
  "SEO Optimization",
];

const paymentMethods = [
  "Internet Banking",
  "Credit Card",
  "PayPal",
  "Bank Transfer",
];

function getTodayISO() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDaysToISO(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "";

  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value || 0));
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

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-label={label}
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
      className="h-auto min-w-0 p-0 hover:bg-transparent"
    >
      <span
        className={`flex h-[19px] w-[36px] items-center rounded-full px-[2px] transition-colors ${
          checked ? "bg-[#7367f0]" : "bg-[#d8d7dc]"
        }`}
      >
        <span
          className={`size-[15px] rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-[17px]" : "translate-x-0"
          }`}
        />
      </span>
    </Button>
  );
}

function FormLabel({ children }) {
  return (
    <p className="mb-2 text-[14px] font-medium text-[#6d6b77]">
      {children}
    </p>
  );
}

function SummaryRow({ label, value, strong = false }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span
        className={`text-[14px] ${
          strong ? "font-semibold text-[#444050]" : "text-[#6d6b77]"
        }`}
      >
        {label}
      </span>

      <span
        className={`text-[14px] ${
          strong ? "font-semibold text-[#444050]" : "text-[#55535c]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default function InvoiceAddPage() {
  const router = useRouter();

  const [customers, setCustomers] = useState([]);
  const [selectedClientEmail, setSelectedClientEmail] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("5037");

  const [issuedDate, setIssuedDate] = useState(getTodayISO);
  const [dueDate, setDueDate] = useState(() =>
    addDaysToISO(getTodayISO(), 14)
  );

  const [items, setItems] = useState([
    {
      id: 1,
      name: "App Design",
      description: "Customization & Bug Fixes",
      cost: "24",
      hours: "1",
      discount: "0",
    },
  ]);

  const [nextItemId, setNextItemId] = useState(2);
  const [taxRate, setTaxRate] = useState("21");
  const [paymentMethod, setPaymentMethod] = useState("Internet Banking");
  const [paidAmount, setPaidAmount] = useState(0);

  const [paymentTermsEnabled, setPaymentTermsEnabled] = useState(true);
  const [clientNotesEnabled, setClientNotesEnabled] = useState(false);
  const [paymentStubEnabled, setPaymentStubEnabled] = useState(false);

  const [paymentTerms, setPaymentTerms] = useState(
    "Payment is due within 14 days from the invoice date. Please include the invoice number with your payment."
  );

  const [clientNotes, setClientNotes] = useState("");
  const [salesperson, setSalesperson] = useState("Tommy Shelby");

  const [thankYouMessage, setThankYouMessage] = useState(
    "Thanks for your business."
  );

  const [note, setNote] = useState(
    "It was a pleasure working with you and your team. We hope you will keep us in mind for future freelance projects. Thank You!"
  );

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const selectedClient = customers.find(
    (customer) => customer.email === selectedClientEmail
  );

  // Load clients and restore the invoice draft when returning from Preview.
  useEffect(() => {
    const controller = new AbortController();

    async function loadClients() {
      try {
        const response = await fetch("/api/ecommerce/invoice/list", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Could not load invoice clients.");
        }

        const data = await response.json();
        const uniqueCustomers = [];
        const seenEmails = new Set();

        for (const invoice of data.invoices || []) {
          const client = invoice.client;

          if (client?.email && !seenEmails.has(client.email)) {
            seenEmails.add(client.email);
            uniqueCustomers.push(client);
          }
        }

        setCustomers(uniqueCustomers);

        const highestId = (data.invoices || []).reduce(
          (highest, invoice) =>
            Math.max(highest, Number(invoice.id) || 0),
          0
        );

        let savedDraft = null;

        try {
          const stored = sessionStorage.getItem(DRAFT_KEY);
          savedDraft = stored ? JSON.parse(stored) : null;
        } catch (storageError) {
          console.error("Invoice draft restore error:", storageError);
        }

        if (savedDraft) {
          setSelectedClientEmail(
            savedDraft.client?.email || uniqueCustomers[0]?.email || ""
          );

          setInvoiceNumber(
            String(savedDraft.invoiceNumber || highestId + 1 || 5037)
          );

          setIssuedDate(savedDraft.issuedDate || getTodayISO());

          setDueDate(
            savedDraft.dueDate ||
              addDaysToISO(savedDraft.issuedDate || getTodayISO(), 14)
          );

          if (Array.isArray(savedDraft.items) && savedDraft.items.length) {
            const restoredItems = savedDraft.items.map((item, index) => ({
              ...item,
              id: item.id ?? index + 1,
              cost: String(item.cost ?? 0),
              hours: String(item.hours ?? 1),
              discount: String(item.discount ?? 0),
            }));

            setItems(restoredItems);

            setNextItemId(
              Math.max(
                ...restoredItems.map((item) => Number(item.id) || 0)
              ) + 1
            );
          }

          setTaxRate(
            String(savedDraft.taxRate ?? savedDraft.totals?.taxRate ?? 21)
          );

          setPaymentMethod(
            savedDraft.paymentMethod || "Internet Banking"
          );

          setPaidAmount(Number(savedDraft.paidAmount || 0));

          setPaymentTermsEnabled(
            Boolean(savedDraft.paymentTermsEnabled)
          );

          setClientNotesEnabled(
            Boolean(savedDraft.clientNotesEnabled)
          );

          setPaymentStubEnabled(
            Boolean(savedDraft.paymentStubEnabled)
          );

          setPaymentTerms(savedDraft.paymentTerms || "");
          setClientNotes(savedDraft.clientNotes || "");
          setSalesperson(savedDraft.salesperson || "Tommy Shelby");

          setThankYouMessage(
            savedDraft.thankYouMessage || "Thanks for your business."
          );

          setNote(savedDraft.note || "");
        } else {
          setSelectedClientEmail(uniqueCustomers[0]?.email || "");
          setInvoiceNumber(String(highestId + 1 || 5037));
        }
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          console.error("Invoice clients error:", loadError);
          setError("Unable to load clients. Please refresh the page.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadClients();

    return () => controller.abort();
  }, []);

  // Calculate subtotal, discount, tax and total automatically.
  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => {
      const cost = Math.max(0, Number(item.cost) || 0);
      const hours = Math.max(0, Number(item.hours) || 0);

      return sum + cost * hours;
    }, 0);

    const discount = items.reduce((sum, item) => {
      const cost = Math.max(0, Number(item.cost) || 0);
      const hours = Math.max(0, Number(item.hours) || 0);
      const rate = Math.min(
        100,
        Math.max(0, Number(item.discount) || 0)
      );

      return sum + cost * hours * (rate / 100);
    }, 0);

    const taxableAmount = Math.max(0, subtotal - discount);
    const rate = Math.min(100, Math.max(0, Number(taxRate) || 0));
    const tax = taxableAmount * (rate / 100);

    return {
      subtotal,
      discount,
      taxRate: rate,
      tax,
      total: taxableAmount + tax,
    };
  }, [items, taxRate]);

  function updateItem(id, field, value) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  function addItem() {
    setItems((current) => [
      ...current,
      {
        id: nextItemId,
        name: "App Design",
        description: "",
        cost: "0",
        hours: "1",
        discount: "0",
      },
    ]);

    setNextItemId((current) => current + 1);
  }

  function removeItem(id) {
    setItems((current) => {
      if (current.length === 1) return current;

      return current.filter((item) => item.id !== id);
    });
  }

  // This is the separate Preview page navigation.
  function goToPreview() {
    setError("");

    if (!selectedClient) {
      setError("Please select a client before previewing the invoice.");
      return;
    }

    if (!issuedDate || !dueDate) {
      setError("Please enter both invoice dates.");
      return;
    }

    if (dueDate < issuedDate) {
      setError("The due date cannot be earlier than the issue date.");
      return;
    }

    const validItems = items.filter(
      (item) =>
        item.name.trim() &&
        Number(item.cost) >= 0 &&
        Number(item.hours) > 0
    );

    if (!validItems.length) {
      setError("Please add at least one valid invoice item.");
      return;
    }

    const draft = {
      invoiceNumber,
      client: selectedClient,
      issuedDate,
      dueDate,
      items: validItems.map((item) => ({
        ...item,
        quantity: 1,
      })),
      totals,
      taxRate: totals.taxRate,
      paymentMethod,
      paidAmount,
      paymentTermsEnabled,
      paymentTerms,
      clientNotesEnabled,
      clientNotes,
      paymentStubEnabled,
      salesperson,
      thankYouMessage,
      note,
      source: "draft",
    };

    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));

      router.push("/apps/ecommerce/invoice/preview");
    } catch (storageError) {
      console.error("Invoice preview navigation error:", storageError);
      setError("Unable to prepare invoice preview.");
    }
  }

  // Save or send the invoice.
  async function submitInvoice(status) {
    setError("");

    if (!selectedClient) {
      setError("Please select a client before saving the invoice.");
      return;
    }

    if (!issuedDate || !dueDate || dueDate < issuedDate) {
      setError("Please enter valid invoice dates.");
      return;
    }

    const validItems = items.filter(
      (item) =>
        item.name.trim() &&
        Number(item.cost) >= 0 &&
        Number(item.hours) > 0
    );

    if (!validItems.length) {
      setError("Please add at least one valid invoice item.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/ecommerce/invoice/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client: selectedClient,
          issuedDate,
          dueDate,
          items: validItems.map((item) => ({
            ...item,
            quantity: 1,
          })),
          paymentMethod,
          paymentTermsEnabled,
          paymentTerms,
          clientNotesEnabled,
          clientNotes,
          paymentStubEnabled,
          salesperson,
          thankYouMessage,
          note,
          taxRate: totals.taxRate,
          paidAmount,
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save invoice.");
      }

      sessionStorage.removeItem(DRAFT_KEY);

      window.alert(
        status === "sent"
          ? `Invoice #${data.invoice.id} has been marked as sent.`
          : `Invoice #${data.invoice.id} has been saved as a draft.`
      );

      router.push("/apps/ecommerce/invoice/list");
      router.refresh();
    } catch (submitError) {
      console.error("Invoice save error:", submitError);
      setError(submitError.message || "Unable to save invoice.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 items-start gap-4 pb-6 xl:grid-cols-[minmax(0,1fr)_245px]">
        {/* Main invoice form */}
        <Card className="min-w-0 overflow-hidden rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
          <CardContent className="space-y-0 p-5 sm:p-6">
            {/* Invoice Header */}
<div className="grid grid-cols-1 gap-5 rounded-md bg-[#f3f2f3] dark:bg-[#2f2b3d] p-5 md:grid-cols-[minmax(0,1fr)_280px]">              <div>
                <div className="flex items-center gap-2">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[#7367f0] text-[19px] font-bold text-white">
                    A
                  </span>

                  <span className="text-[22px] font-bold tracking-tight text-[#444050]">
                    APEX
                  </span>
                </div>

                <div className="mt-3 text-[14px] leading-6 text-[#6d6b77]">
                  <p className="font-medium text-[#55535c]">
                    APEX Admin Dashboard
                  </p>
                  <p>Business Address</p>
                  <p>City, Country</p>
                  <p>+1 (555) 000-0000</p>
                  <p>billing@apex.example</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-[95px_minmax(0,1fr)] items-center gap-3">
                  <label className="text-[14px] font-medium text-[#6d6b77]">
                    Invoice
                  </label>

                  <Input
                    value={`# ${invoiceNumber}`}
                    readOnly
                    className="h-[40px] border-[#d8d7dc] bg-white text-[14px] text-[#8a8894]"
                  />
                </div>

                <div className="grid grid-cols-[95px_minmax(0,1fr)] items-center gap-3">
                  <label
                    htmlFor="issued-date"
                    className="text-[14px] font-medium text-[#6d6b77]"
                  >
                    Date Issued
                  </label>

                  <Input
                    id="issued-date"
                    type="date"
                    value={issuedDate}
                    onChange={(event) => {
                      setIssuedDate(event.target.value);

                      if (dueDate && event.target.value > dueDate) {
                        setDueDate(addDaysToISO(event.target.value, 14));
                      }
                    }}
                    className="h-[40px] border-[#d8d7dc] bg-white text-[13px] text-[#6d6b77]"
                  />
                </div>

                <div className="grid grid-cols-[95px_minmax(0,1fr)] items-center gap-3">
                  <label
                    htmlFor="due-date"
                    className="text-[14px] font-medium text-[#6d6b77]"
                  >
                    Date Due
                  </label>

                  <Input
                    id="due-date"
                    type="date"
                    min={issuedDate || undefined}
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    className="h-[40px] border-[#d8d7dc] bg-white text-[13px] text-[#6d6b77]"
                  />
                </div>
              </div>
            </div>

            {/* Invoice To and Bill To */}
            <div className="grid grid-cols-1 gap-6 border-b border-dashed border-[#dedde2] py-6 md:grid-cols-2">
              <div>
                <FormLabel>Invoice To:</FormLabel>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    disabled={loading || customers.length === 0}
                    className="inline-flex h-[40px] w-full max-w-[260px] items-center justify-between gap-3 rounded-md border border-[#d8d7dc] bg-white px-3 text-left text-[14px] text-[#6d6b77] hover:bg-gray-50 disabled:opacity-60"
                  >
                    <span className="truncate">
                      {loading
                        ? "Loading clients..."
                        : selectedClient?.name || "Select Client"}
                    </span>
                    <ChevronDown size={16} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="start"
                    className="max-h-[280px] w-[260px] overflow-y-auto"
                  >
                    {customers.map((customer) => (
                      <DropdownMenuItem
                        key={customer.email}
                        onClick={() =>
                          setSelectedClientEmail(customer.email)
                        }
                        className="flex flex-col items-start gap-0.5 py-2"
                      >
                        <span className="text-[14px] font-medium">
                          {customer.name}
                        </span>
                        <span className="text-[12px] text-[#8a8894]">
                          {customer.email}
                        </span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                {selectedClient && (
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-full bg-[#f1f0f2] text-[12px] font-medium text-[#55535c]">
                      {getInitials(selectedClient.name)}
                    </span>

                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-medium text-[#444050]">
                        {selectedClient.name}
                      </p>
                      <p className="truncate text-[13px] text-[#8a8894]">
                        {selectedClient.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <FormLabel>Bill To:</FormLabel>

                <div className="space-y-1 text-[14px] text-[#6d6b77]">
                  <div className="flex justify-between gap-3">
                    <span>Total Due:</span>
                    <span className="font-medium text-[#55535c]">
                      {formatMoney(totals.total - paidAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span>Bank name:</span>
                    <span>American Bank</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span>Country:</span>
                    <span>United States</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span>IBAN:</span>
                    <span className="text-right">ETD95476213874685</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span>SWIFT code:</span>
                    <span>BR91905</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="border-b border-dashed border-[#dedde2] py-5">
              <div className="mb-3 grid grid-cols-[minmax(0,1fr)_85px_85px_90px_28px] items-center gap-2 px-2 text-[13px] font-medium text-[#8a8894] sm:gap-3 sm:px-3">
                <span>Item</span>
                <span>Cost</span>
                <span>Hours</span>
                <span>Price</span>
                <span />
              </div>

              <div className="space-y-3">
                {items.map((item) => {
                  const lineSubtotal =
                    Math.max(0, Number(item.cost) || 0) *
                    Math.max(0, Number(item.hours) || 0);

                  const linePrice =
                    lineSubtotal *
                    (1 -
                      Math.min(100, Math.max(0, Number(item.discount) || 0)) /
                        100);

                  return (
                    <div
                      key={item.id}
                      className="rounded-md border border-[#dedde2] p-3"
                    >
                      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-[minmax(0,1fr)_85px_85px_90px_28px] sm:gap-3">
                        <div className="min-w-0 space-y-2">
                          <DropdownMenu>
                            <DropdownMenuTrigger className="inline-flex h-[39px] w-full items-center justify-between gap-2 rounded-md border border-[#d8d7dc] bg-white px-3 text-left text-[14px] text-[#55535c] hover:bg-gray-50">
                              <span className="truncate">{item.name}</span>
                              <ChevronDown size={14} />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="start" className="w-56">
                              {itemOptions.map((option) => (
                                <DropdownMenuItem
                                  key={option}
                                  onClick={() =>
                                    updateItem(item.id, "name", option)
                                  }
                                >
                                  {option}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>

                          <Textarea
                            rows={2}
                            value={item.description}
                            onChange={(event) =>
                              updateItem(
                                item.id,
                                "description",
                                event.target.value
                              )
                            }
                            placeholder="Item description"
                            className="min-h-[54px] resize-y text-[14px]"
                          />

                          <div className="flex items-center gap-2">
                            <span className="shrink-0 text-[13px] text-[#8a8894]">
                              Discount:
                            </span>

                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={item.discount}
                              onChange={(event) =>
                                updateItem(
                                  item.id,
                                  "discount",
                                  event.target.value
                                )
                              }
                              className="h-[32px] w-[66px] border-[#d8d7dc] px-2 text-[13px]"
                            />
                            <span className="text-[13px] text-[#8a8894]">
                              %
                            </span>
                          </div>
                        </div>

                        <div>
                          <span className="mb-1 block text-[12px] text-[#8a8894] sm:hidden">
                            Cost
                          </span>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.cost}
                            onChange={(event) =>
                              updateItem(item.id, "cost", event.target.value)
                            }
                            className="h-[39px] border-[#d8d7dc] px-2 text-[14px]"
                          />
                        </div>

                        <div>
                          <span className="mb-1 block text-[12px] text-[#8a8894] sm:hidden">
                            Hours
                          </span>
                          <Input
                            type="number"
                            min="1"
                            step="1"
                            value={item.hours}
                            onChange={(event) =>
                              updateItem(item.id, "hours", event.target.value)
                            }
                            className="h-[39px] border-[#d8d7dc] px-2 text-[14px]"
                          />
                        </div>

                        <div className="pt-2 text-[14px] font-medium text-[#55535c]">
                          <span className="mb-1 block text-[12px] font-normal text-[#8a8894] sm:hidden">
                            Price
                          </span>
                          {formatMoney(linePrice)}
                        </div>

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove item"
                          disabled={items.length === 1}
                          className="size-7 text-[#8a8894] hover:bg-red-50 hover:text-red-500 disabled:opacity-30"
                        >
                          <X size={17} />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Button
                type="button"
                onClick={addItem}
                className="mt-3 h-[37px] gap-2 rounded-md bg-[#7367f0] px-3 text-[14px] font-medium text-white hover:bg-[#685dd8]"
              >
                <Plus size={15} />
                Add Item
              </Button>
            </div>

            {/* Salesperson and totals */}
            <div className="grid grid-cols-1 gap-6 border-b border-dashed border-[#dedde2] py-5 md:grid-cols-[minmax(0,1fr)_245px]">
              <div className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <label
                    htmlFor="salesperson"
                    className="w-[105px] shrink-0 text-[14px] text-[#6d6b77]"
                  >
                    Salesperson:
                  </label>

                  <Input
                    id="salesperson"
                    value={salesperson}
                    onChange={(event) => setSalesperson(event.target.value)}
                    className="h-[38px] max-w-[230px] border-[#d8d7dc] text-[14px]"
                  />
                </div>

                <Input
                  value={thankYouMessage}
                  onChange={(event) =>
                    setThankYouMessage(event.target.value)
                  }
                  placeholder="Thanks for your business"
                  className="h-[38px] max-w-[320px] border-[#d8d7dc] text-[14px]"
                />
              </div>

              <div className="space-y-3">
                <SummaryRow
                  label="Subtotal:"
                  value={formatMoney(totals.subtotal)}
                />

                <SummaryRow
                  label="Discount:"
                  value={`-${formatMoney(totals.discount)}`}
                />

                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="tax-rate"
                    className="text-[14px] text-[#6d6b77]"
                  >
                    Tax:
                  </label>

                  <div className="flex items-center gap-1">
                    <Input
                      id="tax-rate"
                      type="number"
                      min="0"
                      max="100"
                      value={taxRate}
                      onChange={(event) => setTaxRate(event.target.value)}
                      className="h-[32px] w-[55px] border-[#d8d7dc] px-2 text-right text-[13px]"
                    />
                    <span className="text-[13px] text-[#6d6b77]">%</span>
                    <span className="ml-2 text-[14px] text-[#55535c]">
                      {formatMoney(totals.tax)}
                    </span>
                  </div>
                </div>

                <div className="border-t border-[#e6e6e8] pt-3">
                  <SummaryRow
                    label="Total:"
                    value={formatMoney(totals.total)}
                    strong
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-3 pt-5">
              <div>
                <FormLabel>Note:</FormLabel>
                <Textarea
                  rows={3}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Add a note to this invoice..."
                  className="min-h-[82px] resize-y text-[14px]"
                />
              </div>

              {clientNotesEnabled && (
                <div>
                  <FormLabel>Client Notes:</FormLabel>
                  <Textarea
                    rows={2}
                    value={clientNotes}
                    onChange={(event) => setClientNotes(event.target.value)}
                    placeholder="Notes visible to the client..."
                    className="min-h-[70px] resize-y text-[14px]"
                  />
                </div>
              )}

              {paymentTermsEnabled && (
                <div>
                  <FormLabel>Payment Terms:</FormLabel>
                  <Textarea
                    rows={2}
                    value={paymentTerms}
                    onChange={(event) => setPaymentTerms(event.target.value)}
                    className="min-h-[65px] resize-y text-[14px]"
                  />
                </div>
              )}
            </div>

            {error && (
              <div className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-600">
                {error}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right action panel */}
        <aside className="space-y-4 xl:sticky xl:top-[88px]">
          <Card className="rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
            <CardContent className="space-y-3 p-4">
              <Button
                type="button"
                onClick={() => submitInvoice("sent")}
                disabled={loading || submitting || !selectedClient}
                className="h-[41px] w-full gap-2 rounded-md bg-[#7367f0] text-[14px] font-medium text-white hover:bg-[#685dd8]"
              >
                <Send size={15} />
                {submitting ? "Processing..." : "Send Invoice"}
              </Button>

              {/* Preview now opens a separate page */}
              <Button
                type="button"
                variant="secondary"
                onClick={goToPreview}
                disabled={loading || !selectedClient}
                className="h-[40px] w-full rounded-md bg-[#f1f0f2] text-[14px] font-medium text-[#6d6b77] hover:bg-[#e7e6e9]"
              >
                <Eye size={15} className="mr-2" />
                Preview
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={() => submitInvoice("draft")}
                disabled={loading || submitting || !selectedClient}
                className="h-[40px] w-full rounded-md bg-[#f1f0f2] text-[14px] font-medium text-[#6d6b77] hover:bg-[#e7e6e9]"
              >
                <Save size={15} className="mr-2" />
                Save
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
            <CardContent className="space-y-4 p-4">
              <div>
                <FormLabel>Accept payments via</FormLabel>

                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex h-[40px] w-full items-center justify-between gap-2 rounded-md border border-[#d8d7dc] bg-white px-3 text-left text-[14px] text-[#55535c] hover:bg-gray-50">
                    <span className="truncate">{paymentMethod}</span>
                    <ChevronDown size={15} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="start" className="w-[210px]">
                    {paymentMethods.map((method) => (
                      <DropdownMenuItem
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                      >
                        {paymentMethod === method && (
                          <Check size={14} className="mr-2" />
                        )}
                        {method}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-[#6d6b77]">
                    Payment Terms
                  </span>
                  <ToggleSwitch
                    checked={paymentTermsEnabled}
                    onChange={setPaymentTermsEnabled}
                    label="Toggle payment terms"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-[#6d6b77]">
                    Client Notes
                  </span>
                  <ToggleSwitch
                    checked={clientNotesEnabled}
                    onChange={setClientNotesEnabled}
                    label="Toggle client notes"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-[#6d6b77]">
                    Payment Stub
                  </span>
                  <ToggleSwitch
                    checked={paymentStubEnabled}
                    onChange={setPaymentStubEnabled}
                    label="Toggle payment stub"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </DashboardLayout>
  );
}