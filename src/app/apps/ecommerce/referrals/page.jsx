"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Copy,
  DollarSign,
  Download,
  Gift,
  IdCard,
  Infinity as InfinityIcon,
  Rocket,
  Send,
  UsersRound,
} from "lucide-react";

const REFERRALS_API = "/api/ecommerce/referrals";

const PAGE_SIZE_OPTIONS = [10, 25, 50];

const DEFAULT_STATISTICS = {
  totalEarning: 24983,
  unpaidEarning: 8647,
  signups: 2367,
  conversionRate: 4.5,
};

const STAT_CARDS = [
  {
    key: "totalEarning",
    title: "Total Earning",
    icon: DollarSign,
    tone: "bg-[#f0edff] text-[#7367f0]",
    format: "currency",
  },
  {
    key: "unpaidEarning",
    title: "Unpaid Earning",
    icon: Gift,
    tone: "bg-[#e5f8ee] text-[#28c76f]",
    format: "currency",
  },
  {
    key: "signups",
    title: "Signups",
    icon: UsersRound,
    tone: "bg-[#fff0f0] text-[#ea5455]",
    format: "number",
  },
  {
    key: "conversionRate",
    title: "Conversion Rate",
    icon: InfinityIcon,
    tone: "bg-[#e5f9fa] text-[#00cfe8]",
    format: "percentage",
  },
];

const REFERRAL_STEPS = [
  {
    icon: Rocket,
    description: "Create & validate your referral link and get",
    reward: "$50",
  },
  {
    icon: IdCard,
    description: "For every new signup you get",
    reward: "10%",
  },
  {
    icon: Send,
    description: "Get other friends to generate link and get",
    reward: "$100",
  },
];

const SOCIAL_LINKS = {
  github: "https://github.com/ZahraCodeSpace",
  instagram: "https://www.instagram.com/zahrakh__dev/",
};

function formatCurrency(value) {
  return `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

function formatAmount(value) {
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

function StatisticCard({ item, statistics }) {
  const Icon = item.icon;
  const rawValue = statistics[item.key];

  let value = rawValue;

  if (item.format === "currency") {
    value = formatCurrency(rawValue);
  }

  if (item.format === "number") {
    value = Number(rawValue || 0).toLocaleString("en-US");
  }

  if (item.format === "percentage") {
    value = `${Number(rawValue || 0).toFixed(1)}%`;
  }

  return (
    <Card className="min-w-0 rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
      <CardContent className="flex min-h-[112px] items-center justify-between gap-3 p-5 sm:p-6">
        <div className="min-w-0">
          <p className="text-[23px] font-semibold leading-tight tracking-[-0.4px] text-[#5d596c] sm:text-[25px]">
            {value}
          </p>

          <p className="mt-2 text-[13px] font-medium text-[#8a8697] sm:text-[14px]">
            {item.title}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 ${item.tone}`}
        >
          <Icon className="h-[21px] w-[21px] sm:h-[23px] sm:w-[23px]" />
        </div>
      </CardContent>
    </Card>
  );
}

function ReferralStatus({ status }) {
  const isPaid = status === "Paid";

  return (
    <Badge
      className={`rounded-[4px] border-0 px-2.5 py-1 text-[12px] font-medium shadow-none hover:opacity-100 ${
        isPaid
          ? "bg-[#e5f7ed] text-[#28c76f]"
          : "bg-[#fff1e3] text-[#ff9f43]"
      }`}
    >
      {status}
    </Badge>
  );
}

