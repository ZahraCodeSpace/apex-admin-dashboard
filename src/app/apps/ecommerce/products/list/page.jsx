
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Plus,
  Pencil,
  MoreVertical,
  Store,
  Monitor,
  Gift,
  Wallet,
  Package,
  Laptop,
  Watch,
  Footprints,
  Home,
  Check,
  Copy,
  Trash2,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const FILTERS = {
  status: ["All Status", "Publish", "Inactive", "Scheduled"],
  category: [
    "All Categories",
    "Electronics",
    "Accessories",
    "Shoes",
    "Office",
    "Home Decor",
  ],
  stock: ["All Stock", "In Stock", "Out of Stock"],
};

const STAT_CARDS = [
  {
    key: "inStore",
    title: "In-Store Sales",
    icon: Store,
    color: "bg-slate-100 text-slate-700",
  },
  {
    key: "website",
    title: "Website Sales",
    icon: Monitor,
    color: "bg-slate-100 text-slate-700",
  },
  {
    key: "discount",
    title: "Discount",
    icon: Gift,
    color: "bg-slate-100 text-slate-700",
  },
  {
    key: "affiliate",
    title: "Affiliate",
    icon: Wallet,
    color: "bg-slate-100 text-slate-700",
  },
];

function FilterDropdown({ label, value, options, onChange }) {
  const triggerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [triggerWidth, setTriggerWidth] = useState(0);

  function handleOpenChange(nextOpen) {
    if (nextOpen && triggerRef.current) {
      setTriggerWidth(
        triggerRef.current.getBoundingClientRect().width
      );
    }

    setOpen(nextOpen);
  }

  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        ref={triggerRef}
        className="flex h-12 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-4 text-[13px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
      >
        <span className="truncate">{value || label}</span>

        <ChevronDown
          className={`ml-3 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        sideOffset={4}
        style={{
          width: triggerWidth ? `${triggerWidth}px` : undefined,
          minWidth: triggerWidth ? `${triggerWidth}px` : undefined,
          maxWidth: triggerWidth ? `${triggerWidth}px` : undefined,
        }}
        className="overflow-hidden rounded-md border border-slate-200 bg-white p-1.5 shadow-lg"
      >
        {options.map((option) => (
          <DropdownMenuItem
            key={option}
            onClick={() => onChange(option)}
            className="cursor-pointer rounded-md px-3 py-2.5 text-[15px] font-normal text-slate-700 focus:bg-violet-100 focus:text-violet-600"
          >
            {option}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Publish: "border-transparent bg-emerald-50 text-emerald-700",
    Inactive: "border-transparent bg-rose-50 text-rose-600",
    Scheduled: "border-transparent bg-orange-50 text-orange-700",
  };

  return (
    <Badge
      variant="outline"
      className={`rounded-sm px-2 py-1 text-[11px] font-medium ${styles[status] || ""}`}
    >
      {status}
    </Badge>
  );
}

function CategoryIcon({ category }) {
  const icons = {
    Electronics: Laptop,
    Accessories: Watch,
    Shoes: Footprints,
    Office: Package,
    "Home Decor": Home,
  };

  const colors = {
    Electronics: "bg-violet-100 text-violet-600",
    Accessories: "bg-rose-100 text-rose-500",
    Shoes: "bg-emerald-100 text-emerald-600",
    Office: "bg-orange-100 text-orange-600",
    "Home Decor": "bg-cyan-100 text-cyan-600",
  };

  const Icon = icons[category] || Package;

  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
        colors[category] || "bg-slate-100 text-slate-600"
      }`}
    >
      <Icon size={16} />
    </span>
  );
}

function StockToggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-label={checked ? "Disable stock" : "Enable stock"}
      aria-pressed={checked}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? "bg-violet-500" : "bg-slate-200"
      }`}
    >
      <span
        className={`absolute top-[3px] h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-all duration-200 ${
          checked ? "left-[19px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}

function ProductListContent() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [stockFilter, setStockFilter] = useState("All Stock");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedProducts, setSelectedProducts] = useState([]);

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        setLoading(true);

        const response = await fetch("/api/ecommerce/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const result = await response.json();

        if (!active) return;

        setProducts(result.products || []);
        setStats(result.stats || null);
      } catch (error) {
        console.error("Products API error:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.sku.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "All Status" ||
        product.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All Categories" ||
        product.category === categoryFilter;

      const matchesStock =
        stockFilter === "All Stock" ||
        (stockFilter === "In Stock" && product.stock) ||
        (stockFilter === "Out of Stock" && !product.stock);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesStock
      );
    });
  }, [products, search, statusFilter, categoryFilter, stockFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + pageSize
  );

  const firstEntry =
    filteredProducts.length === 0 ? 0 : startIndex + 1;

  const lastEntry = Math.min(
    startIndex + pageSize,
    filteredProducts.length
  );

  function toggleProductSelection(id) {
    setSelectedProducts((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function toggleAllVisible() {
    const visibleIds = visibleProducts.map((product) => product.id);

    const allSelected = visibleIds.every((id) =>
      selectedProducts.includes(id)
    );

    if (allSelected) {
      setSelectedProducts((current) =>
        current.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedProducts((current) =>
        Array.from(new Set([...current, ...visibleIds]))
      );
    }
  }

  function toggleStock(id) {
    setProducts((current) =>
      current.map((product) =>
        product.id === id
          ? { ...product, stock: !product.stock }
          : product
      )
    );
  }

  function exportProducts() {
    const headers = [
      "Product",
      "Category",
      "Stock",
      "SKU",
      "Price",
      "Quantity",
      "Status",
    ];

    const rows = filteredProducts.map((product) => [
      product.name,
      product.category,
      product.stock ? "In Stock" : "Out of Stock",
      product.sku,
      product.price,
      product.quantity,
      product.status,
    ]);

    downloadCSV(headers, rows, "ecommerce-products.csv");
  }

  function downloadCSV(headers, rows, filename) {
    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadProduct(product) {
    const headers = [
      "Product",
      "Description",
      "Category",
      "Stock",
      "SKU",
      "Price",
      "Quantity",
      "Status",
    ];

    const row = [
      product.name,
      product.description,
      product.category,
      product.stock ? "In Stock" : "Out of Stock",
      product.sku,
      product.price,
      product.quantity,
      product.status,
    ];

    const filename = `${product.name
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase()}.csv`;

    downloadCSV(headers, [row], filename);
  }

  async function copyProduct(product) {
    const productDetails = [
      `Product: ${product.name}`,
      `Description: ${product.description}`,
      `Category: ${product.category}`,
      `SKU: ${product.sku}`,
      `Price: ${product.price}`,
      `Quantity: ${product.quantity}`,
      `Stock: ${product.stock ? "In Stock" : "Out of Stock"}`,
      `Status: ${product.status}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(productDetails);
    } catch (error) {
      console.error("Copy product error:", error);
    }
  }

  function deleteProduct(id) {
    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );

    setSelectedProducts((current) =>
      current.filter((productId) => productId !== id)
    );
  }

  function resetPage() {
    setPage(1);
    setSelectedProducts([]);
  }

  function changePageSize(value) {
    setPageSize(value);
    setPage(1);
  }

  const allVisibleSelected =
    visibleProducts.length > 0 &&
    visibleProducts.every((product) =>
      selectedProducts.includes(product.id)
    );

  return (
    <div className="space-y-6 pb-8">
      {/* Sales summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map((item) => {
          const Icon = item.icon;
          const stat = stats?.[item.key];

          return (
            <Card
              key={item.key}
              className="border-slate-200 shadow-sm"
            >
              <CardContent className="flex min-h-[130px] items-center justify-between gap-4 p-5 sm:p-6">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-slate-500">
                    {item.title}
                  </p>

                  <p className="mt-1.5 text-xl font-semibold tracking-tight text-slate-800">
                    {stat?.amount || "$0"}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-[13px] text-slate-500">
                      {stat?.orders || "0 orders"}
                    </span>

                    {stat?.change && (
                      <span
                        className={`rounded-sm px-2 py-1 text-[11px] font-medium ${
                          stat.negative
                            ? "bg-rose-50 text-rose-600"
                            : "bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        {stat.change}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${item.color}`}
                >
                  <Icon size={22} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Products section */}
      <Card className="overflow-hidden border-slate-200 shadow-sm">
        <CardContent className="p-0">
          {/* Filters */}
          <div className="border-b border-slate-200 px-5 py-5 sm:px-6 sm:py-6">
            <h2 className="mb-5 text-base font-semibold text-slate-800">
              Filters
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <FilterDropdown
                label="Select Status"
                value={statusFilter}
                options={FILTERS.status}
                onChange={(value) => {
                  setStatusFilter(value);
                  resetPage();
                }}
              />

              <FilterDropdown
                label="Select Category"
                value={categoryFilter}
                options={FILTERS.category}
                onChange={(value) => {
                  setCategoryFilter(value);
                  resetPage();
                }}
              />

              <FilterDropdown
                label="Select Stock"
                value={stockFilter}
                options={FILTERS.stock}
                onChange={(value) => {
                  setStockFilter(value);
                  resetPage();
                }}
              />
            </div>
          </div>

          {/* Search and actions */}
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="relative w-full sm:max-w-[270px]">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <Input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search Product"
                className="h-11 pl-10 text-[13px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex h-10 min-w-[78px] items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 text-[13px] font-medium text-slate-600">
                  {pageSize}
                  <ChevronDown size={15} />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  {[10, 25, 50].map((size) => (
                    <DropdownMenuItem
                      key={size}
                      onClick={() => changePageSize(size)}
                      className="text-[13px]"
                    >
                      {size}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="outline"
                onClick={exportProducts}
                className="h-10 gap-2 bg-slate-50 px-4 text-[13px] text-slate-600"
              >
                <Download size={16} />
                Export
              </Button>

              <Button
                onClick={() =>
                  window.location.assign("/apps/ecommerce/products/add")
                }
                className="h-10 gap-2 bg-violet-600 px-4 text-[13px] text-white hover:bg-violet-700"
              >
                <Plus size={17} />
                Add Product
              </Button>
            </div>
          </div>

          {/* Products table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="h-12 border-b border-slate-200 bg-white text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  <th className="w-12 px-5">
                    <button
                      type="button"
                      onClick={toggleAllVisible}
                      aria-label="Select all products"
                      className={`flex h-5 w-5 items-center justify-center rounded-[4px] border ${
                        allVisibleSelected
                          ? "border-violet-600 bg-violet-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {allVisibleSelected && <Check size={13} />}
                    </button>
                  </th>

                  <th className="min-w-[320px] px-3">Product</th>
                  <th className="w-[140px] px-3">Category</th>
                  <th className="w-[85px] px-3">Stock</th>
                  <th className="w-[90px] px-3">SKU</th>
                  <th className="w-[100px] px-3">Price</th>
                  <th className="w-[80px] px-3">Qty</th>
                  <th className="w-[110px] px-3">Status</th>
                  <th className="w-[90px] px-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="h-48 text-center text-[13px] text-slate-500"
                    >
                      Loading products...
                    </td>
                  </tr>
                ) : visibleProducts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="h-48 text-center text-[13px] text-slate-500"
                    >
                      No products found.
                    </td>
                  </tr>
                ) : (
                  visibleProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="h-[68px] border-b border-slate-200 transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5">
                        <button
                          type="button"
                          onClick={() =>
                            toggleProductSelection(product.id)
                          }
                          aria-label={`Select ${product.name}`}
                          className={`flex h-5 w-5 items-center justify-center rounded-[4px] border ${
                            selectedProducts.includes(product.id)
                              ? "border-violet-600 bg-violet-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {selectedProducts.includes(product.id) && (
                            <Check size={13} />
                          )}
                        </button>
                      </td>

                      <td className="px-3">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-slate-100 bg-slate-50">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-contain p-0.5"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-medium text-slate-800">
                              {product.name}
                            </p>
                            <p className="mt-1 truncate text-[11px] text-slate-500">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3">
                        <div className="flex items-center gap-2.5">
                          <CategoryIcon category={product.category} />
                          <span className="text-[13px] text-slate-600">
                            {product.category}
                          </span>
                        </div>
                      </td>

                      <td className="px-3">
                        <StockToggle
                          checked={product.stock}
                          onChange={() => toggleStock(product.id)}
                        />
                      </td>

                      <td className="px-3 text-[13px] text-slate-600">
                        {product.sku}
                      </td>

                      <td className="px-3 text-[13px] text-slate-600">
                        {product.price}
                      </td>

                      <td className="px-3 text-[13px] text-slate-600">
                        {product.quantity}
                      </td>

                      <td className="px-3">
                        <StatusBadge status={product.status} />
                      </td>

                      <td className="px-3">
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 text-slate-600 hover:text-violet-600"
                            aria-label={`Edit ${product.name}`}
                            onClick={() => {}}
                          >
                            <Pencil size={16} />
                          </Button>

                          <DropdownMenu>
                            <DropdownMenuTrigger
                              aria-label={`More actions for ${product.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
                            >
                              <MoreVertical size={17} />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-44">
                              <DropdownMenuItem
                                onClick={() => downloadProduct(product)}
                                className="cursor-pointer gap-2 text-[13px]"
                              >
                                <Download size={15} />
                                Download
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                onClick={() => copyProduct(product)}
                                className="cursor-pointer gap-2 text-[13px]"
                              >
                                <Copy size={15} />
                                Copy
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                onClick={() => deleteProduct(product.id)}
                                className="cursor-pointer gap-2 text-[13px] text-rose-600 focus:text-rose-600"
                              >
                                <Trash2 size={15} />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-[13px] text-slate-500">
              Showing {firstEntry} to {lastEntry} of{" "}
              {filteredProducts.length} entries
            </p>

            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => setPage(1)}
                className="h-9 w-9 border-slate-200 text-slate-500"
                aria-label="First page"
              >
                <ChevronsLeft size={16} />
              </Button>

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => setPage((current) => current - 1)}
                className="h-9 w-9 border-slate-200 text-slate-500"
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </Button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              )
                .filter(
                  (number) =>
                    number === 1 ||
                    number === totalPages ||
                    Math.abs(number - currentPage) <= 1
                )
                .map((number, index, numbers) => {
                  const previous = numbers[index - 1];
                  const showDots = previous && number - previous > 1;

                  return (
                    <span key={number} className="contents">
                      {showDots && (
                        <span className="flex h-9 w-7 items-center justify-center text-[13px] text-slate-400">
                          ...
                        </span>
                      )}

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setPage(number)}
                        className={`h-9 w-9 border-slate-200 text-[13px] ${
                          currentPage === number
                            ? "border-violet-600 bg-violet-600 text-white hover:bg-violet-700 hover:text-white"
                            : "text-slate-600"
                        }`}
                      >
                        {number}
                      </Button>
                    </span>
                  );
                })}

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() => setPage((current) => current + 1)}
                className="h-9 w-9 border-slate-200 text-slate-500"
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </Button>

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() => setPage(totalPages)}
                className="h-9 w-9 border-slate-200 text-slate-500"
                aria-label="Last page"
              >
                <ChevronsRight size={16} />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ProductListPage() {
  return (
    <DashboardLayout>
      <ProductListContent />
    </DashboardLayout>
  );
}
