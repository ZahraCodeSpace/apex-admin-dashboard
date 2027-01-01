"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  Send,
  Download,
  Printer,
  Pencil,
  Plus,
  X,
  CreditCard,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DRAFT_KEY = "apex-invoice-preview-draft";

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value || 0));
}

function formatDate(value) {
  if (!value) return "—";

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return value;
}

function calculateTotals(items, taxRate) {
  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      Number(item.cost || 0) *
        Number(item.hours || 1) *
        Number(item.quantity || 1),
    0
  );

  const discount = items.reduce((sum, item) => {
    const lineTotal =
      Number(item.cost || 0) *
      Number(item.hours || 1) *
      Number(item.quantity || 1);

    return sum + lineTotal * (Number(item.discount || 0) / 100);
  }, 0);

  const rate = Math.max(0, Math.min(100, Number(taxRate) || 0));
  const tax = Math.max(0, subtotal - discount) * (rate / 100);

  return {
    subtotal,
    discount,
    taxRate: rate,
    tax,
    total: subtotal - discount + tax,
  };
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

function ActionButton({
  children,
  onClick,
  variant = "secondary",
  disabled = false,
}) {
  const variants = {
    primary: "bg-[#7367f0] text-white hover:bg-[#685dd8]",
    secondary: "bg-[#f1f0f2] text-[#6d6b77] hover:bg-[#e7e6e9]",
    success: "bg-[#28c76f] text-white hover:bg-[#22b765]",
  };

  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`h-[42px] w-full rounded-md text-[14px] font-medium shadow-none ${variants[variant]}`}
    >
      {children}
    </Button>
  );
}

