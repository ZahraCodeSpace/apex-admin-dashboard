
"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Store,
  CreditCard,
  ShoppingCart,
  Truck,
  MapPin,
  Bell,
  LockKeyhole,
  Save,
  RotateCcw,
  LoaderCircle,
  CheckCircle2,
  ChevronDown,
  Info,
  Check,
  Pencil,
  Trash2,
  MoreVertical,
  Plus,
  X,
} from "lucide-react";

const SETTINGS_API = "/api/ecommerce/settings";

/* ---------------- DEFAULT SETTINGS ---------------- */

const DEFAULT_SETTINGS = {
  storeName: "",
  phone: "",
  contactEmail: "",
  senderEmail: "",
  legalBusinessName: "",
  country: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  postalCode: "",
  timezone: "",
  unitSystem: "",
  weightUnit: "",
  currency: "",
  orderPrefix: "",
  orderSuffix: "",
};

const DEFAULT_PAYMENT_SETTINGS = {
  paypalActive: false,
  paymentMethods: [],
  manualMethods: [],
};

const DEFAULT_CHECKOUT_SETTINGS = {
  customerContactMethod: "phone",
  fullName: "lastName",
  companyName: "none",
  addressLine2: "none",
  shippingPhone: "none",
};

const DEFAULT_LOCATION_SETTINGS = {
  locationName: "",
  fulfillOnline: true,
  country: "",
  address: "",
  apartment: "",
  phone: "",
  city: "",
  state: "",
  postalCode: "",
};

const DEFAULT_NOTIFICATION_SETTINGS = {
  customer: [
    {
      id: "customer-signup",
      label: "New customer sign up",
      email: true,
      app: false,
    },
    {
      id: "customer-password-reset",
      label: "Customer account password reset",
      email: false,
      app: true,
    },
    {
      id: "customer-invite",
      label: "Customer account invite",
      email: false,
      app: false,
    },
  ],
  orders: [
    {
      id: "order-purchase",
      label: "Order purchase",
      email: true,
      app: false,
    },
    {
      id: "order-cancelled",
      label: "Order cancelled",
      email: false,
      app: true,
    },
    {
      id: "order-refund",
      label: "Order refund request",
      email: false,
      app: false,
    },
    {
      id: "order-confirmation",
      label: "Order confirmation",
      email: false,
      app: true,
    },
    {
      id: "payment-error",
      label: "Payment error",
      email: false,
      app: true,
    },
  ],
  shipping: [
    {
      id: "shipping-picked-up",
      label: "Picked up",
      email: true,
      app: false,
    },
    {
      id: "shipping-update",
      label: "Shipping update",
      email: false,
      app: true,
    },
    {
      id: "shipping-delivered",
      label: "Delivered",
      email: false,
      app: false,
    },
  ],
};

const DEFAULT_SHIPPING_ZONES = [
  {
    id: "domestic",
    name: "Domestic",
    country: "United states of America",
    icon: "profile",
    rates: [
      {
        id: "domestic-weight",
        name: "Weight",
        condition: "5Kg-10Kg",
        price: "$9",
      },
      {
        id: "domestic-vat",
        name: "VAT",
        condition: "12%",
        price: "$25",
      },
      {
        id: "domestic-duty",
        name: "Duty",
        condition: "-",
        price: "-",
      },
    ],
  },
  {
    id: "international",
    name: "International",
    country: "United states of America",
    icon: "us",
    rates: [
      {
        id: "international-weight",
        name: "Weight",
        condition: "5Kg-10Kg",
        price: "$19",
      },
      {
        id: "international-vat",
        name: "VAT",
        condition: "12%",
        price: "$25",
      },
      {
        id: "international-duty",
        name: "Duty",
        condition: "Japan",
        price: "$49",
      },
    ],
  },
];

/* ---------------- NAVIGATION ---------------- */

const SETTINGS_MENU = [
  { id: "store", title: "Store Details", icon: Store },
  { id: "payments", title: "Payments", icon: CreditCard },
  { id: "checkout", title: "Checkout", icon: ShoppingCart },
  { id: "shipping", title: "Shipping & Delivery", icon: Truck },
  { id: "locations", title: "Locations", icon: MapPin },
  { id: "notifications", title: "Notifications", icon: Bell },
];

/* ---------------- OPTIONS ---------------- */

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Germany",
  "Canada",
  "Australia",
  "France",
  "Netherlands",
  "Italy",
  "Spain",
  "United Arab Emirates",
];

const TIMEZONES = [
  { value: "America/New_York", label: "(GMT-05:00) Eastern Time" },
  { value: "America/Chicago", label: "(GMT-06:00) Central Time" },
  { value: "America/Denver", label: "(GMT-07:00) Mountain Time" },
  { value: "America/Los_Angeles", label: "(GMT-08:00) Pacific Time" },
  { value: "Europe/London", label: "(GMT+00:00) London" },
  { value: "Europe/Berlin", label: "(GMT+01:00) Berlin" },
  { value: "Europe/Paris", label: "(GMT+01:00) Paris" },
  { value: "Asia/Dubai", label: "(GMT+04:00) Dubai" },
];

const CURRENCIES = [
  { value: "USD", label: "USD - US Dollar ($)" },
  { value: "EUR", label: "EUR - Euro (€)" },
  { value: "GBP", label: "GBP - British Pound (£)" },
  { value: "CAD", label: "CAD - Canadian Dollar ($)" },
  { value: "AUD", label: "AUD - Australian Dollar ($)" },
  { value: "AED", label: "AED - UAE Dirham" },
];

const PAYMENT_PROVIDERS = [
  "PayPal",
  "Stripe",
  "Authorize.Net",
  "Adyen",
];

const AVAILABLE_PAYMENT_METHODS = [
  "Credit and debit cards",
  "Apple Pay",
  "Google Pay",
];

const MANUAL_PAYMENT_OPTIONS = [
  "Bank Deposit",
  "Cash on Delivery",
  "Money Order",
];

/* ---------------- STYLES ---------------- */

const inputClassName =
  "h-[43px] w-full rounded-[4px] border-[#dbdade] bg-white px-3 text-[14px] text-[#5d596c] shadow-none placeholder:text-[#a5a3ae] focus-visible:border-[#7367f0] focus-visible:ring-2 focus-visible:ring-[#7367f0]/15";

const selectTriggerClassName =
  "h-[43px] w-full rounded-[4px] border-[#dbdade] bg-white px-3 text-[14px] text-[#5d596c] shadow-none focus:ring-2 focus:ring-[#7367f0]/15";

/* ---------------- HELPERS ---------------- */

function cloneZones(zones) {
  return zones.map((zone) => ({
    ...zone,
    rates: zone.rates.map((rate) => ({ ...rate })),
  }));
}

function cloneNotifications(notifications) {
  return {
    customer: notifications.customer.map((item) => ({ ...item })),
    orders: notifications.orders.map((item) => ({ ...item })),
    shipping: notifications.shipping.map((item) => ({ ...item })),
  };
}

/* ---------------- COMMON COMPONENTS ---------------- */

function SettingsField({ label, children, className = "" }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label className="mb-2 block text-[14px] font-medium text-[#5d596c]">
        {label}
      </label>
      {children}
    </div>
  );
}

