"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  Ban,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Copy,
  Edit3,
  Eye,
  Headphones,
  Monitor,
  MoreVertical,
  PieChart,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UserCog,
  UserRound,
  Users,
  X,
} from "lucide-react";

const ROLES_API = "/api/ecommerce/roles";
const USERS_API = "/api/ecommerce/users";

const AVATAR_BASE =
  "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/avatars";

const AVATAR_URL = (number) => `${AVATAR_BASE}/${number}.png`;

/*
  این ترتیب ثابت می‌ماند تا عکس کاربران هنگام
  جابه‌جایی بین صفحه‌های جدول عوض نشود.
*/
const USER_AVATAR_ORDER = [4, 8, 1, 6, 3, 9, 2, 7, 5, 10];

/*
  تصاویر ثابت کارت‌های نقش با ترتیب متفاوت.
  عکس‌ها مستقل از اسم کاربران و نقش‌ها هستند.
*/
const ROLE_AVATAR_GROUPS = [
  [3, 8, 1, 6],
  [7, 2, 9],
  [4, 10, 1],
  [6, 3, 9],
  [8, 2, 5],
];

const PERMISSION_OPTIONS = [
  "Dashboard",
  "Users",
  "Roles",
  "Content",
  "Products",
  "Orders",
  "Settings",
  "Reports",
];

const ROLE_ICONS = {
  Administrator: {
    icon: ShieldCheck,
    color: "text-violet-500",
  },
  Editor: {
    icon: Edit3,
    color: "text-orange-500",
  },
  Author: {
    icon: Monitor,
    color: "text-rose-500",
  },
  Maintainer: {
    icon: PieChart,
    color: "text-cyan-500",
  },
  Subscriber: {
    icon: UserRound,
    color: "text-violet-500",
  },
  Users: {
    icon: Users,
    color: "text-emerald-500",
  },
  Support: {
    icon: Headphones,
    color: "text-orange-500",
  },
  "Restricted User": {
    icon: Ban,
    color: "text-rose-500",
  },
};

const STATUS_STYLES = {
  Active: "bg-emerald-500/10 text-emerald-600",
  Pending: "bg-orange-500/10 text-orange-600",
  Inactive: "bg-muted text-muted-foreground",
};

const EMPTY_ROLE_FORM = {
  name: "",
  description: "",
  permissions: ["Dashboard"],
};

function getRoleIcon(roleName) {
  return (
    ROLE_ICONS[roleName] || {
      icon: UserCog,
      color: "text-violet-500",
    }
  );
}

/* -------------------------------------------------------
   ROLE AVATARS
------------------------------------------------------- */

