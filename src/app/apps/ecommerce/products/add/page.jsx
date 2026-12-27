
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import {
  ArrowLeft,
  Upload,
  ImagePlus,
  X,
  Plus,
  Trash2,
  ChevronDown,
  Check,
  Package,
  Truck,
  Globe,
  SlidersHorizontal,
  Settings,
  Tag,
  RotateCcw,
  Save,
  Send,
  Link as LinkIcon,
  Info,
  Eye,
  Barcode,
  DollarSign,
  Boxes,
  Image as ImageIcon,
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

const INVENTORY_TABS = [
  { id: "restock", label: "Restock", icon: RotateCcw },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "delivery", label: "Global Delivery", icon: Globe },
  { id: "attributes", label: "Attributes", icon: SlidersHorizontal },
  { id: "advanced", label: "Advanced", icon: Settings },
];

const CATEGORIES = [
  "Electronics",
  "Accessories",
  "Shoes",
  "Office",
  "Home Decor",
];

const VENDORS = [
  "Apple",
  "Samsung",
  "Nike",
  "Amazon",
  "Sony",
  "Other",
];

function SectionTitle({ children, description }) {
  return (
    <div className="mb-5">
      <h2 className="text-base font-semibold text-slate-800">
        {children}
      </h2>

      {description && (
        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

function Field({ label, required, children, description }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        {label}
        {required && (
          <span className="ml-1 text-rose-500">*</span>
        )}
      </label>

      {children}

      {description && (
        <p className="text-xs text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

function FormInput({
  value,
  onChange,
  placeholder,
  type = "text",
  ...props
}) {
  return (
    <Input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
      className="h-10 border-slate-200 text-sm shadow-none placeholder:text-slate-400 focus-visible:ring-violet-500"
      {...props}
    />
  );
}

function SelectField({ value, onChange, options, placeholder }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        <span className={value ? "truncate" : "truncate text-slate-400"}>
          {value || placeholder}
        </span>

        <ChevronDown size={16} className="ml-2 shrink-0 text-slate-400" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="max-h-64 w-[var(--radix-dropdown-menu-trigger-width)] min-w-[var(--radix-dropdown-menu-trigger-width)] overflow-y-auto"
      >
        {options.map((option) => (
          <DropdownMenuItem
            key={option}
            onClick={() => onChange(option)}
            className="min-h-10 cursor-pointer text-sm"
          >
            <span className="flex-1">{option}</span>

            {value === option && (
              <Check size={16} className="text-violet-600" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? "bg-violet-600" : "bg-slate-200"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-200 ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

function ProductInformation({ form, update }) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <SectionTitle description="Add the basic information about your product.">
          Product Information
        </SectionTitle>

        <div className="space-y-5">
          <Field label="Product Name" required>
            <FormInput
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Enter product name"
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="SKU">
              <FormInput
                value={form.sku}
                onChange={(e) => update("sku", e.target.value)}
                placeholder="e.g. PRD-12345"
              />
            </Field>

            <Field label="Barcode">
              <div className="relative">
                <Barcode
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <FormInput
                  value={form.barcode}
                  onChange={(e) => update("barcode", e.target.value)}
                  placeholder="Enter barcode"
                  className="pl-10"
                />
              </div>
            </Field>
          </div>

          <Field
            label="Description"
            description="A short description helps customers understand your product."
          >
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Write a description for your product..."
              rows={5}
              className="w-full resize-y rounded-md border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 shadow-none outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </Field>
        </div>
      </CardContent>
    </Card>
  );
}

function ProductImage({ image, setImage, imageInputRef }) {
  const [imageUrl, setImageUrl] = useState("");

  function uploadImage(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  }

  function addImageFromUrl() {
    const url = window.prompt("Enter image URL:");

    if (!url) return;

    try {
      const parsedUrl = new URL(url);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        alert("Please enter a valid image URL.");
        return;
      }

      setImage(url);
      setImageUrl(url);
    } catch {
      alert("Please enter a valid image URL.");
    }
  }

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Product Image</SectionTitle>

          <Button
            type="button"
            variant="ghost"
            onClick={addImageFromUrl}
            className="h-9 gap-2 px-2 text-sm font-medium text-violet-600 hover:bg-violet-50 hover:text-violet-700"
          >
            <LinkIcon size={15} />
            Add media from URL
          </Button>
        </div>

        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          onChange={uploadImage}
          className="hidden"
        />

        {image ? (
          <div className="relative flex min-h-[220px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="relative h-48 w-full max-w-[280px]">
              <Image
                src={image}
                alt="Product preview"
                fill
                unoptimized
                className="object-contain"
                sizes="280px"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setImage("");
                setImageUrl("");
              }}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:bg-rose-50 hover:text-rose-600"
              aria-label="Remove image"
            >
              <X size={17} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="flex min-h-[220px] w-full flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/60 px-5 py-8 text-center transition-colors hover:border-violet-400 hover:bg-violet-50/40"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
              <ImagePlus size={23} />
            </span>

            <span className="text-base font-medium text-slate-700">
              Drag and Drop Your Image Here
            </span>

            <span className="mt-2 text-sm text-slate-400">
              or
            </span>

            <span className="mt-3 rounded-md bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
              Browse Image
            </span>

            <span className="mt-3 text-xs text-slate-400">
              JPG, PNG or WEBP · Maximum 5 MB
            </span>
          </button>
        )}

        {image && (
          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => imageInputRef.current?.click()}
              className="h-9 gap-2 text-sm"
            >
              <Upload size={15} />
              Change Image
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ProductVariants({ variants, setVariants }) {
  function addVariant() {
    setVariants((current) => [
      ...current,
      {
        id: Date.now(),
        option: "Size",
        value: "",
      },
    ]);
  }

  function updateVariant(id, key, value) {
    setVariants((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  }

  function removeVariant(id) {
    setVariants((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <SectionTitle description="Add options such as size, color, or material.">
          Product Variants
        </SectionTitle>

        <div className="space-y-3">
          {variants.map((variant) => (
            <div
              key={variant.id}
              className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_1.7fr_40px]"
            >
              <Field label="Option">
                <SelectField
                  value={variant.option}
                  onChange={(value) =>
                    updateVariant(variant.id, "option", value)
                  }
                  options={["Size", "Color", "Material", "Style"]}
                  placeholder="Select option"
                />
              </Field>

              <Field label="Variant Value">
                <FormInput
                  value={variant.value}
                  onChange={(e) =>
                    updateVariant(variant.id, "value", e.target.value)
                  }
                  placeholder="e.g. Small, Red, Cotton"
                />
              </Field>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeVariant(variant.id)}
                className="h-10 w-10 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                aria-label="Remove variant"
              >
                <X size={17} />
              </Button>
            </div>
          ))}
        </div>

        <Button
          type="button"
          onClick={addVariant}
          className="mt-4 h-9 gap-2 bg-violet-600 text-sm text-white hover:bg-violet-700"
        >
          <Plus size={16} />
          Add Another Option
        </Button>
      </CardContent>
    </Card>
  );
}

function PricingCard({ form, update }) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <SectionTitle>Pricing</SectionTitle>

        <div className="space-y-5">
          <Field label="Base Price" required>
            <div className="relative">
              <DollarSign
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <FormInput
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => update("price", e.target.value)}
                placeholder="Enter base price"
                className="pl-9"
              />
            </div>
          </Field>

          <Field label="Discounted Price">
            <div className="relative">
              <DollarSign
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <FormInput
                type="number"
                min="0"
                value={form.discountPrice}
                onChange={(e) => update("discountPrice", e.target.value)}
                placeholder="Enter discounted price"
                className="pl-9"
              />
            </div>
          </Field>

          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div>
              <p className="text-sm font-medium text-slate-700">
                Charge tax on this product
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Apply tax during checkout.
              </p>
            </div>

            <Toggle
              checked={form.tax}
              onChange={(value) => update("tax", value)}
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-700">
                In Stock
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Make this product available.
              </p>
            </div>

            <Toggle
              checked={form.inStock}
              onChange={(value) => update("inStock", value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function OrganizeCard({ form, update }) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <SectionTitle>Organize</SectionTitle>

        <div className="space-y-4">
          <Field label="Vendor">
            <SelectField
              value={form.vendor}
              onChange={(value) => update("vendor", value)}
              options={VENDORS}
              placeholder="Select vendor"
            />
          </Field>

          <Field label="Category" required>
            <SelectField
              value={form.category}
              onChange={(value) => update("category", value)}
              options={CATEGORIES}
              placeholder="Select category"
            />
          </Field>

          <Field label="Collection">
            <SelectField
              value={form.collection}
              onChange={(value) => update("collection", value)}
              options={[
                "New Arrivals",
                "Best Sellers",
                "Featured Products",
                "Summer Collection",
                "Winter Collection",
              ]}
              placeholder="Select collection"
            />
          </Field>

          <Field label="Status">
            <SelectField
              value={form.status}
              onChange={(value) => update("status", value)}
              options={["Publish", "Inactive", "Scheduled"]}
              placeholder="Select status"
            />
          </Field>

          <Field label="Tags">
            <FormInput
              value={form.tags}
              onChange={(e) => update("tags", e.target.value)}
              placeholder="Fashion, Trending, Summer"
            />

            <p className="text-xs text-slate-400">
              Separate tags with commas.
            </p>
          </Field>
        </div>
      </CardContent>
    </Card>
  );
}

function InventoryCard({ form, update }) {
  const [activeTab, setActiveTab] = useState("restock");

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5 sm:p-6">
        <SectionTitle>Inventory</SectionTitle>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-[155px_1fr]">
          <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-3 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:pb-0 md:pr-4">
            {INVENTORY_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? "bg-violet-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="min-w-0">
            {activeTab === "restock" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Options
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Add stock to your product inventory.
                  </p>
                </div>

                <Field label="Add to Stock">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <FormInput
                      type="number"
                      min="0"
                      value={form.restock}
                      onChange={(e) => update("restock", e.target.value)}
                      placeholder="Quantity"
                    />

                    <Button
                      type="button"
                      onClick={() => {
                        const amount = Number(form.restock);

                        if (!Number.isInteger(amount) || amount <= 0) {
                          alert("Enter a valid stock quantity.");
                          return;
                        }

                        update("quantity", String(Number(form.quantity || 0) + amount));
                        update("restock", "");
                        alert(`${amount} units added to stock.`);
                      }}
                      className="h-10 shrink-0 bg-violet-600 text-sm text-white hover:bg-violet-700"
                    >
                      Confirm
                    </Button>
                  </div>
                </Field>

                <div className="rounded-md bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-500">
                      Current stock quantity
                    </span>
                    <span className="text-base font-semibold text-slate-800">
                      {form.quantity || "0"}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="text-sm text-slate-500">
                      SKU
                    </span>
                    <span className="text-sm font-medium text-slate-700">
                      {form.sku || "Not assigned"}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800">
                  Shipping Information
                </h3>

                <Field label="Weight (kg)">
                  <FormInput
                    type="number"
                    min="0"
                    value={form.weight}
                    onChange={(e) => update("weight", e.target.value)}
                    placeholder="e.g. 1.5"
                  />
                </Field>

                <div className="grid grid-cols-3 gap-3">
                  {["Length", "Width", "Height"].map((item) => (
                    <Field key={item} label={`${item} (cm)`}>
                      <FormInput
                        type="number"
                        min="0"
                        value={form[item.toLowerCase()]}
                        onChange={(e) =>
                          update(item.toLowerCase(), e.target.value)
                        }
                        placeholder="0"
                      />
                    </Field>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-md bg-slate-50 p-3">
                  <span className="text-sm text-slate-600">
                    This is a physical product
                  </span>

                  <Toggle
                    checked={form.physical}
                    onChange={(value) => update("physical", value)}
                  />
                </div>
              </div>
            )}

            {activeTab === "delivery" && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800">
                  Global Delivery
                </h3>

                <p className="text-sm leading-6 text-slate-500">
                  Choose whether this product can be shipped internationally.
                </p>

                <div className="flex items-center justify-between rounded-md border border-slate-200 p-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      International Shipping
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Allow orders from other countries.
                    </p>
                  </div>

                  <Toggle
                    checked={form.international}
                    onChange={(value) => update("international", value)}
                  />
                </div>

                <Field label="Country of Origin">
                  <FormInput
                    value={form.origin}
                    onChange={(e) => update("origin", e.target.value)}
                    placeholder="e.g. Germany"
                  />
                </Field>
              </div>
            )}

            {activeTab === "attributes" && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800">
                  Product Attributes
                </h3>

                <Field label="Material">
                  <FormInput
                    value={form.material}
                    onChange={(e) => update("material", e.target.value)}
                    placeholder="e.g. Aluminum"
                  />
                </Field>

                <Field label="Color">
                  <FormInput
                    value={form.color}
                    onChange={(e) => update("color", e.target.value)}
                    placeholder="e.g. Black"
                  />
                </Field>

                <Field label="Model">
                  <FormInput
                    value={form.model}
                    onChange={(e) => update("model", e.target.value)}
                    placeholder="Enter model"
                  />
                </Field>
              </div>
            )}

            {activeTab === "advanced" && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-800">
                  Advanced Settings
                </h3>

                <div className="flex items-center justify-between rounded-md border border-slate-200 p-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      Allow customer reviews
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Customers can leave reviews.
                    </p>
                  </div>

                  <Toggle
                    checked={form.allowReviews}
                    onChange={(value) => update("allowReviews", value)}
                  />
                </div>

                <div className="flex items-center justify-between rounded-md border border-slate-200 p-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      Featured Product
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Highlight this product in your store.
                    </p>
                  </div>

                  <Toggle
                    checked={form.featured}
                    onChange={(value) => update("featured", value)}
                  />
                </div>

                <Field label="SEO Title">
                  <FormInput
                    value={form.seoTitle}
                    onChange={(e) => update("seoTitle", e.target.value)}
                    placeholder="Search engine title"
                  />
                </Field>

                <Field label="SEO Description">
                  <FormInput
                    value={form.seoDescription}
                    onChange={(e) => update("seoDescription", e.target.value)}
                    placeholder="Search engine description"
                  />
                </Field>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const INITIAL_FORM = {
  name: "",
  sku: "",
  barcode: "",
  description: "",
  price: "",
  discountPrice: "",
  tax: true,
  inStock: true,
  vendor: "",
  category: "",
  collection: "",
  status: "Publish",
  tags: "",
  quantity: "0",
  restock: "",
  weight: "",
  length: "",
  width: "",
  height: "",
  physical: true,
  international: false,
  origin: "",
  material: "",
  color: "",
  model: "",
  allowReviews: true,
  featured: false,
  seoTitle: "",
  seoDescription: "",
};

function AddProductContent() {
  const router = useRouter();
  const imageInputRef = useRef(null);

  const [form, setForm] = useState(INITIAL_FORM);
  const [image, setImage] = useState("");
  const [variants, setVariants] = useState([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function update(key, value) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function saveProduct(mode) {
    if (saving) return;

    if (mode === "publish") {
      if (!form.name.trim()) {
        alert("Please enter a product name.");
        return;
      }

      if (!form.price || Number(form.price) <= 0) {
        alert("Please enter a valid base price.");
        return;
      }

      if (!form.category) {
        alert("Please select a product category.");
        return;
      }
    }

    const product = {
      id: `product-${Date.now()}`,
      name: form.name.trim() || "Untitled Product",
      description: form.description,
      category: form.category || "Uncategorized",
      image: image,
      price: form.discountPrice || form.price || "0",
      originalPrice: form.price || "0",
      quantity: Number(form.quantity || 0),
      stock: form.inStock,
      status: mode === "draft" ? "Inactive" : form.status,
      sku: form.sku,
      barcode: form.barcode,
      vendor: form.vendor,
      collection: form.collection,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      tax: form.tax,
      variants: variants.filter((item) => item.value.trim()),
      shipping: {
        weight: form.weight,
        length: form.length,
        width: form.width,
        height: form.height,
        physical: form.physical,
        international: form.international,
        origin: form.origin,
      },
      attributes: {
        material: form.material,
        color: form.color,
        model: form.model,
      },
      settings: {
        allowReviews: form.allowReviews,
        featured: form.featured,
        seoTitle: form.seoTitle,
        seoDescription: form.seoDescription,
      },
      createdAt: new Date().toISOString(),
      isDraft: mode === "draft",
    };

    try {
      setSaving(true);

      const existing = JSON.parse(
        localStorage.getItem("apex-ecommerce-products") || "[]"
      );

      localStorage.setItem(
        "apex-ecommerce-products",
        JSON.stringify([...existing, product])
      );

      setMessage(
        mode === "draft"
          ? "Product saved as a draft."
          : "Product published successfully."
      );

      setTimeout(() => setMessage(""), 5000);
    } catch (error) {
      console.error("Save product error:", error);
      alert("Unable to save the product in this browser.");
    } finally {
      setSaving(false);
    }
  }

  function discardProduct() {
    const confirmed = window.confirm(
      "Are you sure you want to discard this product? All entered information will be lost."
    );

    if (confirmed) {
      router.push("/apps/ecommerce/products/list");
    }
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => router.push("/apps/ecommerce/products/list")}
            className="mt-0.5 h-10 w-10 shrink-0 border-slate-200 text-slate-600"
            aria-label="Back to products"
          >
            <ArrowLeft size={18} />
          </Button>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
              Add a New Product
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create and organize a new product for your store.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={discardProduct}
            className="h-10 border-slate-200 px-4 text-sm text-slate-600"
          >
            Discard
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={saving}
            onClick={() => saveProduct("draft")}
            className="h-10 border-violet-200 bg-violet-50 px-4 text-sm text-violet-700 hover:bg-violet-100"
          >
            <Save size={16} className="mr-2" />
            Save Draft
          </Button>

          <Button
            type="button"
            disabled={saving}
            onClick={() => saveProduct("publish")}
            className="h-10 bg-violet-600 px-4 text-sm text-white hover:bg-violet-700"
          >
            <Send size={15} className="mr-2" />
            {saving ? "Saving..." : "Publish Product"}
          </Button>
        </div>
      </div>

      {message && (
        <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          <Check size={17} />
          {message}
        </div>
      )}

      {/* Main form layout */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,0.9fr)]">
        {/* Left column */}
        <div className="min-w-0 space-y-5">
          <ProductInformation form={form} update={update} />

          <ProductImage
            image={image}
            setImage={setImage}
            imageInputRef={imageInputRef}
          />

          <ProductVariants
            variants={variants}
            setVariants={setVariants}
          />

          <InventoryCard form={form} update={update} />
        </div>

        {/* Right column */}
        <div className="min-w-0 space-y-5">
          <PricingCard form={form} update={update} />

          <OrganizeCard form={form} update={update} />

          <Card className="border-slate-200 bg-slate-50 shadow-none">
            <CardContent className="flex gap-3 p-4">
              <Info
                size={19}
                className="mt-0.5 shrink-0 text-slate-500"
              />

              <div>
                <p className="text-sm font-medium text-slate-700">
                  Product visibility
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Published products can be displayed in your store.
                  Draft products are saved but are not published.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          onClick={discardProduct}
          className="h-10 text-sm text-slate-500 hover:text-rose-600"
        >
          Discard Changes
        </Button>

        <div className="flex flex-wrap justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={saving}
            onClick={() => saveProduct("draft")}
            className="h-10 border-violet-200 text-sm text-violet-700"
          >
            <Save size={15} className="mr-2" />
            Save Draft
          </Button>

          <Button
            type="button"
            disabled={saving}
            onClick={() => saveProduct("publish")}
            className="h-10 bg-violet-600 text-sm text-white hover:bg-violet-700"
          >
            <Send size={15} className="mr-2" />
            Publish Product
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AddProductPage() {
  return (
    <DashboardLayout>
      <AddProductContent />
    </DashboardLayout>
  );
}
