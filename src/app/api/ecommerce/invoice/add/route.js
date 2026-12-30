import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const STORE_KEY = "__APEX_ECOMMERCE_INVOICE_LIST__";

function formatDate(dateString) {
  if (!dateString) return "";

  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const store = globalThis[STORE_KEY];

    if (!store) {
      return NextResponse.json(
        {
          message:
            "Invoice data is not initialized. Open the invoice list and try again.",
        },
        { status: 503 }
      );
    }

    const client = body.client;

    if (!client?.name || !client?.email) {
      return NextResponse.json(
        { message: "Please select a valid client." },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { message: "At least one invoice item is required." },
        { status: 400 }
      );
    }

    if (!body.issuedDate || !body.dueDate) {
      return NextResponse.json(
        { message: "Invoice dates are required." },
        { status: 400 }
      );
    }

    const status = body.status === "sent" ? "sent" : "draft";

    const items = body.items.map((item) => {
      const cost = Math.max(0, Number(item.cost) || 0);
      const hours = Math.max(0, Number(item.hours) || 0);
      const discountRate = Math.min(
        100,
        Math.max(0, Number(item.discount) || 0)
      );

      return {
        name: String(item.name || "Service"),
        description: String(item.description || ""),
        cost,
        hours,
        discount: discountRate,
        total: cost * hours * (1 - discountRate / 100),
      };
    });

    const subtotal = items.reduce(
      (sum, item) => sum + item.cost * item.hours,
      0
    );

    const discount = items.reduce(
      (sum, item) =>
        sum + item.cost * item.hours * (item.discount / 100),
      0
    );

    const taxRate = Math.min(
      100,
      Math.max(0, Number(body.taxRate) || 0)
    );

    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = taxableAmount * (taxRate / 100);
    const total = Number((taxableAmount + tax).toFixed(2));

    const highestId = store.invoices.reduce(
      (highest, invoice) =>
        Math.max(highest, Number(invoice.id) || 0),
      0
    );

    const id = String(highestId + 1);

    const invoice = {
      id,
      status,
      client: {
        name: String(client.name),
        email: String(client.email),
        avatar: String(client.avatar || ""),
      },
      total,
      balance: total,
      issuedDate: formatDate(body.issuedDate),
      dueDate: formatDate(body.dueDate),
      items,
      subtotal,
      discount,
      taxRate,
      tax,
      paymentMethod: String(body.paymentMethod || "Internet Banking"),
      paymentTermsEnabled: Boolean(body.paymentTermsEnabled),
      paymentTerms: String(body.paymentTerms || ""),
      clientNotesEnabled: Boolean(body.clientNotesEnabled),
      clientNotes: String(body.clientNotes || ""),
      paymentStubEnabled: Boolean(body.paymentStubEnabled),
      salesperson: String(body.salesperson || ""),
      thankYouMessage: String(body.thankYouMessage || ""),
      note: String(body.note || ""),
    };

    store.invoices.unshift(invoice);

    store.stats.invoices =
      Number(store.stats.invoices || 0) + 1;

    if (status === "sent") {
      store.stats.unpaid =
        Number(store.stats.unpaid || 0) + total;
    }

    return NextResponse.json(
      {
        success: true,
        invoice,
        stats: store.stats,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Invoice creation error:", error);

    return NextResponse.json(
      { message: "Unable to create invoice." },
      { status: 500 }
    );
  }
}