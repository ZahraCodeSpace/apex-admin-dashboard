
import { NextResponse } from "next/server";

const initialTransactions = [
  { id: 1, title: "Wallet", subtitle: "Starbucks", amount: -75, type: "wallet" },
  { id: 2, title: "Bank Transfer", subtitle: "Add Money", amount: 480, type: "bank" },
  { id: 3, title: "PayPal", subtitle: "Client Payment", amount: 286, type: "paypal" },
  { id: 4, title: "Master Card", subtitle: "Ordered iPhone 13", amount: -890, type: "card" },
  { id: 5, title: "Bank Transaction", subtitle: "Refund", amount: 98, type: "bank" },
  { id: 6, title: "PayPal", subtitle: "Client Payment", amount: 126, type: "paypal" },
  { id: 7, title: "Bank Transfer", subtitle: "Pay Office Rent", amount: -1200, type: "bank" },
];

const invoiceCustomers = [
  "Olivia Rhye",
  "Phoenix Baker",
  "Lana Steiner",
  "Demi Wilkinson",
  "Candice Wu",
  "Natali Craig",
  "Drew Cano",
  "Orlando Diggs",
  "Andi Lane",
  "Kate Morrison",
  "John Smith",
  "Sarah Johnson",
  "Michael Chen",
  "Emily Davis",
  "James Wilson",
  "Sophia Martinez",
  "Daniel Brown",
  "Emma Taylor",
  "William Anderson",
  "Ava Thomas",
  "Benjamin Moore",
  "Isabella Martin",
  "Lucas Jackson",
  "Mia White",
  "Henry Harris",
  "Amelia Clark",
  "Alexander Lewis",
  "Charlotte Walker",
  "Ethan Hall",
  "Harper Allen",
  "Mason Young",
  "Evelyn King",
  "Logan Wright",
  "Abigail Scott",
  "Jacob Green",
  "Ella Baker",
  "Samuel Adams",
  "Grace Nelson",
  "David Hill",
  "Chloe Mitchell",
  "Joseph Carter",
  "Lily Roberts",
  "Matthew Turner",
  "Zoe Phillips",
  "Jack Campbell",
  "Nora Parker",
  "Ryan Evans",
  "Aria Edwards",
  "Leo Collins",
  "Mila Stewart",
];

const invoiceStatuses = ["Overdue", "Paid", "Paid", "Pending", "Pending", "Paid", "Draft"];

const invoiceDates = [
  "17 Dec 2026",
  "11 Dec 2026",
  "26 Dec 2026",
  "15 Dec 2026",
  "27 Dec 2026",
  "3 Dec 2026",
  "21 Dec 2026",
  "8 Dec 2026",
  "12 Dec 2026",
  "19 Dec 2026",
  "5 Dec 2026",
  "9 Dec 2026",
  "14 Dec 2026",
  "22 Dec 2026",
  "25 Dec 2026",
];

const initialInvoices = Array.from({ length: 50 }, (_, index) => {
  const id = 44993 + index;

  const originalInvoices = [
    { status: "Overdue", total: 2713, date: "17 Dec 2026" },
    { status: "Paid", total: 4309, date: "11 Dec 2026" },
    { status: "Paid", total: 3367, date: "26 Dec 2026" },
    { status: "Pending", total: 4776, date: "15 Dec 2026" },
    { status: "Pending", total: 3789, date: "27 Dec 2026" },
    { status: "Paid", total: 5500, date: "3 Dec 2026" },
    { status: "Draft", total: 1290, date: "21 Dec 2026" },
  ];

  const original = originalInvoices[index];

  return {
    id,
    customer: invoiceCustomers[index],
    status: original?.status ?? invoiceStatuses[index % invoiceStatuses.length],
    total:
      original?.total ??
      1250 + ((index * 743) % 4750),
    date:
      original?.date ??
      invoiceDates[index % invoiceDates.length],
  };
});

const globalStore = globalThis;

if (
  !globalStore.__apexEcommerceTransactionsStore ||
  globalStore.__apexEcommerceTransactionsStore.version !== 2
) {
  globalStore.__apexEcommerceTransactionsStore = {
    version: 2,
    transactions: initialTransactions,
    invoices: initialInvoices,
  };
}

const store = globalStore.__apexEcommerceTransactionsStore;

export const dynamic = "force-dynamic";

// GET: Load transactions and invoices
export async function GET() {
  return NextResponse.json({
    transactions: store.transactions,
    invoices: store.invoices,
  });
}

// POST: Create a new invoice
export async function POST(request) {
  try {
    const body = await request.json();

    const customer =
      typeof body.customer === "string" ? body.customer.trim() : "";

    const total = Number(body.amount);

    if (!customer || !Number.isFinite(total) || total <= 0) {
      return NextResponse.json(
        { message: "Please provide a valid customer and amount." },
        { status: 400 }
      );
    }

    const nextId =
      Math.max(44999, ...store.invoices.map((invoice) => invoice.id)) + 1;

    const date = new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date());

    const invoice = {
      id: nextId,
      customer,
      total,
      status: "Pending",
      date,
    };

    store.invoices.unshift(invoice);

    return NextResponse.json(
      {
        message: "Invoice created successfully.",
        invoice,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Could not create invoice." },
      { status: 500 }
    );
  }
}

// DELETE: Delete one or multiple invoices
export async function DELETE(request) {
  try {
    const body = await request.json();

    const requestedIds = Array.isArray(body.ids)
      ? body.ids
      : body.id !== undefined
        ? [body.id]
        : [];

    const ids = [
      ...new Set(
        requestedIds
          .map(Number)
          .filter((id) => Number.isInteger(id) && id > 0)
      ),
    ];

    if (ids.length === 0) {
      return NextResponse.json(
        { message: "No valid invoice IDs provided." },
        { status: 400 }
      );
    }

    const existingIds = store.invoices
      .filter((invoice) => ids.includes(invoice.id))
      .map((invoice) => invoice.id);

    store.invoices = store.invoices.filter(
      (invoice) => !ids.includes(invoice.id)
    );

    return NextResponse.json({
      message: "Invoice deletion completed.",
      deletedIds: existingIds,
    });
  } catch {
    return NextResponse.json(
      { message: "Could not delete invoices." },
      { status: 500 }
    );
  }
}
