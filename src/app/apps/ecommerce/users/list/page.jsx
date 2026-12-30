"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Activity,
  ChartPie,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Eye,
  Monitor,
  MoreVertical,
  Plus,
  Search,
  Trash2,
  UserRound,
  UserRoundCheck,
  Users,
  X,
} from "lucide-react";

const API_URL = "/api/ecommerce/users";

const roleOptions = [
  "All",
  "Editor",
  "Author",
  "Maintainer",
  "Subscriber",
];

const planOptions = [
  "Enterprise",
  "Team",
  "Company",
];

const statusOptions = [
  "Active",
  "Pending",
  "Inactive",
];

const initialForm = {
  name: "",
  username: "",
  role: "Subscriber",
  plan: "Team",
  billing: "Auto Debit",
  status: "Pending",
};

const statusStyles = {
  Active: "bg-emerald-500/10 text-emerald-600",
  Pending: "bg-orange-500/10 text-orange-600",
  Inactive: "bg-muted text-muted-foreground",
};

const roleStyles = {
  Editor: "text-cyan-500",
  Author: "text-orange-500",
  Maintainer: "text-emerald-500",
  Subscriber: "text-violet-500",
};

function RoleIcon({ role }) {
  const iconClass = "size-[18px] shrink-0";

  if (role === "Editor") {
    return <Activity className={iconClass} />;
  }

  if (role === "Author") {
    return <Monitor className={iconClass} />;
  }

  if (role === "Maintainer") {
    return <ChartPie className={iconClass} />;
  }

  return <UserRound className={iconClass} />;
}

function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <Card className="rounded-lg border bg-card px-4 py-[17px] shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-muted-foreground">
            {title}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-[25px] font-bold leading-none tracking-tight">
              {Number(value || 0).toLocaleString("en-US")}
            </span>

            <span
              className={`text-[13px] font-semibold ${
                change.startsWith("-")
                  ? "text-rose-500"
                  : "text-emerald-500"
              }`}
            >
              ({change})
            </span>
          </div>

          <p className="mt-2 text-xs font-medium text-muted-foreground">
            Last week analytics
          </p>
        </div>

        <div
          className={`flex size-10 shrink-0 items-center justify-center rounded-md ${color}`}
        >
          <Icon className="size-5" />
        </div>
      </div>
    </Card>
  );
}

