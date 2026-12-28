import { getOrders } from "@/lib/ecommerce-orders";

export async function GET() {
  const orders = getOrders();

  return Response.json({
    stats: {
      pending: 56,
      completed: 12689,
      refunded: 124,
      failed: 32,
    },

    total: orders.length,
    orders,
  });
}