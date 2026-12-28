"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  Search,
  CalendarDays,
  CheckCheck,
  WalletCards,
  AlertCircle,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreVertical,
  Eye,
  Trash2,
  Check,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const paymentStyles = {
  Paid: "text-emerald-600",
  Cancelled: "text-gray-500",
  Failed: "text-red-500",
  Pending: "text-orange-500",
};

const statusStyles = {
  Delivered: "bg-emerald-50 text-emerald-600",
  "Ready to Pickup": "bg-cyan-50 text-cyan-600",
  "Out for Delivery": "bg-violet-50 text-violet-600",
  Dispatched: "bg-orange-50 text-orange-600",
};

const stats = [
  {
    key: "pending",
    label: "Pending Payment",
    icon: CalendarDays,
  },
  {
    key: "completed",
    label: "Completed",
    icon: CheckCheck,
  },
  {
    key: "refunded",
    label: "Refunded",
    icon: WalletCards,
  },
  {
    key: "failed",
    label: "Failed",
    icon: AlertCircle,
  },
];

function OrderStat({ item, value }) {
  const Icon = item.icon;

  return (
    <div className="flex min-w-0 flex-1 items-center justify-between gap-3 px-5 py-5">
      <div className="min-w-0">
        <p className="text-[22px] font-medium leading-8 text-[#444050]">
          {Number(value || 0).toLocaleString("en-US")}
        </p>

        <p className="mt-1 text-[14px] text-[#6d6b77]">
          {item.label}
        </p>
      </div>

      <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[#f1f0f2] text-[#55535c]">
        <Icon size={20} strokeWidth={1.8} />
      </div>
    </div>
  );
}

function SelectionButton({ checked, onClick }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={onClick}
      aria-label={checked ? "Unselect order" : "Select order"}
      className={`size-[18px] rounded-[4px] border p-0 shadow-none ${
        checked
          ? "border-[#7367f0] bg-[#7367f0] text-white hover:bg-[#685dd8]"
          : "border-[#c9c8ce] bg-white hover:bg-gray-50"
      }`}
    >
      {checked && <Check size={13} strokeWidth={3} />}
    </Button>
  );
}

