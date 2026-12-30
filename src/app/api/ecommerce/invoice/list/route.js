import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const customers = [
  {
    name: "Jordan Stevenson",
    email: "don85@johnson.com",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Stephanie Burns",
    email: "brenda49@taylor.info",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Tony Herrera",
    email: "smithtiffany2@powers.com",
    avatar: "https://i.pravatar.cc/150?img=13",
  },
  {
    name: "Kevin Patton",
    email: "mejajorge@lee-perez.com",
    avatar: "https://i.pravatar.cc/150?img=68",
  },
  {
    name: "Mrs. Julie Donovan MD",
    email: "brandon07@pierce.com",
    avatar: "https://i.pravatar.cc/150?img=44",
  },
  {
    name: "Amanda Phillips",
    email: "guerrerobrandy@beasley-harper.com",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    name: "Christina Collier",
    email: "williamshemy@collins-smith.com",
    avatar: "https://i.pravatar.cc/150?img=49",
  },
  {
    name: "David Flores",
    email: "margarettharvey@brussell-murray.com",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    name: "Valerie Perez",
    email: "dianarodriguez@villegas.com",
    avatar: "https://i.pravatar.cc/150?img=25",
  },
  {
    name: "Susan Dickerson",
    email: "wilson@harris-brock.com",
    avatar: "https://i.pravatar.cc/150?img=33",
  },
  {
    name: "Phoenix Baker",
    email: "phoenix@example.com",
    avatar: "https://i.pravatar.cc/150?img=14",
  },
  {
    name: "Olivia Rhye",
    email: "olivia@example.com",
    avatar: "https://i.pravatar.cc/150?img=45",
  },
  {
    name: "Lana Steiner",
    email: "lana@example.com",
    avatar: "https://i.pravatar.cc/150?img=48",
  },
  {
    name: "Demi Wilkinson",
    email: "demi@example.com",
    avatar: "https://i.pravatar.cc/150?img=31",
  },
  {
    name: "Candice Wu",
    email: "candice@example.com",
    avatar: "https://i.pravatar.cc/150?img=50",
  },
  {
    name: "Natali Craig",
    email: "natali@example.com",
    avatar: "https://i.pravatar.cc/150?img=26",
  },
  {
    name: "Drew Cano",
    email: "drew@example.com",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
  {
    name: "Orlando Diggs",
    email: "orlando@example.com",
    avatar: "https://i.pravatar.cc/150?img=16",
  },
  {
    name: "Andi Lane",
    email: "andi@example.com",
    avatar: "https://i.pravatar.cc/150?img=36",
  },
  {
    name: "Kate Morrison",
    email: "kate@example.com",
    avatar: "https://i.pravatar.cc/150?img=27",
  },
  {
    name: "Kelly Williams",
    email: "kelly@example.com",
    avatar: "https://i.pravatar.cc/150?img=41",
  },
  {
    name: "Robert Fox",
    email: "robert@example.com",
    avatar: "https://i.pravatar.cc/150?img=52",
  },
  {
    name: "Leslie Alexander",
    email: "leslie@example.com",
    avatar: "https://i.pravatar.cc/150?img=29",
  },
  {
    name: "Jenny Wilson",
    email: "jenny@example.com",
    avatar: "https://i.pravatar.cc/150?img=38",
  },
];

const firstInvoices = [
  {
    id: "4987",
    status: "accepted",
    client: customers[0],
    total: 3428,
    issuedDate: "13 Dec 2026",
    balance: 724,
  },
  {
    id: "4988",
    status: "downloaded",
    client: customers[1],
    total: 5219,
    issuedDate: "17 Dec 2026",
    balance: 0,
  },
  {
    id: "4989",
    status: "accepted",
    client: customers[2],
    total: 3719,
    issuedDate: "19 Dec 2026",
    balance: 0,
  },
  {
    id: "4990",
    status: "draft",
    client: customers[3],
    total: 4749,
    issuedDate: "06 Dec 2026",
    balance: 0,
  },
  {
    id: "4991",
    status: "sent",
    client: customers[4],
    total: 4056,
    issuedDate: "08 Dec 2026",
    balance: 815,
  },
  {
    id: "4992",
    status: "accepted",
    client: customers[5],
    total: 2771,
    issuedDate: "26 Dec 2026",
    balance: 0,
  },
  {
    id: "4993",
    status: "sent",
    client: customers[6],
    total: 2713,
    issuedDate: "17 Dec 2026",
    balance: 407,
  },
  {
    id: "4994",
    status: "accepted",
    client: customers[7],
    total: 4309,
    issuedDate: "11 Dec 2026",
    balance: -205,
  },
  {
    id: "4995",
    status: "downloaded",
    client: customers[8],
    total: 3367,
    issuedDate: "26 Dec 2026",
    balance: 0,
  },
  {
    id: "4996",
    status: "downloaded",
    client: customers[9],
    total: 4776,
    issuedDate: "15 Dec 2026",
    balance: 305,
  },
];

const generatedInvoices = Array.from({ length: 40 }, (_, index) => {
  const customer = customers[(index + 10) % customers.length];

  const statuses = [
    "accepted",
    "downloaded",
    "draft",
    "sent",
  ];

  const balances = [
    0,
    0,
    0,
    185,
    305,
    407,
    724,
    876,
    -205,
  ];

  const day = ((index * 3 + 5) % 28) + 1;

  return {
    id: String(4997 + index),
    status: statuses[index % statuses.length],
    client: customer,
    total: 1500 + ((index * 379 + 411) % 3900),
    issuedDate: `${String(day).padStart(2, "0")} Dec 2026`,
    balance: balances[index % balances.length],
  };
});

const initialInvoices = [
  ...firstInvoices,
  ...generatedInvoices,
];

const STORE_KEY = "__APEX_ECOMMERCE_INVOICE_LIST__";

function getStore() {
  if (!globalThis[STORE_KEY]) {
    globalThis[STORE_KEY] = {
      invoices: initialInvoices.map((invoice) => ({
        ...invoice,
        client: { ...invoice.client },
      })),
      stats: {
        clients: 24,
        invoices: 165,
        paid: 2460,
        unpaid: 876,
      },
    };
  }

  return globalThis[STORE_KEY];
}

export async function GET() {
  const store = getStore();

  return NextResponse.json({
    invoices: store.invoices,
    stats: store.stats,
  });
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    const id = String(body.id);

    const store = getStore();

    const invoice = store.invoices.find(
      (item) => item.id === id
    );

    if (!invoice) {
      return NextResponse.json(
        { message: "Invoice not found." },
        { status: 404 }
      );
    }

    store.invoices = store.invoices.filter(
      (item) => item.id !== id
    );

    store.stats.invoices = Math.max(
      0,
      store.stats.invoices - 1
    );

    if (Number(invoice.balance) > 0) {
      store.stats.unpaid = Math.max(
        0,
        store.stats.unpaid - Number(invoice.balance)
      );
    }

    return NextResponse.json({
      success: true,
      id,
      stats: store.stats,
    });
  } catch (error) {
    console.error("Invoice delete error:", error);

    return NextResponse.json(
      { message: "Invalid delete request." },
      { status: 400 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const id = String(body.id);

    if (body.action !== "mark-paid") {
      return NextResponse.json(
        { message: "Unsupported invoice action." },
        { status: 400 }
      );
    }

    const store = getStore();

    const index = store.invoices.findIndex(
      (invoice) => invoice.id === id
    );

    if (index === -1) {
      return NextResponse.json(
        { message: "Invoice not found." },
        { status: 404 }
      );
    }

    const currentInvoice = store.invoices[index];
    const amountToPay = Math.max(
      0,
      Number(currentInvoice.balance)
    );

    const updatedInvoice = {
      ...currentInvoice,
      balance: 0,
      status: "accepted",
    };

    store.invoices[index] = updatedInvoice;

    store.stats.unpaid = Math.max(
      0,
      store.stats.unpaid - amountToPay
    );

    store.stats.paid += amountToPay;

    return NextResponse.json({
      success: true,
      invoice: updatedInvoice,
      stats: store.stats,
    });
  } catch (error) {
    console.error("Invoice update error:", error);

    return NextResponse.json(
      { message: "Invalid invoice update request." },
      { status: 400 }
    );
  }
}