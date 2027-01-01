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
  CreditCard,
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

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

function toISODate(value) {
  if (!value) return "";

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDaysToISO(dateString, days) {
  if (!dateString) return "";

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

function calculateTotals(items, taxRate) {
  const subtotal = items.reduce((sum, item) => {
    return (
      sum +
      Math.max(0, Number(item.cost) || 0) *
        Math.max(0, Number(item.hours) || 0) *
        Math.max(1, Number(item.quantity) || 1)
    );
  }, 0);

  const discount = items.reduce((sum, item) => {
    const line =
      Math.max(0, Number(item.cost) || 0) *
      Math.max(0, Number(item.hours) || 0) *
      Math.max(1, Number(item.quantity) || 1);

    const rate = Math.min(
      100,
      Math.max(0, Number(item.discount) || 0)
    );

    return sum + line * (rate / 100);
  }, 0);

  const rate = Math.min(
    100,
    Math.max(0, Number(taxRate) || 0)
  );

  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * (rate / 100);

  return {
    subtotal,
    discount,
    taxRate: rate,
    tax,
    total: taxableAmount + tax,
  };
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
          strong
            ? "font-semibold text-[#444050]"
            : "text-[#6d6b77]"
        }`}
      >
        {label}
      </span>

      <span
        className={`text-[14px] ${
          strong
            ? "font-semibold text-[#444050]"
            : "text-[#55535c]"
        }`}
      >
        {value}
      </span>
    </div>
  );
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

export default function InvoiceEditPage() {
  const router = useRouter();

  const [customers, setCustomers] = useState([]);
  const [selectedClientEmail, setSelectedClientEmail] = useState("");

  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [issuedDate, setIssuedDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [items, setItems] = useState([]);
  const [nextItemId, setNextItemId] = useState(1);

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
    "Thanks for your business"
  );

  const [note, setNote] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");

  const [currentStatus, setCurrentStatus] = useState("draft");

  const selectedClient = customers.find(
    (customer) => customer.email === selectedClientEmail
  );

  // Load invoice and its client information.
  useEffect(() => {
    const controller = new AbortController();

    async function loadInvoice() {
      try {
        const response = await fetch(
          "/api/ecommerce/invoice/list",
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load invoices.");
        }

        const data = await response.json();
        const invoiceList = data.invoices || [];

        const uniqueCustomers = [];
        const seenEmails = new Set();

        invoiceList.forEach((invoice) => {
          const client = invoice.client;

          if (client?.email && !seenEmails.has(client.email)) {
            seenEmails.add(client.email);
            uniqueCustomers.push(client);
          }
        });

        setCustomers(uniqueCustomers);

        let storedDraft = null;

        try {
          const stored = sessionStorage.getItem(DRAFT_KEY);
          storedDraft = stored ? JSON.parse(stored) : null;
        } catch (storageError) {
          console.error("Draft restore error:", storageError);
        }

        const queryId = new URLSearchParams(
          window.location.search
        ).get("id");

        const existingInvoice = queryId
          ? invoiceList.find(
              (invoice) => String(invoice.id) === String(queryId)
            )
          : invoiceList[0];

        const source = storedDraft || existingInvoice;

        if (!source) {
          throw new Error("No invoice is available to edit.");
        }

        const client = source.client || uniqueCustomers[0];

        if (!client?.email) {
          throw new Error("The invoice does not have a valid client.");
        }

        const fallbackItems = [
          {
            id: 1,
            name: "App Design",
            description: "Customization & Bug Fixes",
            cost: String(source.total || 24),
            hours: "1",
            quantity: 1,
            discount: "0",
          },
        ];

        const restoredItems =
          Array.isArray(source.items) && source.items.length
            ? source.items.map((item, index) => ({
                id: item.id ?? index + 1,
                name: item.name || "App Design",
                description: item.description || "",
                cost: String(item.cost ?? 0),
                hours: String(item.hours ?? 1),
                quantity: String(item.quantity ?? 1),
                discount: String(item.discount ?? 0),
              }))
            : fallbackItems;

        const issueISO = toISODate(
          source.issuedDate || source.date
        );

        const dueISO =
          toISODate(source.dueDate) ||
          addDaysToISO(issueISO, 14);

        const calculated = calculateTotals(
          restoredItems,
          source.taxRate ?? source.totals?.taxRate ?? 21
        );

        const total = Number(
          source.totals?.total ?? source.total ?? calculated.total
        );

        const initialPaidAmount = Number(
          source.paidAmount ??
            Math.max(0, total - Number(source.balance ?? total))
        );

        setSelectedClientEmail(client.email);
        setInvoiceNumber(
          String(source.invoiceNumber || source.id || "5037")
        );

        setIssuedDate(issueISO || "");
        setDueDate(dueISO || "");

        setItems(restoredItems);

        setNextItemId(
          Math.max(
            ...restoredItems.map((item) => Number(item.id) || 0)
          ) + 1
        );

        setTaxRate(
          String(source.taxRate ?? source.totals?.taxRate ?? 21)
        );

        setPaymentMethod(
          source.paymentMethod || "Internet Banking"
        );

        setPaidAmount(initialPaidAmount);

        setPaymentTermsEnabled(
          source.paymentTermsEnabled ?? true
        );

        setClientNotesEnabled(
          Boolean(source.clientNotesEnabled)
        );

        setPaymentStubEnabled(
          Boolean(source.paymentStubEnabled)
        );

        setPaymentTerms(
          source.paymentTerms ||
            "Payment is due within 14 days from the invoice date. Please include the invoice number with your payment."
        );

        setClientNotes(source.clientNotes || "");
        setSalesperson(source.salesperson || "Tommy Shelby");

        setThankYouMessage(
          source.thankYouMessage || "Thanks for your business"
        );

        setNote(source.note || "");
        setCurrentStatus(source.status || "draft");
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          console.error("Invoice edit loading error:", loadError);
          setError(
            loadError.message || "Unable to load invoice."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadInvoice();

    return () => controller.abort();
  }, []);

  const totals = useMemo(
    () => calculateTotals(items, taxRate),
    [items, taxRate]
  );

  const balance = Math.max(
    0,
    Number((totals.total - paidAmount).toFixed(2))
  );

  function updateItem(id, field, value) {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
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
        quantity: "1",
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

  function validateInvoice() {
    if (!selectedClient) {
      setError("Please select a client.");
      return false;
    }

    if (!issuedDate || !dueDate) {
      setError("Please enter both invoice dates.");
      return false;
    }

    if (dueDate < issuedDate) {
      setError("The due date cannot be earlier than the issue date.");
      return false;
    }

    const validItems = items.filter(
      (item) =>
        item.name.trim() &&
        Number(item.cost) >= 0 &&
        Number(item.hours) > 0 &&
        Number(item.quantity || 1) > 0
    );

    if (!validItems.length) {
      setError("Please add at least one valid invoice item.");
      return false;
    }

    return true;
  }

  function buildInvoicePayload(status = currentStatus) {
    return {
      invoiceNumber,
      client: selectedClient,
      issuedDate,
      dueDate,
      items: items.map((item) => ({
        ...item,
        cost: Number(item.cost || 0),
        hours: Number(item.hours || 1),
        quantity: Number(item.quantity || 1),
        discount: Number(item.discount || 0),
      })),
      taxRate: totals.taxRate,
      totals,
      total: totals.total,
      paidAmount,
      balance,
      paymentMethod,
      paymentTermsEnabled,
      paymentTerms,
      clientNotesEnabled,
      clientNotes,
      paymentStubEnabled,
      salesperson,
      thankYouMessage,
      note,
      status,
      source: "edit",
      returnTo: "edit",
    };
  }

  // Save edited invoice through the Edit API.
  async function saveInvoice(status) {
    setError("");

    if (!validateInvoice()) return;

    setSubmitting(true);

    try {
      const response = await fetch(
        "/api/ecommerce/invoice/edit",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(buildInvoicePayload(status)),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update invoice.");
      }

      sessionStorage.removeItem(DRAFT_KEY);

      setCurrentStatus(data.invoice.status);

      window.alert(
        status === "sent"
          ? `Invoice #${data.invoice.id} has been marked as sent.`
          : `Invoice #${data.invoice.id} has been saved successfully.`
      );

      router.push("/apps/ecommerce/invoice/list");
      router.refresh();
    } catch (saveError) {
      console.error("Invoice update error:", saveError);
      setError(saveError.message || "Unable to save invoice.");
    } finally {
      setSubmitting(false);
    }
  }

  // Transfer all current form data to the separate Preview page.
  function openPreview() {
    setError("");

    if (!validateInvoice()) return;

    try {
      sessionStorage.setItem(
        DRAFT_KEY,
        JSON.stringify(buildInvoicePayload(currentStatus))
      );

      router.push("/apps/ecommerce/invoice/preview");
    } catch (storageError) {
      console.error("Invoice preview error:", storageError);
      setError("Unable to open invoice preview.");
    }
  }

  function confirmPayment() {
    const amount = Number(paymentAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      window.alert("Enter a valid payment amount.");
      return;
    }

    if (amount > balance) {
      window.alert("Payment cannot be greater than the remaining balance.");
      return;
    }

    setPaidAmount((current) =>
      Number((current + amount).toFixed(2))
    );

    setPaymentOpen(false);
    setPaymentAmount("");
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[420px] items-center justify-center text-[15px] text-[#8a8894]">
          Loading invoice...
        </div>
      </DashboardLayout>
    );
  }

  if (error && !items.length) {
    return (
      <DashboardLayout>
        <Card className="rounded-lg border border-[#e6e6e8] bg-white p-8 text-center shadow-sm">
          <p className="text-[15px] text-red-500">{error}</p>

          <Button
            onClick={() => router.push("/apps/ecommerce/invoice/list")}
            className="mt-5 bg-[#7367f0] text-white"
          >
            Back to Invoice List
          </Button>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 items-start gap-4 pb-6 xl:grid-cols-[minmax(0,1fr)_260px]">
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
                  <p>Office 149, 450 South Brand Brooklyn</p>
                  <p>San Diego County, CA 91905, USA</p>
                  <p>+1 (123) 456 7891, +44 (876) 543 2198</p>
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
                    className="h-[40px] border-[#d8d7dc] bg-[#f1f0f2] text-[14px] text-[#8a8894]"
                  />
                </div>

                <div className="grid grid-cols-[95px_minmax(0,1fr)] items-center gap-3">
                  <label
                    htmlFor="edit-issued-date"
                    className="text-[14px] font-medium text-[#6d6b77]"
                  >
                    Date Issued
                  </label>

                  <Input
                    id="edit-issued-date"
                    type="date"
                    value={issuedDate}
                    onChange={(event) => {
                      setIssuedDate(event.target.value);

                      if (dueDate && event.target.value > dueDate) {
                        setDueDate(
                          addDaysToISO(event.target.value, 14)
                        );
                      }
                    }}
                    className="h-[40px] border-[#d8d7dc] bg-white text-[13px] text-[#6d6b77]"
                  />
                </div>

                <div className="grid grid-cols-[95px_minmax(0,1fr)] items-center gap-3">
                  <label
                    htmlFor="edit-due-date"
                    className="text-[14px] font-medium text-[#6d6b77]"
                  >
                    Date Due
                  </label>

                  <Input
                    id="edit-due-date"
                    type="date"
                    min={issuedDate || undefined}
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    className="h-[40px] border-[#d8d7dc] bg-white text-[13px] text-[#6d6b77]"
                  />
                </div>
              </div>
            </div>

            {/* Invoice To / Bill To */}
            <div className="grid grid-cols-1 gap-6 border-b border-dashed border-[#dedde2] py-6 md:grid-cols-2">
              <div>
                <FormLabel>Invoice To:</FormLabel>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    disabled={customers.length === 0}
                    className="inline-flex h-[40px] w-full max-w-[280px] items-center justify-between gap-3 rounded-md border border-[#d8d7dc] bg-white px-3 text-left text-[14px] text-[#6d6b77] hover:bg-gray-50 disabled:opacity-60"
                  >
                    <span className="truncate">
                      {selectedClient?.name || "Select Client"}
                    </span>
                    <ChevronDown size={16} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="start"
                    className="max-h-[280px] w-[280px] overflow-y-auto"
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
                  <div className="mt-3 text-[14px] leading-[22px] text-[#6d6b77]">
                    <p className="font-medium text-[#444050]">
                      {selectedClient.name}
                    </p>
                    {selectedClient.company && (
                      <p>{selectedClient.company}</p>
                    )}
                    {selectedClient.address && (
                      <p>{selectedClient.address}</p>
                    )}
                    {selectedClient.city && (
                      <p>{selectedClient.city}</p>
                    )}
                    {selectedClient.phone && (
                      <p>{selectedClient.phone}</p>
                    )}
                    <p>{selectedClient.email}</p>
                  </div>
                )}
              </div>

              <div>
                <FormLabel>Bill To:</FormLabel>

                <div className="space-y-1 text-[14px] text-[#6d6b77]">
                  <div className="flex justify-between gap-3">
                    <span>Total Due:</span>
                    <span className="font-medium text-[#55535c]">
                      {formatMoney(balance)}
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
                    <span className="text-right">
                      ETD95476213874685
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span>SWIFT code:</span>
                    <span>BR91905</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Invoice items */}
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
                    Math.max(0, Number(item.hours) || 0) *
                    Math.max(1, Number(item.quantity) || 1);

                  const linePrice =
                    lineSubtotal *
                    (1 -
                      Math.min(
                        100,
                        Math.max(0, Number(item.discount) || 0)
                      ) /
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
                              <span className="truncate">
                                {item.name}
                              </span>
                              <ChevronDown size={14} />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                              align="start"
                              className="w-56"
                            >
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
                    htmlFor="edit-salesperson"
                    className="w-[105px] shrink-0 text-[14px] text-[#6d6b77]"
                  >
                    Salesperson:
                  </label>

                  <Input
                    id="edit-salesperson"
                    value={salesperson}
                    onChange={(event) =>
                      setSalesperson(event.target.value)
                    }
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
                    htmlFor="edit-tax-rate"
                    className="text-[14px] text-[#6d6b77]"
                  >
                    Tax:
                  </label>

                  <div className="flex items-center gap-1">
                    <Input
                      id="edit-tax-rate"
                      type="number"
                      min="0"
                      max="100"
                      value={taxRate}
                      onChange={(event) =>
                        setTaxRate(event.target.value)
                      }
                      className="h-[32px] w-[55px] border-[#d8d7dc] px-2 text-right text-[13px]"
                    />

                    <span className="text-[13px] text-[#6d6b77]">
                      %
                    </span>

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
                    onChange={(event) =>
                      setClientNotes(event.target.value)
                    }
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
                    onChange={(event) =>
                      setPaymentTerms(event.target.value)
                    }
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
                onClick={() => saveInvoice("sent")}
                disabled={submitting || !selectedClient}
                className="h-[41px] w-full gap-2 rounded-md bg-[#7367f0] text-[14px] font-medium text-white hover:bg-[#685dd8]"
              >
                <Send size={15} />
                {submitting ? "Processing..." : "Send Invoice"}
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={openPreview}
                  disabled={!selectedClient}
                  className="h-[40px] rounded-md bg-[#f1f0f2] text-[14px] font-medium text-[#6d6b77] hover:bg-[#e7e6e9]"
                >
                  <Eye size={15} className="mr-1.5" />
                  Preview
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => saveInvoice("draft")}
                  disabled={submitting || !selectedClient}
                  className="h-[40px] rounded-md bg-[#f1f0f2] text-[14px] font-medium text-[#6d6b77] hover:bg-[#e7e6e9]"
                >
                  <Save size={15} className="mr-1.5" />
                  Save
                </Button>
              </div>

              <Button
                type="button"
                onClick={() => {
                  setPaymentAmount(String(balance || ""));
                  setPaymentOpen(true);
                }}
                disabled={balance <= 0}
                className="h-[41px] w-full gap-2 rounded-md bg-[#28c76f] text-[14px] font-medium text-white hover:bg-[#22b765]"
              >
                <Plus size={16} />
                Add Payment
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
            <CardContent className="space-y-4 p-4">
              <div>
                <FormLabel>Accept payments via</FormLabel>

                <Select
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  <SelectTrigger className="h-[40px] w-full border-[#d8d7dc] text-[14px]">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>

                  <SelectContent>
                    {paymentMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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

      {/* Add Payment Dialog */}
      {paymentOpen && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPaymentOpen(false);
            }
          }}
        >
          <Card className="w-full max-w-[420px] rounded-xl border-0 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e6e6e8] px-5 py-4">
              <h2 className="text-[18px] font-semibold text-[#444050]">
                Add Payment
              </h2>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setPaymentOpen(false)}
                aria-label="Close payment dialog"
              >
                <X size={19} />
              </Button>
            </div>

            <CardContent className="space-y-4 p-5">
              <div>
                <p className="mb-2 text-[13px] font-medium text-[#6d6b77]">
                  Remaining Balance
                </p>

                <p className="text-[22px] font-semibold text-[#444050]">
                  {formatMoney(balance)}
                </p>
              </div>

              <div>
                <label
                  htmlFor="edit-payment-amount"
                  className="mb-2 block text-[13px] font-medium text-[#6d6b77]"
                >
                  Payment Amount
                </label>

                <Input
                  id="edit-payment-amount"
                  type="number"
                  min="0.01"
                  max={balance}
                  step="0.01"
                  value={paymentAmount}
                  onChange={(event) =>
                    setPaymentAmount(event.target.value)
                  }
                  className="h-[42px] text-[14px]"
                />
              </div>

              <div>
                <FormLabel>Payment Method</FormLabel>

                <Select
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  <SelectTrigger className="h-[42px] w-full border-[#d8d7dc] text-[14px]">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>

                  <SelectContent>
                    {paymentMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="secondary"
                  onClick={() => setPaymentOpen(false)}
                  className="bg-[#f1f0f2] text-[#6d6b77]"
                >
                  Cancel
                </Button>

                <Button
                  onClick={confirmPayment}
                  className="bg-[#28c76f] text-white hover:bg-[#22b765]"
                >
                  <CreditCard size={15} className="mr-2" />
                  Confirm Payment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}