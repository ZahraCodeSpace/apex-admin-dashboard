
"use client";

import { useEffect, useState } from "react";

import {
  ArrowLeft,
  Check,
  CreditCard,
  MapPin,
  Package,
  Pencil,
  ShoppingCart,
  Trash2,
  Truck,
  UserRound,
  X,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import DashboardLayout from "@/components/layout/DashboardLayout";

const formatPrice = (value) =>
  `$${Number(value || 0).toLocaleString("en-US")}`;

function StatusBadge({ children, type = "success" }) {
  const styles = {
    success: "bg-emerald-50 text-emerald-600 border-emerald-100",
    warning: "bg-amber-50 text-amber-600 border-amber-100",
    danger: "bg-red-50 text-red-600 border-red-100",
    neutral: "bg-gray-100 text-gray-600 border-gray-200",
  };

  return (
    <Badge variant="outline" className={`font-medium ${styles[type]}`}>
      {children}
    </Badge>
  );
}

function SectionCard({ title, icon: Icon, onEdit, children }) {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-5 py-4">
        <div className="flex items-center gap-2">
          <Icon className="h-[18px] w-[18px] text-gray-500" />
          <CardTitle className="text-base font-semibold text-gray-800">
            {title}
          </CardTitle>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={onEdit}
          className="h-8 px-2 text-sm font-medium text-violet-600 hover:bg-violet-50"
        >
          <Pencil className="mr-1.5 h-3.5 w-3.5" />
          Edit
        </Button>
      </CardHeader>

      <CardContent className="px-5 pb-5 pt-0">
        {children}
      </CardContent>
    </Card>
  );
}

function AddressContent({ address }) {
  const safe = address || {};

  return (
    <div className="space-y-1 text-sm leading-6 text-gray-600">
      <p>{safe.street || "—"}</p>
      {safe.apartment && <p>{safe.apartment}</p>}
      <p>{safe.city || "—"}</p>
      <p>{safe.region || "—"}</p>
      <p>{safe.country || "—"}</p>
      {safe.phone && <p>Phone: {safe.phone}</p>}
    </div>
  );
}

