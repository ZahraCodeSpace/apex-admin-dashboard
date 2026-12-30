"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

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
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Edit3,
  MoreVertical,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

const API_URL = "/api/ecommerce/permissions";

const ROLE_OPTIONS = [
  "Administrator",
  "Manager",
  "Users",
  "Support",
  "Restricted-User",
];

const ROLE_BADGE_STYLES = {
  Administrator: "bg-violet-500/15 text-violet-700",
  Manager: "bg-orange-500/15 text-orange-700",
  Users: "bg-emerald-500/15 text-emerald-700",
  Support: "bg-cyan-500/15 text-cyan-700",
  "Restricted-User": "bg-rose-500/15 text-rose-700",
};

const EMPTY_FORM = {
  name: "",
  assignedTo: ["Administrator"],
};

/* -------------------------------------------------------
   ASSIGNED ROLE BADGES
------------------------------------------------------- */

function AssignedRoleBadges({ assignedTo = [] }) {
  if (!assignedTo.length) {
    return (
      <span className="text-sm font-medium text-muted-foreground">
        —
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {assignedTo.map((role) => (
        <Badge
          key={role}
          className={`rounded-sm border-0 px-3 py-1.5 text-xs font-semibold ${
            ROLE_BADGE_STYLES[role] ||
            "bg-violet-500/10 text-violet-600"
          }`}
        >
          {role}
        </Badge>
      ))}
    </div>
  );
}

/* -------------------------------------------------------
   ADD / EDIT PERMISSION DIALOG
------------------------------------------------------- */

function PermissionFormDialog({
  editingPermission,
  onClose,
  onSave,
  saving,
}) {
  const [form, setForm] = useState(
    editingPermission
      ? {
          name: editingPermission.name || "",
          assignedTo: [...(editingPermission.assignedTo || [])],
        }
      : EMPTY_FORM
  );

  const [error, setError] = useState("");

  const updateName = (value) => {
    setForm((current) => ({
      ...current,
      name: value,
    }));

    setError("");
  };

  const toggleRole = (role, checked) => {
    setForm((current) => ({
      ...current,
      assignedTo: checked
        ? [...current.assignedTo, role]
        : current.assignedTo.filter((item) => item !== role),
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Permission name is required.");
      return;
    }

    if (form.assignedTo.length === 0) {
      setError("Select at least one assigned role.");
      return;
    }

    try {
      await onSave({
        name: form.name.trim(),
        assignedTo: form.assignedTo,
      });
    } catch (saveError) {
      setError(saveError.message || "Unable to save permission.");
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-[540px] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {editingPermission ? "Edit Permission" : "Add Permission"}
          </DialogTitle>

          <DialogDescription className="text-sm font-medium">
            {editingPermission
              ? "Update the permission name and assigned roles."
              : "Create a permission and assign it to one or more roles."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground">
              Permission Name
            </label>

            <Input
              autoFocus
              value={form.name}
              onChange={(event) => updateName(event.target.value)}
              placeholder="Enter permission name"
              className="h-11 text-base font-medium"
              maxLength={100}
            />
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="text-base font-bold">Assigned To</h3>

              <p className="mt-1 text-sm font-medium text-muted-foreground">
                Select the roles that can use this permission.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-2">
              {ROLE_OPTIONS.map((role) => (
                <label
                  key={role}
                  className="flex cursor-pointer items-center gap-3 rounded-md py-1.5"
                >
                  <Checkbox
                    checked={form.assignedTo.includes(role)}
                    onCheckedChange={(checked) =>
                      toggleRole(role, checked === true)
                    }
                  />

                  <span className="text-sm font-semibold">{role}</span>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <p className="text-sm font-semibold text-rose-600">
              {error}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-10 px-5 font-semibold"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={saving}
              className="h-10 bg-violet-600 px-5 font-semibold text-white hover:bg-violet-700"
            >
              {saving
                ? "Saving..."
                : editingPermission
                  ? "Save Changes"
                  : "Add Permission"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------
   DELETE CONFIRMATION DIALOG
------------------------------------------------------- */

function DeletePermissionDialog({
  permission,
  onClose,
  onConfirm,
  deleting,
}) {
  return (
    <Dialog open={Boolean(permission)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[430px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">
            Delete Permission
          </DialogTitle>

          <DialogDescription className="text-sm leading-6">
            Are you sure you want to delete{" "}
            <strong>{permission?.name}</strong>? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            className="font-semibold"
          >
            Cancel
          </Button>

          <Button
            onClick={onConfirm}
            disabled={deleting}
            className="bg-rose-600 font-semibold text-white hover:bg-rose-700"
          >
            {deleting ? "Deleting..." : "Delete Permission"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------
   PERMISSIONS PAGE
------------------------------------------------------- */

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loadingError, setLoadingError] = useState("");

  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState("9");
  const [currentPage, setCurrentPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPermission, setEditingPermission] = useState(null);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadPermissions = useCallback(async () => {
    setLoading(true);
    setLoadingError("");

    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load permissions.");
      }

      setPermissions(data.permissions || []);
    } catch (error) {
      console.error(error);
      setLoadingError(error.message || "Unable to load permissions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPermissions();
  }, [loadPermissions]);

  const filteredPermissions = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return permissions;

    return permissions.filter((permission) => {
      const nameMatch = permission.name.toLowerCase().includes(query);

      const roleMatch = permission.assignedTo.some((role) =>
        role.toLowerCase().includes(query)
      );

      const dateMatch = permission.createdAt
        .toLowerCase()
        .includes(query);

      return nameMatch || roleMatch || dateMatch;
    });
  }, [permissions, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPermissions.length / Number(pageSize))
  );

  const visiblePermissions = useMemo(() => {
    const start = (currentPage - 1) * Number(pageSize);

    return filteredPermissions.slice(
      start,
      start + Number(pageSize)
    );
  }, [filteredPermissions, currentPage, pageSize]);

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

  const firstEntry =
    filteredPermissions.length === 0
      ? 0
      : (currentPage - 1) * Number(pageSize) + 1;

  const lastEntry = Math.min(
    currentPage * Number(pageSize),
    filteredPermissions.length
  );

  const openAddDialog = () => {
    setEditingPermission(null);
    setDialogOpen(true);
  };

  const openEditDialog = (permission) => {
    setEditingPermission(permission);
    setDialogOpen(true);
  };

  const closePermissionDialog = () => {
    setDialogOpen(false);
    setEditingPermission(null);
  };

  const savePermission = async (form) => {
    setSaving(true);

    try {
      const response = await fetch(API_URL, {
        method: editingPermission ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          editingPermission
            ? {
                id: editingPermission.id,
                ...form,
              }
            : form
        ),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to save permission.");
      }

      await loadPermissions();
      closePermissionDialog();
    } finally {
      setSaving(false);
    }
  };

  const deletePermission = async () => {
    if (!deleteTarget) return;

    setDeleting(true);

    try {
      const response = await fetch(
        `${API_URL}?id=${deleteTarget.id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete permission.");
      }

      setDeleteTarget(null);
      await loadPermissions();
    } catch (error) {
      window.alert(error.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="w-full pb-8">
        <Card className="overflow-hidden rounded-lg border bg-card shadow-sm">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <span className="text-base font-semibold text-muted-foreground">
                Show
              </span>

              <Select
                value={pageSize}
                onValueChange={(value) => {
                  setPageSize(value);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="h-10 w-[80px] text-sm font-semibold">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
               {["5", "7", "9"].map((value) => (
  <SelectItem key={value} value={value}>
    {value}
  </SelectItem>
))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-[240px]">
                <Search className="absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />

                <Input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search Permissions"
                  className="h-10 pl-10 text-sm font-medium"
                />
              </div>

              <Button
                onClick={openAddDialog}
                className="h-10 gap-2 bg-violet-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-violet-700"
              >
                <Plus className="size-[18px]" />
                Add Permission
              </Button>
            </div>
          </div>

          {/* Permissions Table */}
          <div className="overflow-x-auto">
            <Table className="min-w-[780px]">
              <TableHeader>
                <TableRow className="h-[54px] hover:bg-transparent">
                  <TableHead className="w-[27%] pl-6 text-sm font-bold uppercase tracking-wide">
                    Name
                  </TableHead>

                  <TableHead className="w-[37%] text-sm font-bold uppercase tracking-wide">
                    Assigned To
                  </TableHead>

                  <TableHead className="w-[23%] text-sm font-bold uppercase tracking-wide">
                    Created Date
                  </TableHead>

                  <TableHead className="w-[13%] text-sm font-bold uppercase tracking-wide">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-32 text-center text-base font-medium text-muted-foreground"
                    >
                      Loading permissions...
                    </TableCell>
                  </TableRow>
                ) : loadingError ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-32 text-center text-base font-medium text-rose-600"
                    >
                      {loadingError}
                    </TableCell>
                  </TableRow>
                ) : visiblePermissions.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-32 text-center text-base font-medium text-muted-foreground"
                    >
                      No permissions found.
                    </TableCell>
                  </TableRow>
                ) : (
                  visiblePermissions.map((permission) => (
                    <TableRow
                      key={permission.id}
                      className="h-[68px] transition-colors"
                    >
                      <TableCell className="pl-6 text-base font-medium">
                        {permission.name}
                      </TableCell>

                      <TableCell className="py-3">
                        <AssignedRoleBadges
                          assignedTo={permission.assignedTo}
                        />
                      </TableCell>

                      <TableCell className="text-sm font-medium tabular-nums text-muted-foreground">
                        {permission.createdAt}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-9 text-muted-foreground hover:bg-violet-500/10 hover:text-violet-600"
                            title="Edit permission"
                            onClick={() => openEditDialog(permission)}
                          >
                            <Edit3 className="size-[18px]" />
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-9 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600"
                            title="Delete permission"
                            onClick={() => setDeleteTarget(permission)}
                          >
                            <MoreVertical className="size-[19px]" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Footer / Pagination */}
          <div className="flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm font-medium text-muted-foreground">
              Showing {firstEntry} to {lastEntry} of{" "}
              {filteredPermissions.length} entries
            </p>

            <div className="flex items-center justify-end gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
                title="First page"
              >
                <ChevronsLeft className="size-4" />
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9"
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
                  type="button"
                  key={number}
                  variant={currentPage === number ? "default" : "ghost"}
                  size="icon"
                  className={`size-9 text-sm font-semibold ${
                    currentPage === number
                      ? "bg-violet-600 text-white shadow-sm hover:bg-violet-700"
                      : ""
                  }`}
                  onClick={() => setCurrentPage(number)}
                >
                  {number}
                </Button>
              ))}

              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9"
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
                type="button"
                variant="ghost"
                size="icon"
                className="size-9"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
                title="Last page"
              >
                <ChevronsRight className="size-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Add / Edit Dialog */}
        {dialogOpen && (
          <PermissionFormDialog
            key={editingPermission?.id ?? "new-permission"}
            editingPermission={editingPermission}
            onClose={closePermissionDialog}
            onSave={savePermission}
            saving={saving}
          />
        )}

        {/* Delete Confirmation */}
        <DeletePermissionDialog
          permission={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={deletePermission}
          deleting={deleting}
        />
      </div>
    </DashboardLayout>
  );
}