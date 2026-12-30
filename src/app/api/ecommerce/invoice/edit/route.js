import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const STORE_KEY = "__APEX_ECOMMERCE_INVOICE_LIST__";

function getStore() {
  const store = globalThis[STORE_KEY];

  if (
    !store ||
    !Array.isArray(store.invoices) ||
    !store.stats
  ) {
    return null;
  }

  return store;
}

function formatDate(dateString) {
  if (!dateString) return "";

  if (/^\d{1,2} [A-Za-z]{3} \d{4}$/.test(dateString)) {
    return dateString;
  }

  const [year, month, day] = dateString.split("-").map(Number);

  if (!year || !month || !day) return "";

  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function calculateInvoice(body) {
  const items = body.items.map((item, index) => {
    const cost = Math.max(0, Number(item.cost) || 0);
    const hours = Math.max(0, Number(item.hours) || 0);
    const quantity = Math.max(1, Number(item.quantity) || 1);

    const discountRate = Math.min(
      100,
      Math.max(0, Number(item.discount) || 0)
    );

    const lineSubtotal = cost * hours * quantity;
    const lineDiscount = lineSubtotal * (discountRate / 100);

    return {
      id: item.id ?? index + 1,
      name: String(item.name || "Service"),
      description: String(item.description || ""),
      cost,
      hours,
      quantity,
      discount: discountRate,
      total: Number((lineSubtotal - lineDiscount).toFixed(2)),
    };
  });

  const subtotal = items.reduce(
    (sum, item) =>
      sum + item.cost * item.hours * item.quantity,
    0
  );

  const discount = items.reduce(
    (sum, item) =>
      sum +
      item.cost *
        item.hours *
        item.quantity *
        (item.discount / 100),
    0
  );

  const taxRate = Math.min(
    100,
    Math.max(0, Number(body.taxRate) || 0)
  );

  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * (taxRate / 100);

  const total = Number(
    (taxableAmount + tax).toFixed(2)
  );

  const paidAmount = Number(
    Math.min(
      total,
      Math.max(0, Number(body.paidAmount) || 0)
    ).toFixed(2)
  );

  const balance = Number(
    Math.max(0, total - paidAmount).toFixed(2)
  );

  return {
    items,
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    taxRate,
    tax: Number(tax.toFixed(2)),
    total,
    paidAmount,
    balance,
  };
}

export async function GET(request) {
  try {
    const store = getStore();

    if (!store) {
      return NextResponse.json(
        { message: "Invoice store is not initialized." },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    const invoice = id
      ? store.invoices.find(
          (item) => String(item.id) === String(id)
        )
      : store.invoices[0];

    if (!invoice) {
      return NextResponse.json(
        { message: "Invoice not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ invoice });
  } catch (error) {
    console.error("Invoice edit GET error:", error);

    return NextResponse.json(
      { message: "Unable to load invoice." },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const store = getStore();

    if (!store) {
      return NextResponse.json(
        { message: "Invoice store is not initialized." },
        { status: 503 }
      );
    }

    const body = await request.json();

    const client = body.client;

    if (!client?.name || !client?.email) {
      return NextResponse.json(
        { message: "A valid client is required." },
        { status: 400 }
      );
    }

    if (!body.issuedDate || !body.dueDate) {
      return NextResponse.json(
        { message: "Invoice dates are required." },
        { status: 400 }
      );
    }

    if (body.dueDate < body.issuedDate) {
      return NextResponse.json(
        { message: "Due date cannot be earlier than issue date." },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { message: "At least one invoice item is required." },
        { status: 400 }
      );
    }

    const invalidItem = body.items.some(
      (item) =>
        !String(item.name || "").trim() ||
        Number(item.cost) < 0 ||
        Number(item.hours) <= 0 ||
        Number(item.quantity || 1) <= 0
    );

    if (invalidItem) {
      return NextResponse.json(
        { message: "Please check the invoice items." },
        { status: 400 }
      );
    }

    const calculated = calculateInvoice(body);

    const requestedStatus =
      body.status === "sent" ? "sent" : "draft";

    const status =
      calculated.balance === 0 && calculated.paidAmount > 0
        ? "accepted"
        : requestedStatus;

    const highestId = store.invoices.reduce(
      (highest, invoice) =>
        Math.max(highest, Number(invoice.id) || 0),
      0
    );

    const requestedId = String(
      body.invoiceNumber || highestId + 1
    ).replace(/^#\s*/, "");

    const existingIndex = store.invoices.findIndex(
      (invoice) => String(invoice.id) === requestedId
    );

    const existingInvoice =
      existingIndex >= 0
        ? store.invoices[existingIndex]
        : null;

    const invoice = {
      ...existingInvoice,
      id: requestedId,
      status,
      client: {
        name: String(client.name),
        email: String(client.email),
        avatar: String(client.avatar || ""),
        company: String(client.company || ""),
        address: String(client.address || ""),
        city: String(client.city || ""),
        phone: String(client.phone || ""),
      },
      issuedDate: formatDate(body.issuedDate),
      dueDate: formatDate(body.dueDate),
      ...calculated,
      paymentMethod: String(
        body.paymentMethod || "Internet Banking"
      ),
      paymentTermsEnabled: Boolean(body.paymentTermsEnabled),
      paymentTerms: String(body.paymentTerms || ""),
      clientNotesEnabled: Boolean(body.clientNotesEnabled),
      clientNotes: String(body.clientNotes || ""),
      paymentStubEnabled: Boolean(body.paymentStubEnabled),
      salesperson: String(body.salesperson || ""),
      thankYouMessage: String(body.thankYouMessage || ""),
      note: String(body.note || ""),
      updatedAt: new Date().toISOString(),
    };

    const oldPaid = existingInvoice
      ? Number(
          existingInvoice.paidAmount ??
            Math.max(
              0,
              Number(existingInvoice.total || 0) -
                Number(existingInvoice.balance || 0)
            )
        )
      : 0;

    const oldUnpaid =
      existingInvoice?.status === "sent"
        ? Math.max(0, Number(existingInvoice.balance || 0))
        : 0;

    const newUnpaid =
      status === "sent"
        ? calculated.balance
        : 0;

    if (existingIndex >= 0) {
      store.invoices[existingIndex] = invoice;
    } else {
      store.invoices.unshift(invoice);

      store.stats.invoices =
        Number(store.stats.invoices || 0) + 1;
    }

    store.stats.paid = Math.max(
      0,
      Number(store.stats.paid || 0) +
        calculated.paidAmount -
        oldPaid
    );

    store.stats.unpaid = Math.max(
      0,
      Number(store.stats.unpaid || 0) +
        newUnpaid -
        oldUnpaid
    );

    return NextResponse.json(
      {
        success: true,
        created: !existingInvoice,
        invoice,
        stats: store.stats,
      },
      { status: existingInvoice ? 200 : 201 }
    );
  } catch (error) {
    console.error("Invoice edit PUT error:", error);

    return NextResponse.json(
      { message: "Unable to update invoice." },
      { status: 500 }
    );
  }
}