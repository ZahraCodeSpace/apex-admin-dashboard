import { GET as getCustomers } from "../route";

async function initializeCustomers() {
  await getCustomers();
  return globalThis.apexEcommerceCustomers || [];
}

function findCustomer(customers, id) {
  return customers.find(
    (customer) =>
      String(customer.id) === String(id) ||
      String(customer.customerId) === String(id)
  );
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id") || "879861";

    const customers = await initializeCustomers();
    const customer = findCustomer(customers, id);

    if (!customer) {
      return Response.json(
        { message: "Customer not found." },
        { status: 404 }
      );
    }

    return Response.json({ customer });
  } catch {
    return Response.json(
      { message: "Unable to load customer details." },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const customers = await initializeCustomers();
    const customer = findCustomer(customers, body.id);

    if (!customer) {
      return Response.json(
        { message: "Customer not found." },
        { status: 404 }
      );
    }

    const allowedFields = [
      "name",
      "email",
      "country",
      "addressLine1",
      "addressLine2",
      "phone",
      "postalCode",
    ];

    for (const field of allowedFields) {
      if (typeof body[field] === "string") {
        customer[field] = body[field].trim();
      }
    }

    return Response.json({
      message: "Customer updated successfully.",
      customer,
    });
  } catch {
    return Response.json(
      { message: "Unable to update customer." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return Response.json(
        { message: "Customer ID is required." },
        { status: 400 }
      );
    }

    const customers = await initializeCustomers();
    const customer = findCustomer(customers, id);

    if (!customer) {
      return Response.json(
        { message: "Customer not found." },
        { status: 404 }
      );
    }

    globalThis.apexEcommerceCustomers = customers.filter(
      (item) => String(item.id) !== String(customer.id)
    );

    return Response.json({
      message: "Customer deleted successfully.",
      id: customer.id,
    });
  } catch {
    return Response.json(
      { message: "Unable to delete customer." },
      { status: 500 }
    );
  }
}