export default function InvoicePreviewPage() {
  const router = useRouter();

  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sending, setSending] = useState(false);

  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Internet Banking");

  useEffect(() => {
    try {
      const savedDraft = sessionStorage.getItem(DRAFT_KEY);

      if (!savedDraft) {
        setError(
          "No invoice preview is available. Please open Add Invoice first."
        );
        return;
      }

      const data = JSON.parse(savedDraft);

      const items = Array.isArray(data.items)
        ? data.items.map((item, index) => ({
            ...item,
            id: item.id ?? index + 1,
            quantity: Number(item.quantity || 1),
            cost: Number(item.cost || 0),
            hours: Number(item.hours || 1),
            discount: Number(item.discount || 0),
          }))
        : [];

      if (!items.length || !data.client) {
        throw new Error("Invoice information is incomplete.");
      }

      const calculated = calculateTotals(
        items,
        data.taxRate ?? data.totals?.taxRate ?? 21
      );

      const total = Number(data.totals?.total ?? calculated.total);
      const paidAmount = Math.max(0, Number(data.paidAmount || 0));

      setInvoice({
        ...data,
        invoiceNumber: String(
          data.invoiceNumber || data.id || "5037"
        ),
        items,
        totals: {
          ...calculated,
          ...(data.totals || {}),
          total,
        },
        paidAmount,
        balance: Math.max(
          0,
          Number(data.balance ?? total - paidAmount)
        ),
      });

      setPaymentMethod(data.paymentMethod || "Internet Banking");
    } catch (loadError) {
      console.error("Invoice preview error:", loadError);
      setError(
        loadError.message || "Unable to load invoice preview."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const totals = useMemo(() => {
    if (!invoice) return null;

    return {
      ...calculateTotals(invoice.items, invoice.taxRate),
      ...(invoice.totals || {}),
    };
  }, [invoice]);

  // Return to the correct form: Add or Edit.
  function handleEdit() {
    const isEditing =
      invoice?.returnTo === "edit" ||
      invoice?.source === "edit";

    router.push(
      isEditing
        ? "/apps/ecommerce/invoice/edit"
        : "/apps/ecommerce/invoice/add"
    );
  }

  function handlePrint() {
    window.print();
  }

  function handleDownload() {
    // Use the browser print dialog and choose Save as PDF.
    window.print();
  }

  function confirmPayment() {
    if (!invoice) return;

    const amount = Number(paymentAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      window.alert("Enter a valid payment amount.");
      return;
    }

    if (amount > invoice.balance) {
      window.alert("Payment cannot be greater than the remaining balance.");
      return;
    }

    const paidAmount = Number(
      (invoice.paidAmount + amount).toFixed(2)
    );

    const balance = Number(
      Math.max(0, invoice.balance - amount).toFixed(2)
    );

    const updatedInvoice = {
      ...invoice,
      paidAmount,
      balance,
      paymentMethod,
    };

    setInvoice(updatedInvoice);

    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify(updatedInvoice)
    );

    setPaymentOpen(false);
    setPaymentAmount("");
  }

  // Create a new invoice or update the existing one.
  async function handleSendInvoice() {
    if (!invoice || sending) return;

    setSending(true);

    try {
      const isEditing =
        invoice.returnTo === "edit" ||
        invoice.source === "edit";

      const endpoint = isEditing
        ? "/api/ecommerce/invoice/edit"
        : "/api/ecommerce/invoice/add";

      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          invoiceNumber: invoice.invoiceNumber || invoice.id,
          client: invoice.client,
          issuedDate: invoice.issuedDate,
          dueDate: invoice.dueDate,
          items: invoice.items,
          paymentMethod,
          paymentTermsEnabled: invoice.paymentTermsEnabled,
          paymentTerms: invoice.paymentTerms,
          clientNotesEnabled: invoice.clientNotesEnabled,
          clientNotes: invoice.clientNotes,
          paymentStubEnabled: invoice.paymentStubEnabled,
          salesperson: invoice.salesperson,
          thankYouMessage: invoice.thankYouMessage,
          note: invoice.note,
          taxRate: totals.taxRate,
          paidAmount: invoice.paidAmount,
          status: "sent",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send invoice.");
      }

      sessionStorage.removeItem(DRAFT_KEY);

      window.alert(
        `Invoice #${data.invoice.id} was saved successfully.`
      );

      router.push("/apps/ecommerce/invoice/list");
      router.refresh();
    } catch (sendError) {
      console.error("Invoice sending error:", sendError);

      window.alert(
        sendError.message || "Unable to send invoice."
      );
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[420px] items-center justify-center text-[15px] text-[#8a8894]">
          Loading invoice preview...
        </div>
      </DashboardLayout>
    );
  }

  if (error || !invoice || !totals) {
    return (
      <DashboardLayout>
        <Card className="rounded-lg border border-[#e6e6e8] bg-white p-8 text-center shadow-sm">
          <p className="text-[15px] text-[#6d6b77]">
            {error || "Invoice preview is unavailable."}
          </p>

          <Button
            onClick={() => router.push("/apps/ecommerce/invoice/add")}
            className="mt-5 bg-[#7367f0] text-white hover:bg-[#685dd8]"
          >
            Open Add Invoice
          </Button>
        </Card>
      </DashboardLayout>
    );
  }

  const client = invoice.client;

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 items-start gap-5 pb-6 xl:grid-cols-[minmax(0,1fr)_275px]">
        {/* Invoice document */}
        <Card className="invoice-print-area min-w-0 overflow-hidden rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
          <CardContent className="space-y-0 p-5 sm:p-7 lg:p-9">
            {/* Header */}
<div className="flex flex-col justify-between gap-5 rounded-md bg-[#f3f2f3] dark:bg-[#2f2b3d] p-5 sm:flex-row sm:items-start sm:px-6 sm:py-6">              <div>
                <div className="flex items-center gap-2">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[#7367f0] text-[19px] font-bold text-white">
                    A
                  </span>

                  <span className="text-[22px] font-bold tracking-tight text-[#444050]">
                    APEX
                  </span>
                </div>

                <div className="mt-4 text-[14px] leading-[22px] text-[#6d6b77]">
                  <p>Office 149, 450 South Brand Brooklyn</p>
                  <p>San Diego County, CA 91905, USA</p>
                  <p>+1 (123) 456 7891, +44 (876) 543 2198</p>
                </div>
              </div>

              <div className="min-w-[220px] space-y-3">
                <p className="text-[18px] font-medium text-[#444050]">
                  Invoice #{invoice.invoiceNumber}
                </p>

                <div className="space-y-1.5 text-[14px] text-[#6d6b77]">
                  <p>
                    Date Issued:{" "}
                    <span className="font-medium text-[#444050]">
                      {formatDate(invoice.issuedDate)}
                    </span>
                  </p>

                  <p>
                    Date Due:{" "}
                    <span className="font-medium text-[#444050]">
                      {formatDate(invoice.dueDate)}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Invoice To / Bill To */}
            <div className="grid grid-cols-1 gap-7 py-6 sm:grid-cols-2 sm:gap-10">
              <div>
                <h3 className="mb-3 text-[14px] font-medium text-[#444050]">
                  Invoice To:
                </h3>

                <div className="text-[14px] leading-[22px] text-[#6d6b77]">
                  <p className="font-medium text-[#444050]">
                    {client.name}
                  </p>

                  {client.company && <p>{client.company}</p>}
                  {client.address && <p>{client.address}</p>}
                  {client.city && <p>{client.city}</p>}
                  {client.phone && <p>{client.phone}</p>}

                  <p>{client.email}</p>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-[14px] font-medium text-[#444050]">
                  Bill To:
                </h3>

                <div className="space-y-1.5 text-[14px] text-[#6d6b77]">
                  <div className="grid grid-cols-[90px_1fr] gap-3">
                    <span>Total Due:</span>
                    <span className="font-medium text-[#55535c]">
                      {formatMoney(invoice.balance)}
                    </span>
                  </div>

                  <div className="grid grid-cols-[90px_1fr] gap-3">
                    <span>Bank name:</span>
                    <span>American Bank</span>
                  </div>

                  <div className="grid grid-cols-[90px_1fr] gap-3">
                    <span>Country:</span>
                    <span>United States</span>
                  </div>

                  <div className="grid grid-cols-[90px_1fr] gap-3">
                    <span>IBAN:</span>
                    <span className="break-all">
                      ETD95476213874685
                    </span>
                  </div>

                  <div className="grid grid-cols-[90px_1fr] gap-3">
                    <span>SWIFT code:</span>
                    <span>BR91905</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Invoice items */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[590px] border-collapse">
                <thead>
                  <tr className="h-[48px] border-y border-[#e6e6e8] text-left text-[12px] font-medium uppercase tracking-wide text-[#55535c]">
                    <th className="px-3 py-3 font-medium">Item</th>
                    <th className="px-3 py-3 font-medium">Description</th>
                    <th className="px-3 py-3 font-medium">Hours</th>
                    <th className="px-3 py-3 font-medium">Qty</th>
                    <th className="px-3 py-3 text-right font-medium">
                      Total
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {invoice.items.map((item) => {
                    const lineTotal =
                      Number(item.cost || 0) *
                      Number(item.hours || 1) *
                      Number(item.quantity || 1) *
                      (1 - Number(item.discount || 0) / 100);

                    return (
                      <tr
                        key={item.id}
                        className="h-[54px] border-b border-[#e6e6e8] text-[14px] text-[#55535c]"
                      >
                        <td className="px-3 py-3 font-medium text-[#444050]">
                          {item.name}
                        </td>

                        <td className="px-3 py-3 text-[#6d6b77]">
                          {item.description || "—"}
                        </td>

                        <td className="px-3 py-3">
                          {item.hours}
                        </td>

                        <td className="px-3 py-3">
                          {item.quantity || 1}
                        </td>

                        <td className="px-3 py-3 text-right">
                          {formatMoney(lineTotal)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Salesperson and totals */}
            <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-[minmax(0,1fr)_230px]">
              <div className="space-y-2">
                <p className="text-[14px] text-[#6d6b77]">
                  <span className="font-medium text-[#444050]">
                    Salesperson:
                  </span>{" "}
                  {invoice.salesperson || "—"}
                </p>

                <p className="text-[14px] text-[#6d6b77]">
                  {invoice.thankYouMessage || "Thanks for your business."}
                </p>
              </div>

              <div className="space-y-2.5">
                <SummaryRow
                  label="Subtotal:"
                  value={formatMoney(totals.subtotal)}
                />

                <SummaryRow
                  label="Discount:"
                  value={`-${formatMoney(totals.discount)}`}
                />

                <SummaryRow
                  label={`Tax (${totals.taxRate}%):`}
                  value={formatMoney(totals.tax)}
                />

                {invoice.paidAmount > 0 && (
                  <SummaryRow
                    label="Paid:"
                    value={formatMoney(invoice.paidAmount)}
                  />
                )}

                <div className="border-t border-[#e6e6e8] pt-3">
                  <SummaryRow
                    label="Total:"
                    value={formatMoney(totals.total)}
                    strong
                  />
                </div>

                {invoice.balance > 0 && (
                  <SummaryRow
                    label="Balance Due:"
                    value={formatMoney(invoice.balance)}
                    strong
                  />
                )}
              </div>
            </div>

            {/* Notes */}
            <div className="border-t border-dashed border-[#dedde2] pt-5">
              {invoice.paymentTermsEnabled && invoice.paymentTerms && (
                <div className="mb-4">
                  <p className="mb-1 text-[14px] font-semibold text-[#444050]">
                    Payment Terms:
                  </p>

                  <p className="whitespace-pre-wrap text-[14px] leading-6 text-[#6d6b77]">
                    {invoice.paymentTerms}
                  </p>
                </div>
              )}

              {invoice.clientNotesEnabled && invoice.clientNotes && (
                <div className="mb-4">
                  <p className="mb-1 text-[14px] font-semibold text-[#444050]">
                    Client Notes:
                  </p>

                  <p className="whitespace-pre-wrap text-[14px] leading-6 text-[#6d6b77]">
                    {invoice.clientNotes}
                  </p>
                </div>
              )}

              {invoice.paymentStubEnabled && (
                <div className="mb-4 rounded-md border border-dashed border-[#d8d7dc] p-3">
                  <p className="text-[14px] font-semibold text-[#444050]">
                    Payment Stub
                  </p>

                  <p className="mt-1 text-[14px] text-[#6d6b77]">
                    Invoice #{invoice.invoiceNumber} —{" "}
                    {formatMoney(invoice.balance)}
                  </p>
                </div>
              )}

              {invoice.note && (
                <p className="whitespace-pre-wrap text-[14px] leading-6 text-[#6d6b77]">
                  <span className="font-medium text-[#444050]">Note:</span>{" "}
                  {invoice.note}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right action panel */}
        <aside className="invoice-preview-actions space-y-4 xl:sticky xl:top-[88px]">
          <Card className="rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
            <CardContent className="space-y-3 p-4">
              <ActionButton
                variant="primary"
                onClick={handleSendInvoice}
                disabled={sending}
              >
                <Send size={15} className="mr-2" />
                {sending ? "Sending..." : "Send Invoice"}
              </ActionButton>

              <ActionButton onClick={handleDownload}>
                <Download size={15} className="mr-2" />
                Download
              </ActionButton>

              <div className="grid grid-cols-2 gap-3">
                <ActionButton onClick={handlePrint}>
                  <Printer size={15} className="mr-2" />
                  Print
                </ActionButton>

                <ActionButton onClick={handleEdit}>
                  <Pencil size={15} className="mr-2" />
                  Edit
                </ActionButton>
              </div>

              <ActionButton
                variant="success"
                onClick={() => {
                  setPaymentAmount(String(invoice.balance || ""));
                  setPaymentMethod(
                    invoice.paymentMethod || "Internet Banking"
                  );
                  setPaymentOpen(true);
                }}
                disabled={invoice.balance <= 0}
              >
                <Plus size={16} className="mr-2" />
                Add Payment
              </ActionButton>
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Add Payment Dialog */}
      {paymentOpen && (
        <div
          className="no-print fixed inset-0 z-[150] flex items-center justify-center bg-black/40 p-4"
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
                  {formatMoney(invoice.balance)}
                </p>
              </div>

              <div>
                <label
                  htmlFor="payment-amount"
                  className="mb-2 block text-[13px] font-medium text-[#6d6b77]"
                >
                  Payment Amount
                </label>

                <Input
                  id="payment-amount"
                  type="number"
                  min="0.01"
                  max={invoice.balance}
                  step="0.01"
                  value={paymentAmount}
                  onChange={(event) =>
                    setPaymentAmount(event.target.value)
                  }
                  className="h-[42px] text-[14px]"
                />
              </div>

              <div>
                <p className="mb-2 text-[13px] font-medium text-[#6d6b77]">
                  Payment Method
                </p>

                <Select
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  <SelectTrigger className="h-[42px] w-full border-[#d8d7dc] text-[14px]">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Internet Banking">
                      Internet Banking
                    </SelectItem>
                    <SelectItem value="Credit Card">
                      Credit Card
                    </SelectItem>
                    <SelectItem value="PayPal">PayPal</SelectItem>
                    <SelectItem value="Bank Transfer">
                      Bank Transfer
                    </SelectItem>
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

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }

          body * {
            visibility: hidden !important;
          }

          .invoice-print-area,
          .invoice-print-area * {
            visibility: visible !important;
          }

          .invoice-print-area {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: none !important;
            border: 0 !important;
            box-shadow: none !important;
          }

          .no-print,
          .invoice-preview-actions {
            display: none !important;
          }
        }
      `}</style>
    </DashboardLayout>
  );
}