export default function UserListPage() {
  const [users, setUsers] = useState([]);

  const [stats, setStats] = useState({
    session: 21459,
    paid: 4567,
    active: 19860,
    pending: 237,
  });

  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState("10");
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");

  // Role: All به‌صورت پیش‌فرض
  const [role, setRole] = useState("All");

  // دو فیلتر دیگر با placeholder مستقل
  const [plan, setPlan] = useState("");
  const [status, setStatus] = useState("");

  const [selected, setSelected] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const [viewUser, setViewUser] = useState(null);
  const [actionUser, setActionUser] = useState(null);

  const totalPages = Math.max(
    1,
    Math.ceil(total / Number(limit))
  );

  const loadUsers = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit,
        search,
        role,
        plan,
        status,
      });

      const response = await fetch(
        `${API_URL}?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load users."
        );
      }

      if (
        data.users.length === 0 &&
        page > 1 &&
        total > 0 &&
        (page - 1) * Number(limit) >= data.total
      ) {
        setTotal(data.total);
        setPage((current) => current - 1);
        return;
      }

      setUsers(data.users || []);
      setTotal(data.total || 0);
      setStats(data.stats || {});
      setSelected([]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, role, plan, status, total]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadUsers();
    }, 250);

    return () => clearTimeout(timer);
  }, [loadUsers]);

  const updateFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const handleAddUser = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.username.trim()) {
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to create user."
        );
      }

      setDialogOpen(false);
      setForm(initialForm);

      setSearch("");
      setRole("All");
      setPlan("");
      setStatus("");
      setPage(1);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete user."
        );
      }

      await loadUsers();
    } catch (error) {
      window.alert(error.message);
    }
  };

  const handleStatusChange = async (user) => {
    const nextStatus =
      user.status === "Active" ? "Inactive" : "Active";

    try {
      const response = await fetch(API_URL, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: user.id,
          status: nextStatus,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update user."
        );
      }

      setActionUser(null);
      await loadUsers();
    } catch (error) {
      window.alert(error.message);
    }
  };

  const handleExport = () => {
    const headers = [
      "Name",
      "Username",
      "Role",
      "Plan",
      "Billing",
      "Status",
    ];

    const rows = users.map((user) => [
      user.name,
      user.username,
      user.role,
      user.plan,
      user.billing,
      user.status,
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
    link.download = "ecommerce-users.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const toggleAll = (checked) => {
    setSelected(
      checked === true
        ? users.map((user) => user.id)
        : []
    );
  };

  const toggleOne = (id, checked) => {
    setSelected((current) =>
      checked === true
        ? [...current, id]
        : current.filter((item) => item !== id)
    );
  };

  const pageNumbers = useMemo(() => {
    const start = Math.max(
      1,
      Math.min(page - 2, totalPages - 4)
    );

    const end = Math.min(totalPages, start + 4);

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    );
  }, [page, totalPages]);

  return (
    <DashboardLayout>
      <div className="w-full space-y-4 pb-6">

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Session"
            value={stats.session}
            change="+29%"
            icon={Users}
            color="bg-violet-500/10 text-violet-500"
          />

          <StatCard
            title="Paid Users"
            value={stats.paid}
            change="+18%"
            icon={UserRoundCheck}
            color="bg-rose-500/10 text-rose-500"
          />

          <StatCard
            title="Active Users"
            value={stats.active}
            change="-14%"
            icon={UserRoundCheck}
            color="bg-emerald-500/10 text-emerald-500"
          />

          <StatCard
            title="Pending Users"
            value={stats.pending}
            change="+42%"
            icon={Users}
            color="bg-orange-500/10 text-orange-500"
          />
        </div>

        {/* Main Table */}
        <Card className="overflow-hidden rounded-lg border bg-card shadow-sm">

          {/* Filters */}
          <div className="border-b px-4 py-4 sm:px-5">
            <h2 className="mb-3 text-[15px] font-semibold">
              Filters
            </h2>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

              {/* Role Filter */}
              <Select
                value={role}
                onValueChange={(value) =>
                  updateFilter(setRole, value)
                }
              >
                <SelectTrigger className="h-10 w-full text-sm font-medium">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>

                <SelectContent>
                  {roleOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Plan Filter */}
              <Select
                value={plan}
                onValueChange={(value) =>
                  updateFilter(setPlan, value)
                }
              >
                <SelectTrigger className="h-10 w-full text-sm font-medium">
                  <SelectValue placeholder="Select Plan" />
                </SelectTrigger>

                <SelectContent>
                  {planOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Status Filter */}
              <Select
                value={status}
                onValueChange={(value) =>
                  updateFilter(setStatus, value)
                }
              >
                <SelectTrigger className="h-10 w-full text-sm font-medium">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>

                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <Select
              value={limit}
              onValueChange={(value) => {
                setLimit(value);
                setPage(1);
              }}
            >
              <SelectTrigger className="h-10 w-[78px] text-sm font-medium">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {["10", "25", "50"].map((value) => (
                  <SelectItem key={value} value={value}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[150px] flex-1 sm:w-[170px] sm:flex-none">
                <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search User"
                  className="h-10 pl-8 text-sm font-medium"
                />
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
                className="h-10 gap-1.5 px-3 text-sm font-semibold"
              >
                <Download className="size-4" />
                Export
              </Button>

              <Button
                size="sm"
                onClick={() => {
                  setForm(initialForm);
                  setDialogOpen(true);
                }}
                className="h-10 gap-1.5 bg-violet-600 px-3 text-sm font-semibold text-white hover:bg-violet-700"
              >
                <Plus className="size-4" />
                Add New User
              </Button>
            </div>
          </div>

          {/* Users Table */}
          <div className="w-full overflow-x-auto">
            <Table className="min-w-[870px]">
              <TableHeader>
                <TableRow className="h-11 hover:bg-transparent">
                  <TableHead className="w-10 pl-4">
                    <Checkbox
                      checked={
                        users.length > 0 &&
                        selected.length === users.length
                      }
                      onCheckedChange={toggleAll}
                      aria-label="Select all users"
                    />
                  </TableHead>

                  <TableHead className="w-[25%] text-xs font-bold uppercase">
                    User
                  </TableHead>

                  <TableHead className="text-xs font-bold uppercase">
                    Role
                  </TableHead>

                  <TableHead className="text-xs font-bold uppercase">
                    Plan
                  </TableHead>

                  <TableHead className="text-xs font-bold uppercase">
                    Billing
                  </TableHead>

                  <TableHead className="text-xs font-bold uppercase">
                    Status
                  </TableHead>

                  <TableHead className="w-[125px] text-xs font-bold uppercase">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-32 text-center text-sm font-medium text-muted-foreground"
                    >
                      Loading users...
                    </TableCell>
                  </TableRow>
                ) : users.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-32 text-center text-sm font-medium text-muted-foreground"
                    >
                      No users found.
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow key={user.id} className="h-[60px]">
                      <TableCell className="pl-4">
                        <Checkbox
                          checked={selected.includes(user.id)}
                          onCheckedChange={(checked) =>
                            toggleOne(user.id, checked)
                          }
                          aria-label={`Select ${user.name}`}
                        />
                      </TableCell>

                      <TableCell>
                        <div className="flex min-w-[200px] items-center gap-3">
                          <Avatar className="size-[44px] shrink-0">
                            <AvatarImage
                              src={user.avatar}
                              alt={user.name}
                              referrerPolicy="no-referrer"
                            />

                            <AvatarFallback className="bg-muted text-sm font-semibold">
                              {user.name
                                .split(" ")
                                .map((part) => part[0])
                                .join("")
                                .slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">
                              {user.name}
                            </p>

                            <p className="mt-0.5 truncate text-xs font-medium text-muted-foreground">
                              {user.username}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div
                          className={`flex items-center gap-2 text-[13px] font-medium ${roleStyles[user.role]}`}
                        >
                          <RoleIcon role={user.role} />

                          <span className="text-foreground">
                            {user.role}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="text-[13px] font-medium">
                        {user.plan}
                      </TableCell>

                      <TableCell className="text-[13px] font-medium text-muted-foreground">
                        {user.billing}
                      </TableCell>

                      <TableCell>
                        <Badge
                          className={`rounded-sm border-0 px-2 py-1 text-xs font-semibold hover:opacity-100 ${statusStyles[user.status]}`}
                        >
                          {user.status}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-0.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleDelete(user.id)}
                            title="Delete user"
                          >
                            <Trash2 className="size-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 text-muted-foreground"
                            onClick={() => {
  window.location.href = `/apps/ecommerce/users/view?id=${user.id}`;
}}
                            title="View user"
                          >
                            <Eye className="size-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 text-muted-foreground"
                            onClick={() => setActionUser(user)}
                            title="More actions"
                          >
                            <MoreVertical className="size-[17px]" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-xs font-medium text-muted-foreground">
              Showing{" "}
              {total === 0
                ? 0
                : (page - 1) * Number(limit) + 1}{" "}
              to {Math.min(page * Number(limit), total)} of {total} entries
            </p>

            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={page === 1}
                onClick={() => setPage(1)}
              >
                <ChevronsLeft className="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={page === 1}
                onClick={() => setPage((current) => current - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>

              {pageNumbers.map((number) => (
                <Button
                  key={number}
                  variant={page === number ? "default" : "ghost"}
                  size="icon"
                  className={`size-8 text-sm font-semibold ${
                    page === number
                      ? "bg-violet-600 text-white hover:bg-violet-700"
                      : ""
                  }`}
                  onClick={() => setPage(number)}
                >
                  {number}
                </Button>
              ))}

              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={page === totalPages}
                onClick={() => setPage((current) => current + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={page === totalPages}
                onClick={() => setPage(totalPages)}
              >
                <ChevronsRight className="size-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Add User Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Add New User
            </DialogTitle>

            <DialogDescription className="text-sm">
              Enter the information to create a new user.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddUser} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">
                Full Name
              </label>

              <Input
                value={form.name}
                onChange={(event) =>
                  setForm({
                    ...form,
                    name: event.target.value,
                  })
                }
                placeholder="Enter full name"
                className="h-10 text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold">
                Username
              </label>

              <Input
                value={form.username}
                onChange={(event) =>
                  setForm({
                    ...form,
                    username: event.target.value,
                  })
                }
                placeholder="Enter username"
                className="h-10 text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">
                  Role
                </label>

                <Select
                  value={form.role}
                  onValueChange={(value) =>
                    setForm({ ...form, role: value })
                  }
                >
                  <SelectTrigger className="h-10 w-full text-sm">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {roleOptions.slice(1).map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">
                  Plan
                </label>

                <Select
                  value={form.plan}
                  onValueChange={(value) =>
                    setForm({ ...form, plan: value })
                  }
                >
                  <SelectTrigger className="h-10 w-full text-sm">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {planOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">
                  Billing
                </label>

                <Select
                  value={form.billing}
                  onValueChange={(value) =>
                    setForm({ ...form, billing: value })
                  }
                >
                  <SelectTrigger className="h-10 w-full text-sm">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {[
                      "Auto Debit",
                      "Manual Paypal",
                      "Manual Cash",
                    ].map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">
                  Status
                </label>

                <Select
                  value={form.status}
                  onValueChange={(value) =>
                    setForm({ ...form, status: value })
                  }
                >
                  <SelectTrigger className="h-10 w-full text-sm">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {statusOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={saving}
                className="bg-violet-600 font-semibold text-white hover:bg-violet-700"
              >
                {saving ? "Saving..." : "Create User"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View User Dialog */}
      <Dialog
        open={Boolean(viewUser)}
        onOpenChange={(open) =>
          !open && setViewUser(null)
        }
      >
        <DialogContent className="sm:max-w-[400px]">
          {viewUser && (
            <>
              <DialogHeader>
                <DialogTitle className="text-lg font-semibold">
                  User Details
                </DialogTitle>
              </DialogHeader>

              <div className="flex flex-col items-center gap-2 py-4">
                <Avatar className="size-20">
                  <AvatarImage
                    src={viewUser.avatar}
                    alt={viewUser.name}
                  />

                  <AvatarFallback className="text-lg font-semibold">
                    {viewUser.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>

                <h3 className="mt-2 text-lg font-bold">
                  {viewUser.name}
                </h3>

                <p className="text-sm font-medium text-muted-foreground">
                  @{viewUser.username}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span className="font-medium text-muted-foreground">
                    Role
                  </span>
                  <span className="font-semibold">
                    {viewUser.role}
                  </span>
                </div>

                <div className="flex justify-between border-b pb-2">
                  <span className="font-medium text-muted-foreground">
                    Plan
                  </span>
                  <span className="font-semibold">
                    {viewUser.plan}
                  </span>
                </div>

                <div className="flex justify-between border-b pb-2">
                  <span className="font-medium text-muted-foreground">
                    Billing
                  </span>
                  <span className="font-semibold">
                    {viewUser.billing}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium text-muted-foreground">
                    Status
                  </span>

                  <Badge
                    className={`border-0 font-semibold ${statusStyles[viewUser.status]}`}
                  >
                    {viewUser.status}
                  </Badge>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setViewUser(null)}
                >
                  Close
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* More Actions Dialog */}
      <Dialog
        open={Boolean(actionUser)}
        onOpenChange={(open) =>
          !open && setActionUser(null)
        }
      >
        <DialogContent className="sm:max-w-[380px]">
          {actionUser && (
            <>
              <DialogHeader>
                <DialogTitle className="text-lg font-semibold">
                  User Actions
                </DialogTitle>

                <DialogDescription>
                  Manage {actionUser.name}&apos;s account status.
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-md border p-3">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12">
                    <AvatarImage
                      src={actionUser.avatar}
                      alt={actionUser.name}
                    />

                    <AvatarFallback className="font-semibold">
                      {actionUser.name.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <p className="text-sm font-semibold">
                      {actionUser.name}
                    </p>

                    <p className="text-xs font-medium text-muted-foreground">
                      @{actionUser.username}
                    </p>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full justify-start font-medium"
                onClick={() => handleStatusChange(actionUser)}
              >
                {actionUser.status === "Active" ? (
                  <>
                    <X className="mr-2 size-4" />
                    Deactivate User
                  </>
                ) : (
                  <>
                    <UserRoundCheck className="mr-2 size-4" />
                    Activate User
                  </>
                )}
              </Button>

              <DialogFooter>
                <Button
                  variant="ghost"
                  onClick={() => setActionUser(null)}
                >
                  Close
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}