function OrderRow({
  order,
  selected,
  onSelect,
  onView,
  onDelete,
}) {
  const initials = order.customer.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <tr className="border-b border-[#e6e6e8] transition-colors hover:bg-[#fafafa]">
      <td className="w-[45px] px-4 py-[11px]">
        <SelectionButton
          checked={selected}
          onClick={onSelect}
        />
      </td>

      <td className="whitespace-nowrap px-3 py-[11px]">
        <button
          type="button"
          onClick={onView}
          className="text-[14px] font-medium text-[#7367f0] hover:underline"
        >
          #{order.id}
        </button>
      </td>

      <td className="whitespace-nowrap px-3 py-[11px] text-[13px] text-[#6d6b77]">
        {order.date}
      </td>

      <td className="min-w-[220px] px-3 py-[9px]">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-[34px] shrink-0">
            <AvatarImage
              src={order.customer.avatar}
              alt={order.customer.name}
            />

            <AvatarFallback className="bg-[#eeeef0] text-[12px] text-[#55535c]">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium leading-[19px] text-[#444050]">
              {order.customer.name}
            </p>

            <p className="truncate text-[12px] leading-[17px] text-[#8a8894]">
              {order.customer.email}
            </p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-3 py-[11px]">
        <div
          className={`flex items-center gap-1.5 text-[13px] ${
            paymentStyles[order.payment] || "text-gray-500"
          }`}
        >
          <span
            className={`size-[7px] rounded-full ${
              order.payment === "Paid"
                ? "bg-emerald-500"
                : order.payment === "Failed"
                  ? "bg-red-500"
                  : order.payment === "Pending"
                    ? "bg-orange-400"
                    : "bg-gray-400"
            }`}
          />

          {order.payment}
        </div>
      </td>

      <td className="whitespace-nowrap px-3 py-[11px]">
        <Badge
          className={`rounded-[3px] px-2 py-1 text-[12px] font-normal shadow-none ${
            statusStyles[order.status] ||
            "bg-gray-100 text-gray-600"
          }`}
        >
          {order.status}
        </Badge>
      </td>

      <td className="whitespace-nowrap px-3 py-[11px]">
        <div className="flex items-center gap-2 text-[13px] text-[#6d6b77]">
          {order.method === "PayPal" ? (
            <span className="text-[17px] font-bold italic text-[#003087]">
              P
            </span>
          ) : (
            <span className="flex items-center">
              <span className="-mr-1.5 size-[11px] rounded-full bg-[#eb001b]" />
              <span className="size-[11px] rounded-full bg-[#f79e1b]" />
            </span>
          )}

          <span>{order.methodDetail}</span>
        </div>
      </td>

      <td className="w-[65px] px-3 py-[5px] text-center">
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Order actions"
            className="inline-flex size-9 items-center justify-center rounded-md text-[#6d6b77] hover:bg-[#f1f0f2] focus-visible:outline-none"
          >
            <MoreVertical size={19} />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-36">
            <DropdownMenuItem onClick={onView}>
              <Eye size={16} className="mr-2" />
              View
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={onDelete}
              className="text-red-600 focus:text-red-600"
            >
              <Trash2 size={16} className="mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
}

function OrderDetails({ order, onClose }) {
  if (!order) return null;

  const details = [
    ["Order ID", `#${order.id}`],
    ["Date", order.date],
    ["Customer", order.customer.name],
    ["Email", order.customer.email],
    ["Payment", order.payment],
    ["Status", order.status],
    ["Method", order.method],
    ["Method details", order.methodDetail],
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <Card className="w-full max-w-[480px] overflow-hidden rounded-xl border-0 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e6e6e8] px-5 py-4">
          <h2 className="text-[18px] font-semibold text-[#444050]">
            Order Details
          </h2>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="size-8 text-[#6d6b77]"
          >
            <X size={19} />
          </Button>
        </div>

        <CardContent className="space-y-4 p-5">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarImage
                src={order.customer.avatar}
                alt={order.customer.name}
              />
              <AvatarFallback>
                {order.customer.name.slice(0, 2)}
              </AvatarFallback>
            </Avatar>

            <div>
              <p className="text-[15px] font-medium text-[#444050]">
                {order.customer.name}
              </p>
              <p className="text-[13px] text-[#8a8894]">
                {order.customer.email}
              </p>
            </div>
          </div>

          <div className="space-y-3 rounded-lg bg-[#f8f7fa] p-4">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4"
              >
                <span className="text-[13px] text-[#8a8894]">
                  {label}
                </span>

                <span className="text-right text-[13px] font-medium text-[#444050]">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <Button
            onClick={onClose}
            className="w-full bg-[#7367f0] text-white hover:bg-[#685dd8]"
          >
            Close
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function OrderListPage() {
  const [orders, setOrders] = useState([]);
  const [statsData, setStatsData] = useState({});
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState([]);
  const [viewOrder, setViewOrder] = useState(null);

  useEffect(() => {
    async function loadOrders() {
      try {
        const response = await fetch("/api/ecommerce/orders");

        if (!response.ok) {
          throw new Error("Failed to load orders");
        }

        const data = await response.json();

        setOrders(data.orders || []);
        setStatsData(data.stats || {});
      } catch (error) {
        console.error("Orders loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return orders;

    return orders.filter((order) => {
      return (
        String(order.id).includes(query) ||
        order.customer.name.toLowerCase().includes(query) ||
        order.customer.email.toLowerCase().includes(query) ||
        order.payment.toLowerCase().includes(query) ||
        order.status.toLowerCase().includes(query)
      );
    });
  }, [orders, search]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredOrders.length / pageSize)
  );

  const currentPage = Math.min(page, pageCount);

  const visibleOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const allVisibleSelected =
    visibleOrders.length > 0 &&
    visibleOrders.every((order) =>
      selected.includes(order.id)
    );

  function toggleAll() {
    if (allVisibleSelected) {
      setSelected((current) =>
        current.filter(
          (id) =>
            !visibleOrders.some((order) => order.id === id)
        )
      );
    } else {
      setSelected((current) => [
        ...new Set([
          ...current,
          ...visibleOrders.map((order) => order.id),
        ]),
      ]);
    }
  }

  function toggleOrder(id) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function deleteOrder(id) {
    const confirmed = window.confirm(
      `Are you sure you want to delete order #${id}?`
    );

    if (!confirmed) return;

    setOrders((current) =>
      current.filter((order) => order.id !== id)
    );

    setSelected((current) =>
      current.filter((item) => item !== id)
    );

    if (viewOrder?.id === id) {
      setViewOrder(null);
    }
  }

  function exportOrders() {
    const headers = [
      "Order",
      "Date",
      "Customer",
      "Email",
      "Payment",
      "Status",
      "Method",
    ];

    const rows = filteredOrders.map((order) => [
      `#${order.id}`,
      order.date,
      order.customer.name,
      order.customer.email,
      order.payment,
      order.status,
      order.method,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  function changePage(nextPage) {
    setPage(Math.max(1, Math.min(pageCount, nextPage)));
    setSelected([]);
  }

  return (
    <DashboardLayout>
      <div className="space-y-4 pb-5">
        {/* Statistics */}
        <Card className="overflow-hidden rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
          <CardContent className="p-0">
            <div className="flex flex-col divide-y divide-[#e6e6e8] sm:flex-row sm:divide-x sm:divide-y-0">
              {stats.map((item) => (
                <OrderStat
                  key={item.key}
                  item={item}
                  value={statsData[item.key]}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Orders table */}
        <Card className="overflow-hidden rounded-lg border border-[#e6e6e8] bg-white shadow-sm">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-[#e6e6e8] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:w-[250px]">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a5a3ae]"
              />

              <Input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search Order"
                className="h-[39px] rounded-md border-[#d8d7dc] pl-9 text-[14px] shadow-none placeholder:text-[#aaa8b1] focus-visible:ring-[#7367f0]"
              />
            </div>

            <div className="flex items-center gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="inline-flex h-[39px] min-w-[68px] items-center justify-center gap-2 rounded-md border border-[#d8d7dc] bg-white px-3 text-[13px] font-normal text-[#6d6b77] hover:bg-gray-50 focus-visible:outline-none"
                >
                  {pageSize}
                  <ChevronDown size={15} />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  {[10, 25, 50, 100].map((size) => (
                    <DropdownMenuItem
                      key={size}
                      onClick={() => {
                        setPageSize(size);
                        setPage(1);
                        setSelected([]);
                      }}
                    >
                      {size}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                onClick={exportOrders}
                className="h-[39px] gap-2 rounded-md bg-[#f1f0f2] px-4 text-[13px] font-normal text-[#6d6b77] shadow-none hover:bg-[#e7e6e9]"
              >
                <Download size={15} />
                Export
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="h-[43px] border-b border-[#e6e6e8] text-[12px] font-medium uppercase tracking-[0.2px] text-[#55535c]">
                  <th className="w-[45px] px-4">
                    <SelectionButton
                      checked={allVisibleSelected}
                      onClick={toggleAll}
                    />
                  </th>

                  <th className="px-3 font-medium">Order</th>
                  <th className="px-3 font-medium">Date</th>
                  <th className="px-3 font-medium">Customers</th>
                  <th className="px-3 font-medium">Payment</th>
                  <th className="px-3 font-medium">Status</th>
                  <th className="px-3 font-medium">Method</th>
                  <th className="px-3 text-center font-medium">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="h-40 text-center text-[14px] text-[#8a8894]"
                    >
                      Loading orders...
                    </td>
                  </tr>
                ) : visibleOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="h-40 text-center text-[14px] text-[#8a8894]"
                    >
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  visibleOrders.map((order) => (
                    <OrderRow
                      key={order.id}
                      order={order}
                      selected={selected.includes(order.id)}
                      onSelect={() => toggleOrder(order.id)}
                      onView={() => setViewOrder(order)}
                      onDelete={() => deleteOrder(order.id)}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-3 border-t border-[#e6e6e8] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-[#8a8894]">
              Showing{" "}
              {filteredOrders.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to{" "}
              {Math.min(
                currentPage * pageSize,
                filteredOrders.length
              )}{" "}
              of {filteredOrders.length} entries
            </p>

            <div className="flex flex-wrap items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => changePage(1)}
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronsLeft size={16} />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => changePage(currentPage - 1)}
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </Button>

              {Array.from(
                { length: Math.min(pageCount, 5) },
                (_, index) => {
                  const number =
                    pageCount <= 5
                      ? index + 1
                      : currentPage <= 3
                        ? index + 1
                        : currentPage >= pageCount - 2
                          ? pageCount - 4 + index
                          : currentPage - 2 + index;

                  return (
                    <Button
                      key={number}
                      variant="ghost"
                      size="icon"
                      onClick={() => changePage(number)}
                      className={`size-[36px] rounded-md text-[13px] ${
                        currentPage === number
                          ? "bg-[#7367f0] text-white shadow-sm hover:bg-[#685dd8] hover:text-white"
                          : "text-[#6d6b77] hover:bg-[#f1f0f2]"
                      }`}
                    >
                      {number}
                    </Button>
                  );
                }
              )}

              {pageCount > 5 && (
                <>
                  <span className="px-1 text-[13px] text-[#8a8894]">
                    ...
                  </span>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => changePage(pageCount)}
                    className={`size-[36px] rounded-md text-[13px] ${
                      currentPage === pageCount
                        ? "bg-[#7367f0] text-white"
                        : "text-[#6d6b77]"
                    }`}
                  >
                    {pageCount}
                  </Button>
                </>
              )}

              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === pageCount}
                onClick={() => changePage(currentPage + 1)}
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === pageCount}
                onClick={() => changePage(pageCount)}
                className="size-[36px] rounded-md text-[#8a8894] disabled:opacity-40"
              >
                <ChevronsRight size={16} />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* View Order */}
      {viewOrder && (
        <OrderDetails
          order={viewOrder}
          onClose={() => setViewOrder(null)}
        />
      )}
    </DashboardLayout>
  );
}