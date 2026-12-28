import { getOrderDetails } from "@/lib/ecommerce-orders";

const getStore = () => {
  if (!globalThis.apexOrderDetailsStore) {
    globalThis.apexOrderDetailsStore = new Map();
  }

  return globalThis.apexOrderDetailsStore;
};

function attachCustomer(order, customerId) {
  if (!customerId || !order) {
    return order;
  }

  const customers = globalThis.apexEcommerceCustomers || [];

  const customer = customers.find(
    (item) => String(item.id) === String(customerId)
  );

  if (!customer) {
    return order;
  }

  const shippingAddress = {
    ...(order.shippingAddress || {}),
    street:
      customer.addressLine1 ||
      order.shippingAddress?.street ||
      "",
    apartment:
      customer.addressLine2 ||
      order.shippingAddress?.apartment ||
      "",
    postalCode:
      customer.postalCode ||
      order.shippingAddress?.postalCode ||
      "",
    country:
      customer.country ||
      order.shippingAddress?.country ||
      "",
    phone:
      customer.phone ||
      order.shippingAddress?.phone ||
      "",
    recipient:
      customer.name ||
      order.shippingAddress?.recipient ||
      "",
  };

  const billingAddress = {
    ...(order.billingAddress || {}),
    street:
      customer.addressLine1 ||
      order.billingAddress?.street ||
      "",
    apartment:
      customer.addressLine2 ||
      order.billingAddress?.apartment ||
      "",
    postalCode:
      customer.postalCode ||
      order.billingAddress?.postalCode ||
      "",
    country:
      customer.country ||
      order.billingAddress?.country ||
      "",
    phone:
      customer.phone ||
      order.billingAddress?.phone ||
      "",
  };

  return {
    ...order,

    customer: {
      ...(order.customer || {}),
      id: customer.id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      avatar: customer.avatar,
      orders: customer.orders ?? 0,
    },

    shippingAddress,
    billingAddress,
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const id = Number(searchParams.get("id"));
  const customerId = searchParams.get("customerId");

  if (!id) {
    return Response.json(
      { message: "Order ID is required." },
      { status: 400 }
    );
  }

  const store = getStore();
  const saved = store.get(id);

  if (saved?.deleted) {
    return Response.json(
      { message: "Order not found." },
      { status: 404 }
    );
  }

  const order = saved?.order || getOrderDetails(id);

  if (!order) {
    return Response.json(
      { message: "Order not found." },
      { status: 404 }
    );
  }

  return Response.json({
    order: attachCustomer(order, customerId),
  });
}

export async function PATCH(request) {
  try {
    const body = await request.json();

    const id = Number(body.id);

    if (!id) {
      return Response.json(
        { message: "Order ID is required." },
        { status: 400 }
      );
    }

    const store = getStore();
    const current = store.get(id);

    if (current?.deleted) {
      return Response.json(
        { message: "Order not found." },
        { status: 404 }
      );
    }

    const currentOrder = current?.order || getOrderDetails(id);

    if (!currentOrder) {
      return Response.json(
        { message: "Order not found." },
        { status: 404 }
      );
    }

    const allowedSections = [
      "customer",
      "shippingAddress",
      "billingAddress",
      "items",
    ];

    if (!allowedSections.includes(body.section)) {
      return Response.json(
        { message: "Invalid section." },
        { status: 400 }
      );
    }

    if (
      !body.data ||
      typeof body.data !== "object" ||
      Array.isArray(body.data)
    ) {
      return Response.json(
        { message: "Invalid update data." },
        { status: 400 }
      );
    }

    let updatedOrder;

    if (body.section === "customer") {
      updatedOrder = {
        ...currentOrder,
        customer: {
          ...(currentOrder.customer || {}),
          ...body.data,
        },
      };
    } else if (
      body.section === "shippingAddress" ||
      body.section === "billingAddress"
    ) {
      updatedOrder = {
        ...currentOrder,
        [body.section]: {
          ...(currentOrder[body.section] || {}),
          ...body.data,
        },
      };
    } else {
      if (!Array.isArray(body.data)) {
        return Response.json(
          { message: "Invalid order items." },
          { status: 400 }
        );
      }

      const subtotal = body.data.reduce(
        (sum, item) =>
          sum +
          Number(item.price || 0) *
            Number(item.quantity || 0),
        0
      );

      const shippingFee = Number(
        currentOrder.summary?.shippingFee || 0
      );

      const tax = Number(currentOrder.summary?.tax || 0);

      updatedOrder = {
        ...currentOrder,
        items: body.data,
        summary: {
          ...currentOrder.summary,
          subtotal,
          shippingFee,
          tax,
          total: subtotal + shippingFee + tax,
        },
      };
    }

    store.set(id, {
      order: updatedOrder,
      deleted: false,
    });

    return Response.json({
      message: "Order updated successfully.",
      order: updatedOrder,
    });
  } catch {
    return Response.json(
      { message: "Unable to update order." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);

  const id = Number(searchParams.get("id"));

  if (!id) {
    return Response.json(
      { message: "Order ID is required." },
      { status: 400 }
    );
  }

  const store = getStore();
  const saved = store.get(id);

  if (saved?.deleted) {
    return Response.json(
      { message: "Order not found." },
      { status: 404 }
    );
  }

  const order = saved?.order || getOrderDetails(id);

  if (!order) {
    return Response.json(
      { message: "Order not found." },
      { status: 404 }
    );
  }

  store.set(id, {
    order,
    deleted: true,
  });

  return Response.json({
    message: "Order deleted successfully.",
  });
}