function OrderDetailsContent({ order }) {
  const [selectedItems, setSelectedItems] = useState([]);
  const items = order.items || [];

  const toggleItem = (id) => {
    setSelectedItems((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <Card className="overflow-hidden border border-gray-200 shadow-sm">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="text-base font-semibold text-gray-800">
          Order Details
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/70">
                <TableHead className="w-10 pl-5">
                  <Checkbox
                    checked={
                      items.length > 0 &&
                      selectedItems.length === items.length
                    }
                    onCheckedChange={(checked) =>
                      setSelectedItems(
                        checked ? items.map((item) => item.id) : []
                      )
                    }
                  />
                </TableHead>

                <TableHead className="min-w-[220px] text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Product
                </TableHead>

                <TableHead>Price</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead className="pr-5">Total</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="pl-5">
                    <Checkbox
                      checked={selectedItems.includes(item.id)}
                      onCheckedChange={() => toggleItem(item.id)}
                    />
                  </TableCell>

                  <TableCell>
                    <div className="flex min-w-[190px] items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-50">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain p-1"
                        />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {item.brand}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="text-sm text-gray-600">
                    {formatPrice(item.price)}
                  </TableCell>

                  <TableCell className="text-sm text-gray-600">
                    {item.quantity}
                  </TableCell>

                  <TableCell className="pr-5 text-sm font-medium text-gray-700">
                    {formatPrice(item.total)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex justify-end border-t px-5 py-5">
          <div className="w-full max-w-[260px] space-y-2.5 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal:</span>
              <span>{formatPrice(order.summary?.subtotal)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping Fee:</span>
              <span>{formatPrice(order.summary?.shippingFee)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Tax:</span>
              <span>{formatPrice(order.summary?.tax)}</span>
            </div>

            <div className="flex justify-between border-t pt-3 font-semibold text-gray-900">
              <span>Total:</span>
              <span>{formatPrice(order.summary?.total)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ShippingActivity({ activity = [] }) {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="px-5 pb-2 pt-5">
        <CardTitle className="text-base font-semibold text-gray-800">
          Shipping Activity
        </CardTitle>
      </CardHeader>

      <CardContent className="px-5 pb-5 pt-3">
        {activity.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="relative flex gap-3 pb-5 last:pb-0"
          >
            <div className="relative flex w-2.5 shrink-0 justify-center">
              <span
                className={`relative z-10 mt-1 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
                  item.completed ? "bg-violet-500" : "bg-gray-400"
                }`}
              />

              {index !== activity.length - 1 && (
                <span className="absolute left-1/2 top-4 h-[calc(100%-5px)] w-px -translate-x-1/2 bg-gray-300" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="text-sm font-medium text-gray-800">
                  {item.title}
                </p>
                {item.date && (
                  <span className="text-xs text-gray-400">
                    {item.date}
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-gray-500">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function OrderEditor({
  open,
  onOpenChange,
  section,
  draft,
  setDraft,
  onSave,
  saving,
}) {
  const titles = {
    customer: "Edit Customer Details",
    shippingAddress: "Edit Shipping Address",
    billingAddress: "Edit Billing Address",
  };

  const descriptions = {
    customer: "Manage customer profile and contact information.",
    shippingAddress: "Manage delivery address and delivery preferences.",
    billingAddress: "Manage billing address and payment information.",
  };

  const updateField = (key, value) => {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const fields = (items, columns = "md:grid-cols-2 xl:grid-cols-3") => (
    <div className={`grid grid-cols-1 gap-x-7 gap-y-6 ${columns}`}>
      {items.map((item) => (
        <div
          key={item.key}
          className={`min-w-0 space-y-2 ${
            item.full ? "md:col-span-2 xl:col-span-3" : ""
          }`}
        >
          <label
            htmlFor={`editor-${item.key}`}
            className="text-sm font-semibold text-gray-700"
          >
            {item.label}
          </label>

          <Input
            id={`editor-${item.key}`}
            value={draft?.[item.key] ?? ""}
            placeholder={item.placeholder || `Enter ${item.label.toLowerCase()}`}
            onChange={(event) =>
              updateField(item.key, event.target.value)
            }
            className="h-12 w-full border-gray-200 bg-white px-4 text-sm shadow-sm focus-visible:ring-violet-500"
          />
        </div>
      ))}
    </div>
  );

  const isCustomer = section === "customer";
  const isShipping = section === "shippingAddress";
  const isBilling = section === "billingAddress";

  const customerFields = [
    { key: "name", label: "Customer Name" },
    { key: "email", label: "Email Address" },
    { key: "phone", label: "Mobile Number" },
    { key: "alternatePhone", label: "Alternate Phone Number" },
    { key: "company", label: "Company Name" },
    { key: "customerAddress", label: "Customer Address", full: true },
    { key: "customerCity", label: "City" },
    { key: "customerCountry", label: "Country" },
    { key: "customerWebsite", label: "Website" },
    { key: "customerNotes", label: "Customer Notes", full: true },
  ];

  const shippingFields = [
    { key: "street", label: "Street Address", full: true },
    { key: "apartment", label: "Apartment / Suite / Unit" },
    { key: "city", label: "City" },
    { key: "region", label: "State / Province" },
    { key: "postalCode", label: "Postal Code" },
    { key: "country", label: "Country" },
    { key: "phone", label: "Recipient Phone Number" },
    { key: "recipient", label: "Recipient Name" },
    { key: "deliveryInstructions", label: "Delivery Instructions", full: true },
  ];

  const billingFields = [
    { key: "street", label: "Street Address", full: true },
    { key: "apartment", label: "Apartment / Suite / Unit" },
    { key: "city", label: "City" },
    { key: "region", label: "State / Province" },
    { key: "postalCode", label: "Postal Code" },
    { key: "country", label: "Country" },
    { key: "company", label: "Company Name" },
    { key: "phone", label: "Billing Phone Number" },
    { key: "taxId", label: "Tax / VAT ID" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
          !left-1/2 !top-1/2 !w-[90vw] !max-w-[1100px]
          !-translate-x-1/2 !-translate-y-1/2
          flex max-h-[94vh] min-h-[min(760px,90vh)]
          flex-col gap-0 overflow-hidden rounded-xl
          border border-gray-200 bg-white p-0 shadow-2xl
          max-sm:!w-[calc(100vw-20px)]
          max-sm:min-h-0
        "
      >
        <DialogHeader className="shrink-0 border-b bg-white px-7 py-6 text-left sm:px-9 sm:py-7">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50">
              {isCustomer && <UserRound className="h-6 w-6 text-violet-600" />}
              {isShipping && <Truck className="h-6 w-6 text-violet-600" />}
              {isBilling && <CreditCard className="h-6 w-6 text-violet-600" />}
            </div>

            <div>
              <DialogTitle className="text-xl font-semibold text-gray-800 sm:text-2xl">
                {titles[section]}
              </DialogTitle>

              <DialogDescription className="mt-1 text-sm text-gray-500">
                {descriptions[section]}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto bg-gray-50/40 px-6 py-7 sm:px-9 sm:py-8">
          {isCustomer && draft && (
            <div className="space-y-7">
              <div className="flex flex-wrap items-center gap-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <Avatar className="h-[72px] w-[72px] border-2 border-gray-100">
                  <AvatarImage
                    src={draft.avatar || ""}
                    alt={draft.name || "Customer"}
                  />
                  <AvatarFallback className="bg-violet-100 text-lg font-semibold text-violet-700">
                    {(draft.name || "Customer")
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className="text-lg font-semibold text-gray-800">
                    {draft.name || "Customer"}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Customer ID: #{draft.id || "—"}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 border-b border-gray-100 pb-5">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Personal Information
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Customer profile and contact details.
                  </p>
                </div>

                {fields(customerFields)}
              </div>
            </div>
          )}

          {isShipping && draft && (
            <div className="space-y-7">
              <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50">
                  <Truck className="h-6 w-6 text-violet-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Delivery Information
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Shipping destination and recipient details.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 border-b border-gray-100 pb-5">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Shipping Address
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Enter the full delivery destination.
                  </p>
                </div>

                {fields(shippingFields)}
              </div>
            </div>
          )}

          {isBilling && draft && (
            <div className="space-y-7">
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center gap-4 border-b border-gray-100 pb-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50">
                    <MapPin className="h-6 w-6 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      Billing Address
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Billing and company information.
                    </p>
                  </div>
                </div>

                {fields(billingFields)}
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center gap-4 border-b border-gray-100 pb-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                    <CreditCard className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      Payment Information
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Payment method and card details.
                    </p>
                  </div>
                </div>

                {fields([
                  { key: "cardBrand", label: "Payment Method" },
                  { key: "cardNumber", label: "Card Number" },
                  { key: "cardHolder", label: "Cardholder Name" },
                  { key: "cardExpiry", label: "Expiry Date" },
                  { key: "paymentReference", label: "Payment Reference" },
                  { key: "paymentStatus", label: "Payment Status" },
                ])}
              </div>
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t bg-white px-7 py-5 sm:px-9">
          <p className="hidden text-sm text-gray-400 sm:block">
            Review the information before saving.
          </p>

          <div className="ml-auto flex gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={saving}
              className="h-11 px-6"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>

            <Button
              onClick={onSave}
              disabled={saving || !draft}
              className="h-11 bg-violet-600 px-7 text-white hover:bg-violet-700"
            >
              <Check className="mr-2 h-4 w-4" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function OrderDetailsPageContent() {
  const [order, setOrder] = useState(null);
  const [orderId, setOrderId] = useState(5434);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleted, setDeleted] = useState(false);

  const [editorOpen, setEditorOpen] = useState(false);
  const [section, setSection] = useState("customer");
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const queryId = params.get("id");
    const queryCustomerId = params.get("customerId");

    const id = queryId ? Number(queryId) : 5434;

    setOrderId(id);

    async function loadOrder() {
      try {
        setLoading(true);

        const customerQuery = queryCustomerId
          ? `&customerId=${encodeURIComponent(queryCustomerId)}`
          : "";

        const response = await fetch(
          `/api/ecommerce/orders/details?id=${encodeURIComponent(id)}${customerQuery}`,
          { cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load order.");
        }

        setOrder(data.order);
        setError("");
      } catch (err) {
        setError(err.message || "Unable to load order.");
      } finally {
        setLoading(false);
      }
    }

    loadOrder();
  }, []);

  const openEditor = (selectedSection) => {
    if (!order) return;

    setSection(selectedSection);

    if (selectedSection === "customer") {
      const customer = order.customer || {};

      setDraft({
        ...customer,
        id: customer.id ?? "",
        name: customer.name ?? "",
        email: customer.email ?? "",
        phone: customer.phone ?? "",
        avatar: customer.avatar ?? "",
        orders: customer.orders ?? 0,
        alternatePhone: customer.alternatePhone ?? "",
        company: customer.company ?? "",
        customerAddress: customer.customerAddress ?? "",
        customerCity: customer.customerCity ?? "",
        customerCountry: customer.customerCountry ?? "",
        customerWebsite: customer.customerWebsite ?? "",
        customerNotes: customer.customerNotes ?? "",
      });
    }

    if (selectedSection === "shippingAddress") {
      const address = order.shippingAddress || {};

      setDraft({
        ...address,
        street: address.street ?? "",
        apartment: address.apartment ?? "",
        city: address.city ?? "",
        region: address.region ?? "",
        postalCode: address.postalCode ?? "",
        country: address.country ?? "",
        phone: address.phone ?? "",
        recipient: address.recipient ?? "",
        deliveryInstructions: address.deliveryInstructions ?? "",
      });
    }

    if (selectedSection === "billingAddress") {
      const address = order.billingAddress || {};

      setDraft({
        ...address,
        street: address.street ?? "",
        apartment: address.apartment ?? "",
        city: address.city ?? "",
        region: address.region ?? "",
        postalCode: address.postalCode ?? "",
        country: address.country ?? "",
        company: address.company ?? "",
        phone: address.phone ?? "",
        taxId: address.taxId ?? "",
        cardBrand: address.cardBrand ?? "",
        cardNumber: address.cardNumber ?? "",
        cardHolder: address.cardHolder ?? "",
        cardExpiry: address.cardExpiry ?? "",
        paymentReference: address.paymentReference ?? "",
        paymentStatus: address.paymentStatus ?? "",
      });
    }

    setEditorOpen(true);
  };

  const saveChanges = async () => {
    if (!draft) return;

    try {
      setSaving(true);

      const response = await fetch(
        "/api/ecommerce/orders/details",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: orderId,
            section,
            data: draft,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save changes.");
      }

      setOrder(data.order);
      setEditorOpen(false);
    } catch (err) {
      window.alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteOrder = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete order #${orderId}?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `/api/ecommerce/orders/details?id=${orderId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Unable to delete order.");
      }

      setDeleted(true);
    } catch (err) {
      window.alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
          <p className="text-sm text-gray-500">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  if (error || deleted || !order) {
    return (
      <Card className="mx-auto mt-10 max-w-xl border border-gray-200 shadow-sm">
        <CardContent className="flex flex-col items-center py-12 text-center">
          <Package className="mb-4 h-12 w-12 text-gray-300" />

          <h2 className="text-lg font-semibold text-gray-800">
            {deleted ? "Order Deleted" : "Order Not Found"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {deleted
              ? "This order has been deleted."
              : error || "The requested order could not be found."}
          </p>

          <Button
            variant="outline"
            className="mt-6"
            onClick={() =>
              window.location.assign("/apps/ecommerce/orders/list")
            }
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Orders
          </Button>
        </CardContent>
      </Card>
    );
  }

  const paymentType =
    order.payment === "Paid"
      ? "success"
      : order.payment === "Pending"
        ? "warning"
        : order.payment === "Failed"
          ? "danger"
          : "neutral";

  const statusType =
    order.status === "Delivered"
      ? "success"
      : order.status === "Cancelled"
        ? "danger"
        : "warning";

  const customer = order.customer || {};
  const billingAddress = order.billingAddress || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold text-gray-800">
              Order #{order.id}
            </h1>

            <StatusBadge type={statusType}>
              {order.status}
            </StatusBadge>

            <StatusBadge type={paymentType}>
              {order.payment}
            </StatusBadge>
          </div>

          <p className="text-sm text-gray-500">{order.date}</p>
        </div>

        <Button
          variant="outline"
          onClick={deleteOrder}
          className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Order
        </Button>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.96fr)]">
        <div className="min-w-0 space-y-5">
          <OrderDetailsContent order={order} />
          <ShippingActivity activity={order.activity || []} />
        </div>

        <div className="min-w-0 space-y-5">
          <SectionCard
            title="Customer Details"
            icon={UserRound}
            onEdit={() => openEditor("customer")}
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-11 w-11">
                <AvatarImage
                  src={customer.avatar || ""}
                  alt={customer.name || "Customer"}
                />
                <AvatarFallback>
                  {(customer.name || "Customer")
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800">
                  {customer.name || "—"}
                </p>
                <p className="text-sm text-gray-500">
                  Customer ID: #{customer.id ?? "—"}
                </p>
              </div>
            </div>

            <div className="my-4 flex items-center gap-3 rounded-lg bg-emerald-50/70 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100">
                <ShoppingCart className="h-4 w-4 text-emerald-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">
                {customer.orders ?? 0} Orders
              </span>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-800">
                Contact Info
              </h3>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => openEditor("customer")}
                className="h-7 px-2 text-xs text-violet-600"
              >
                Edit
              </Button>
            </div>

            <div className="mt-2 space-y-1.5 text-sm text-gray-500">
              <p className="break-all">
                Email: {customer.email || "—"}
              </p>
              <p>Mobile: {customer.phone || "—"}</p>
              {customer.company && <p>Company: {customer.company}</p>}
            </div>
          </SectionCard>

          <SectionCard
            title="Shipping Address"
            icon={Truck}
            onEdit={() => openEditor("shippingAddress")}
          >
            <AddressContent address={order.shippingAddress} />
          </SectionCard>

          <SectionCard
            title="Billing Address"
            icon={CreditCard}
            onEdit={() => openEditor("billingAddress")}
          >
            <AddressContent address={billingAddress} />

            <div className="mt-5 border-t pt-4">
              <p className="text-sm font-semibold text-gray-800">
                {billingAddress.cardBrand || "—"}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Card Number: {billingAddress.cardNumber || "—"}
              </p>
            </div>
          </SectionCard>
        </div>
      </div>

      <OrderEditor
        open={editorOpen}
        onOpenChange={setEditorOpen}
        section={section}
        draft={draft}
        setDraft={setDraft}
        onSave={saveChanges}
        saving={saving}
      />
    </div>
  );
}

export default function OrderDetailsPage() {
  return (
    <DashboardLayout>
      <OrderDetailsPageContent />
    </DashboardLayout>
  );
}