function SettingsSelect({
  value,
  onChange,
  options,
  placeholder = "Select an option",
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={selectTriggerClassName}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent className="z-[200] max-h-[280px] rounded-[5px] border-[#ebe9f1] bg-white">
        {options.map((option) => {
          const item =
            typeof option === "string"
              ? { value: option, label: option }
              : option;

          return (
            <SelectItem
              key={item.value}
              value={item.value}
              className="min-h-[38px] cursor-pointer rounded-[3px] text-[14px]"
            >
              {item.label}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

function SettingsCard({ title, description, children, id }) {
  return (
    <Card
      id={id}
      className="scroll-mt-6 rounded-[5px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]"
    >
      <CardContent className="p-5 sm:p-6 lg:p-7">
        <div className="mb-5">
          <h2 className="text-[19px] font-semibold leading-tight text-[#5d596c]">
            {title}
          </h2>

          {description && (
            <p className="mt-1.5 text-[14px] leading-5 text-[#8a8697]">
              {description}
            </p>
          )}
        </div>

        {children}
      </CardContent>
    </Card>
  );
}

function FeedbackMessages({ error, success }) {
  return (
    <>
      {error && (
        <div
          role="alert"
          className="rounded-[5px] border border-[#f5caca] bg-[#fff5f5] px-4 py-3 text-[13px] text-[#ea5455]"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-[5px] border border-[#ccebd9] bg-[#effaf4] px-4 py-3 text-[13px] text-[#28a76a]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {success}
        </div>
      )}
    </>
  );
}

function PageActions({
  onDiscard,
  saving,
  submitLabel = "Save Changes",
}) {
  return (
    <div className="flex flex-col-reverse items-stretch justify-end gap-3 pt-1 sm:flex-row sm:items-center">
      <Button
        type="button"
        variant="outline"
        onClick={onDiscard}
        disabled={saving}
        className="h-[42px] rounded-[4px] border-[#dbdade] px-5 text-[14px] font-medium text-[#6f6b7d] shadow-none hover:bg-[#f5f4f8]"
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        Discard
      </Button>

      <Button
        type="submit"
        disabled={saving}
        className="h-[42px] rounded-[4px] bg-[#7367f0] px-5 text-[14px] font-medium text-white shadow-[0_2px_5px_rgba(115,103,240,0.25)] hover:bg-[#6257df]"
      >
        {saving ? (
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Save className="mr-2 h-4 w-4" />
        )}
        {saving ? "Saving..." : submitLabel}
      </Button>
    </div>
  );
}

function PaymentActionButton({
  children,
  onClick,
  className = "",
}) {
  return (
    <Button
      type="button"
      onClick={onClick}
      className={`h-[40px] rounded-[5px] bg-[#e9e6ff] px-4 text-[13px] font-medium text-[#7367f0] shadow-none hover:bg-[#dedaff] ${className}`}
    >
      {children}
    </Button>
  );
}

function RadioOption({ label, selected, onClick }) {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-pressed={selected}
      onClick={onClick}
      className="h-auto min-h-[27px] w-fit justify-start gap-2 rounded-[3px] px-0 py-0 text-left text-[14px] font-normal text-[#5d596c] shadow-none hover:bg-transparent hover:text-[#5d596c]"
    >
      <span
        className={`flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border ${
          selected ? "border-[#7367f0]" : "border-[#b8b7bd]"
        }`}
      >
        {selected && (
          <span className="h-[7px] w-[7px] rounded-full bg-[#7367f0]" />
        )}
      </span>

      <span>{label}</span>
    </Button>
  );
}

function RadioSetting({ label, value, onChange, options }) {
  return (
    <div className="space-y-1">
      <p className="text-[14px] font-medium leading-5 text-[#6f6b7d]">
        {label}
      </p>

      <div className="flex flex-col items-start gap-[3px]">
        {options.map((option) => (
          <RadioOption
            key={option.value}
            label={option.label}
            selected={value === option.value}
            onClick={() => onChange(option.value)}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------------- FLAGS / AVATARS ---------------- */

function DomesticAvatar() {
  return (
    <div className="h-[36px] w-[36px] shrink-0 overflow-hidden rounded-full border border-[#e5e5e5] bg-[#eee] shadow-sm">
      <img
        src="data:image/webp;base64,UklGRqQHAABXRUJQVlA4IJgHAACwKwCdASp4AHgAPjkWiEMiISEcOsWYIAOEoAxUiT1SyhrQ/qOM0OX3EUElVWtXtapjl5H3vw4p0PKr8a2406glr2etv1QynJLphcjjODHeRYUedQ6P6L7U2yJcX4JHHFqs74Hkihpl2mGwAdYeetbpGIqsPUIO2iXge65OPQYWg5e3+abObVX3RV/hi3jrjFk/lUf+MNYtyKl4n1xijE1ezaqlvScRshwVN0ohowQHBhJtCIXEfe91q06khl89Qw5FEmlGfU/vYAJotGgdxAo0AtsDuoG4rhlW0sYjVW4Tue0otD47//fiYUwmBh6odgpuTlJFkO/IEzIgh5tCCUxnShyBrMSGMoMXknSCzPXT4KteuzYs4LRcXISS8S+DgKCRTLpr3mfvihnqe035cqAcviAD8Jp8UDvr8KwJJ6QRKORq5Q+mTVvQGw9ZYKFXCj0JzxHx+uWicdjabSGVdCWoC8lBYjQAAP7++HupKj+FObm78YY78N98mPbEiZ77yRdJilQ1m6NcOkG1HrPeJauzSXoDqppqT8zhc/mWBUd20hToRqiyc/YPg1tgfCbYRBH9QpPhohf7fjb2a0mPmn0kgiYYuRAW2o56db/4nuC0FOJ74kZrfsVa8uhHMNpd4oQu3XVQx2uk4gLs1FHBYeCbwMBBiILPYYhutvMvLfh5RXLjlgXmb6vWxAzE8ZsQB3uELXfXNItyhv8WIluHiJNzsQ8nylLDlp0HtRzIkXo1wrPo8CEW+Bz0Ffn5UPpH8JHNRrTNgOBqPH1hFtLcz+dVsKDG5PyYL4vPG3pM0HJtEaBNngMJkDmQxuJJa043RITLNsa2YYgKoBcrHktp4liChm6T4tcfr8/1MWz6dH4C+ZGGpD0stB+MIOxabYD3A6UcqQwOjBflz8qRoPjl4brfZNZHBS+qW6+6AvaTeq28E6y/XLoe8N7GCbVO1RgZ/adXU/7t8f9jyVfm8XOCS5mZJ9qp4on72RxI7HuyWquloywvQkVsobqo/Y+4meXz3cwiR/F/qxKMdWETdVh71O1juq8rYqaUCpFJFI3WoY9mJBUUe7Ky4bfX/thmttDSoa3UwxT083JKn0bmGH+yqxC2fuuAiRg/LIdWMpV/Nf/mT9yFKvBQ0StxXzLRWQImCgkmHsRVCvi5QIhyavnj01J7T2SMsXIve8OgB4dZD3PDohc8rDculAIYxEo1pV7pdbeoVl9TVSs26Ws8kfOZd89dz3TgEgQJ89XFhxxX5Y/rg/pHuaKE9bM0SUXJm7mZv1Z18+xaVNMD3BQ+5q+4myhogNRSDBYJjThm0hj/SYcDu9MzeTx81XK1SnK2aPIisRf+xztnxLQq84sOKVga+vEiFpLFQ5LutR+u75ONsFeIEg+0cmG/1gVkV91hCwfsLxpMUW5AZQBW92mqZAeYDXUohdPEQcruAhFo/tDpQOx1qKT3PLFRBHHs/PcAjEbKdcL/AZMjz7WpEoghhSuivMGGEKnoc+PGboCOw62enTWDEMfAjW42caBwtiuXurqv6x6oAFwOKXFBbqcz4RAqrLcgbmtgNifMmLgiffP9n4IHNiGmDglPnyeizmXYJfLgGRE/I+p96ut7mDFUV2INoRSI+4OfYR18B61jGbB/hLeREKnPV/gP9EikI17M40cHytqh4nWe5cV099sNvmfDeXuOvrVENtOd5bxDk2MHXCvYiojVrcwg4qQUG/Bnuvn9sRj8WoPd4oRjvBjX+Nqb41nTIGYUe29Ek9pBp4nIQo9fRF/CzEoOmcdKoGrO7KohTmUaQsO/7f1D1cDprR/059CXY4HDXSlSjGcHDpsAxxYxoDxS95iWDFdsfMFTxjgCTKu58TjfyM1j1Y+q+XTLSdjuEiY6dZuwPTFB0uCWsptDdARy0UxaHS3kKphq0t+hPJOy0jqFxxT/62EiOpD+unMXBBdgXxalzpfEA81OVZ+/iuNU6on+LuxsiW0gmNPesF7Cddbna2idgz5BNy77O9aHW8/wCwErM1jWiAj1+OvkcfcMXe7lF8dzlK2Kx38c+rH9Wo1olH567rZ7V0yi/fMU21kTTzhiU6d7tTRnujeUFfAJGa1kL8sYjFSo8wyQdiTGQngewomyU8hWaCQ7NFaSOrD2H1BWNwKoEnHUc0jRgdbZNjF7k9q7eZ+/7GksEQeG76zlKAm118ri935i9PH8gSqSXnLVpaPKpcOQSQrsn4a9UNT+Tt+/aoo6hI2dOY3ot0jP9WX+5eapENLgNyeA3iksJ/1p1Xt5otZzWdck4InbwuplX9T0AHHUpsFNX/q6DIEVjPBcH3RFNHqXZCE2YePprRfFmc+vNOd1FwhBtrvT2UktX5TEXpsTliEUk/e+uZ6stKuDfPKFbNEJ4hpO4sA7G8h6QyYrft4umpF//LCBoUjFnVOVL00lURM5TuZfhRRPpmnj0YpJ8nI3lSvvm6SsvicIHnfcGBPn2HqUodTGsxO4JAA7pY++6tA4CyREdB5ADDm8tfPOtv6z3GMlPY0cb4PZeQEpo4w8yLIkMg2Ki7VApHtnH+jygKYBsKopyZ5Jvo0GxLOLyABA6HA6PWIwGOjjAAA="
        alt="Domestic profile"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function UnitedStatesFlag() {
  return (
    <div className="h-[36px] w-[36px] shrink-0 overflow-hidden rounded-full border border-[#e5e5e5] bg-white shadow-sm">
      <svg
        viewBox="0 0 36 24"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="United States flag"
        role="img"
      >
        <rect width="36" height="24" fill="#ffffff" />

        {Array.from({ length: 7 }, (_, index) => (
          <rect
            key={index}
            x="0"
            y={index * (24 / 13) * 2}
            width="36"
            height={24 / 13}
            fill="#b22234"
          />
        ))}

        <rect x="0" y="0" width="15" height="13" fill="#3c3b6e" />

        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 6 }, (_, column) => (
            <circle
              key={`${row}-${column}`}
              cx={1.5 + column * 2.4}
              cy={1.5 + row * 2.25}
              r="0.48"
              fill="#ffffff"
            />
          ))
        )}
      </svg>
    </div>
  );
}

/* ---------------- STORE DETAILS ---------------- */

function StoreDetailsSection({
  settings,
  updateField,
  loading,
  saving,
  error,
  success,
  onSubmit,
  onDiscard,
}) {
  if (loading) {
    return (
      <Card className="rounded-[5px] border border-[#ebe9f1] bg-white">
        <CardContent className="flex min-h-[260px] items-center justify-center gap-3 text-[14px] text-[#8a8697]">
          <LoaderCircle className="h-5 w-5 animate-spin text-[#7367f0]" />
          Loading store settings...
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={onSubmit} className="min-w-0 space-y-4">
      <SettingsCard title="Profile" id="store-details">
        <div className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">
          <SettingsField label="Store name">
            <Input
              value={settings.storeName}
              onChange={(event) =>
                updateField("storeName", event.target.value)
              }
              placeholder="Enter your store name"
              className={inputClassName}
            />
          </SettingsField>

          <SettingsField label="Phone">
            <Input
              type="tel"
              value={settings.phone}
              onChange={(event) =>
                updateField("phone", event.target.value)
              }
              placeholder="Enter your phone number"
              className={inputClassName}
            />
          </SettingsField>

          <SettingsField label="Store contact email">
            <Input
              type="email"
              value={settings.contactEmail}
              onChange={(event) =>
                updateField("contactEmail", event.target.value)
              }
              placeholder="Enter your contact email"
              className={inputClassName}
            />
          </SettingsField>

          <SettingsField label="Sender email">
            <Input
              type="email"
              value={settings.senderEmail}
              onChange={(event) =>
                updateField("senderEmail", event.target.value)
              }
              placeholder="Enter your sender email"
              className={inputClassName}
            />
          </SettingsField>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-[4px] border border-[#ffe2bf] bg-[#fff4e8] px-4 py-3.5">
          <LockKeyhole className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#ff9f43]" />

          <p className="text-[13px] leading-5 text-[#ff9f43]">
            Confirm that you have access to your sender email settings.
          </p>
        </div>
      </SettingsCard>

      <SettingsCard title="Billing Information" id="billing">
        <div className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">
          <SettingsField label="Legal business name">
            <Input
              value={settings.legalBusinessName}
              onChange={(event) =>
                updateField("legalBusinessName", event.target.value)
              }
              placeholder="Enter your legal business name"
              className={inputClassName}
            />
          </SettingsField>

          <SettingsField label="Country/Region">
            <SettingsSelect
              value={settings.country}
              onChange={(value) => updateField("country", value)}
              options={COUNTRIES}
              placeholder="Select country or region"
            />
          </SettingsField>

          <SettingsField label="Address">
            <Input
              value={settings.address}
              onChange={(event) =>
                updateField("address", event.target.value)
              }
              placeholder="Enter your street address"
              className={inputClassName}
            />
          </SettingsField>

          <SettingsField label="Apartment, suite, etc.">
            <Input
              value={settings.apartment}
              onChange={(event) =>
                updateField("apartment", event.target.value)
              }
              placeholder="Enter apartment, suite, etc. (optional)"
              className={inputClassName}
            />
          </SettingsField>

          <SettingsField label="City">
            <Input
              value={settings.city}
              onChange={(event) =>
                updateField("city", event.target.value)
              }
              placeholder="Enter your city"
              className={inputClassName}
            />
          </SettingsField>

          <div className="grid grid-cols-2 gap-3">
            <SettingsField label="State">
              <Input
                value={settings.state}
                onChange={(event) =>
                  updateField("state", event.target.value)
                }
                placeholder="Enter state"
                className={inputClassName}
              />
            </SettingsField>

            <SettingsField label="PIN Code">
              <Input
                value={settings.postalCode}
                onChange={(event) =>
                  updateField("postalCode", event.target.value)
                }
                placeholder="Enter postal code"
                className={inputClassName}
              />
            </SettingsField>
          </div>
        </div>
      </SettingsCard>

      <SettingsCard
        title="Time zone and units of measurement"
        description="Used to calculate product prices, shipping weights, and order times."
        id="time-zone"
      >
        <div className="space-y-4">
          <SettingsField label="Timezone">
            <SettingsSelect
              value={settings.timezone}
              onChange={(value) => updateField("timezone", value)}
              options={TIMEZONES}
              placeholder="Select timezone"
            />
          </SettingsField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SettingsField label="Unit system">
              <SettingsSelect
                value={settings.unitSystem}
                onChange={(value) => updateField("unitSystem", value)}
                options={[
                  { value: "metric", label: "Metric system" },
                  { value: "imperial", label: "Imperial system" },
                ]}
                placeholder="Select unit system"
              />
            </SettingsField>

            <SettingsField label="Default weight unit">
              <SettingsSelect
                value={settings.weightUnit}
                onChange={(value) => updateField("weightUnit", value)}
                options={[
                  { value: "kg", label: "Kilograms (kg)" },
                  { value: "g", label: "Grams (g)" },
                  { value: "lb", label: "Pounds (lb)" },
                  { value: "oz", label: "Ounces (oz)" },
                ]}
                placeholder="Select weight unit"
              />
            </SettingsField>
          </div>
        </div>
      </SettingsCard>

      <SettingsCard
        title="Store currency"
        description="The currency your products are sold in."
        id="currency"
      >
        <SettingsField label="Store currency">
          <SettingsSelect
            value={settings.currency}
            onChange={(value) => updateField("currency", value)}
            options={CURRENCIES}
            placeholder="Select store currency"
          />
        </SettingsField>
      </SettingsCard>

      <SettingsCard
        title="Order ID format"
        description="Shown on the Orders page, customer pages, and customer order notifications to identify orders."
        id="order-format"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SettingsField label="Prefix">
            <Input
              value={settings.orderPrefix}
              onChange={(event) =>
                updateField("orderPrefix", event.target.value)
              }
              placeholder="Enter order prefix"
              className={inputClassName}
            />
          </SettingsField>

          <SettingsField label="Suffix">
            <Input
              value={settings.orderSuffix}
              onChange={(event) =>
                updateField("orderSuffix", event.target.value)
              }
              placeholder="Enter order suffix"
              className={inputClassName}
            />
          </SettingsField>
        </div>

        <p className="mt-3 text-[13px] text-[#8a8697]">
          Your order ID will appear as{" "}
          <span className="font-medium text-[#6f6b7d]">
            {settings.orderPrefix}1001{settings.orderSuffix}
          </span>
          ,{" "}
          <span className="font-medium text-[#6f6b7d]">
            {settings.orderPrefix}1002{settings.orderSuffix}
          </span>
          ,{" "}
          <span className="font-medium text-[#6f6b7d]">
            {settings.orderPrefix}1003{settings.orderSuffix}
          </span>
          ...
        </p>
      </SettingsCard>

      <FeedbackMessages error={error} success={success} />

      <PageActions onDiscard={onDiscard} saving={saving} />
    </form>
  );
}

/* ---------------- PAYMENTS ---------------- */

function PaymentsSection({
  paymentSettings,
  updatePaymentField,
  togglePaymentMethod,
  addManualMethod,
  removeManualMethod,
  providerPickerOpen,
  setProviderPickerOpen,
  paymentMethodsOpen,
  setPaymentMethodsOpen,
  manualMenuOpen,
  setManualMenuOpen,
  selectedProvider,
  setSelectedProvider,
  saving,
  error,
  success,
  onSubmit,
  onDiscard,
}) {
  return (
    <form onSubmit={onSubmit} className="min-w-0 space-y-5">
      <SettingsCard title="Payment providers">
        <p className="mb-4 text-[14px] leading-5 text-[#8a8697]">
          Providers that enable you to accept payment methods at a rate set
          by the third-party. An additional fee will apply to new orders
          once you select a plan.
        </p>

        <PaymentActionButton
          onClick={() =>
            setProviderPickerOpen((previous) => !previous)
          }
        >
          Choose A Provider
        </PaymentActionButton>

        {providerPickerOpen && (
          <div className="mt-4 rounded-[5px] border border-[#ebe9f1] bg-[#fafafa] p-4">
            <p className="mb-3 text-[14px] font-medium text-[#5d596c]">
              Select a payment provider
            </p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {PAYMENT_PROVIDERS.map((provider) => (
                <Button
                  key={provider}
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSelectedProvider(provider);
                    setProviderPickerOpen(false);
                  }}
                  className="h-[42px] justify-between rounded-[4px] border-[#dbdade] bg-white px-3 text-[13px] text-[#5d596c] hover:border-[#7367f0] hover:bg-[#f8f7ff]"
                >
                  {provider}
                  {selectedProvider === provider && (
                    <Check className="h-4 w-4 text-[#7367f0]" />
                  )}
                </Button>
              ))}
            </div>
          </div>
        )}

        {selectedProvider && (
          <p className="mt-3 text-[13px] text-[#8a8697]">
            Selected provider:{" "}
            <span className="font-medium text-[#7367f0]">
              {selectedProvider}
            </span>
          </p>
        )}
      </SettingsCard>

      <SettingsCard
        title="Supported payment methods"
        description="Payment methods that are available with one of Vuexy's approved payment providers."
      >
        <p className="mb-4 text-[13px] font-medium text-[#5d596c]">
          Default
        </p>

        <div className="rounded-[5px] bg-[#f3f3f3] p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex h-[38px] w-[48px] items-center justify-center rounded-[5px] bg-white shadow-[0_1px_5px_rgba(0,0,0,0.08)]">
              <span className="relative flex items-center font-bold leading-none">
                <span className="text-[25px] italic text-[#003087]">
                  P
                </span>
                <span className="-ml-[9px] text-[25px] italic text-[#009cde]">
                  P
                </span>
              </span>
            </div>

            <Button
              type="button"
              variant="ghost"
              onClick={() =>
                updatePaymentField(
                  "paypalActive",
                  !paymentSettings.paypalActive
                )
              }
              className="h-auto justify-start p-0 text-[13px] font-medium text-[#7367f0] hover:bg-transparent hover:text-[#6257df] sm:justify-end"
            >
              {paymentSettings.paypalActive
                ? "Deactivate PayPal"
                : "Activate PayPal"}
            </Button>
          </div>

          <div className="my-5 border-t border-[#dedede]" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <p className="mb-1.5 text-[12px] text-[#8a8697]">
                Provider
              </p>
              <p className="text-[13px] font-medium text-[#5d596c]">
                Paypal
              </p>
            </div>

            <div>
              <p className="mb-1.5 text-[12px] text-[#8a8697]">
                Status
              </p>
              <span
                className={`inline-flex rounded-[3px] px-2 py-1 text-[11px] font-medium ${
                  paymentSettings.paypalActive
                    ? "bg-[#e6f7ed] text-[#28a76a]"
                    : "bg-[#fff0e1] text-[#ff9f43]"
                }`}
              >
                {paymentSettings.paypalActive ? "Active" : "Inactive"}
              </span>
            </div>

            <div>
              <p className="mb-1.5 text-[12px] text-[#8a8697]">
                Transaction Fee
              </p>
              <p className="text-[13px] font-medium text-[#5d596c]">
                2.99%
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <PaymentActionButton
            onClick={() =>
              setPaymentMethodsOpen((previous) => !previous)
            }
          >
            Add Payment Methods
          </PaymentActionButton>
        </div>

        {paymentMethodsOpen && (
          <div className="mt-4 rounded-[5px] border border-[#ebe9f1] bg-[#fafafa] p-4">
            <p className="mb-3 text-[13px] font-medium text-[#5d596c]">
              Available payment methods
            </p>

            <div className="space-y-2">
              {AVAILABLE_PAYMENT_METHODS.map((method) => {
                const isSelected =
                  paymentSettings.paymentMethods.includes(method);

                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => togglePaymentMethod(method)}
                    className="flex min-h-[42px] w-full items-center justify-between rounded-[4px] border border-[#ebe9f1] bg-white px-3 text-left text-[13px] text-[#5d596c] transition-colors hover:border-[#7367f0]"
                  >
                    <span>{method}</span>
                    {isSelected ? (
                      <span className="flex items-center gap-1 text-[#28a76a]">
                        <Check className="h-4 w-4" />
                        Added
                      </span>
                    ) : (
                      <span className="text-[#7367f0]">Add</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {paymentSettings.paymentMethods.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {paymentSettings.paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-[4px] bg-[#f3f2ff] px-3 py-2 text-[12px] text-[#7367f0]"
              >
                {method}
              </span>
            ))}
          </div>
        )}
      </SettingsCard>

      <SettingsCard title="Manual payment methods">
        <p className="mb-4 text-[14px] leading-5 text-[#8a8697]">
          Payments that are made outside your online store. When a
          customer selects a manual payment method such as cash on
          delivery, you'll need to approve their order before it can be
          fulfilled.
        </p>

        <div className="relative inline-flex">
          <PaymentActionButton
            onClick={() =>
              setManualMenuOpen((previous) => !previous)
            }
            className="rounded-r-none"
          >
            Add Manual Payment Method
          </PaymentActionButton>

          <Button
            type="button"
            onClick={() =>
              setManualMenuOpen((previous) => !previous)
            }
            className="h-[40px] rounded-l-none rounded-r-[5px] border-l border-[#d8d2ff] bg-[#e9e6ff] px-2 text-[#7367f0] shadow-none hover:bg-[#dedaff]"
          >
            <ChevronDown className="h-4 w-4" />
          </Button>

          {manualMenuOpen && (
            <div className="absolute left-0 top-[46px] z-30 min-w-[230px] rounded-[5px] border border-[#ebe9f1] bg-white p-1.5 shadow-[0_5px_20px_rgba(47,43,61,0.12)]">
              {MANUAL_PAYMENT_OPTIONS.map((method) => {
                const alreadyAdded =
                  paymentSettings.manualMethods.includes(method);

                return (
                  <button
                    key={method}
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => addManualMethod(method)}
                    className="flex min-h-[38px] w-full items-center justify-between rounded-[3px] px-3 text-left text-[13px] text-[#5d596c] hover:bg-[#f5f4f8] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {method}
                    {alreadyAdded && (
                      <Check className="h-4 w-4 text-[#28a76a]" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {paymentSettings.manualMethods.length > 0 && (
          <div className="mt-4 space-y-2">
            {paymentSettings.manualMethods.map((method) => (
              <div
                key={method}
                className="flex min-h-[44px] items-center justify-between rounded-[5px] border border-[#ebe9f1] bg-[#fafafa] px-3"
              >
                <span className="text-[13px] text-[#5d596c]">
                  {method}
                </span>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => removeManualMethod(method)}
                  className="h-8 px-2 text-[12px] text-[#ea5455] hover:bg-[#fff1f1] hover:text-[#ea5455]"
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        )}
      </SettingsCard>

      <FeedbackMessages error={error} success={success} />

      <PageActions onDiscard={onDiscard} saving={saving} />
    </form>
  );
}

/* ---------------- CHECKOUT ---------------- */

function CheckoutSection({
  checkoutSettings,
  updateCheckoutField,
  saving,
  error,
  success,
  onSubmit,
  onDiscard,
}) {
  return (
    <form onSubmit={onSubmit} className="min-w-0 space-y-5">
      <SettingsCard
        title="Customer contact method"
        description="Select what contact method customers use to check out."
        id="customer-contact-method"
      >
        <div className="space-y-1">
          <RadioOption
            label="Phone number"
            selected={
              checkoutSettings.customerContactMethod === "phone"
            }
            onClick={() =>
              updateCheckoutField("customerContactMethod", "phone")
            }
          />

          <RadioOption
            label="Email"
            selected={
              checkoutSettings.customerContactMethod === "email"
            }
            onClick={() =>
              updateCheckoutField("customerContactMethod", "email")
            }
          />
        </div>

        <div className="mt-5 flex min-h-[43px] items-center gap-3 rounded-[4px] border border-[#b8e9ed] bg-[#d8f4f5] px-3 py-2.5">
          <span className="flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-[4px] bg-[#22b8c5] text-white">
            <Info className="h-[15px] w-[15px]" />
          </span>

          <p className="text-[14px] font-medium leading-5 text-[#20a9b8]">
            To send SMS updates, you need to install an SMS App.
          </p>
        </div>
      </SettingsCard>

      <SettingsCard
        title="Customer information"
        id="customer-information"
      >
        <div className="space-y-5">
          <RadioSetting
            label="Full name"
            value={checkoutSettings.fullName}
            onChange={(value) => updateCheckoutField("fullName", value)}
            options={[
              {
                value: "lastName",
                label: "Only require last name",
              },
              {
                value: "firstAndLastName",
                label: "Require first and last name",
              },
            ]}
          />

          <RadioSetting
            label="Company name"
            value={checkoutSettings.companyName}
            onChange={(value) =>
              updateCheckoutField("companyName", value)
            }
            options={[
              { value: "none", label: "Don't include" },
              { value: "optional", label: "Optional" },
              { value: "required", label: "Required" },
            ]}
          />

          <RadioSetting
            label="Address line 2 (apartment, unit, etc.)"
            value={checkoutSettings.addressLine2}
            onChange={(value) =>
              updateCheckoutField("addressLine2", value)
            }
            options={[
              { value: "none", label: "Don't include" },
              { value: "optional", label: "Optional" },
              { value: "required", label: "Required" },
            ]}
          />

          <RadioSetting
            label="Shipping address phone number"
            value={checkoutSettings.shippingPhone}
            onChange={(value) =>
              updateCheckoutField("shippingPhone", value)
            }
            options={[
              { value: "none", label: "Don't include" },
              { value: "optional", label: "Optional" },
              { value: "required", label: "Required" },
            ]}
          />
        </div>
      </SettingsCard>

      <FeedbackMessages error={error} success={success} />

      <PageActions onDiscard={onDiscard} saving={saving} />
    </form>
  );
}

/* ---------------- SHIPPING EDITOR MODAL ---------------- */

function ShippingEditorModal({
  modal,
  form,
  setForm,
  onClose,
  onSave,
}) {
  if (!modal) return null;

  const isZone = modal.type === "zone";

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-[500px] rounded-[7px] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.2)]">
        <div className="flex items-center justify-between border-b border-[#ebe9f1] px-5 py-4">
          <h3 className="text-[18px] font-semibold text-[#5d596c]">
            {isZone
              ? modal.mode === "edit"
                ? "Edit shipping zone"
                : "Create shipping zone"
              : modal.mode === "edit"
                ? "Edit shipping rate"
                : "Add shipping rate"}
          </h3>

          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="h-8 w-8 rounded-full p-0 text-[#8a8697] hover:bg-[#f5f4f8]"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-4 p-5">
          {isZone ? (
            <>
              <SettingsField label="Zone name">
                <Input
                  value={form.name}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Enter zone name"
                  className={inputClassName}
                />
              </SettingsField>

              <SettingsField label="Country or region">
                <Input
                  value={form.country}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      country: event.target.value,
                    }))
                  }
                  placeholder="Enter country or region"
                  className={inputClassName}
                />
              </SettingsField>
            </>
          ) : (
            <>
              <SettingsField label="Rate name">
                <Input
                  value={form.name}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Enter rate name"
                  className={inputClassName}
                />
              </SettingsField>

              <SettingsField label="Condition">
                <Input
                  value={form.condition}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      condition: event.target.value,
                    }))
                  }
                  placeholder="Enter condition"
                  className={inputClassName}
                />
              </SettingsField>

              <SettingsField label="Price">
                <Input
                  value={form.price}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      price: event.target.value,
                    }))
                  }
                  placeholder="Enter price"
                  className={inputClassName}
                />
              </SettingsField>
            </>
          )}
        </div>

        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#ebe9f1] px-5 py-4 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-[40px] rounded-[4px] border-[#dbdade] px-5 text-[13px] text-[#6f6b7d] shadow-none"
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={onSave}
            disabled={
              !form.name.trim() ||
              (!isZone && !form.price.trim())
            }
            className="h-[40px] rounded-[4px] bg-[#7367f0] px-5 text-[13px] text-white shadow-none hover:bg-[#6257df]"
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SHIPPING ZONE ---------------- */

function ShippingZone({
  zone,
  openRateMenu,
  setOpenRateMenu,
  onEditZone,
  onDeleteZone,
  onAddRate,
  onEditRate,
  onDeleteRate,
}) {
  return (
    <div className="mt-8 first:mt-0">
      <div className="mb-4 flex items-center gap-3">
        {zone.icon === "profile" ? (
          <DomesticAvatar />
        ) : (
          <UnitedStatesFlag />
        )}

        <div className="min-w-0">
          <p className="text-[14px] font-medium leading-5 text-[#5d596c]">
            {zone.name}
          </p>

          <p className="mt-0.5 text-[13px] leading-4 text-[#8a8697]">
            {zone.country}
          </p>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onEditZone(zone)}
            className="h-9 w-9 rounded-[4px] p-0 text-[#8a8697] hover:bg-[#f5f4f8] hover:text-[#7367f0]"
            aria-label={`Edit ${zone.name}`}
          >
            <Pencil className="h-[16px] w-[16px]" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={() => onDeleteZone(zone.id)}
            className="h-9 w-9 rounded-[4px] p-0 text-[#8a8697] hover:bg-[#fff1f1] hover:text-[#ea5455]"
            aria-label={`Delete ${zone.name}`}
          >
            <Trash2 className="h-[16px] w-[16px]" />
          </Button>
        </div>
      </div>

      <div className="rounded-[5px] border border-[#dbdade] bg-white">
        <div className="overflow-x-auto rounded-[5px]">
          <div className="min-w-[590px]">
            <div className="grid grid-cols-[1.15fr_1fr_.65fr_64px] items-center border-b border-[#dbdade] px-5 py-4 text-[12px] font-medium uppercase tracking-[0.2px] text-[#5d596c]">
              <span>Rate name</span>
              <span>Condition</span>
              <span>Price</span>
              <span className="text-center">Actions</span>
            </div>

            {zone.rates.map((rate) => {
              const menuKey = `${zone.id}:${rate.id}`;

              return (
                <div
                  key={rate.id}
                  className="grid min-h-[52px] grid-cols-[1.15fr_1fr_.65fr_64px] items-center border-b border-[#e5e5e5] px-5 text-[14px] text-[#6f6b7d] last:border-b-0"
                >
                  <span className="pr-3">{rate.name}</span>
                  <span className="pr-3">
                    {rate.condition || "-"}
                  </span>
                  <span>{rate.price || "-"}</span>

                  <div className="flex justify-center">
                    <DropdownMenu
                      open={openRateMenu === menuKey}
                      onOpenChange={(open) =>
                        setOpenRateMenu(open ? menuKey : null)
                      }
                    >
                      <DropdownMenuTrigger
                        type="button"
                        aria-label={`Actions for ${rate.name}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] text-[#6f6b7d] transition-colors hover:bg-[#f5f4f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7367f0]/25"
                      >
                        <MoreVertical className="h-[17px] w-[17px]" />
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        side="bottom"
                        sideOffset={5}
                        className="z-[500] min-w-[145px] rounded-[5px] border border-[#ebe9f1] bg-white p-1 shadow-[0_5px_20px_rgba(47,43,61,0.14)]"
                      >
                        <DropdownMenuItem
                          onSelect={() => {
                            setOpenRateMenu(null);
                            onEditRate(zone.id, rate);
                          }}
                          className="flex h-9 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[13px] text-[#5d596c] focus:bg-[#f5f4f8] focus:text-[#5d596c]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onSelect={() => {
                            setOpenRateMenu(null);
                            onDeleteRate(zone.id, rate.id);
                          }}
                          className="flex h-9 cursor-pointer items-center gap-2 rounded-[3px] px-3 text-[13px] text-[#ea5455] focus:bg-[#fff1f1] focus:text-[#ea5455]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })}

            {zone.rates.length === 0 && (
              <div className="flex min-h-[78px] items-center justify-center text-[14px] text-[#a5a3ae]">
                No shipping rates added yet.
              </div>
            )}
          </div>
        </div>
      </div>

      <Button
        type="button"
        onClick={() => onAddRate(zone.id)}
        className="mt-3 h-[34px] rounded-[3px] bg-[#e9e6ff] px-3 text-[12px] font-medium text-[#7367f0] shadow-none hover:bg-[#dedaff]"
      >
        <Plus className="mr-1 h-3.5 w-3.5" />
        Add Rate
      </Button>
    </div>
  );
}

/* ---------------- SHIPPING SECTION ---------------- */

function ShippingSection({
  zones,
  openRateMenu,
  setOpenRateMenu,
  modal,
  form,
  setForm,
  onCreateZone,
  onEditZone,
  onDeleteZone,
  onAddRate,
  onEditRate,
  onDeleteRate,
  onCloseModal,
  onSaveModal,
  saving,
  error,
  success,
  onSubmit,
  onDiscard,
}) {
  return (
    <form onSubmit={onSubmit} className="min-w-0 space-y-4">
      <Card className="rounded-[6px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.07)]">
        <CardContent className="p-6 sm:p-7 lg:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-[20px] font-semibold leading-tight text-[#5d596c]">
                Shipping zones
              </h2>

              <p className="mt-1.5 text-[14px] leading-5 text-[#8a8697]">
                Choose where you ship and how much you charge for
                shipping at checkout.
              </p>
            </div>

            <Button
              type="button"
              variant="ghost"
              onClick={onCreateZone}
              className="h-9 shrink-0 justify-start px-0 text-[13px] font-medium text-[#7367f0] hover:bg-transparent hover:text-[#6257df] sm:justify-end"
            >
              Create zone
            </Button>
          </div>

          <div className="mt-6 space-y-8">
            {zones.map((zone) => (
              <ShippingZone
                key={zone.id}
                zone={zone}
                openRateMenu={openRateMenu}
                setOpenRateMenu={setOpenRateMenu}
                onEditZone={onEditZone}
                onDeleteZone={onDeleteZone}
                onAddRate={onAddRate}
                onEditRate={onEditRate}
                onDeleteRate={onDeleteRate}
              />
            ))}
          </div>

          {zones.length === 0 && (
            <div className="mt-6 flex min-h-[150px] flex-col items-center justify-center rounded-[5px] border border-dashed border-[#dbdade] text-center">
              <MapPin className="mb-2 h-6 w-6 text-[#a5a3ae]" />

              <p className="text-[14px] font-medium text-[#6f6b7d]">
                No shipping zones yet
              </p>

              <p className="mt-1 text-[13px] text-[#a5a3ae]">
                Create a zone to start adding shipping rates.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <FeedbackMessages error={error} success={success} />

      <PageActions onDiscard={onDiscard} saving={saving} />

      <ShippingEditorModal
        modal={modal}
        form={form}
        setForm={setForm}
        onClose={onCloseModal}
        onSave={onSaveModal}
      />
    </form>
  );
}

/* ---------------- LOCATIONS ---------------- */

function LocationsSection({
  locationSettings,
  updateLocationField,
  saving,
  error,
  success,
  onSubmit,
  onDiscard,
}) {
  return (
    <form onSubmit={onSubmit} className="min-w-0 space-y-5">
      {/* Location name */}
      <SettingsCard title="Location Name" id="location-name">
        <SettingsField label="Location Name">
          <Input
            value={locationSettings.locationName}
            onChange={(event) =>
              updateLocationField("locationName", event.target.value)
            }
            placeholder="Enter location name"
            className={inputClassName}
          />
        </SettingsField>

        <div className="mt-5 flex items-center gap-3">
          <Checkbox
            id="fulfill-online-orders"
            checked={locationSettings.fulfillOnline}
            disabled
            className="h-[18px] w-[18px] rounded-[4px] border-[#dbdade] data-[state=checked]:border-[#7367f0] data-[state=checked]:bg-[#7367f0]"
          />

          <label
            htmlFor="fulfill-online-orders"
            className="cursor-not-allowed text-[14px] text-[#5d596c]"
          >
            Fulfill online orders from this location
          </label>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-[4px] border border-[#b8e9ed] bg-[#d8f4f5] px-4 py-3.5">
          <span className="mt-0.5 flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[4px] bg-[#22b8c5] text-white">
            <Info className="h-[17px] w-[17px]" />
          </span>

          <p className="text-[14px] leading-6 text-[#20a9b8]">
            This is your default location. To change whether you fulfill
            online orders from this location, select another default
            location first.
          </p>
        </div>
      </SettingsCard>

      {/* Address */}
      <SettingsCard title="Address" id="location-address">
        <div className="space-y-5">
          <SettingsField label="Country/Region">
            <SettingsSelect
              value={locationSettings.country}
              onChange={(value) =>
                updateLocationField("country", value)
              }
              options={COUNTRIES}
              placeholder="Select country or region"
            />
          </SettingsField>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <SettingsField label="Address">
              <Input
                value={locationSettings.address}
                onChange={(event) =>
                  updateLocationField("address", event.target.value)
                }
                placeholder="Enter street address"
                className={inputClassName}
              />
            </SettingsField>

            <SettingsField label="Apartment, suite, etc.">
              <Input
                value={locationSettings.apartment}
                onChange={(event) =>
                  updateLocationField("apartment", event.target.value)
                }
                placeholder="Enter apartment or suite"
                className={inputClassName}
              />
            </SettingsField>

            <SettingsField label="Phone">
              <Input
                type="tel"
                value={locationSettings.phone}
                onChange={(event) =>
                  updateLocationField("phone", event.target.value)
                }
                placeholder="Enter phone number"
                className={inputClassName}
              />
            </SettingsField>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <SettingsField label="City">
              <Input
                value={locationSettings.city}
                onChange={(event) =>
                  updateLocationField("city", event.target.value)
                }
                placeholder="Enter city"
                className={inputClassName}
              />
            </SettingsField>

            <SettingsField label="State">
              <Input
                value={locationSettings.state}
                onChange={(event) =>
                  updateLocationField("state", event.target.value)
                }
                placeholder="Enter state"
                className={inputClassName}
              />
            </SettingsField>

            <SettingsField label="PIN code">
              <Input
                value={locationSettings.postalCode}
                onChange={(event) =>
                  updateLocationField("postalCode", event.target.value)
                }
                placeholder="Enter PIN code"
                className={inputClassName}
              />
            </SettingsField>
          </div>
        </div>
      </SettingsCard>

      <FeedbackMessages error={error} success={success} />

      <PageActions onDiscard={onDiscard} saving={saving} />
    </form>
  );
}

/* ---------------- NOTIFICATIONS ---------------- */

function NotificationTable({
  title,
  rows,
  onToggle,
}) {
  return (
    <section>
      <h3 className="mb-3 text-[15px] font-medium text-[#5d596c]">
        {title}
      </h3>

      <div className="overflow-hidden rounded-[4px] border border-[#dbdade] bg-white">
        <div className="grid grid-cols-[minmax(0,1fr)_120px_120px] items-center border-b border-[#dbdade] bg-white px-4 py-3 text-[12px] font-medium uppercase tracking-[0.2px] text-[#5d596c] sm:px-5">
          <span>Type</span>
          <span className="text-center">Email</span>
          <span className="text-center">App</span>
        </div>

        {rows.map((row) => (
          <div
            key={row.id}
            className="grid min-h-[45px] grid-cols-[minmax(0,1fr)_120px_120px] items-center border-b border-[#e5e5e5] px-4 text-[13px] text-[#6f6b7d] last:border-b-0 sm:px-5"
          >
            <span className="pr-3">{row.label}</span>

            <div className="flex justify-center">
              <Checkbox
                checked={row.email}
                onCheckedChange={(checked) =>
                  onToggle(row.id, "email", checked === true)
                }
                aria-label={`${row.label} email notification`}
                className="h-[16px] w-[16px] rounded-[3px] border-[#b8b7bd] data-[state=checked]:border-[#7367f0] data-[state=checked]:bg-[#7367f0]"
              />
            </div>

            <div className="flex justify-center">
              <Checkbox
                checked={row.app}
                onCheckedChange={(checked) =>
                  onToggle(row.id, "app", checked === true)
                }
                aria-label={`${row.label} app notification`}
                className="h-[16px] w-[16px] rounded-[3px] border-[#b8b7bd] data-[state=checked]:border-[#7367f0] data-[state=checked]:bg-[#7367f0]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function NotificationsSection({
  notificationSettings,
  toggleNotification,
  saving,
  error,
  success,
  onSubmit,
  onDiscard,
}) {
  return (
    <form onSubmit={onSubmit} className="min-w-0 space-y-4">
      <Card className="rounded-[5px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
        <CardContent className="space-y-5 p-5 sm:p-6">
          <NotificationTable
            title="Customer"
            rows={notificationSettings.customer}
            onToggle={(id, channel, checked) =>
              toggleNotification("customer", id, channel, checked)
            }
          />

          <NotificationTable
            title="Orders"
            rows={notificationSettings.orders}
            onToggle={(id, channel, checked) =>
              toggleNotification("orders", id, channel, checked)
            }
          />

          <NotificationTable
            title="Shipping"
            rows={notificationSettings.shipping}
            onToggle={(id, channel, checked) =>
              toggleNotification("shipping", id, channel, checked)
            }
          />
        </CardContent>
      </Card>

      <FeedbackMessages error={error} success={success} />

      <PageActions onDiscard={onDiscard} saving={saving} />
    </form>
  );
}

/* ---------------- MAIN SETTINGS PAGE ---------------- */

export default function EcommerceSettingsPage() {
  const [activeSection, setActiveSection] = useState("store");

  const [settings, setSettings] = useState({
    ...DEFAULT_SETTINGS,
  });

  const [initialSettings, setInitialSettings] = useState({
    ...DEFAULT_SETTINGS,
  });

  const [paymentSettings, setPaymentSettings] = useState({
    ...DEFAULT_PAYMENT_SETTINGS,
  });

  const [initialPaymentSettings, setInitialPaymentSettings] =
    useState({
      ...DEFAULT_PAYMENT_SETTINGS,
    });

  const [checkoutSettings, setCheckoutSettings] = useState({
    ...DEFAULT_CHECKOUT_SETTINGS,
  });

  const [initialCheckoutSettings, setInitialCheckoutSettings] =
    useState({
      ...DEFAULT_CHECKOUT_SETTINGS,
    });

  const [locationSettings, setLocationSettings] = useState({
    ...DEFAULT_LOCATION_SETTINGS,
  });

  const [initialLocationSettings, setInitialLocationSettings] =
    useState({
      ...DEFAULT_LOCATION_SETTINGS,
    });

  const [notificationSettings, setNotificationSettings] = useState(
    () => cloneNotifications(DEFAULT_NOTIFICATION_SETTINGS)
  );

  const [initialNotificationSettings, setInitialNotificationSettings] =
    useState(() => cloneNotifications(DEFAULT_NOTIFICATION_SETTINGS));

  const [shippingZones, setShippingZones] = useState(() =>
    cloneZones(DEFAULT_SHIPPING_ZONES)
  );

  const [initialShippingZones, setInitialShippingZones] = useState(
    () => cloneZones(DEFAULT_SHIPPING_ZONES)
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [providerPickerOpen, setProviderPickerOpen] =
    useState(false);

  const [paymentMethodsOpen, setPaymentMethodsOpen] =
    useState(false);

  const [manualMenuOpen, setManualMenuOpen] =
    useState(false);

  const [selectedProvider, setSelectedProvider] =
    useState("");

  const [openRateMenu, setOpenRateMenu] = useState(null);

  const [shippingModal, setShippingModal] = useState(null);

  const [shippingForm, setShippingForm] = useState({
    name: "",
    country: "",
    condition: "",
    price: "",
  });

  /* Initial loading */

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      try {
        const response = await fetch(SETTINGS_API, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load store settings.");
        }

        if (!active) return;

        // Start with empty store fields.
        // Old sample values returned by the API are intentionally ignored.
        const emptySettings = {
          ...DEFAULT_SETTINGS,
        };

        setSettings(emptySettings);
        setInitialSettings(emptySettings);
      } catch (err) {
        if (active) {
          setError(
            err.message || "Unable to load store settings."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSettings();

    return () => {
      active = false;
    };
  }, []);

  /* Navigation */

  function handleSectionChange(sectionId) {
    setActiveSection(sectionId);
    setError("");
    setSuccess("");
    setOpenRateMenu(null);
  }

  /* Store actions */

  function updateField(field, value) {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  }

  function discardStoreChanges() {
    setSettings({ ...initialSettings });
    setError("");
    setSuccess("");
  }

  async function saveStoreChanges(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(SETTINGS_API, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settings),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to save store settings."
        );
      }

      const savedSettings = {
        ...DEFAULT_SETTINGS,
        ...settings,
      };

      setSettings(savedSettings);
      setInitialSettings(savedSettings);

      setSuccess(
        data.message || "Store settings saved successfully."
      );
    } catch (err) {
      setError(
        err.message || "Something went wrong while saving."
      );
    } finally {
      setSaving(false);
    }
  }

  /* Payment actions */

  function updatePaymentField(field, value) {
    setPaymentSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  }

  function discardPaymentChanges() {
    setPaymentSettings({
      ...initialPaymentSettings,
      paymentMethods: [
        ...initialPaymentSettings.paymentMethods,
      ],
      manualMethods: [
        ...initialPaymentSettings.manualMethods,
      ],
    });

    setSelectedProvider("");
    setProviderPickerOpen(false);
    setPaymentMethodsOpen(false);
    setManualMenuOpen(false);

    setError("");
    setSuccess("");
  }

  function savePaymentChanges(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const savedSettings = {
      ...paymentSettings,
      paymentMethods: [...paymentSettings.paymentMethods],
      manualMethods: [...paymentSettings.manualMethods],
    };

    setInitialPaymentSettings(savedSettings);

    setTimeout(() => {
      setSaving(false);
      setSuccess("Payment settings saved successfully.");
    }, 350);
  }

  function togglePaymentMethod(method) {
    setPaymentSettings((previous) => {
      const exists = previous.paymentMethods.includes(method);

      return {
        ...previous,
        paymentMethods: exists
          ? previous.paymentMethods.filter(
              (item) => item !== method
            )
          : [...previous.paymentMethods, method],
      };
    });

    setError("");
    setSuccess("");
  }

  function addManualMethod(method) {
    setPaymentSettings((previous) => {
      if (previous.manualMethods.includes(method)) {
        return previous;
      }

      return {
        ...previous,
        manualMethods: [...previous.manualMethods, method],
      };
    });

    setManualMenuOpen(false);
    setError("");
    setSuccess("");
  }

  function removeManualMethod(method) {
    setPaymentSettings((previous) => ({
      ...previous,
      manualMethods: previous.manualMethods.filter(
        (item) => item !== method
      ),
    }));
  }

  /* Checkout actions */

  function updateCheckoutField(field, value) {
    setCheckoutSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  }

  function discardCheckoutChanges() {
    setCheckoutSettings({
      ...initialCheckoutSettings,
    });

    setError("");
    setSuccess("");
  }

  function saveCheckoutChanges(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const savedSettings = {
      ...checkoutSettings,
    };

    setInitialCheckoutSettings(savedSettings);

    setTimeout(() => {
      setSaving(false);
      setSuccess("Checkout settings saved successfully.");
    }, 350);
  }

  /* Shipping modal actions */

  function closeShippingModal() {
    setShippingModal(null);

    setShippingForm({
      name: "",
      country: "",
      condition: "",
      price: "",
    });
  }

  function createShippingZone() {
    setShippingForm({
      name: "",
      country: "",
      condition: "",
      price: "",
    });

    setShippingModal({
      type: "zone",
      mode: "create",
    });

    setOpenRateMenu(null);
  }

  function editShippingZone(zone) {
    setShippingForm({
      name: zone.name,
      country: zone.country,
      condition: "",
      price: "",
    });

    setShippingModal({
      type: "zone",
      mode: "edit",
      zoneId: zone.id,
    });

    setOpenRateMenu(null);
  }

  function addShippingRate(zoneId) {
    setShippingForm({
      name: "",
      country: "",
      condition: "",
      price: "",
    });

    setShippingModal({
      type: "rate",
      mode: "create",
      zoneId,
    });

    setOpenRateMenu(null);
  }

  function editShippingRate(zoneId, rate) {
    setShippingForm({
      name: rate.name,
      country: "",
      condition: rate.condition,
      price: rate.price,
    });

    setShippingModal({
      type: "rate",
      mode: "edit",
      zoneId,
      rateId: rate.id,
    });

    setOpenRateMenu(null);
  }

  function saveShippingModal() {
    if (!shippingModal) return;

    if (shippingModal.type === "zone") {
      if (shippingModal.mode === "create") {
        const newZone = {
          id: `zone-${Date.now()}`,
          name: shippingForm.name.trim(),
          country: shippingForm.country.trim(),
          icon: "us",
          rates: [],
        };

        setShippingZones((previous) => [
          ...previous,
          newZone,
        ]);
      } else {
        setShippingZones((previous) =>
          previous.map((zone) =>
            zone.id === shippingModal.zoneId
              ? {
                  ...zone,
                  name: shippingForm.name.trim(),
                  country: shippingForm.country.trim(),
                }
              : zone
          )
        );
      }
    } else if (shippingModal.mode === "create") {
      const newRate = {
        id: `rate-${Date.now()}`,
        name: shippingForm.name.trim(),
        condition: shippingForm.condition.trim() || "-",
        price: shippingForm.price.trim() || "-",
      };

      setShippingZones((previous) =>
        previous.map((zone) =>
          zone.id === shippingModal.zoneId
            ? {
                ...zone,
                rates: [...zone.rates, newRate],
              }
            : zone
        )
      );
    } else {
      setShippingZones((previous) =>
        previous.map((zone) =>
          zone.id === shippingModal.zoneId
            ? {
                ...zone,
                rates: zone.rates.map((rate) =>
                  rate.id === shippingModal.rateId
                    ? {
                        ...rate,
                        name: shippingForm.name.trim(),
                        condition:
                          shippingForm.condition.trim() || "-",
                        price: shippingForm.price.trim() || "-",
                      }
                    : rate
                ),
              }
            : zone
        )
      );
    }

    closeShippingModal();
    setError("");
    setSuccess("");
  }

  function deleteShippingZone(zoneId) {
    setShippingZones((previous) =>
      previous.filter((zone) => zone.id !== zoneId)
    );

    setError("");
    setSuccess("");
    setOpenRateMenu(null);
  }

  function deleteShippingRate(zoneId, rateId) {
    setShippingZones((previous) =>
      previous.map((zone) =>
        zone.id === zoneId
          ? {
              ...zone,
              rates: zone.rates.filter(
                (rate) => rate.id !== rateId
              ),
            }
          : zone
      )
    );

    setError("");
    setSuccess("");
    setOpenRateMenu(null);
  }

  function discardShippingChanges() {
    setShippingZones(cloneZones(initialShippingZones));
    setOpenRateMenu(null);
    closeShippingModal();
    setError("");
    setSuccess("");
  }

  function saveShippingChanges(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    setInitialShippingZones(cloneZones(shippingZones));

    setTimeout(() => {
      setSaving(false);
      setSuccess("Shipping settings saved successfully.");
    }, 350);
  }

  /* Location actions */

  function updateLocationField(field, value) {
    setLocationSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  }

  function discardLocationChanges() {
    setLocationSettings({
      ...initialLocationSettings,
    });

    setError("");
    setSuccess("");
  }

  function saveLocationChanges(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const savedSettings = {
      ...locationSettings,
    };

    setInitialLocationSettings(savedSettings);

    setTimeout(() => {
      setSaving(false);
      setSuccess("Location settings saved successfully.");
    }, 350);
  }

  /* Notification actions */

  function toggleNotification(section, id, channel, checked) {
    setNotificationSettings((previous) => ({
      ...previous,
      [section]: previous[section].map((item) =>
        item.id === id
          ? {
              ...item,
              [channel]: checked,
            }
          : item
      ),
    }));

    setError("");
    setSuccess("");
  }

  function discardNotificationChanges() {
    setNotificationSettings(
      cloneNotifications(initialNotificationSettings)
    );

    setError("");
    setSuccess("");
  }

  function saveNotificationChanges(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const savedSettings = cloneNotifications(notificationSettings);

    setInitialNotificationSettings(savedSettings);

    setTimeout(() => {
      setSaving(false);
      setSuccess("Notification settings saved successfully.");
    }, 350);
  }

  const activeMenuItem = SETTINGS_MENU.find(
    (item) => item.id === activeSection
  );

  return (
    <DashboardLayout>
      <div className="min-w-0 pb-8">
        {/* Fixed heading - prevents jumping between settings */}
        <div className="mb-5 min-h-[62px]">
          <h1 className="text-[25px] font-semibold tracking-[-0.5px] text-[#5d596c] sm:text-[28px]">
            Store Settings
          </h1>

          <p className="mt-1.5 text-[14px] text-[#8a8697]">
            Manage your store information and preferences.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(260px,32%)_minmax(0,1fr)] xl:grid-cols-[minmax(300px,32%)_minmax(0,1fr)]">
          {/* Settings navigation */}
          <aside className="min-w-0 bg-transparent">
            <p className="mb-3 px-0 pt-2 text-[14px] font-medium text-[#5d596c]">
              Getting Started
            </p>

            <nav className="flex flex-col gap-1">
              {SETTINGS_MENU.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <Button
                    key={item.id}
                    type="button"
                    variant="ghost"
                    onClick={() => handleSectionChange(item.id)}
                    className={`h-[42px] w-full justify-start gap-3 rounded-[5px] px-4 text-left text-[14px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#7367f0] text-white shadow-[0_2px_5px_rgba(115,103,240,0.25)] hover:bg-[#685ce7] hover:text-white"
                        : "bg-transparent text-[#5d596c] shadow-none hover:bg-[#ebe9f1]/60 hover:text-[#5d596c]"
                    }`}
                  >
                    <Icon className="h-[16px] w-[16px] shrink-0" />
                    <span>{item.title}</span>
                  </Button>
                );
              })}
            </nav>
          </aside>

          {/* Main content */}
          <main className="min-w-0">
            {activeSection === "store" && (
              <StoreDetailsSection
                settings={settings}
                updateField={updateField}
                loading={loading}
                saving={saving}
                error={error}
                success={success}
                onSubmit={saveStoreChanges}
                onDiscard={discardStoreChanges}
              />
            )}

            {activeSection === "payments" && (
              <PaymentsSection
                paymentSettings={paymentSettings}
                updatePaymentField={updatePaymentField}
                togglePaymentMethod={togglePaymentMethod}
                addManualMethod={addManualMethod}
                removeManualMethod={removeManualMethod}
                providerPickerOpen={providerPickerOpen}
                setProviderPickerOpen={setProviderPickerOpen}
                paymentMethodsOpen={paymentMethodsOpen}
                setPaymentMethodsOpen={setPaymentMethodsOpen}
                manualMenuOpen={manualMenuOpen}
                setManualMenuOpen={setManualMenuOpen}
                selectedProvider={selectedProvider}
                setSelectedProvider={setSelectedProvider}
                saving={saving}
                error={error}
                success={success}
                onSubmit={savePaymentChanges}
                onDiscard={discardPaymentChanges}
              />
            )}

            {activeSection === "checkout" && (
              <CheckoutSection
                checkoutSettings={checkoutSettings}
                updateCheckoutField={updateCheckoutField}
                saving={saving}
                error={error}
                success={success}
                onSubmit={saveCheckoutChanges}
                onDiscard={discardCheckoutChanges}
              />
            )}

            {activeSection === "shipping" && (
              <ShippingSection
                zones={shippingZones}
                openRateMenu={openRateMenu}
                setOpenRateMenu={setOpenRateMenu}
                modal={shippingModal}
                form={shippingForm}
                setForm={setShippingForm}
                onCreateZone={createShippingZone}
                onEditZone={editShippingZone}
                onDeleteZone={deleteShippingZone}
                onAddRate={addShippingRate}
                onEditRate={editShippingRate}
                onDeleteRate={deleteShippingRate}
                onCloseModal={closeShippingModal}
                onSaveModal={saveShippingModal}
                saving={saving}
                error={error}
                success={success}
                onSubmit={saveShippingChanges}
                onDiscard={discardShippingChanges}
              />
            )}

            {activeSection === "locations" && (
              <LocationsSection
                locationSettings={locationSettings}
                updateLocationField={updateLocationField}
                saving={saving}
                error={error}
                success={success}
                onSubmit={saveLocationChanges}
                onDiscard={discardLocationChanges}
              />
            )}

            {activeSection === "notifications" && (
              <NotificationsSection
                notificationSettings={notificationSettings}
                toggleNotification={toggleNotification}
                saving={saving}
                error={error}
                success={success}
                onSubmit={saveNotificationChanges}
                onDiscard={discardNotificationChanges}
              />
            )}
          </main>
        </div>
      </div>
    </DashboardLayout>
  );
}
