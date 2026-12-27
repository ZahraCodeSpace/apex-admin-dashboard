
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

import {
  Search,
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreVertical,
  Trash2,
  Check,
  X,
  ImagePlus,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const API_URL = "/api/ecommerce/categories";

const PAGE_SIZES = [10, 25, 50];

const CATEGORY_STATUSES = ["Active", "Inactive"];

function CategoryImage({ category }) {
  if (!category.image) {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-400">
        <ImagePlus size={18} />
      </div>
    );
  }

  return (
    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-slate-100">
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="40px"
        unoptimized
        className="object-contain p-1"
      />
    </div>
  );
}

function DrawerSelect({ label, value, placeholder, options, onChange }) {
  return (
    <div className="space-y-2">
      <label className="block text-[13px] font-medium text-slate-700">
        {label}
      </label>

      <DropdownMenu>
        <DropdownMenuTrigger className="flex h-10 w-full items-center justify-between rounded-md border border-slate-300 bg-white px-3 text-left text-[13px] text-slate-700 outline-none transition-colors hover:border-violet-400 focus:border-violet-500">
          <span className={value ? "text-slate-700" : "text-slate-400"}>
            {value || placeholder}
          </span>
          <ChevronDown size={16} className="shrink-0 text-slate-500" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="start"
          className="z-[100] w-[var(--radix-dropdown-menu-trigger-width)]"
        >
          {options.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => onChange(option.value)}
              className="cursor-pointer text-[13px]"
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function CategoryDrawer({
  categories,
  onClose,
  onSave,
  saving,
}) {
  const fileInputRef = useRef(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [fileName, setFileName] = useState("");
  const [parentCategory, setParentCategory] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("Active");
  const [error, setError] = useState("");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape" && !saving) {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose, saving]);

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(String(reader.result || ""));
      setFileName(file.name);
      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a category title.");
      return;
    }

    setError("");

    await onSave({
      name: title.trim(),
      description: description.trim(),
      image,
      parentCategory,
      comment: comment.trim(),
      status,
    });
  }

  const parentOptions = categories.map((category) => ({
    value: String(category.id),
    label: category.name,
  }));

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        type="button"
        aria-label="Close category panel"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-slate-950/40 backdrop-blur-[1px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-drawer-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-[430px] flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300"
      >
        <div className="flex h-[80px] shrink-0 items-center justify-between border-b border-slate-200 px-6">
          <h2
            id="category-drawer-title"
            className="text-lg font-semibold text-slate-800"
          >
            Add Category
          </h2>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            className="h-9 w-9 text-slate-500 hover:bg-slate-100"
          >
            <X size={21} />
          </Button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            <div className="space-y-2">
              <label
                htmlFor="category-title"
                className="block text-[13px] font-medium text-slate-700"
              >
                Title
              </label>

              <Input
                id="category-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Fashion"
                className="h-10 rounded-md border-slate-300 px-3 text-sm placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="category-description"
                className="block text-[13px] font-medium text-slate-700"
              >
                Description
              </label>

              <Input
                id="category-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Enter a description..."
                className="h-10 rounded-md border-slate-300 px-3 text-sm placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[13px] font-medium text-slate-700">
                Attachment
              </label>

              <div className="flex gap-3">
                <div className="flex h-10 min-w-0 flex-1 items-center overflow-hidden rounded-md border border-slate-300 bg-white px-3">
                  <span className="truncate text-[13px] text-slate-400">
                    {fileName || "No file chosen"}
                  </span>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-10 shrink-0 border-violet-200 bg-violet-50 px-5 text-sm text-violet-600 hover:bg-violet-100"
                >
                  Choose
                </Button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              {image && (
                <div className="flex items-center gap-3 rounded-md border border-slate-200 p-2">
                  <div className="relative h-12 w-12 overflow-hidden rounded-md bg-slate-100">
                    <Image
                      src={image}
                      alt="Category preview"
                      fill
                      unoptimized
                      className="object-contain p-1"
                    />
                  </div>

                  <span className="min-w-0 flex-1 truncate text-xs text-slate-500">
                    Image preview
                  </span>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setImage("");
                      setFileName("");

                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                    className="h-8 w-8 text-slate-500"
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </Button>
                </div>
              )}
            </div>

            <DrawerSelect
              label="Parent Category"
              value={
                parentOptions.find(
                  (option) => option.value === parentCategory
                )?.label || ""
              }
              placeholder="Select parent category"
              options={[
                { value: "", label: "None" },
                ...parentOptions,
              ]}
              onChange={setParentCategory}
            />

            <div className="space-y-2">
              <label
                htmlFor="category-comment"
                className="block text-[13px] font-medium text-slate-700"
              >
                Comment
              </label>

              <textarea
                id="category-comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Write a Comment..."
                rows={4}
                className="w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
              />
            </div>

            <DrawerSelect
              label="Category Status"
              value={status}
              placeholder="Select status"
              options={CATEGORY_STATUSES.map((item) => ({
                value: item,
                label: item,
              }))}
              onChange={setStatus}
            />

            {error && (
              <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2.5 text-[13px] text-rose-600">
                {error}
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3 border-t border-slate-200 bg-white px-6 py-5">
            <Button
              type="submit"
              disabled={saving}
              className="h-11 min-w-[74px] bg-violet-600 px-5 text-sm text-white shadow-sm hover:bg-violet-700"
            >
              {saving ? "Adding..." : "Add"}
            </Button>

            <Button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="h-11 min-w-[92px] bg-rose-50 px-5 text-sm text-rose-600 hover:bg-rose-100"
            >
              Discard
            </Button>
          </div>
        </form>
      </aside>
    </div>
  );
}

function CategoriesContent() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchCategories() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load categories.");
        }

        const result = await response.json();

        if (active) {
          setCategories(result.categories || []);
        }
      } catch (fetchError) {
        console.error(fetchError);

        if (active) {
          setError("Unable to load categories.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchCategories();

    return () => {
      active = false;
    };
  }, []);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categories;

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(query) ||
        (category.description || "").toLowerCase().includes(query)
    );
  }, [categories, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  const visibleCategories = filteredCategories.slice(
    startIndex,
    startIndex + pageSize
  );

  const firstEntry =
    filteredCategories.length === 0 ? 0 : startIndex + 1;

  const lastEntry = Math.min(
    startIndex + pageSize,
    filteredCategories.length
  );

  const allVisibleSelected =
    visibleCategories.length > 0 &&
    visibleCategories.every((category) =>
      selectedIds.includes(category.id)
    );

  function toggleSelection(id) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function toggleAllVisible() {
    const visibleIds = visibleCategories.map(
      (category) => category.id
    );

    if (allVisibleSelected) {
      setSelectedIds((current) =>
        current.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedIds((current) =>
        Array.from(new Set([...current, ...visibleIds]))
      );
    }
  }

  async function saveCategory(data) {
    try {
      setSaving(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to add category."
        );
      }

      if (!result.category) {
        throw new Error("The API did not return the new category.");
      }

      setCategories((current) => [
        result.category,
        ...current,
      ]);

      setPage(1);
      setSearch("");
      setDrawerOpen(false);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteCategory(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(API_URL, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to delete category."
        );
      }

      setCategories((current) =>
        current.filter((category) => category.id !== id)
      );

      setSelectedIds((current) =>
        current.filter((selectedId) => selectedId !== id)
      );
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  async function deleteSelected() {
    if (selectedIds.length === 0) return;

    const confirmed = window.confirm(
      `Delete ${selectedIds.length} selected categories?`
    );

    if (!confirmed) return;

    try {
      for (const id of selectedIds) {
        const response = await fetch(API_URL, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id }),
        });

        if (!response.ok) {
          throw new Error("Unable to delete selected categories.");
        }
      }

      setCategories((current) =>
        current.filter(
          (category) => !selectedIds.includes(category.id)
        )
      );

      setSelectedIds([]);
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  function changePageSize(value) {
    setPageSize(value);
    setPage(1);
  }

  return (
    <div className="space-y-5 pb-8">
      <Card className="overflow-hidden border-slate-200 shadow-sm">
        <CardContent className="p-0">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            {/* Search */}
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
                placeholder="Search"
                className="h-10 w-full pl-10 text-sm"
              />
            </div>

            {/* Actions */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
              {selectedIds.length > 0 && (
                <Button
                  variant="outline"
                  onClick={deleteSelected}
                  className="h-10 w-full gap-2 border-rose-200 px-3 text-sm text-rose-600 hover:bg-rose-50 hover:text-rose-700 sm:w-auto"
                >
                  <Trash2 size={16} />
                  Delete ({selectedIds.length})
                </Button>
              )}

              {/* Page size */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex h-10 w-full items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 sm:w-[60px]">
                  {pageSize}
                  <ChevronDown size={15} />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  {PAGE_SIZES.map((size) => (
                    <DropdownMenuItem
                      key={size}
                      onClick={() => changePageSize(size)}
                      className="cursor-pointer text-sm"
                    >
                      {size}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Add Category */}
              <Button
                onClick={() => {
                  setError("");
                  setDrawerOpen(true);
                }}
                className="h-10 w-full gap-2 bg-violet-600 px-4 text-sm text-white shadow-sm hover:bg-violet-700 sm:w-auto"
              >
                <Plus size={17} />
                Add Category
              </Button>
            </div>
          </div>

          {/* Error message */}
          {error && !drawerOpen && (
            <div className="mx-5 mt-4 flex items-center justify-between gap-3 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 sm:mx-6">
              <span>{error}</span>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setError("")}
                className="h-7 w-7 text-rose-600"
              >
                <X size={16} />
              </Button>
            </div>
          )}

          {/* Categories table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead>
                <tr className="h-12 border-y border-slate-200 bg-white text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  <th className="w-12 px-5">
                    <button
                      type="button"
                      onClick={toggleAllVisible}
                      aria-label="Select all categories"
                      className={`flex h-5 w-5 items-center justify-center rounded-[4px] border ${
                        allVisibleSelected
                          ? "border-violet-600 bg-violet-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {allVisibleSelected && <Check size={13} />}
                    </button>
                  </th>

                  <th className="min-w-[420px] px-3">
                    Categories
                  </th>

                  <th className="w-[170px] px-3">
                    Total Products
                  </th>

                  <th className="w-[150px] px-3">
                    Total Earning
                  </th>

                  <th className="w-[110px] px-3 text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="h-48 text-center text-sm text-slate-500"
                    >
                      Loading categories...
                    </td>
                  </tr>
                ) : visibleCategories.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="h-48 text-center text-sm text-slate-500"
                    >
                      No categories found.
                    </td>
                  </tr>
                ) : (
                  visibleCategories.map((category) => (
                    <tr
                      key={category.id}
                      className="h-[66px] border-b border-slate-200 transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5">
                        <button
                          type="button"
                          onClick={() => toggleSelection(category.id)}
                          aria-label={`Select ${category.name}`}
                          className={`flex h-5 w-5 items-center justify-center rounded-[4px] border ${
                            selectedIds.includes(category.id)
                              ? "border-violet-600 bg-violet-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {selectedIds.includes(category.id) && (
                            <Check size={13} />
                          )}
                        </button>
                      </td>

                      <td className="px-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <CategoryImage category={category} />

                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-medium text-slate-800">
                              {category.name}
                            </p>

                            <p className="mt-0.5 truncate text-xs text-slate-500">
                              {category.description}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 text-[13px] text-slate-600">
                        {Number(
                          category.totalProducts || 0
                        ).toLocaleString("en-US")}
                      </td>

                      <td className="px-3 text-[13px] text-slate-600">
                        $
                        {Number(
                          category.totalEarning || 0
                        ).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>

                      <td className="px-3">
                        <div className="flex items-center justify-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              aria-label={`More actions for ${category.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100"
                            >
                              <MoreVertical size={17} />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                              align="end"
                              className="w-36"
                            >
                              <DropdownMenuItem
                                onClick={() => deleteCategory(category.id)}
                                className="cursor-pointer gap-2 text-sm text-rose-600 focus:text-rose-600"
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
              {filteredCategories.length} entries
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
                  const showDots =
                    previous && number - previous > 1;

                  return (
                    <span key={number} className="contents">
                      {showDots && (
                        <span className="flex h-9 w-7 items-center justify-center text-sm text-slate-400">
                          ...
                        </span>
                      )}

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setPage(number)}
                        className={`h-9 w-9 border-slate-200 text-sm ${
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

      {drawerOpen && (
        <CategoryDrawer
          categories={categories}
          onClose={() => setDrawerOpen(false)}
          onSave={saveCategory}
          saving={saving}
        />
      )}
    </div>
  );
}

export default function ProductCategoriesPage() {
  return (
    <DashboardLayout>
      <CategoriesContent />
    </DashboardLayout>
  );
}
