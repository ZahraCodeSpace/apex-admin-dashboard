
import { getOrderDetails } from "@/lib/ecommerce-orders";

const getStore = () => {
  if (!globalThis.apexOrderDetailsStore) {
    globalThis.apexOrderDetailsStore = new Map();
  }

  return globalThis.apexOrderDetailsStore;
};

export async function GET(request) {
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

  return Response.json({ order });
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
          sum + Number(item.price || 0) * Number(item.quantity || 0),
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