function RoleAvatarGroup({ roleIndex, extraUsers = 0 }) {
  const avatarIds =
    ROLE_AVATAR_GROUPS[roleIndex % ROLE_AVATAR_GROUPS.length];

  return (
    <div className="flex shrink-0 items-center">
      <div className="flex -space-x-3">
        {avatarIds.map((number, index) => (
          <Avatar
            key={`${number}-${index}`}
            className="size-10 shrink-0 border-[2.5px] border-background shadow-sm"
          >
            <AvatarImage
              src={AVATAR_URL(number)}
              alt={`Role member ${number}`}
              referrerPolicy="no-referrer"
            />

            <AvatarFallback className="bg-violet-500/10 text-xs font-semibold text-violet-600">
              U
            </AvatarFallback>
          </Avatar>
        ))}
      </div>

      {extraUsers > 0 && (
        <div className="ml-2 flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground">
          +{extraUsers}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   ROLE CARD
------------------------------------------------------- */

function RoleCard({
  role,
  roleIndex,
  onEdit,
  onDuplicate,
  onDelete,
}) {
  return (
    <Card className="h-[148px] min-h-[148px] overflow-hidden rounded-lg border bg-card p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
      <div className="flex h-full flex-col justify-between">
        {/* Top row */}
        <div className="flex min-h-10 items-center justify-between gap-2">
          <p className="whitespace-nowrap text-sm font-semibold text-muted-foreground">
            Total {role.userCount} users
          </p>

          <RoleAvatarGroup
            roleIndex={roleIndex}
            extraUsers={role.extraUsers || 0}
          />
        </div>

        {/* Bottom row */}
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold">
              {role.name}
            </h3>

            <button
              type="button"
              onClick={() => onEdit(role)}
              className="mt-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-violet-600"
            >
              Edit Role
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {role.isCustom && (
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-rose-500 hover:bg-rose-500/10 hover:text-rose-600"
                title="Delete role"
                onClick={() => onDelete(role)}
              >
                <Trash2 className="size-4" />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-muted-foreground hover:bg-violet-500/10 hover:text-violet-600"
              title="Duplicate role"
              onClick={() => onDuplicate(role)}
            >
              <Copy className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* -------------------------------------------------------
   ADD ROLE CARD
------------------------------------------------------- */

function AddRoleCard({ onAdd }) {
  return (
    <Card className="h-[148px] min-h-[148px] overflow-hidden rounded-lg border bg-card p-3 shadow-sm sm:p-4">
      <div className="grid h-full w-full grid-cols-[44%_56%] items-center">
        {/* تصویر دختر در سمت چپ */}
        <div className="flex h-full min-w-0 items-center justify-center">
          <img
            src="https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/illustrations/characters/5.png"
            alt="Add new role"
            className="block h-[128px] w-full object-contain object-center"
          />
        </div>

        {/* متن و دکمه در سمت راست */}
        <div className="relative z-10 flex h-full min-w-0 flex-col items-end justify-center pr-1 text-right">
          <Button
            type="button"
            size="sm"
            onClick={onAdd}
            className="h-9 bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Add Role
          </Button>

          <p className="mt-3 text-right text-sm font-medium leading-5 text-muted-foreground">
            Add new role,
            <br />
            if it doesn&apos;t exist
          </p>
        </div>
      </div>
    </Card>
  );
}

/* -------------------------------------------------------
   ROLE ICON
------------------------------------------------------- */

function RoleIcon({ role }) {
  const config = getRoleIcon(role);
  const Icon = config.icon;

  return (
    <Icon className={`size-[17px] shrink-0 ${config.color}`} />
  );
}

/* -------------------------------------------------------
   ROLE FORM
------------------------------------------------------- */

function RoleFormDialog({
  open,
  onOpenChange,
  editingRole,
  onSave,
  saving,
}) {
  const [form, setForm] = useState(EMPTY_ROLE_FORM);

  useEffect(() => {
    if (open) {
      setForm(
        editingRole
          ? {
              name: editingRole.name || "",
              description: editingRole.description || "",
              permissions: editingRole.permissions || ["Dashboard"],
            }
          : EMPTY_ROLE_FORM
      );
    }
  }, [open, editingRole]);

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const togglePermission = (permission, checked) => {
    setForm((current) => ({
      ...current,
      permissions: checked
        ? [...current.permissions, permission]
        : current.permissions.filter((item) => item !== permission),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) return;

    await onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-[580px] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {editingRole ? "Edit Role" : "Add New Role"}
          </DialogTitle>

          <DialogDescription className="text-sm">
            {editingRole
              ? "Update role details and permissions."
              : "Create a role and choose its permissions."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Role Name</label>

            <Input
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Enter role name"
              className="h-11 text-base"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Description</label>

            <Input
              value={form.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              placeholder="Enter a short description"
              className="h-11 text-base"
            />
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="text-base font-bold">Role Permissions</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Select the sections this role can access.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-2">
              {PERMISSION_OPTIONS.map((permission) => (
                <label
                  key={permission}
                  className="flex cursor-pointer items-center gap-3 rounded-md py-1 text-sm font-medium"
                >
                  <Checkbox
                    checked={form.permissions.includes(permission)}
                    onCheckedChange={(checked) =>
                      togglePermission(permission, checked === true)
                    }
                  />

                  {permission}
                </label>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={saving || !form.name.trim()}
              className="bg-violet-600 font-semibold text-white hover:bg-violet-700"
            >
              {saving
                ? "Saving..."
                : editingRole
                  ? "Save Changes"
                  : "Create Role"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------
   MAIN PAGE
------------------------------------------------------- */

export default function RolesPage() {
  const [roles, setRoles] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loadingError, setLoadingError] = useState("");

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [pageSize, setPageSize] = useState("10");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedUsers, setSelectedUsers] = useState([]);

  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [savingRole, setSavingRole] = useState(false);

  const [roleDeleteTarget, setRoleDeleteTarget] = useState(null);
  const [deletingRole, setDeletingRole] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setLoadingError("");

    try {
      const [rolesResponse, usersResponse] = await Promise.all([
        fetch(ROLES_API),
        fetch(`${USERS_API}?page=1&limit=50`),
      ]);

      const [rolesData, usersData] = await Promise.all([
        rolesResponse.json(),
        usersResponse.json(),
      ]);

      if (!rolesResponse.ok || !rolesData.success) {
        throw new Error(rolesData.message || "Unable to load roles.");
      }

      if (!usersResponse.ok) {
        throw new Error(usersData.message || "Unable to load users.");
      }

      setRoles(rolesData.roles || []);
      setUsers(usersData.users || []);
    } catch (error) {
      console.error(error);
      setLoadingError(error.message || "Unable to load page data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const availableRoles = useMemo(
    () => [...new Set(users.map((user) => user.role).filter(Boolean))],
    [users]
  );

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !query ||
        user.name?.toLowerCase().includes(query) ||
        user.username?.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / Number(pageSize))
  );

  const visibleUsers = useMemo(() => {
    const start = (currentPage - 1) * Number(pageSize);

    return filteredUsers.slice(start, start + Number(pageSize));
  }, [filteredUsers, currentPage, pageSize]);

  const pageNumbers = useMemo(() => {
    const start = Math.max(
      1,
      Math.min(currentPage - 2, totalPages - 4)
    );

    const end = Math.min(totalPages, start + 4);

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    );
  }, [currentPage, totalPages]);

  const openAddRole = () => {
    setEditingRole(null);
    setRoleDialogOpen(true);
  };

  const openEditRole = (role) => {
    setEditingRole(role);
    setRoleDialogOpen(true);
  };

  const saveRole = async (form) => {
    setSavingRole(true);

    try {
      const response = await fetch(ROLES_API, {
        method: editingRole ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          editingRole
            ? { id: editingRole.id, ...form }
            : form
        ),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save role.");
      }

      await loadData();

      setRoleDialogOpen(false);
      setEditingRole(null);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setSavingRole(false);
    }
  };

  const duplicateRole = async (role) => {
    try {
      const response = await fetch(ROLES_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "duplicate",
          id: role.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to duplicate role.");
      }

      await loadData();
    } catch (error) {
      window.alert(error.message);
    }
  };

  const deleteRole = async () => {
    if (!roleDeleteTarget) return;

    setDeletingRole(true);

    try {
      const response = await fetch(
        `${ROLES_API}?id=${roleDeleteTarget.id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete role.");
      }

      setRoleDeleteTarget(null);
      await loadData();
    } catch (error) {
      window.alert(error.message);
    } finally {
      setDeletingRole(false);
    }
  };

  const toggleUserSelection = (id, checked) => {
    setSelectedUsers((current) =>
      checked
        ? [...current, id]
        : current.filter((item) => item !== id)
    );
  };

  const toggleAllVisible = (checked) => {
    setSelectedUsers((current) => {
      if (!checked) {
        const visibleIds = visibleUsers.map((user) => user.id);
        return current.filter((id) => !visibleIds.includes(id));
      }

      const next = new Set(current);

      visibleUsers.forEach((user) => next.add(user.id));

      return [...next];
    });
  };

  const deleteUser = async (user) => {
    const confirmed = window.confirm(
      `Delete ${user.name} from the user list?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${USERS_API}?id=${user.id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete user.");
      }

      setSelectedUsers((current) =>
        current.filter((id) => id !== user.id)
      );

      await loadData();
    } catch (error) {
      window.alert(error.message);
    }
  };

  const openUserProfile = (user) => {
    window.location.href = `/apps/ecommerce/users/view?id=${user.id}`;
  };

  const toggleUserStatus = async (user) => {
    const nextStatus =
      user.status === "Inactive" ? "Active" : "Inactive";

    try {
      const response = await fetch(USERS_API, {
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
        throw new Error(data.message || "Unable to update user.");
      }

      await loadData();
    } catch (error) {
      window.alert(error.message);
    }
  };

  const firstEntry =
    filteredUsers.length === 0
      ? 0
      : (currentPage - 1) * Number(pageSize) + 1;

  const lastEntry = Math.min(
    currentPage * Number(pageSize),
    filteredUsers.length
  );

  return (
    <DashboardLayout>
      <div className="w-full space-y-7 pb-8">
        {/* Page Heading */}
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight">
            Roles List
          </h1>

          <p className="max-w-4xl text-sm font-medium leading-6 text-muted-foreground">
            A role provided access to the predefined menus and features so
            that depending on the assigned role an administrator can have
            access to what they need.
          </p>
        </div>

        {/* Role Cards - all cards use the same fixed height */}
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
          {roles.map((role, index) => (
            <RoleCard
              key={role.id}
              role={role}
              roleIndex={index}
              onEdit={openEditRole}
              onDuplicate={duplicateRole}
              onDelete={setRoleDeleteTarget}
            />
          ))}

          <AddRoleCard onAdd={openAddRole} />
        </div>

        {/* Users Heading */}
        <div className="space-y-1.5 pt-1">
          <h2 className="text-xl font-bold tracking-tight">
            Total users with their roles
          </h2>

          <p className="text-sm font-medium leading-6 text-muted-foreground">
            Find all of your company&apos;s administrator accounts and their
            associated roles.
          </p>
        </div>

        {/* Users Table */}
        <Card className="overflow-hidden rounded-lg border bg-card shadow-sm">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                Show
              </span>

              <Select
                value={pageSize}
                onValueChange={(value) => {
                  setPageSize(value);
                  setCurrentPage(1);
                  setSelectedUsers([]);
                }}
              >
                <SelectTrigger className="h-9 w-[78px] text-sm font-medium">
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
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-[220px]">
                <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search User"
                  className="h-9 pl-8 text-sm font-medium"
                />
              </div>

              <Select
                value={roleFilter}
                onValueChange={(value) => {
                  setRoleFilter(value);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="h-9 w-full text-sm font-medium sm:w-[160px]">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="all">Select Role</SelectItem>

                  {availableRoles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table className="min-w-[850px]">
              <TableHeader>
                <TableRow className="h-12 hover:bg-transparent">
                  <TableHead className="w-11 pl-5">
                    <Checkbox
                      checked={
                        visibleUsers.length > 0 &&
                        visibleUsers.every((user) =>
                          selectedUsers.includes(user.id)
                        )
                      }
                      onCheckedChange={(checked) =>
                        toggleAllVisible(checked === true)
                      }
                      aria-label="Select all visible users"
                    />
                  </TableHead>

                  <TableHead className="text-xs font-bold uppercase">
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

                  <TableHead className="text-xs font-bold uppercase">
                    Actions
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
                ) : loadingError ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-32 text-center text-sm font-medium text-rose-600"
                    >
                      {loadingError}
                    </TableCell>
                  </TableRow>
                ) : visibleUsers.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-32 text-center text-sm font-medium text-muted-foreground"
                    >
                      No users found.
                    </TableCell>
                  </TableRow>
                ) : (
                  visibleUsers.map((user) => {
                    /*
                      پیدا کردن جایگاه اصلی کاربر در آرایه‌ی اصلی:
                      تصویر با تغییر صفحه و فیلتر ثابت می‌ماند.
                    */
                    const stableIndex = users.findIndex(
                      (item) => String(item.id) === String(user.id)
                    );

                    const avatarNumber =
                      USER_AVATAR_ORDER[
                        Math.max(stableIndex, 0) % USER_AVATAR_ORDER.length
                      ];

                    return (
                      <TableRow
                        key={user.id}
                        className="h-[59px] transition-colors"
                      >
                        <TableCell className="pl-5">
                          <Checkbox
                            checked={selectedUsers.includes(user.id)}
                            onCheckedChange={(checked) =>
                              toggleUserSelection(user.id, checked === true)
                            }
                            aria-label={`Select ${user.name}`}
                          />
                        </TableCell>

                        <TableCell>
                          <div className="flex min-w-[205px] items-center gap-3">
                            <Avatar className="size-10 shrink-0 border border-border">
                              <AvatarImage
                                src={AVATAR_URL(avatarNumber)}
                                alt={user.name}
                                referrerPolicy="no-referrer"
                              />

                              <AvatarFallback className="bg-violet-500/10 text-xs font-semibold text-violet-600">
                                {user.name
                                  ?.split(" ")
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
                          <div className="flex items-center gap-2.5 text-sm font-medium">
                            <RoleIcon role={user.role} />
                            {user.role}
                          </div>
                        </TableCell>

                        <TableCell className="text-sm font-medium">
                          {user.plan || "—"}
                        </TableCell>

                        <TableCell className="text-sm font-medium text-muted-foreground">
                          {user.billing || "—"}
                        </TableCell>

                        <TableCell>
                          <Badge
                            className={`border-0 px-2.5 py-1 text-xs font-semibold ${
                              STATUS_STYLES[user.status] ||
                              STATUS_STYLES.Inactive
                            }`}
                          >
                            {user.status}
                          </Badge>
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center gap-0.5">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 text-muted-foreground hover:text-rose-600"
                              title="Delete user"
                              onClick={() => deleteUser(user)}
                            >
                              <Trash2 className="size-[17px]" />
                            </Button>

                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 text-muted-foreground hover:text-violet-600"
                              title="View user"
                              onClick={() => openUserProfile(user)}
                            >
                              <Eye className="size-[17px]" />
                            </Button>

                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 text-muted-foreground hover:text-violet-600"
                              title={
                                user.status === "Inactive"
                                  ? "Activate user"
                                  : "Deactivate user"
                              }
                              onClick={() => toggleUserStatus(user)}
                            >
                              <MoreVertical className="size-[17px]" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm font-medium text-muted-foreground">
              Showing {firstEntry} to {lastEntry} of{" "}
              {filteredUsers.length} entries
            </p>

            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
                title="First page"
              >
                <ChevronsLeft className="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((current) => Math.max(1, current - 1))
                }
                title="Previous page"
              >
                <ChevronLeft className="size-4" />
              </Button>

              {pageNumbers.map((number) => (
                <Button
                  key={number}
                  variant={currentPage === number ? "default" : "ghost"}
                  size="icon"
                  className={`size-8 text-xs font-semibold ${
                    currentPage === number
                      ? "bg-violet-600 text-white hover:bg-violet-700"
                      : ""
                  }`}
                  onClick={() => setCurrentPage(number)}
                >
                  {number}
                </Button>
              ))}

              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((current) =>
                    Math.min(totalPages, current + 1)
                  )
                }
                title="Next page"
              >
                <ChevronRight className="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
                title="Last page"
              >
                <ChevronsRight className="size-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Add / Edit Role */}
        <RoleFormDialog
          open={roleDialogOpen}
          onOpenChange={setRoleDialogOpen}
          editingRole={editingRole}
          onSave={saveRole}
          saving={savingRole}
        />

        {/* Delete Role */}
        <Dialog
          open={Boolean(roleDeleteTarget)}
          onOpenChange={(open) => !open && setRoleDeleteTarget(null)}
        >
          <DialogContent className="max-w-[420px]">
            <DialogHeader>
              <DialogTitle className="text-lg font-bold">
                Delete Role
              </DialogTitle>

              <DialogDescription className="text-sm">
                Are you sure you want to delete{" "}
                <strong>{roleDeleteTarget?.name}</strong>? This action cannot
                be undone.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setRoleDeleteTarget(null)}
              >
                Cancel
              </Button>

              <Button
                disabled={deletingRole}
                className="bg-rose-600 font-semibold text-white hover:bg-rose-700"
                onClick={deleteRole}
              >
                {deletingRole ? "Deleting..." : "Delete Role"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}