function ReferralTable({
  referrals,
  loading,
  page,
  pageSize,
  selectedIds,
  onToggleRow,
  onTogglePage,
}) {
  const startIndex = (page - 1) * pageSize;

  const visibleReferrals = referrals.slice(
    startIndex,
    startIndex + pageSize
  );

  const allVisibleSelected =
    visibleReferrals.length > 0 &&
    visibleReferrals.every((referral) =>
      selectedIds.includes(referral.id)
    );

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[900px] border-collapse text-left">
        <TableHeader>
          <TableRow className="h-[48px] border-b border-[#ebe9f1] bg-white hover:bg-white">
            <TableHead className="w-[54px] px-5">
              <Checkbox
                checked={allVisibleSelected}
                onCheckedChange={onTogglePage}
                aria-label="Select all visible referrals"
              />
            </TableHead>

            <TableHead className="min-w-[300px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
              Users
            </TableHead>

            <TableHead className="w-[155px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
              Referred ID
            </TableHead>

            <TableHead className="w-[145px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
              Status
            </TableHead>

            <TableHead className="w-[155px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
              Value
            </TableHead>

            <TableHead className="w-[145px] px-3 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#6f6b7d]">
              Earning
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-[150px] text-center text-[14px] text-[#8a8697]"
              >
                Loading referred users...
              </TableCell>
            </TableRow>
          ) : visibleReferrals.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-[150px] text-center text-[14px] text-[#8a8697]"
              >
                No referred users found.
              </TableCell>
            </TableRow>
          ) : (
            visibleReferrals.map((referral) => (
              <TableRow
                key={referral.id}
                className="h-[62px] border-b border-[#ebe9f1] transition-colors hover:bg-[#faf9fc]"
              >
                <TableCell className="px-5 py-2">
                  <Checkbox
                    checked={selectedIds.includes(referral.id)}
                    onCheckedChange={(checked) =>
                      onToggleRow(referral.id, checked)
                    }
                    aria-label={`Select ${referral.user}`}
                  />
                </TableCell>

                <TableCell className="px-3 py-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="h-[36px] w-[36px] shrink-0">
                      <AvatarImage
                        src={referral.avatar}
                        alt={referral.user}
                      />

                      <AvatarFallback className="bg-[#f0edff] text-[12px] font-semibold text-[#7367f0]">
                        {getInitials(referral.user)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-medium text-[#5d596c]">
                        {referral.user}
                      </p>

                      <p className="mt-0.5 truncate text-[12px] text-[#a5a3ae] sm:text-[12.5px]">
                        {referral.email}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="px-3 py-2 text-[14px] text-[#6f6b7d]">
                  {referral.referredId}
                </TableCell>

                <TableCell className="px-3 py-2">
                  <ReferralStatus status={referral.status} />
                </TableCell>

                <TableCell className="px-3 py-2 text-[14px] font-medium tabular-nums text-[#6f6b7d]">
                  {formatAmount(referral.value)}
                </TableCell>

                <TableCell className="px-3 py-2 text-[14px] font-medium tabular-nums text-[#5d596c]">
                  {formatAmount(referral.earning)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default function ReferralsPage() {
  const [referrals, setReferrals] = useState([]);
  const [statistics, setStatistics] = useState(DEFAULT_STATISTICS);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inviteFeedback, setInviteFeedback] = useState(null);

  const [referralLink, setReferralLink] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");

  const [selectedIds, setSelectedIds] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    let isMounted = true;

    async function loadReferrals() {
      try {
        const response = await fetch(REFERRALS_API, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load referral data.");
        }

        const data = await response.json();

        if (!isMounted) return;

        setReferrals(data.referrals || []);
        setStatistics(data.statistics || DEFAULT_STATISTICS);

        if (data.referralCode) {
         setReferralLink("");
        }
      } catch (error) {
        if (isMounted) {
          setLoadError(
            error.message || "Something went wrong while loading data."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadReferrals();

    return () => {
      isMounted = false;
    };
  }, []);

  const totalPages = Math.max(
    1,
    Math.ceil(referrals.length / pageSize)
  );

  const firstEntry =
    referrals.length === 0 ? 0 : (page - 1) * pageSize + 1;

  const lastEntry = Math.min(page * pageSize, referrals.length);

  function toggleRow(id, checked) {
    setSelectedIds((previous) => {
      if (checked) {
        return previous.includes(id) ? previous : [...previous, id];
      }

      return previous.filter((selectedId) => selectedId !== id);
    });
  }

  function toggleCurrentPage(checked) {
    const visibleIds = referrals
      .slice((page - 1) * pageSize, page * pageSize)
      .map((referral) => referral.id);

    setSelectedIds((previous) => {
      if (checked) {
        return Array.from(new Set([...previous, ...visibleIds]));
      }

      return previous.filter((id) => !visibleIds.includes(id));
    });
  }

  async function handleInvite(event) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setInviteFeedback({
        type: "error",
        message: "Please enter your friend's email address.",
      });

      return;
    }

    setIsSubmitting(true);
    setInviteFeedback(null);

    try {
      const response = await fetch(REFERRALS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to create invitation."
        );
      }

      setInviteFeedback({
        type: "success",
        message: `${result.message} Demo mode: no email has been delivered.`,
      });

      setEmail("");
    } catch (error) {
      setInviteFeedback({
        type: "error",
        message: error.message || "Something went wrong.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyReferralLink() {
    if (!referralLink) return;

    try {
      await navigator.clipboard.writeText(referralLink);

      setCopyFeedback("Referral link copied.");

      window.setTimeout(() => {
        setCopyFeedback("");
      }, 2200);
    } catch {
      const input = document.getElementById("referral-link");

      if (input) {
        input.select();

        const copied = document.execCommand("copy");

        setCopyFeedback(
          copied
            ? "Referral link copied."
            : "Please copy the link manually."
        );

        window.setTimeout(() => {
          setCopyFeedback("");
        }, 2200);
      }
    }
  }

  function exportReferrals() {
    const rowsToExport =
      selectedIds.length > 0
        ? referrals.filter((referral) =>
            selectedIds.includes(referral.id)
          )
        : referrals;

    if (rowsToExport.length === 0) return;

    const headers = [
      "User",
      "Email",
      "Referred ID",
      "Status",
      "Value",
      "Earning",
    ];

    const csvRows = rowsToExport.map((referral) =>
      [
        referral.user,
        referral.email,
        referral.referredId,
        referral.status,
        referral.value,
        referral.earning,
      ]
        .map((value) =>
          `"${String(value ?? "").replaceAll('"', '""')}"`
        )
        .join(",")
    );

    const csv = [headers.join(","), ...csvRows].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "apex-referrals.csv";
    link.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function changePageSize(value) {
    setPageSize(Number(value));
    setPage(1);
    setSelectedIds([]);
  }

  return (
    <DashboardLayout>
      <div className="min-w-0 space-y-5 pb-8">
        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STAT_CARDS.map((item) => (
            <StatisticCard
              key={item.key}
              item={item}
              statistics={statistics}
            />
          ))}
        </section>

        {/* How to use + Invite friends */}
        <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(330px,0.95fr)]">
          <Card className="min-w-0 rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
            <CardContent className="p-5 sm:p-6">
              <div>
                <h2 className="text-[17px] font-semibold text-[#5d596c] sm:text-[18px]">
                  How to use
                </h2>

                <p className="mt-1 text-[13px] text-[#8a8697] sm:text-[14px]">
                  Integrate your referral code in 3 easy steps.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-4">
                {REFERRAL_STEPS.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-dashed border-[#7367f0] bg-white text-[#7367f0]">
                        <Icon
                          className="h-[24px] w-[24px]"
                          strokeWidth={1.6}
                        />
                      </div>

                      <p className="mt-3 max-w-[190px] text-[13px] leading-[1.65] text-[#6f6b7d] sm:min-h-[44px] sm:text-[13.5px]">
                        {step.description}
                      </p>

                      <p className="mt-1.5 text-[15px] font-semibold text-[#7367f0]">
                        {step.reward}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-0 rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
            <CardContent className="p-5 sm:p-6">
              <h2 className="text-[17px] font-semibold text-[#5d596c] sm:text-[18px]">
                Invite your friends
              </h2>

              <form onSubmit={handleInvite} className="mt-4">
                <label
                  htmlFor="friend-email"
                  className="mb-2 block text-[13px] font-medium text-[#6f6b7d]"
                >
                  Enter friend's email address & invite them
                </label>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    id="friend-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setInviteFeedback(null);
                    }}
                    placeholder="Email Address"
                    required
                    className="h-[42px] min-w-0 rounded-[5px] border-[#dbdade] px-3 text-[14px] shadow-none placeholder:text-[#a5a3ae] focus-visible:ring-[#7367f0]"
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-[42px] shrink-0 rounded-[5px] bg-[#7367f0] px-5 text-[14px] font-medium text-white shadow-[0_2px_5px_rgba(115,103,240,0.25)] hover:bg-[#6257df]"
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </div>

                {inviteFeedback && (
                  <p
                    role="status"
                    className={`mt-2 text-[12px] leading-5 ${
                      inviteFeedback.type === "success"
                        ? "text-[#28a76a]"
                        : "text-[#ea5455]"
                    }`}
                  >
                    {inviteFeedback.message}
                  </p>
                )}
              </form>

              <div className="mt-5 border-t border-[#ebe9f1] pt-4">
                <h3 className="text-[15px] font-semibold text-[#5d596c]">
                  Share the referral link
                </h3>

                <p className="mt-2 text-[12px] leading-5 text-[#8a8697]">
                  Share your referral link on social media
                </p>

                <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="relative min-w-0 flex-1">
                    <Input
                      id="referral-link"
                      value={referralLink}
                      readOnly
                      placeholder="Your referral link will appear here..."
                      className="h-[42px] rounded-[5px] border-[#dbdade] pr-11 text-[12px] text-[#6f6b7d] shadow-none placeholder:text-[#a5a3ae] focus-visible:ring-[#7367f0]"
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={copyReferralLink}
                      disabled={!referralLink}
                      aria-label="Copy referral link"
                      className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 rounded-[4px] text-[#7367f0] hover:bg-[#f3f2ff]"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      nativeButton={false}
                      render={
                        <a
                          href={SOCIAL_LINKS.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open GitHub profile"
                          title="GitHub"
                        />
                      }
                      className="h-[42px] w-[42px] rounded-[5px] border-0 bg-[#24292f] p-0 text-white hover:bg-[#111820] hover:text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-[21px] w-[21px]"
                        aria-hidden="true"
                      >
                        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.09.67-3.74-1.31-3.74-1.31-.51-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.65 10.65 0 0 1 5.57 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.59 5.21-5.07 5.49.4.35.75 1.02.75 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                      </svg>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      nativeButton={false}
                      render={
                        <a
                          href={SOCIAL_LINKS.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open Instagram profile"
                          title="Instagram"
                        />
                      }
                      className="h-[42px] w-[42px] rounded-[5px] border-0 bg-[#e4405f] p-0 text-white hover:bg-[#ce3150] hover:text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[21px] w-[21px]"
                        aria-hidden="true"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="18"
                          height="18"
                          rx="5"
                        />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.5"
                          cy="6.5"
                          r="1"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                    </Button>
                  </div>
                </div>

                {copyFeedback && (
                  <p
                    role="status"
                    className="mt-2 text-[12px] font-medium text-[#28a76a]"
                  >
                    {copyFeedback}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Referred users */}
        <Card className="min-w-0 overflow-hidden rounded-[7px] border border-[#ebe9f1] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.06)]">
          <div className="flex flex-col gap-3 border-b border-[#ebe9f1] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-[17px] font-semibold text-[#5d596c] sm:text-[18px]">
                Referred Users
              </h2>

              {selectedIds.length > 0 && (
                <p className="mt-1 text-[12px] text-[#7367f0]">
                  {selectedIds.length} users selected
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2">
              <Select
                value={String(pageSize)}
                onValueChange={changePageSize}
              >
                <SelectTrigger className="h-[40px] w-[88px] rounded-[5px] border-[#dbdade] text-[13px] shadow-none focus:ring-[#7367f0]">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent
                  side="bottom"
                  align="end"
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

              <Button
                type="button"
                variant="outline"
                onClick={exportReferrals}
                disabled={referrals.length === 0}
                className="h-[40px] gap-2 rounded-[5px] border-[#dbdade] px-4 text-[13px] font-medium text-[#6f6b7d] shadow-none hover:bg-[#f8f7fa]"
              >
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          {loadError && (
            <div className="border-b border-[#ffe0e0] bg-[#fff7f7] px-5 py-3 text-[13px] text-[#ea5455]">
              {loadError}
            </div>
          )}

          <ReferralTable
            referrals={referrals}
            loading={loading}
            page={page}
            pageSize={pageSize}
            selectedIds={selectedIds}
            onToggleRow={toggleRow}
            onTogglePage={toggleCurrentPage}
          />

          <div className="flex flex-col gap-3 border-t border-[#ebe9f1] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-[12px] text-[#a5a3ae] sm:text-[13px]">
              Showing {firstEntry} to {lastEntry} of {referrals.length} entries
            </p>

            <div className="flex flex-wrap items-center justify-start gap-1 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setPage(1)}
                disabled={page === 1 || loading}
                aria-label="First page"
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none hover:bg-[#f3f2ff] disabled:opacity-40"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() =>
                  setPage((current) => Math.max(1, current - 1))
                }
                disabled={page === 1 || loading}
                aria-label="Previous page"
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none hover:bg-[#f3f2ff] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((pageNumber) => (
                <Button
                  key={pageNumber}
                  type="button"
                  variant={
                    page === pageNumber ? "default" : "outline"
                  }
                  onClick={() => setPage(pageNumber)}
                  disabled={loading}
                  className={`h-[34px] min-w-[34px] rounded-[5px] px-2 text-[13px] shadow-none ${
                    page === pageNumber
                      ? "border-[#7367f0] bg-[#7367f0] text-white hover:bg-[#6257df]"
                      : "border-[#ebe9f1] text-[#6f6b7d] hover:bg-[#f3f2ff]"
                  }`}
                >
                  {pageNumber}
                </Button>
              ))}

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() =>
                  setPage((current) =>
                    Math.min(totalPages, current + 1)
                  )
                }
                disabled={page === totalPages || loading}
                aria-label="Next page"
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none hover:bg-[#f3f2ff] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setPage(totalPages)}
                disabled={page === totalPages || loading}
                aria-label="Last page"
                className="h-[34px] w-[34px] rounded-[5px] border-[#ebe9f1] text-[#6f6b7d] shadow-none hover:bg-[#f3f2ff] disabled:opacity-40"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}