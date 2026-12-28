"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { getOrders, getOrderDetails } from "@/lib/ecommerce-orders";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Crown,
  Eye,
  Gift,
  LockKeyhole,
  MapPin,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  ShoppingCart,
  Star,
  Trash2,
  User,
  Wallet,
  CheckCircle2,
  Home,
  Building2,
  CreditCard,
  Check,
} from "lucide-react";

const PROFILE_IMAGE =
  "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/avatars/1.png";

const TABS = [
  { id: "overview", label: "Overview", icon: User },
  { id: "security", label: "Security", icon: LockKeyhole },
  { id: "address", label: "Address & Billing", icon: MapPin },
  { id: "notifications", label: "Notifications", icon: Bell },
];

const COUNTRIES = [
  "Australia",
  "United States",
  "France",
  "China",
  "Brazil",
  "Canada",
  "Germany",
  "United Kingdom",
  "Italy",
  "Spain",
];

const EMPTY_ADDRESS = {
  title: "Home",
  firstName: "",
  lastName: "",
  country: "United Kingdom",
  addressLine1: "",
  addressLine2: "",
  landmark: "",
  city: "",
  state: "",
  zipCode: "",
  default: false,
};

const EMPTY_PAYMENT = {
  number: "",
  name: "",
  expiry: "",
  cvv: "",
};

function formatCurrency(value) {
  return `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function createOrders(customer) {
  const allOrders = getOrders();

  if (!customer || !allOrders.length) return [];

  const customerNumber = Number(customer.id) || 0;
  const startIndex = Math.abs(customerNumber) % allOrders.length;

  return Array.from({ length: Math.min(10, allOrders.length) }, (_, index) => {
    const orderIndex = (startIndex + index) % allOrders.length;
    const order = allOrders[orderIndex];
    const details = getOrderDetails(order.id);

    return {
      id: order.id,
      customerId: customer.id,
      date: order.date,
      status: order.status,
      amount: details?.summary?.total ?? 0,
    };
  });
}

function StatusBadge({ status }) {
  const styles = {
    Delivered: "bg-emerald-50 text-emerald-600 border-emerald-100",
    "Ready to Pickup": "bg-cyan-50 text-cyan-600 border-cyan-100",
    "Out for Delivery": "bg-violet-50 text-violet-600 border-violet-100",
    Dispatched: "bg-blue-50 text-blue-600 border-blue-100",
    Cancelled: "bg-rose-50 text-rose-600 border-rose-100",
  };

  return (
    <Badge
      variant="outline"
      className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${
        styles[status] || "bg-gray-50 text-gray-600"
      }`}
    >
      {status}
    </Badge>
  );
}

function MetricCard({
  icon: Icon,
  title,
  value,
  description,
  iconClass,
  valueClass,
}) {
  return (
    <Card className="min-h-[150px] min-w-0 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <div
        className={`mb-4 flex h-10 w-10 items-center justify-center rounded-md ${iconClass}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium text-gray-600">{title}</p>
      <p
        className={`mt-1.5 text-base font-semibold ${
          valueClass || "text-gray-800"
        }`}
      >
        {value}
      </p>
      <p className="mt-1.5 text-sm text-gray-500">{description}</p>
    </Card>
  );
}

function ProfileInformation({ customer }) {
  const information = [
    { label: "Username", value: customer.name || "Not provided" },
    { label: "Billing Email", value: customer.email || "Not provided" },
    { label: "Status", value: "Active", status: true },
    { label: "Contact", value: customer.phone || "Not provided" },
    { label: "Country", value: customer.country || "Not provided" },
  ];

  return (
    <div className="mt-7 border-t border-gray-200 pt-5">
      <h3 className="mb-5 text-base font-semibold text-gray-800">Details</h3>
      <div className="space-y-3">
        {information.map((item) => (
          <div
            key={item.label}
            className="flex flex-wrap items-center gap-x-1.5 text-sm"
          >
            <span className="font-medium text-gray-700">
              {item.label}:
            </span>
            {item.status ? (
              <Badge className="h-6 rounded-md bg-emerald-50 px-2.5 text-xs font-medium text-emerald-600 hover:bg-emerald-50">
                {item.value}
              </Badge>
            ) : (
              <span className="break-all text-gray-500">{item.value}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersTable({ orders, customerId }) {
  const router = useRouter();
  const [rows, setRows] = useState(() => orders);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    setRows(orders);
  }, [orders]);

  const handleDeleteOrder = (orderId) => {
    if (!window.confirm(`Are you sure you want to delete order #${orderId}?`))
      return;
    setRows((current) => current.filter((order) => order.id !== orderId));
  };

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return rows;

    return rows.filter(
      (order) =>
        String(order.id).includes(query) ||
        String(order.date).toLowerCase().includes(query) ||
        String(order.status).toLowerCase().includes(query)
    );
  }, [rows, search]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const visibleOrders = filteredOrders.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  return (
    <Card className="mt-5 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-gray-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-base font-semibold text-gray-800">
          Orders Placed
        </h3>
        <div className="relative w-full sm:w-56">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Order"
            className="h-10 pl-9 text-sm"
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-xs uppercase text-gray-600">
              <th className="px-5 py-4 font-semibold">Order</th>
              <th className="px-5 py-4 font-semibold">Date</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Spent</th>
              <th className="px-5 py-4 text-center font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-200 transition-colors hover:bg-gray-50"
              >
                <td className="px-5 py-4 font-medium text-violet-600">
                  #{order.id}
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                  {order.date}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-5 py-4 text-gray-600">
                  {formatCurrency(order.amount)}
                </td>
                <td className="px-5 py-3 text-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={`Actions for order ${order.id}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
                    >
                      <MoreVertical className="h-5 w-5" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() =>
                          router.push(
                            `/apps/ecommerce/orders/details?id=${encodeURIComponent(
                              order.id
                            )}&customerId=${encodeURIComponent(customerId)}`
                          )
                        }
                        className="cursor-pointer"
                      >
                        <Eye className="mr-2 h-4 w-4" /> View
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDeleteOrder(order.id)}
                        className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
                      >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
            {visibleOrders.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-gray-500"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 px-5 py-4 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
        <span>
          Showing{" "}
          {filteredOrders.length === 0 ? 0 : (page - 1) * pageSize + 1} to{" "}
          {Math.min(page * pageSize, filteredOrders.length)} of{" "}
          {filteredOrders.length} entries
        </span>
        <div className="flex flex-wrap items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9"
            disabled={page === 1}
            onClick={() => setPage(1)}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9"
            disabled={page === 1}
            onClick={() => setPage((current) => current - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, index) => {
            let pageNumber = index + 1;
            if (totalPages > 5 && page > 3)
              pageNumber = Math.min(totalPages - 4, page - 2 + index);

            return (
              <Button
                key={pageNumber}
                variant={page === pageNumber ? "default" : "outline"}
                size="icon"
                className={`h-9 w-9 ${
                  page === pageNumber
                    ? "bg-violet-600 text-white hover:bg-violet-700"
                    : ""
                }`}
                onClick={() => setPage(pageNumber)}
              >
                {pageNumber}
              </Button>
            );
          })}
          {totalPages > 5 && (
            <>
              <span className="px-1">...</span>
              <Button
                variant={page === totalPages ? "default" : "outline"}
                size="icon"
                className="h-9 w-9"
                onClick={() => setPage(totalPages)}
              >
                {totalPages}
              </Button>
            </>
          )}
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9"
            disabled={page === totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9"
            disabled={page === totalPages}
            onClick={() => setPage(totalPages)}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

function OverviewTab({ customer }) {
  const orders = useMemo(() => createOrders(customer), [customer.id]);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <MetricCard
          icon={Wallet}
          title="Account Balance"
          value="$7480 Credit Left"
          description="Account balance for next purchase"
          iconClass="bg-violet-50 text-violet-500"
          valueClass="text-violet-600"
        />
        <MetricCard
          icon={Gift}
          title="Loyalty Program"
          value={
            <Badge className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs text-emerald-600 hover:bg-emerald-50">
              Platinum member
            </Badge>
          }
          description="3000 points to next tier"
          iconClass="bg-emerald-50 text-emerald-500"
        />
        <MetricCard
          icon={Star}
          title="Wishlist"
          value="15 Items in wishlist"
          description="Receive notifications on price drops"
          iconClass="bg-orange-50 text-orange-500"
          valueClass="text-orange-500"
        />
        <MetricCard
          icon={Crown}
          title="Coupons"
          value="21 Coupons you win"
          description="Use coupon on next purchase"
          iconClass="bg-cyan-50 text-cyan-500"
          valueClass="text-cyan-600"
        />
      </div>
      <OrdersTable
        key={customer.id}
        orders={orders}
        customerId={customer.id}
      />
    </>
  );
}

