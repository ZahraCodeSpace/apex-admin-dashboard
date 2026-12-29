
"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Search,
  Download,
  MoreVertical,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye,
  Trash2,
  Check,
  X,
  MessageSquare,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Dialog,
  DialogContent,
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

const REVIEWS_API = "/api/ecommerce/reviews";

const PAGE_SIZE_OPTIONS = [10, 25, 50];

function RatingStars({ rating, large = false }) {
  return (
    <div
      className="flex items-center gap-[3px]"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${
            large ? "h-5 w-5" : "h-[17px] w-[17px]"
          } ${
            star <= rating
              ? "fill-[#ff9f43] text-[#ff9f43]"
              : "fill-[#c4c4c4] text-[#c4c4c4]"
          }`}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function ReviewStatus({ status }) {
  const published = status === "Published";

  return (
    <Badge
      className={`rounded-[4px] border-0 px-2.5 py-1 text-[12px] font-medium shadow-none ${
        published
          ? "bg-[#e5f7ed] text-[#28c76f] hover:bg-[#e5f7ed]"
          : "bg-[#fff1e3] text-[#ff9f43] hover:bg-[#fff1e3]"
      }`}
    >
      {status}
    </Badge>
  );
}

function StatisticsCard({ statistics }) {
  return (
    <Card className="h-[230px] overflow-hidden rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
      <CardContent className="flex h-full flex-col justify-center p-5">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-center">
          <div className="border-b border-[#ebe9f1] pb-5 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
            <div className="mb-3 flex items-center gap-1">
              <span className="text-[30px] font-semibold leading-none text-[#7367f0]">
                {statistics.average}
              </span>
              <Star className="h-6 w-6 fill-[#7367f0] text-[#7367f0]" />
            </div>

            <p className="text-[14px] font-medium text-[#5d596c]">
              Total {statistics.total} reviews
            </p>

            <p className="mt-1 text-[13px] text-[#a5a3ae]">
              All reviews are from genuine customers
            </p>

            <div className="mt-3 inline-flex rounded-[4px] bg-[#f0efff] px-2.5 py-1 text-[12px] font-medium text-[#7367f0]">
              +{statistics.weekly} This week
            </div>
          </div>

          <div className="space-y-3">
            {statistics.stars.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="w-[48px] shrink-0 text-[12px] text-[#6f6b7d]">
                  {item.label}
                </span>

                <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#f1f0f2]">
                  <div
                    className="h-full rounded-full bg-[#7367f0]"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

                <span className="w-[30px] text-right text-[12px] text-[#a5a3ae]">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function WeeklyStatisticsCard({ statistics }) {
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <Card className="h-[230px] overflow-hidden rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
      <CardContent className="flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[16px] font-semibold text-[#5d596c]">
              Reviews statistics
            </h3>

            <p className="mt-2 text-[13px] text-[#6f6b7d]">
              {statistics.newReviews} New Reviews
              <span className="ml-2 rounded-[4px] bg-[#e5f7ed] px-2 py-1 text-[11px] font-medium text-[#28c76f]">
                +12.4%
              </span>
            </p>
          </div>

          <MessageSquare className="h-5 w-5 text-[#a5a3ae]" />
        </div>

        <div className="mt-2 flex items-end justify-between gap-3">
          <div className="shrink-0">
            <div className="flex items-center gap-3">
              <p className="text-[22px] font-semibold text-[#28c76f]">
                {statistics.positiveRate}%
              </p>

              <p className="text-[12px] text-[#6f6b7d]">
                Positive reviews
              </p>
            </div>

            <p className="mt-2 text-[12px] text-[#a5a3ae]">
              Weekly Report
            </p>
          </div>

          <div className="flex h-[95px] flex-1 items-end justify-end gap-[17px] pr-2">
            {statistics.weeklyReports.map((value, index) => (
              <div
                key={index}
                className="flex h-full w-[15px] shrink-0 flex-col items-center justify-end gap-2"
              >
                <div
                  className={`w-full rounded-t-full ${
                    index === 4 ? "bg-[#28c76f]" : "bg-[#d9f4e7]"
                  }`}
                  style={{ height: `${Math.min(value * 1.15, 100)}%` }}
                />

                <span className="text-[11px] text-[#a5a3ae]">
                  {days[index]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ReviewDetailsDialog({ review, open, onOpenChange }) {
  if (!review) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[590px] rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-[#5d596c]">
            Review Details
          </DialogTitle>
        </DialogHeader>

        <div className="mt-3 space-y-5">
          <div className="flex items-center gap-4">
            <img
              src={review.image}
              alt={review.product}
              className="h-[76px] w-[76px] rounded-lg border border-[#ebe9f1] bg-white object-contain p-2"
              onError={(event) => {
                event.currentTarget.src = "/images/placeholder.png";
              }}
            />

            <div>
              <h3 className="text-[16px] font-semibold text-[#5d596c]">
                {review.product}
              </h3>

              <p className="mt-1 text-[13px] text-[#a5a3ae]">
                {review.description}
              </p>
            </div>
          </div>

          <div className="h-px bg-[#ebe9f1]" />

          <div className="flex items-center gap-3">
            <img
              src={review.avatar}
              alt={review.reviewer}
              className="h-11 w-11 rounded-full object-cover"
            />

            <div>
              <p className="text-[14px] font-semibold text-[#5d596c]">
                {review.reviewer}
              </p>

              <p className="text-[12px] text-[#a5a3ae]">
                {review.email}
              </p>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <RatingStars rating={review.rating} large />
              <ReviewStatus status={review.status} />
            </div>

            <p className="mt-3 text-[14px] leading-7 text-[#6f6b7d]">
              {review.review}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#ebe9f1] pt-4 text-[13px] text-[#a5a3ae]">
            <span>Review date</span>
            <span className="font-medium text-[#6f6b7d]">
              {review.date}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function ManageReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [pageSize, setPageSize] = useState("10");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadReviews() {
      setLoading(true);

      try {
        const response = await fetch(REVIEWS_API);

        if (!response.ok) {
          throw new Error("Could not load reviews");
        }

        const reviewsData = await response.json();

        if (cancelled) return;

        const originalReviews = Array.isArray(reviewsData?.reviews)
          ? reviewsData.reviews
          : [];

        setReviews(originalReviews);
        setStatistics(reviewsData?.statistics || null);
      } catch (error) {
        console.error("Manage Reviews loading error:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadReviews();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredReviews = useMemo(() => {
    const query = search.trim().toLowerCase();

    return reviews.filter((review) => {
      const matchesSearch =
        !query ||
        (review.product || "").toLowerCase().includes(query) ||
        (review.reviewer || "").toLowerCase().includes(query) ||
        (review.review || "").toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || review.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reviews, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReviews.length / Number(pageSize))
  );

  const startIndex = (currentPage - 1) * Number(pageSize);

  const visibleReviews = filteredReviews.slice(
    startIndex,
    startIndex + Number(pageSize)
  );

  const startEntry =
    filteredReviews.length === 0 ? 0 : startIndex + 1;

  const endEntry = Math.min(
    startIndex + Number(pageSize),
    filteredReviews.length
  );

  useEffect(() => {
    setCurrentPage(1);
    setSelectedIds([]);
  }, [search, statusFilter, pageSize]);

  function toggleSelected(id) {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function toggleAllVisible(checked) {
    if (checked) {
      setSelectedIds((previous) => [
        ...new Set([
          ...previous,
          ...visibleReviews.map((item) => item.id),
        ]),
      ]);
    } else {
      const visibleIds = visibleReviews.map((item) => item.id);

      setSelectedIds((previous) =>
        previous.filter((id) => !visibleIds.includes(id))
      );
    }
  }

  function deleteReview(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    setReviews((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setSelectedIds((previous) =>
      previous.filter((item) => item !== id)
    );
  }

  function updateReviewStatus(review) {
    const nextStatus =
      review.status === "Published" ? "Pending" : "Published";

    setReviews((previous) =>
      previous.map((item) =>
        item.id === review.id
          ? { ...item, status: nextStatus }
          : item
      )
    );
  }

  function exportReviews() {
    const headers = [
      "Product",
      "Reviewer",
      "Email",
      "Rating",
      "Review",
      "Date",
      "Status",
    ];

    const rows = filteredReviews.map((review) =>
      [
        review.product,
        review.reviewer,
        review.email,
        review.rating,
        review.review,
        review.date,
        review.status,
      ]
        .map((value) =>
          `"${String(value ?? "").replaceAll('"', '""')}"`
        )
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "product-reviews.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  const allVisibleSelected =
    visibleReviews.length > 0 &&
    visibleReviews.every((review) =>
      selectedIds.includes(review.id)
    );

  return (
    <DashboardLayout>
      <div className="min-w-0 space-y-6 pb-8">
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {statistics ? (
            <>
              <StatisticsCard statistics={statistics} />
              <WeeklyStatisticsCard statistics={statistics} />
            </>
          ) : (
            <>
              <Card className="h-[190px] animate-pulse rounded-lg bg-white" />
              <Card className="h-[190px] animate-pulse rounded-lg bg-white" />
            </>
          )}
        </section>

        <Card className="overflow-hidden rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
          <div className="flex flex-col gap-3 border-b border-[#ebe9f1] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full sm:max-w-[280px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a5a3ae]" />

              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search Product"
                className="h-[42px] rounded-[5px] border-[#dbdade] pl-9 text-[14px] shadow-none placeholder:text-[#a5a3ae] focus-visible:ring-[#7367f0]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select value={pageSize} onValueChange={setPageSize}>
                <SelectTrigger className="h-[42px] w-[88px] rounded-[5px] border-[#dbdade] text-[13px] shadow-none">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  className="z-[100] min-w-[88px] rounded-[6px] border border-[#ebe9f1] bg-white p-1 shadow-lg"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <SelectItem
                      key={size}
                      value={String(size)}
                      className="min-h-[36px] cursor-pointer rounded-[4px] px-3 py-2 text-[13px]"
                    >
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
              >
                <SelectTrigger className="h-[42px] w-[115px] rounded-[5px] border-[#dbdade] text-[13px] shadow-none">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  className="z-[100] min-w-[115px] rounded-[6px] border border-[#ebe9f1] bg-white p-1 shadow-lg"
                >
                  <SelectItem
                    value="All"
                    className="min-h-[38px] cursor-pointer rounded-[4px] px-3 py-2 text-[13px]"
                  >
                    All
                  </SelectItem>

                  <SelectItem
                    value="Published"
                    className="min-h-[38px] cursor-pointer rounded-[4px] px-3 py-2 text-[13px]"
                  >
                    Published
                  </SelectItem>

                  <SelectItem
                    value="Pending"
                    className="min-h-[38px] cursor-pointer rounded-[4px] px-3 py-2 text-[13px]"
                  >
                    Pending
                  </SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={exportReviews}
                className="h-[42px] gap-2 rounded-[5px] border-[#dbdade] px-4 text-[13px] font-medium text-[#6f6b7d] shadow-none hover:bg-[#f8f7fa]"
              >
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1120px] border-collapse text-left">
              <thead>
                <tr className="h-[48px] border-b border-[#ebe9f1] bg-white">
                  <th className="w-[52px] px-5">
                    <Checkbox
                      checked={allVisibleSelected}
                      onCheckedChange={toggleAllVisible}
                      aria-label="Select all reviews"
                    />
                  </th>

                  <th className="w-[255px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
                    Product
                  </th>

                  <th className="w-[205px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
                    Reviewer
                  </th>

                  <th className="min-w-[290px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
                    Review
                  </th>

                  <th className="w-[125px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
                    Date
                  </th>

                  <th className="w-[110px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
                    Status
                  </th>

                  <th className="w-[65px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="h-[180px] text-center text-[14px] text-[#a5a3ae]"
                    >
                      Loading reviews...
                    </td>
                  </tr>
                ) : visibleReviews.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="h-[180px] text-center text-[14px] text-[#a5a3ae]"
                    >
                      No reviews found.
                    </td>
                  </tr>
                ) : (
                  visibleReviews.map((review) => (
                    <tr
                      key={review.id}
                      className="border-b border-[#ebe9f1] transition-colors hover:bg-[#fafafa]"
                    >
                      <td className="px-5 py-4 align-middle">
                        <Checkbox
                          checked={selectedIds.includes(review.id)}
                          onCheckedChange={() =>
                            toggleSelected(review.id)
                          }
                          aria-label={`Select review by ${review.reviewer}`}
                        />
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <div className="flex items-center gap-3">
                          <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[5px] border border-[#f1f0f2] bg-white">
                            <img
                              src={review.image}
                              alt={review.product}
                              className="h-full w-full object-contain p-1"
                              onError={(event) => {
                                event.currentTarget.src =
                                  "/images/placeholder.png";
                              }}
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold leading-5 text-[#5d596c]">
                              {review.product}
                            </p>

                            <p className="line-clamp-2 text-[12px] leading-[18px] text-[#a5a3ae]">
                              {review.description}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={review.avatar}
                            alt={review.reviewer}
                            className="h-[36px] w-[36px] shrink-0 rounded-full object-cover"
                          />

                          <div className="min-w-0">
                            <p className="text-[13px] font-medium leading-5 text-[#7367f0]">
                              {review.reviewer}
                            </p>

                            <p className="truncate text-[11px] text-[#a5a3ae]">
                              {review.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <div className="space-y-1.5">
                          <RatingStars rating={review.rating} />

                          <p className="line-clamp-2 text-[13px] leading-[19px] text-[#6f6b7d]">
                            {review.review}
                          </p>
                        </div>
                      </td>

                      <td className="px-3 py-4 align-middle text-[12px] text-[#6f6b7d]">
                        {review.date}
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <ReviewStatus status={review.status} />
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            aria-label={`Actions for ${review.product}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-[#6f6b7d] outline-none transition-colors hover:bg-[#f3f2f5] focus-visible:ring-2 focus-visible:ring-[#7367f0]"
                          >
                            <MoreVertical className="h-[18px] w-[18px]" />
                          </DropdownMenuTrigger>

                          <DropdownMenuContent
                            align="end"
                            className="w-[185px]"
                          >
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedReview(review);
                                setDetailsOpen(true);
                              }}
                              className="cursor-pointer gap-2 text-[13px]"
                            >
                              <Eye className="h-4 w-4" />
                              View details
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() => updateReviewStatus(review)}
                              className="cursor-pointer gap-2 text-[13px]"
                            >
                              {review.status === "Published" ? (
                                <>
                                  <X className="h-4 w-4" />
                                  Mark as pending
                                </>
                              ) : (
                                <>
                                  <Check className="h-4 w-4" />
                                  Publish review
                                </>
                              )}
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              onClick={() => deleteReview(review.id)}
                              className="cursor-pointer gap-2 text-[13px] text-red-500 focus:text-red-500"
                            >
                              <Trash2 className="h-4 w-4" />
                              Delete review
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#ebe9f1] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-[#a5a3ae]">
              Showing {startEntry} to {endEntry} of{" "}
              {filteredReviews.length} entries

              {selectedIds.length > 0 && (
                <span className="ml-2 font-medium text-[#7367f0]">
                  ({selectedIds.length} selected)
                </span>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none"
                aria-label="First page"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              )
                .slice(
                  Math.max(
                    0,
                    Math.min(currentPage - 3, totalPages - 5)
                  ),
                  Math.max(5, Math.min(currentPage + 2, totalPages))
                )
                .map((page) => (
                  <Button
                    key={page}
                    variant={
                      currentPage === page ? "default" : "outline"
                    }
                    onClick={() => setCurrentPage(page)}
                    className={`h-[34px] min-w-[34px] rounded-[5px] px-2 text-[13px] shadow-none ${
                      currentPage === page
                        ? "bg-[#7367f0] text-white hover:bg-[#685dd8]"
                        : "border-[#ebe9f1] text-[#6f6b7d]"
                    }`}
                  >
                    {page}
                  </Button>
                ))}

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none"
                aria-label="Last page"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        <ReviewDetailsDialog
          review={selectedReview}
          open={detailsOpen}
          onOpenChange={setDetailsOpen}
        />
      </div>
    </DashboardLayout>
  );
}
