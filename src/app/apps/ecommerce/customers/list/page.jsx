
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Check,
  Users,
  MapPin,
  Phone,
  Mail,
  UserRound,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const COUNTRY_OPTIONS = [
  { name: "Australia", code: "au" },
  { name: "United States", code: "us" },
  { name: "France", code: "fr" },
  { name: "China", code: "cn" },
  { name: "Brazil", code: "br" },
  { name: "Canada", code: "ca" },
  { name: "Germany", code: "de" },
  { name: "United Kingdom", code: "gb" },
  { name: "Italy", code: "it" },
  { name: "Spain", code: "es" },
];

const COUNTRY_CODES = {
  Australia: "au",
  "United States": "us",
  France: "fr",
  China: "cn",
  Brazil: "br",
  Canada: "ca",
  Germany: "de",
  "United Kingdom": "gb",
  Italy: "it",
  Spain: "es",
};

const getFlagUrl = (code) =>
  `https://flagcdn.com/48x36/${code}.png`;

const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value || 0));

const EMPTY_FORM = {
  name: "",
  email: "",
  country: "Australia",
  addressLine1: "",
  addressLine2: "",
  phone: "",
  postalCode: "",
};

function CountryFlag({ code, country, size = "size-[22px]" }) {
  const flagCode = code || COUNTRY_CODES[country];

  if (!flagCode) return null;

  return (
    <img
      src={getFlagUrl(flagCode)}
      alt={`${country} flag`}
      className={`${size} shrink-0 rounded-full object-cover`}
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
}

export default function CustomerListPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState([]);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/ecommerce/customers");

      if (!response.ok) {
        throw new Error("Failed to load customers.");
      }

      const data = await response.json();
      setCustomers(data.customers || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const filteredCustomers = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return customers;

    return customers.filter((customer) =>
      [
        customer.name,
        customer.email,
        customer.customerId,
        customer.country,
      ].some((field) => field?.toLowerCase().includes(value))
    );
  }, [customers, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleCustomers = filteredCustomers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const allVisibleSelected =
    visibleCustomers.length > 0 &&
    visibleCustomers.every((customer) =>
      selectedIds.includes(customer.id)
    );

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const toggleCustomer = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      setSelectedIds((previous) =>
        previous.filter(
          (id) => !visibleCustomers.some((customer) => customer.id === id)
        )
      );
    } else {
      setSelectedIds((previous) => [
        ...new Set([
          ...previous,
          ...visibleCustomers.map((customer) => customer.id),
        ]),
      ]);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const openAddCustomer = () => {
    setForm({ ...EMPTY_FORM });
    setSheetOpen(true);
  };

  const handleAddCustomer = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.country) {
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/ecommerce/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add customer.");
      }

      setCustomers((previous) => [
        data.customer,
        ...previous,
      ]);

      setSelectedIds([]);
      setSearch("");
      setPage(1);
      setForm({ ...EMPTY_FORM });
      setSheetOpen(false);
    } catch (error) {
      console.error(error);
      window.alert(error.message || "Unable to add customer.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSelected = async () => {
    if (!selectedIds.length) return;

    const confirmed = window.confirm(
      `Delete ${selectedIds.length} selected customer(s)?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch("/api/ecommerce/customers", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ids: selectedIds }),
      });

      if (!response.ok) {
        throw new Error("Unable to delete customers.");
      }

      setCustomers((previous) =>
        previous.filter(
          (customer) => !selectedIds.includes(customer.id)
        )
      );

      setSelectedIds([]);
    } catch (error) {
      console.error(error);
    }
  };

  const handleExport = () => {
    const headers = [
      "Customer ID",
      "Name",
      "Email",
      "Country",
      "Address Line 1",
      "Address Line 2",
      "Phone",
      "Postal Code",
      "Orders",
      "Total Spent",
    ];

    const rows = filteredCustomers.map((customer) => [
      customer.customerId,
      customer.name,
      customer.email,
      customer.country,
      customer.addressLine1,
      customer.addressLine2,
      customer.phone,
      customer.postalCode,
      customer.orders,
      customer.totalSpent,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replaceAll('"', '""')}"`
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
    link.download = "customers.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (currentPage <= 5) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  return (
    <DashboardLayout>
      <div className="w-full space-y-5 pb-8">
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
          <div className="flex flex-col gap-4 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="relative w-full sm:max-w-[200px]">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={search}
                onChange={(event) =>
                  handleSearch(event.target.value)
                }
                placeholder="Search"
                className="h-9 w-full pl-9 text-sm"
              />
            </div>

            {/* Toolbar actions */}
            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger
                  type="button"
                  className="flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm outline-none hover:bg-muted sm:w-auto sm:min-w-[65px]"
                >
                  {pageSize}
                  <ChevronDown className="size-4" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  {[10, 25, 50, 100].map((size) => (
                    <DropdownMenuItem
                      key={size}
                      onClick={() => {
                        setPageSize(size);
                        setPage(1);
                      }}
                    >
                      {size}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="secondary"
                onClick={handleExport}
                className="h-9 w-full gap-2 px-4 text-sm sm:w-auto"
              >
                <Download className="size-4" />
                Export
              </Button>

              <Button
                onClick={openAddCustomer}
                className="h-9 w-full gap-2 bg-[#7367f0] px-4 text-sm text-white shadow-md shadow-[#7367f0]/20 hover:bg-[#6258d9] sm:w-auto"
              >
                <Plus className="size-4" />
                Add Customer
              </Button>
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
              <span className="text-sm text-muted-foreground">
                {selectedIds.length} customers selected
              </span>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleDeleteSelected}
              >
                Delete Selected
              </Button>
            </div>
          )}

          <div className="w-full overflow-x-auto">
            <div className="min-w-[850px]">
              <div className="grid grid-cols-[40px_minmax(250px,2fr)_minmax(150px,1fr)_minmax(180px,1.3fr)_minmax(120px,0.7fr)_minmax(140px,0.9fr)] items-center border-b border-border bg-muted/10 px-5 py-4 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                <div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleAllVisible}
                    aria-label="Select all customers"
                    className="size-5 rounded-sm border border-input p-0 hover:bg-muted"
                  >
                    {allVisibleSelected && (
                      <Check className="size-4 text-primary" />
                    )}
                  </Button>
                </div>

                <div>Customers</div>
                <div>Customer ID</div>
                <div>Country</div>
                <div>Orders</div>
                <div>Total Spent</div>
              </div>

              {loading ? (
                <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
                  Loading customers...
                </div>
              ) : visibleCustomers.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center gap-2 text-muted-foreground">
                  <Users className="size-8 opacity-40" />
                  <p className="text-sm">No customers found.</p>
                </div>
              ) : (
                visibleCustomers.map((customer) => {
                  const countryCode =
                    customer.countryCode ||
                    COUNTRY_CODES[customer.country];

                  return (
                    <div
                      key={customer.id}
                      className="grid min-h-[55px] grid-cols-[40px_minmax(250px,2fr)_minmax(150px,1fr)_minmax(180px,1.3fr)_minmax(120px,0.7fr)_minmax(140px,0.9fr)] items-center border-b border-border px-5 py-2.5 text-sm transition-colors last:border-b-0 hover:bg-muted/30"
                    >
                      <div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleCustomer(customer.id)}
                          aria-label={`Select ${customer.name}`}
                          className={`size-5 rounded-sm border p-0 ${
                            selectedIds.includes(customer.id)
                              ? "border-primary bg-primary text-primary-foreground hover:bg-primary"
                              : "border-input hover:bg-muted"
                          }`}
                        >
                          {selectedIds.includes(customer.id) && (
                            <Check className="size-4" />
                          )}
                        </Button>
                      </div>

                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={customer.avatar}
                          alt={customer.name}
                          className="size-8 shrink-0 rounded-full object-cover"
                        />

                        <div className="min-w-0">
                          <p className="truncate font-medium text-foreground">
                            {customer.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {customer.email}
                          </p>
                        </div>
                      </div>

                      <div className="text-muted-foreground">
                        {customer.customerId}
                      </div>

                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CountryFlag
                          code={countryCode}
                          country={customer.country}
                        />
                        <span>{customer.country}</span>
                      </div>

                      <div className="text-muted-foreground">
                        {customer.orders}
                      </div>

                      <div className="font-medium text-foreground">
                        {formatMoney(customer.totalSpent)}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-border px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              {filteredCustomers.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to{" "}
              {Math.min(
                currentPage * pageSize,
                filteredCustomers.length
              )}{" "}
              of {filteredCustomers.length} entries
            </p>

            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground"
                disabled={currentPage === 1}
                onClick={() => setPage(1)}
                aria-label="First page"
              >
                <ChevronsLeft className="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground"
                disabled={currentPage === 1}
                onClick={() =>
                  setPage((value) => Math.max(1, value - 1))
                }
                aria-label="Previous page"
              >
                <ChevronLeft className="size-4" />
              </Button>

              {getPageNumbers().map((number, index) =>
                number === "..." ? (
                  <span
                    key={`dots-${index}`}
                    className="px-2 text-sm text-muted-foreground"
                  >
                    ...
                  </span>
                ) : (
                  <Button
                    key={number}
                    size="icon"
                    variant={
                      currentPage === number ? "default" : "ghost"
                    }
                    onClick={() => setPage(number)}
                    className={`size-9 text-sm ${
                      currentPage === number
                        ? "bg-[#7367f0] text-white hover:bg-[#6258d9]"
                        : "text-muted-foreground"
                    }`}
                  >
                    {number}
                  </Button>
                )
              )}

              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setPage((value) =>
                    Math.min(totalPages, value + 1)
                  )
                }
                aria-label="Next page"
              >
                <ChevronRight className="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground"
                disabled={currentPage === totalPages}
                onClick={() => setPage(totalPages)}
                aria-label="Last page"
              >
                <ChevronsRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent
            side="right"
            className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-[480px]"
          >
            <SheetHeader className="border-b border-border px-6 py-5 text-left">
              <SheetTitle className="text-lg font-semibold">
                Add Customer
              </SheetTitle>

              <SheetDescription className="text-sm">
                Enter the customer details below.
              </SheetDescription>
            </SheetHeader>

            <form
              onSubmit={handleAddCustomer}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex-1 space-y-5 px-6 py-6">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <UserRound className="size-4 text-muted-foreground" />
                    Name <span className="text-destructive">*</span>
                  </label>

                  <Input
                    value={form.name}
                    onChange={(event) =>
                      updateForm("name", event.target.value)
                    }
                    placeholder="Enter customer name"
                    required
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <Mail className="size-4 text-muted-foreground" />
                    Email <span className="text-destructive">*</span>
                  </label>

                  <Input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      updateForm("email", event.target.value)
                    }
                    placeholder="customer@example.com"
                    required
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Country <span className="text-destructive">*</span>
                  </label>

                  <DropdownMenu>
                    <DropdownMenuTrigger
                      type="button"
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="flex items-center gap-2">
                        <CountryFlag
                          code={COUNTRY_CODES[form.country]}
                          country={form.country}
                        />
                        {form.country}
                      </span>

                      <ChevronDown className="size-4 text-muted-foreground" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align="start"
                      className="max-h-64 w-[432px] max-w-[calc(100vw-48px)] overflow-y-auto"
                    >
                      {COUNTRY_OPTIONS.map((country) => (
                        <DropdownMenuItem
                          key={country.code}
                          onSelect={() =>
                            updateForm("country", country.name)
                          }
                          className="flex cursor-pointer items-center gap-3 py-2.5"
                        >
                          <CountryFlag
                            code={country.code}
                            country={country.name}
                          />

                          <span className="flex-1">
                            {country.name}
                          </span>

                          {form.country === country.name && (
                            <Check className="size-4 text-primary" />
                          )}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <MapPin className="size-4 text-muted-foreground" />
                    Address Line 1
                  </label>

                  <Input
                    value={form.addressLine1}
                    onChange={(event) =>
                      updateForm("addressLine1", event.target.value)
                    }
                    placeholder="Street address"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Address Line 2
                  </label>

                  <Input
                    value={form.addressLine2}
                    onChange={(event) =>
                      updateForm("addressLine2", event.target.value)
                    }
                    placeholder="Apartment, suite, unit, etc."
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <Phone className="size-4 text-muted-foreground" />
                    Phone Number
                  </label>

                  <Input
                    type="tel"
                    value={form.phone}
                    onChange={(event) =>
                      updateForm("phone", event.target.value)
                    }
                    placeholder="+1 555 000 0000"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Postal Code
                  </label>

                  <Input
                    value={form.postalCode}
                    onChange={(event) =>
                      updateForm("postalCode", event.target.value)
                    }
                    placeholder="Enter postal code"
                    className="h-10"
                  />
                </div>
              </div>

              <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-border bg-background px-6 py-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSheetOpen(false)}
                  disabled={saving}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-[#7367f0] text-white hover:bg-[#6258d9]"
                >
                  {saving ? "Saving..." : "Add Customer"}
                </Button>
              </div>
            </form>
          </SheetContent>
        </Sheet>
      </div>
    </DashboardLayout>
  );
}