function SecurityTab() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [phone, setPhone] = useState("+1 (968) 819-2547");
  const [message, setMessage] = useState("");

  const handlePasswordChange = (event) => {
    event.preventDefault();

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage("Password updated successfully.");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="space-y-5">
      <Card className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
        <h3 className="mb-6 text-lg font-semibold text-gray-800">
          Change Password
        </h3>
        <div className="mb-5 flex items-start justify-between gap-3 rounded-md border border-orange-100 bg-orange-50 px-4 py-3 text-sm text-orange-600">
          <div>
            <p className="font-medium">
              Ensure that these requirements are met
            </p>
            <p className="mt-1">
              Minimum 8 characters long, uppercase & symbol
            </p>
          </div>
          <span className="text-orange-400">!</span>
        </div>

        <form onSubmit={handlePasswordChange}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter new password"
                  className="h-11 pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1 h-9 w-9"
                  onClick={() => setShowPassword((value) => !value)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <div className="relative">
                <Input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Confirm new password"
                  className="h-11 pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1 h-9 w-9"
                  onClick={() => setShowConfirm((value) => !value)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          {message && (
            <p
              className={`mt-4 text-sm ${
                message.includes("successfully")
                  ? "text-emerald-600"
                  : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}
          <Button
            type="submit"
            className="mt-5 h-11 bg-violet-600 px-6 hover:bg-violet-700"
          >
            Change Password
          </Button>
        </form>
      </Card>

      <Card className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
        <h3 className="text-lg font-semibold text-gray-800">
          Two-step verification
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Keep your account secure with authentication step.
        </p>
        <label className="mt-6 block text-sm font-medium text-gray-700">
          SMS
        </label>
        <Input
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="mt-2 h-11"
        />
        <p className="mt-3 text-sm leading-6 text-gray-500">
          Two-factor authentication adds an additional layer of security to
          your account by requiring more than just a password to log in.
        </p>
      </Card>

      <Card className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-5">
          <h3 className="text-lg font-semibold text-gray-800">
            Recent Devices
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                <th className="px-5 py-4">Browser</th>
                <th className="px-5 py-4">Device</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Recent Activities</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Chrome on Windows",
                  "Dell XPS 15",
                  "United States",
                  "10 Jan, 2020 20:07",
                ],
                [
                  "Chrome on Android",
                  "Google Pixel 3a",
                  "Ghana",
                  "11 Jan, 2020 10:16",
                ],
                [
                  "Chrome on MacOS",
                  "Apple iMac",
                  "Mayotte",
                  "11 Jan, 2020 12:10",
                ],
                [
                  "Chrome on iPhone",
                  "Apple iPhone XR",
                  "Mauritania",
                  "12 Jan, 2020 08:29",
                ],
              ].map((device) => (
                <tr key={device[0]} className="border-b last:border-0">
                  {device.map((value) => (
                    <td key={value} className="px-5 py-4 text-gray-600">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function AddressBillingTab({ customer }) {
  const [openAddresses, setOpenAddresses] = useState([1]);
  const [openPayments, setOpenPayments] = useState([1]);

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      title: "Home",
      firstName: "Violet",
      lastName: "Mendoza",
      country: "United Kingdom",
      addressLine1: "23 Shatinon Mekalan",
      addressLine2: "Melbourne, VIC 3000",
      landmark: "Near Water Plant",
      city: "London",
      state: "Capholim",
      zipCode: "403114",
      address: "23 Shatinon Mekalan",
      name: "Violet Mendoza",
      detail: "23 Shatinon Mekalan, Melbourne, VIC 3000, London",
      default: true,
    },
    {
      id: 2,
      title: "Office",
      firstName: customer.name?.split(" ")[0] || "Customer",
      lastName: customer.name?.split(" ").slice(1).join(" ") || "",
      country: customer.country || "United Kingdom",
      addressLine1: "45 Roker Terrace",
      addressLine2: "",
      landmark: "",
      city: "London",
      state: "",
      zipCode: "",
      address: "45 Roker Terrace",
      name: customer.name || "Customer",
      detail: "45 Roker Terrace, United Kingdom",
      default: false,
    },
    {
      id: 3,
      title: "Family",
      firstName: customer.name?.split(" ")[0] || "Customer",
      lastName: customer.name?.split(" ").slice(1).join(" ") || "",
      country: customer.country || "United Kingdom",
      addressLine1: "512 Water Plant",
      addressLine2: "",
      landmark: "",
      city: "",
      state: "",
      zipCode: "",
      address: "512 Water Plant",
      name: customer.name || "Customer",
      detail: "512 Water Plant, United Kingdom",
      default: false,
    },
  ]);

  const [payments, setPayments] = useState([
    {
      id: 1,
      brand: "Mastercard",
      logo: "🔴",
      expiry: "Expires Apr 2028",
      name: "Violet Mendoza",
      number: "**** 4487",
      expires: "08/2028",
      type: "Mastercard",
      issuer: "VICBANK",
      billing: "USA",
      billingNumber: "+7634 983 637",
      email: customer.email || "customer@example.com",
      origin: "United States",
      cvc: "Passed",
      default: true,
    },
    {
      id: 2,
      brand: "American Express",
      logo: "💳",
      expiry: "Expires Jan 2025",
      name: customer.name || "Customer",
      number: "**** 1004",
      expires: "01/2025",
      type: "American Express",
      issuer: "AMEX",
      billing: "USA",
      billingNumber: "+7634 983 637",
      email: customer.email || "customer@example.com",
      origin: "United States",
      cvc: "Passed",
      default: false,
    },
    {
      id: 3,
      brand: "Visa",
      logo: "💳",
      expiry: "Expires Nov 2030",
      name: customer.name || "Customer",
      number: "**** 2098",
      expires: "11/2030",
      type: "Visa",
      issuer: "VISA",
      billing: "USA",
      billingNumber: "+7634 983 637",
      email: customer.email || "customer@example.com",
      origin: "United States",
      cvc: "Passed",
      default: false,
    },
  ]);

  const [addressDialog, setAddressDialog] = useState(false);
  const [paymentDialog, setPaymentDialog] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [editingPayment, setEditingPayment] = useState(null);
  const [addressForm, setAddressForm] = useState(EMPTY_ADDRESS);
  const [paymentForm, setPaymentForm] = useState(EMPTY_PAYMENT);
  const [paymentError, setPaymentError] = useState("");
  const [saveCard, setSaveCard] = useState(true);

  const toggleItem = (setter, id) => {
    setter((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const setDefaultAddress = (id) => {
    setAddresses((current) =>
      current.map((item) => ({ ...item, default: item.id === id }))
    );
  };

  const setDefaultPayment = (id) => {
    setPayments((current) =>
      current.map((item) => ({ ...item, default: item.id === id }))
    );
  };

  const openNewAddress = () => {
    setEditingAddress(null);
    setAddressForm({
      ...EMPTY_ADDRESS,
      firstName: customer.name?.split(" ")[0] || "",
      lastName: customer.name?.split(" ").slice(1).join(" ") || "",
      country: customer.country || "United Kingdom",
    });
    setAddressDialog(true);
  };

  const editAddress = (address) => {
    setEditingAddress(address);
    setAddressForm({
      ...EMPTY_ADDRESS,
      ...address,
    });
    setAddressDialog(true);
  };

  const saveAddress = (event) => {
    event.preventDefault();

    const fullName =
      `${addressForm.firstName} ${addressForm.lastName}`.trim();
    const detail = [
      addressForm.addressLine1,
      addressForm.addressLine2,
      addressForm.landmark,
      addressForm.city,
      addressForm.state,
      addressForm.zipCode,
      addressForm.country,
    ]
      .filter(Boolean)
      .join(", ");

    const savedAddress = {
      ...addressForm,
      name: fullName,
      address: addressForm.addressLine1,
      detail,
    };

    if (editingAddress) {
      setAddresses((current) =>
        current.map((item) =>
          item.id === editingAddress.id ? { ...item, ...savedAddress } : item
        )
      );
    } else {
      const newAddress = { id: Date.now(), ...savedAddress };
      setAddresses((current) =>
        addressForm.default
          ? [
              ...current.map((item) => ({ ...item, default: false })),
              newAddress,
            ]
          : [...current, newAddress]
      );
    }

    if (addressForm.default) {
      const targetId = editingAddress?.id;
      if (targetId) {
        setAddresses((current) =>
          current.map((item) => ({
            ...item,
            default: item.id === targetId,
          }))
        );
      }
    }

    setAddressDialog(false);
    setEditingAddress(null);
    setAddressForm(EMPTY_ADDRESS);
  };

  const deleteAddress = (id) => {
    if (!window.confirm("Delete this address?")) return;
    setAddresses((current) => current.filter((item) => item.id !== id));
    setOpenAddresses((current) => current.filter((item) => item !== id));
  };

  const openNewPayment = () => {
    setEditingPayment(null);
    setPaymentForm(EMPTY_PAYMENT);
    setPaymentError("");
    setSaveCard(true);
    setPaymentDialog(true);
  };

  const editPayment = (payment) => {
    setEditingPayment(payment);
    setPaymentForm({
      number: "",
      name: payment.name || "",
      expiry: payment.expires || "",
      cvv: "",
    });
    setPaymentError("");
    setSaveCard(payment.default || false);
    setPaymentDialog(true);
  };

  const savePayment = (event) => {
    event.preventDefault();

    const digits = paymentForm.number.replace(/\D/g, "");
    const expiryMatch = /^(0[1-9]|1[0-2])\/\d{2}$/.test(
      paymentForm.expiry
    );
    const cvvValid = /^\d{3,4}$/.test(paymentForm.cvv);

    if (!editingPayment && (digits.length < 12 || digits.length > 19)) {
      setPaymentError("Please enter a valid card number.");
      return;
    }

    if (
      editingPayment &&
      digits &&
      (digits.length < 12 || digits.length > 19)
    ) {
      setPaymentError("Please enter a valid card number.");
      return;
    }

    if (!expiryMatch) {
      setPaymentError("Please enter the expiry date in MM/YY format.");
      return;
    }

    if (!cvvValid) {
      setPaymentError("Please enter a valid CVV.");
      return;
    }

    const brand = digits.startsWith("4")
      ? "Visa"
      : digits.startsWith("5")
        ? "Mastercard"
        : digits.startsWith("34") || digits.startsWith("37")
          ? "American Express"
          : "Card";

    const maskedNumber = digits
      ? `**** ${digits.slice(-4)}`
      : editingPayment.number;

    const paymentData = {
      name: paymentForm.name.trim(),
      number: maskedNumber,
      expires: paymentForm.expiry,
      expiry: `Expires ${paymentForm.expiry}`,
      brand: digits ? brand : editingPayment.brand,
      logo:
        (digits ? brand : editingPayment.brand) === "Mastercard"
          ? "🔴"
          : "💳",
      type: digits ? brand : editingPayment.type,
      issuer: digits ? brand.toUpperCase() : editingPayment.issuer,
      billing: "USA",
      billingNumber: customer.phone || "+1 000 000 0000",
      email: customer.email || "customer@example.com",
      origin: "United States",
      cvc: "Passed",
      default: saveCard,
    };

    if (editingPayment) {
      setPayments((current) =>
        current.map((item) =>
          item.id === editingPayment.id
            ? { ...item, ...paymentData }
            : saveCard
              ? { ...item, default: false }
              : item
        )
      );
    } else {
      const newPayment = {
        id: Date.now(),
        ...paymentData,
        default: saveCard,
      };

      setPayments((current) => [
        ...current.map((item) =>
          saveCard ? { ...item, default: false } : item
        ),
        newPayment,
      ]);
      setOpenPayments((current) => [...current, newPayment.id]);
    }

    setPaymentDialog(false);
    setEditingPayment(null);
    setPaymentForm(EMPTY_PAYMENT);
    setPaymentError("");
  };

  const deletePayment = (id) => {
    if (!window.confirm("Delete this payment method?")) return;
    setPayments((current) => current.filter((item) => item.id !== id));
    setOpenPayments((current) => current.filter((item) => item !== id));
  };

  const updateAddressField = (field, value) => {
    setAddressForm((current) => ({ ...current, [field]: value }));
  };

  const updatePaymentField = (field, value) => {
    setPaymentForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-gray-800">Address Book</h3>
          <Button
            onClick={openNewAddress}
            className="h-10 bg-violet-600 px-4 text-sm hover:bg-violet-700"
          >
            <Plus className="mr-2 h-4 w-4" /> Add New Address
          </Button>
        </div>

        <div className="divide-y divide-gray-200">
          {addresses.map((address) => {
            const isOpen = openAddresses.includes(address.id);

            return (
              <Collapsible
                key={address.id}
                open={isOpen}
                onOpenChange={() =>
                  toggleItem(setOpenAddresses, address.id)
                }
              >
                <div className="flex items-center gap-3 py-4">
                  <CollapsibleTrigger
                    aria-label={`Toggle ${address.title} address`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  </CollapsibleTrigger>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-medium text-gray-800">
                        {address.title}
                      </span>
                      {address.default && (
                        <Badge className="bg-emerald-50 text-xs text-emerald-600 hover:bg-emerald-50">
                          Default Address
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      {address.address}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Edit address"
                      onClick={() => editAddress(address)}
                      className="h-9 w-9 text-gray-500 hover:text-violet-600"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete address"
                      onClick={() => deleteAddress(address.id)}
                      className="h-9 w-9 text-gray-500 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger
                        aria-label="More address actions"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem
                          onClick={() =>
                            toggleItem(setOpenAddresses, address.id)
                          }
                          className="cursor-pointer"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          {isOpen ? "Hide Details" : "View Details"}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          disabled={address.default}
                          onClick={() => setDefaultAddress(address.id)}
                          className="cursor-pointer"
                        >
                          <Check className="mr-2 h-4 w-4" />
                          {address.default
                            ? "Default Address"
                            : "Set as Default"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <CollapsibleContent className="overflow-hidden data-[state=open]:animate-[accordion-down_300ms_ease-out] data-[state=closed]:animate-[accordion-up_300ms_ease-out]">
                  <div className="ml-12 grid grid-cols-1 gap-4 pb-5 text-sm sm:grid-cols-2">
                    <div>
                      <p className="mb-1 text-gray-400">Recipient</p>
                      <p className="font-medium text-gray-700">
                        {address.name || customer.name}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-gray-400">Address</p>
                      <p className="font-medium leading-6 text-gray-700">
                        {address.detail}
                      </p>
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>
      </Card>

      <Card className="overflow-hidden rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-gray-800">
            Payment Methods
          </h3>
          <Button
            onClick={openNewPayment}
            className="h-10 bg-violet-600 px-4 text-sm hover:bg-violet-700"
          >
            <Plus className="mr-2 h-4 w-4" /> New Payment Methods
          </Button>
        </div>

        <div className="divide-y divide-gray-200">
          {payments.map((payment) => {
            const isOpen = openPayments.includes(payment.id);

            return (
              <Collapsible
                key={payment.id}
                open={isOpen}
                onOpenChange={() =>
                  toggleItem(setOpenPayments, payment.id)
                }
              >
                <div className="flex items-center gap-3 py-4">
                  <CollapsibleTrigger
                    aria-label={`Toggle ${payment.brand} details`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  </CollapsibleTrigger>

                  <div className="flex h-9 w-10 shrink-0 items-center justify-center rounded-md bg-gray-50 text-xl">
                    {payment.logo}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-medium text-gray-800">
                        {payment.brand}
                      </span>
                      {payment.default && (
                        <Badge className="bg-emerald-50 text-xs text-emerald-600 hover:bg-emerald-50">
                          Default Card
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      {payment.expiry}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Edit payment"
                      onClick={() => editPayment(payment)}
                      className="h-9 w-9 text-gray-500 hover:text-violet-600"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete payment"
                      onClick={() => deletePayment(payment.id)}
                      className="h-9 w-9 text-gray-500 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger
                        aria-label="More payment actions"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem
                          onClick={() =>
                            toggleItem(setOpenPayments, payment.id)
                          }
                          className="cursor-pointer"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          {isOpen ? "Hide Details" : "View Details"}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          disabled={payment.default}
                          onClick={() => setDefaultPayment(payment.id)}
                          className="cursor-pointer"
                        >
                          <CreditCard className="mr-2 h-4 w-4" />
                          {payment.default
                            ? "Default Card"
                            : "Set as Default"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <CollapsibleContent className="overflow-hidden data-[state=open]:animate-[accordion-down_300ms_ease-out] data-[state=closed]:animate-[accordion-up_300ms_ease-out]">
                  <div className="ml-12 grid grid-cols-1 gap-x-8 gap-y-4 pb-5 text-sm sm:grid-cols-2">
                    <div className="space-y-3">
                      {[
                        ["Name", payment.name],
                        ["Number", payment.number],
                        ["Expires", payment.expires],
                        ["Type", payment.type],
                        ["Issuer", payment.issuer],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="grid grid-cols-[90px_1fr] gap-2"
                        >
                          <span className="text-gray-400">{label}</span>
                          <span className="font-medium text-gray-700">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-3">
                      {[
                        ["Billing", payment.billing],
                        ["Number", payment.billingNumber],
                        ["Email", payment.email],
                        ["Origin", payment.origin],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="grid grid-cols-[90px_1fr] gap-2"
                        >
                          <span className="text-gray-400">{label}</span>
                          <span className="break-all font-medium text-gray-700">
                            {value}
                          </span>
                        </div>
                      ))}
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">CVC</span>
                        <span className="font-medium text-emerald-600">
                          {payment.cvc}
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      </div>
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>
      </Card>

      {/* Edit / Add Address Modal */}
      <Dialog
        open={addressDialog}
        onOpenChange={(open) => {
          setAddressDialog(open);
          if (!open) setEditingAddress(null);
        }}
      >
        <DialogContent className="h-[100vh] min-h-[600px] max-h-[92vh] w-[100vw] max-w-[1100px] overflow-y-auto rounded-lg bg-white p-5 max-sm:h-[90vh] max-sm:min-h-0 max-sm:w-[calc(100%-24px)] sm:p-7">
          <DialogHeader className="mb-4 space-y-1.5 text-center">
            <DialogTitle className="text-2xl font-semibold text-gray-800">
              {editingAddress ? "Edit Address" : "Add New Address"}
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-500">
              {editingAddress
                ? "Edit Address for future billing"
                : "Add Address for future billing"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={saveAddress} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  value: "Home",
                  icon: Home,
                  time: "Delivery Time (7am-9pm)",
                },
                {
                  value: "Office",
                  icon: Building2,
                  time: "Delivery Time (10am-6pm)",
                },
              ].map((option) => {
                const Icon = option.icon;
                const selected = addressForm.title === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      updateAddressField("title", option.value)
                    }
                    className={`flex min-h-[96px] flex-row items-center justify-start gap-4 rounded-md border px-5 py-3 text-left transition-colors ${
                      selected
                        ? "border-violet-500 text-violet-600 ring-1 ring-violet-500"
                        : "border-gray-200 text-gray-600 hover:border-violet-300"
                    }`}
                  >
                    <Icon className="h-6 w-6 shrink-0" />
                    <span className="flex min-w-0 flex-col">
                      <span className="text-sm font-medium text-gray-800">
                        {option.value}
                      </span>
                      <span className="mt-1 text-xs text-gray-500">
                        {option.time}
                      </span>
                    </span>
                    <span
                      className={`ml-auto flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        selected
                          ? "border-violet-500"
                          : "border-gray-400"
                      }`}
                    >
                      {selected && (
                        <span className="h-2 w-2 rounded-full bg-violet-500" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  First Name
                </label>
                <Input
                  value={addressForm.firstName}
                  onChange={(event) =>
                    updateAddressField("firstName", event.target.value)
                  }
                  required
                  className="h-10"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  Last Name
                </label>
                <Input
                  value={addressForm.lastName}
                  onChange={(event) =>
                    updateAddressField("lastName", event.target.value)
                  }
                  required
                  className="h-10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-600">
                Country
              </label>
              <Select
                value={addressForm.country}
                onValueChange={(value) =>
                  updateAddressField("country", value)
                }
              >
                <SelectTrigger className="h-10 w-full">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {COUNTRIES.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  Address Line 1
                </label>
                <Input
                  value={addressForm.addressLine1}
                  onChange={(event) =>
                    updateAddressField("addressLine1", event.target.value)
                  }
                  required
                  className="h-10"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  Address Line 2
                </label>
                <Input
                  value={addressForm.addressLine2}
                  onChange={(event) =>
                    updateAddressField("addressLine2", event.target.value)
                  }
                  className="h-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  Landmark
                </label>
                <Input
                  value={addressForm.landmark}
                  onChange={(event) =>
                    updateAddressField("landmark", event.target.value)
                  }
                  className="h-10"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  City
                </label>
                <Input
                  value={addressForm.city}
                  onChange={(event) =>
                    updateAddressField("city", event.target.value)
                  }
                  required
                  className="h-10"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  State
                </label>
                <Input
                  value={addressForm.state}
                  onChange={(event) =>
                    updateAddressField("state", event.target.value)
                  }
                  className="h-10"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600">
                  Zip Code
                </label>
                <Input
                  value={addressForm.zipCode}
                  onChange={(event) =>
                    updateAddressField("zipCode", event.target.value)
                  }
                  required
                  className="h-10"
                />
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={addressForm.default}
              onClick={() =>
                updateAddressField("default", !addressForm.default)
              }
              className="flex items-center gap-2.5 pt-1 text-sm text-gray-600"
            >
              <span
                className={`relative h-[18px] w-9 rounded-full transition-colors ${
                  addressForm.default ? "bg-violet-600" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow transition-transform ${
                    addressForm.default
                      ? "translate-x-[19px]"
                      : "translate-x-[2px]"
                  }`}
                />
              </span>
              Make this default shipping address
            </button>

            <div className="flex justify-center gap-3 border-t border-gray-100 pt-4">
              <Button
                type="submit"
                className="h-10 min-w-24 bg-violet-600 px-5 hover:bg-violet-700"
              >
                {editingAddress ? "Update" : "Save"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="h-10 min-w-20 bg-gray-100 text-gray-600 hover:bg-gray-200"
                onClick={() => setAddressDialog(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add New Card Modal */}
      <Dialog
        open={paymentDialog}
        onOpenChange={(open) => {
          setPaymentDialog(open);
          if (!open) setEditingPayment(null);
        }}
      >
        <DialogContent className="h-[50vh] min-h-[600px] max-h-[92vh] w-[50vw] max-w-[600px] overflow-y-auto rounded-lg bg-white p-5 max-sm:h-[90vh] max-sm:min-h-0 max-sm:w-[calc(100%-24px)] sm:p-7">
          <DialogHeader className="mb-5 space-y-1.5 text-center">
            <DialogTitle className="text-2xl font-semibold text-gray-800">
              {editingPayment ? "Edit Card" : "Add New Card"}
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-500">
              {editingPayment
                ? "Edit card for future billing"
                : "Add card for future billing"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={savePayment} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Card Number
              </label>
              <Input
                value={paymentForm.number}
                onChange={(event) =>
                  updatePaymentField(
                    "number",
                    event.target.value
                      .replace(/[^\d\s]/g, "")
                      .slice(0, 23)
                  )
                }
                placeholder={
                  editingPayment
                    ? "Enter new card number to replace"
                    : "0000 0000 0000 0000"
                }
                inputMode="numeric"
                autoComplete="cc-number"
                className="h-11 text-base"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.6fr_0.8fr_0.7fr]">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Name on Card
                </label>
                <Input
                  value={paymentForm.name}
                  onChange={(event) =>
                    updatePaymentField("name", event.target.value)
                  }
                  placeholder="John Doe"
                  autoComplete="cc-name"
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Expiry
                </label>
                <Input
                  value={paymentForm.expiry}
                  onChange={(event) => {
                    let value = event.target.value
                      .replace(/[^\d]/g, "")
                      .slice(0, 4);
                    if (value.length > 2)
                      value = `${value.slice(0, 2)}/${value.slice(2)}`;
                    updatePaymentField("expiry", value);
                  }}
                  placeholder="MM/YY"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  CVV
                </label>
                <Input
                  value={paymentForm.cvv}
                  onChange={(event) =>
                    updatePaymentField(
                      "cvv",
                      event.target.value.replace(/\D/g, "").slice(0, 4)
                    )
                  }
                  placeholder="123"
                  type="password"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  required
                  className="h-11"
                />
              </div>
            </div>

            {paymentError && (
              <p className="text-sm text-red-500">{paymentError}</p>
            )}

            <button
              type="button"
              role="switch"
              aria-checked={saveCard}
              onClick={() => setSaveCard((current) => !current)}
              className="flex items-center gap-2.5 pt-1 text-sm text-gray-700"
            >
              <span
                className={`relative h-[18px] w-9 rounded-full transition-colors ${
                  saveCard ? "bg-violet-600" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow transition-transform ${
                    saveCard
                      ? "translate-x-[19px]"
                      : "translate-x-[2px]"
                  }`}
                />
              </span>
              Save Card for future billing?
            </button>

            <div className="flex justify-center gap-3 border-t border-gray-100 pt-5">
              <Button
                type="submit"
                className="h-10 min-w-24 bg-violet-600 px-6 hover:bg-violet-700"
              >
                {editingPayment ? "Update" : "Submit"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="h-10 min-w-24 bg-gray-100 text-gray-600 hover:bg-gray-200"
                onClick={() => setPaymentDialog(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* Notifications */

const INITIAL_NOTIFICATION_SETTINGS = {
  newForYou: {
    email: true,
    browser: true,
    app: true,
  },
  accountActivity: {
    email: true,
    browser: false,
    app: true,
  },
  newBrowser: {
    email: true,
    browser: true,
    app: false,
  },
  newDevice: {
    email: true,
    browser: true,
    app: true,
  },
  securityAlerts: {
    email: true,
    browser: true,
    app: true,
  },
};

const NOTIFICATION_ITEMS = [
  {
    id: "newForYou",
    title: "New for you",
    description: "News about products and features.",
  },
  {
    id: "accountActivity",
    title: "Account activity",
    description: "Updates about your account activity.",
  },
  {
    id: "newBrowser",
    title: "A new browser used to sign in",
    description: "Get notified when a new browser signs in to your account.",
  },
  {
    id: "newDevice",
    title: "A new device is linked",
    description: "Get notified when a new device is connected.",
  },
  {
    id: "securityAlerts",
    title: "Important security alerts",
    description: "Receive notifications about important security events.",
  },
];

function NotificationsTab() {
  const [settings, setSettings] = useState(() => {
    const initial = JSON.parse(
      JSON.stringify(INITIAL_NOTIFICATION_SETTINGS)
    );

    const firstItem = NOTIFICATION_ITEMS[0];
    const secondItem = NOTIFICATION_ITEMS[1];

    if (firstItem) {
      initial[firstItem.id].email = false;
    }

    if (secondItem) {
      initial[secondItem.id].browser = false;
    }

    return initial;
  });

  const [savedSettings, setSavedSettings] = useState(() => {
    const initial = JSON.parse(
      JSON.stringify(INITIAL_NOTIFICATION_SETTINGS)
    );

    const firstItem = NOTIFICATION_ITEMS[0];
    const secondItem = NOTIFICATION_ITEMS[1];

    if (firstItem) {
      initial[firstItem.id].email = false;
    }

    if (secondItem) {
      initial[secondItem.id].browser = false;
    }

    return initial;
  });

  const [message, setMessage] = useState("");

  const toggleSetting = (itemId, channel) => {
    setSettings((current) => ({
      ...current,
      [itemId]: {
        ...current[itemId],
        [channel]: !current[itemId][channel],
      },
    }));
    setMessage("");
  };

  const handleSave = () => {
    const updatedSettings = JSON.parse(JSON.stringify(settings));
    setSavedSettings(updatedSettings);
    setMessage("Notification settings saved successfully.");
  };

  const handleDiscard = () => {
    setSettings(JSON.parse(JSON.stringify(savedSettings)));
    setMessage("");
  };

  const isChanged =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  return (
    <Card className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-6 py-2.5">
        <h3 className="text-lg font-semibold text-gray-800">
          Notification Settings
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/70">
              <th className="px-6 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Type
              </th>
              <th className="px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                Email
              </th>
              <th className="px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                Browser
              </th>
              <th className="px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                App
              </th>
            </tr>
          </thead>

          <tbody>
            {NOTIFICATION_ITEMS.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50/70"
              >
                <td className="px-6 py-3">
                  <p className="text-sm font-medium text-gray-800">
                    {item.title}
                  </p>
                </td>

                {["email", "browser", "app"].map((channel) => {
                  const enabled = settings[item.id][channel];

                  return (
                    <td
                      key={channel}
                      className="px-4 py-3 text-center align-middle"
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={enabled}
                        aria-label={`${item.title} ${channel} notifications`}
                        onClick={() => toggleSetting(item.id, channel)}
                        className={`inline-flex h-[18px] w-[18px] items-center justify-center rounded-[3px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${
                          enabled
                            ? "border-violet-600 bg-violet-600 text-white"
                            : "border-gray-300 bg-white hover:border-violet-500"
                        }`}
                      >
                        {enabled && (
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <path
                              d="M3.5 8.2L6.5 11L12.5 5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-2 border-t border-gray-200 px-6 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-h-5">
          {message && (
            <p className="text-sm text-emerald-600">{message}</p>
          )}
          {!message && isChanged && (
            <p className="text-sm text-gray-500">
              You have unsaved changes.
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={handleDiscard}
            disabled={!isChanged}
            className="h-9 bg-gray-100 px-5 text-sm text-gray-600 hover:bg-gray-200"
          >
            Discard
          </Button>

          <Button
            type="button"
            onClick={handleSave}
            disabled={!isChanged}
            className="h-9 bg-violet-600 px-5 text-sm text-white hover:bg-violet-700"
          >
            Save Changes
          </Button>
        </div>
      </div>
    </Card>
  );
}

function SecondaryTab({ activeTab, customer }) {
  if (activeTab === "security") return <SecurityTab />;
  if (activeTab === "address")
    return <AddressBillingTab customer={customer} />;
  return <NotificationsTab />;
}

function CustomerDetailsContent() {
  const router = useRouter();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [customerId, setCustomerId] = useState("879861");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    addressLine1: "",
    addressLine2: "",
    postalCode: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCustomerId(params.get("id") || "879861");
  }, []);

  const loadCustomer = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `/api/ecommerce/customers/details?id=${encodeURIComponent(
          customerId
        )}`,
        { cache: "no-store" }
      );

      const data = await response.json();

      if (!response.ok)
        throw new Error(data.message || "Unable to load customer.");

      setCustomer(data.customer);
      setForm({
        name: data.customer.name || "",
        email: data.customer.email || "",
        phone: data.customer.phone || "",
        country: data.customer.country || "",
        addressLine1: data.customer.addressLine1 || "",
        addressLine2: data.customer.addressLine2 || "",
        postalCode: data.customer.postalCode || "",
      });
    } catch (requestError) {
      setError(requestError.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [customerId]);

  useEffect(() => {
    loadCustomer();
  }, [loadCustomer]);

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSave = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      const response = await fetch("/api/ecommerce/customers/details", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: customer.id, ...form }),
      });

      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Unable to update customer.");

      setCustomer(data.customer);
      setEditOpen(false);
    } catch (requestError) {
      window.alert(requestError.message || "Unable to update customer.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${customer.name}?`))
      return;

    try {
      const response = await fetch(
        `/api/ecommerce/customers/details?id=${encodeURIComponent(
          customer.id
        )}`,
        { method: "DELETE" }
      );
      const data = await response.json();

      if (!response.ok)
        throw new Error(data.message || "Unable to delete customer.");
      router.push("/apps/ecommerce/customers/list");
    } catch (requestError) {
      window.alert(requestError.message || "Unable to delete customer.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-base text-gray-500">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-600 border-t-transparent" />
          Loading customer details...
        </div>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="rounded-lg border border-red-100 bg-white p-10 text-center">
        <p className="mb-4 text-base text-red-500">
          {error || "Customer not found."}
        </p>
        <Button
          onClick={() => router.push("/apps/ecommerce/customers/list")}
          className="bg-violet-600 hover:bg-violet-700"
        >
          Back to Customers
        </Button>
      </div>
    );
  }

  const isDemoCustomer = Number(customer.id) === 879861;
  const avatar = isDemoCustomer ? PROFILE_IMAGE : customer.avatar;

  return (
    <div className="mx-auto w-full max-w-[1700px] space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-800">
            Customer ID {customer.customerId || `#${customer.id}`}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Aug 17, 2020, 5:48 (ET)
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleDelete}
          className="h-10 border-rose-100 bg-rose-50 px-5 text-sm text-rose-500 hover:bg-rose-100 hover:text-rose-600"
        >
          Delete Customer
        </Button>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <Card className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-[104px] w-[104px] rounded-lg">
                <AvatarImage
                  src={avatar}
                  alt={customer.name}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-lg bg-violet-100 text-xl text-violet-600">
                  {getInitials(customer.name)}
                </AvatarFallback>
              </Avatar>
              <h2 className="mt-4 text-base font-semibold text-gray-800">
                {customer.name}
              </h2>
              <p className="mt-1.5 text-sm text-gray-500">
                Customer ID {customer.customerId || `#${customer.id}`}
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-violet-50 text-violet-500">
                  <ShoppingCart className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-semibold text-gray-800">
                    {customer.orders ?? 0}
                  </p>
                  <p className="text-sm text-gray-500">Orders</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-violet-50 text-violet-500">
                  <Wallet className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="whitespace-nowrap text-base font-semibold text-gray-800">
                    {formatCurrency(customer.totalSpent)}
                  </p>
                  <p className="text-sm text-gray-500">Spent</p>
                </div>
              </div>
            </div>

            <ProfileInformation customer={customer} />
            <Button
              onClick={() => setEditOpen(true)}
              className="mt-6 h-11 w-full bg-violet-600 text-sm font-medium text-white hover:bg-violet-700"
            >
              <Pencil className="mr-2 h-4 w-4" /> Edit Details
            </Button>
          </Card>

          <Card className="relative overflow-hidden rounded-lg border-0 bg-gradient-to-br from-violet-500 to-indigo-500 p-6 text-white shadow-sm">
            <div className="relative z-10 max-w-[75%]">
              <h3 className="text-base font-semibold">
                Upgrade to premium
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/90">
                Upgrade customer to premium membership to access pro features.
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-14 right-4 flex h-24 w-20 items-center justify-center">
              <Crown className="h-[72px] w-[72px] rotate-12 text-yellow-200 drop-shadow-lg" />
            </div>
            <Button
              onClick={() => window.alert("Premium upgrade demo action.")}
              variant="secondary"
              className="relative z-10 mt-7 h-10 w-full bg-white text-sm font-medium text-violet-600 hover:bg-violet-50"
            >
              Upgrade To Premium
            </Button>
          </Card>
        </aside>

        <main className="min-w-0">
          <div className="mb-5 flex w-full flex-wrap items-center gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;

              return (
                <Button
                  key={tab.id}
                  variant={selected ? "default" : "ghost"}
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-11 gap-2 rounded-md px-4 text-sm ${
                    selected
                      ? "bg-violet-600 text-white shadow-sm hover:bg-violet-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {tab.label}
                </Button>
              );
            })}
          </div>

          {activeTab === "overview" ? (
            <OverviewTab customer={customer} />
          ) : (
            <SecondaryTab activeTab={activeTab} customer={customer} />
          )}
        </main>
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-h-[calc(100vh-32px)] w-[calc(100%-32px)] max-w-[970px] overflow-y-auto rounded-lg border border-gray-200 bg-white p-0 shadow-2xl sm:max-w-[970px]">
          <div className="px-7 py-9 sm:px-10 sm:py-10 lg:px-[68px] lg:py-[70px]">
            <DialogHeader className="mb-8 space-y-3 text-center sm:text-center">
              <DialogTitle className="text-2xl font-semibold tracking-tight text-gray-800 sm:text-[26px]">
                Edit User Information
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-500 sm:text-base">
                Updating user details will receive a privacy audit.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSave} className="space-y-7">
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <Input
                    value={form.name}
                    onChange={(event) =>
                      updateForm("name", event.target.value)
                    }
                    required
                    className="h-11 rounded-md border-gray-300 px-3.5 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Billing Email
                  </label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      updateForm("email", event.target.value)
                    }
                    required
                    className="h-11 rounded-md border-gray-300 px-3.5 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Contact
                  </label>
                  <Input
                    value={form.phone}
                    onChange={(event) =>
                      updateForm("phone", event.target.value)
                    }
                    className="h-11 rounded-md border-gray-300 px-3.5 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Country
                  </label>
                  <Select
                    value={form.country}
                    onValueChange={(value) =>
                      updateForm("country", value)
                    }
                  >
                    <SelectTrigger className="h-11 w-full rounded-md border-gray-300 bg-white px-3.5 text-sm text-gray-700">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRIES.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Address Line 1
                  </label>
                  <Input
                    value={form.addressLine1}
                    onChange={(event) =>
                      updateForm("addressLine1", event.target.value)
                    }
                    className="h-11 rounded-md border-gray-300 px-3.5 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Address Line 2
                  </label>
                  <Input
                    value={form.addressLine2}
                    onChange={(event) =>
                      updateForm("addressLine2", event.target.value)
                    }
                    className="h-11 rounded-md border-gray-300 px-3.5 text-sm"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">
                    Postal Code
                  </label>
                  <Input
                    value={form.postalCode}
                    onChange={(event) =>
                      updateForm("postalCode", event.target.value)
                    }
                    className="h-11 rounded-md border-gray-300 px-3.5 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse items-center justify-center gap-3 border-t border-gray-100 pt-6 sm:flex-row">
                <Button
                  type="submit"
                  disabled={saving}
                  className="h-11 min-w-[100px] bg-violet-600 px-6 text-sm font-medium text-white hover:bg-violet-700"
                >
                  {saving ? "Saving..." : "Submit"}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="h-11 min-w-[100px] bg-gray-100 px-6 text-sm font-medium text-gray-600 hover:bg-gray-200"
                  onClick={() => setEditOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function CustomerDetailsPage() {
  return (
    <DashboardLayout>
      <CustomerDetailsContent />
    </DashboardLayout>
  );
}