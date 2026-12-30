const STORE_KEY = "__APEX_ECOMMERCE_PERMISSIONS__";

const initialPermissions = [
  {
    id: 1,
    name: "Management",
    assignedTo: ["Administrator"],
    createdAt: "14 Apr 2021, 8:43 PM",
  },
  {
    id: 2,
    name: "Manage Billing & Roles",
    assignedTo: ["Administrator"],
    createdAt: "16 Sep 2021, 5:20 PM",
  },
  {
    id: 3,
    name: "Add & Remove Users",
    assignedTo: ["Administrator", "Manager"],
    createdAt: "14 Oct 2021, 10:20 AM",
  },
  {
    id: 4,
    name: "Project Planning",
    assignedTo: ["Administrator", "Users", "Support"],
    createdAt: "14 Oct 2021, 10:20 AM",
  },
  {
    id: 5,
    name: "Manage Email Sequences",
    assignedTo: ["Administrator", "Users", "Support"],
    createdAt: "23 Aug 2021, 2:00 PM",
  },
  {
    id: 6,
    name: "Client Communication",
    assignedTo: ["Administrator", "Manager"],
    createdAt: "15 Apr 2021, 11:30 AM",
  },
  {
    id: 7,
    name: "Only View",
    assignedTo: ["Administrator", "Restricted-User"],
    createdAt: "04 Dec 2021, 8:15 PM",
  },
  {
    id: 8,
    name: "Financial Management",
    assignedTo: ["Administrator", "Manager"],
    createdAt: "25 Feb 2021, 10:30 AM",
  },
  {
    id: 9,
    name: "Manage Others’ Tasks",
    assignedTo: ["Administrator", "Support"],
    createdAt: "04 Nov 2021, 11:45 AM",
  },
];

const allowedRoles = [
  "Administrator",
  "Manager",
  "Users",
  "Support",
  "Restricted-User",
];

function getPermissionsStore() {
  if (!globalThis[STORE_KEY]) {
    globalThis[STORE_KEY] = initialPermissions.map((permission) => ({
      ...permission,
      assignedTo: [...permission.assignedTo],
    }));
  }

  return globalThis[STORE_KEY];
}

function jsonError(message, status = 400) {
  return Response.json(
    {
      success: false,
      message,
    },
    { status }
  );
}

function cleanAssignedRoles(value) {
  if (!Array.isArray(value)) return [];

  return [
    ...new Set(
      value.filter((role) => allowedRoles.includes(role))
    ),
  ];
}

function createDate() {
  return new Date().toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export async function GET() {
  try {
    return Response.json({
      success: true,
      permissions: getPermissionsStore(),
    });
  } catch {
    return jsonError("Unable to load permissions.", 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const permissions = getPermissionsStore();

    const name = String(body.name || "").trim();
    const assignedTo = cleanAssignedRoles(body.assignedTo);

    if (!name) {
      return jsonError("Permission name is required.");
    }

    if (assignedTo.length === 0) {
      return jsonError("Select at least one assigned role.");
    }

    const duplicate = permissions.some(
      (permission) =>
        permission.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
      return jsonError("A permission with this name already exists.", 409);
    }

    const newPermission = {
      id: Date.now(),
      name,
      assignedTo,
      createdAt: createDate(),
    };

    permissions.push(newPermission);

    return Response.json(
      {
        success: true,
        permission: newPermission,
      },
      { status: 201 }
    );
  } catch {
    return jsonError("Unable to create permission.", 500);
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const permissions = getPermissionsStore();

    const permission = permissions.find(
      (item) => item.id === Number(body.id)
    );

    if (!permission) {
      return jsonError("Permission not found.", 404);
    }

    if (body.name !== undefined) {
      const name = String(body.name).trim();

      if (!name) {
        return jsonError("Permission name is required.");
      }

      const duplicate = permissions.some(
        (item) =>
          item.id !== permission.id &&
          item.name.toLowerCase() === name.toLowerCase()
      );

      if (duplicate) {
        return jsonError(
          "A permission with this name already exists.",
          409
        );
      }

      permission.name = name;
    }

    if (body.assignedTo !== undefined) {
      const assignedTo = cleanAssignedRoles(body.assignedTo);

      if (assignedTo.length === 0) {
        return jsonError("Select at least one assigned role.");
      }

      permission.assignedTo = assignedTo;
    }

    return Response.json({
      success: true,
      permission,
    });
  } catch {
    return jsonError("Unable to update permission.", 500);
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return jsonError("A valid permission ID is required.");
    }

    const permissions = getPermissionsStore();
    const index = permissions.findIndex(
      (permission) => permission.id === id
    );

    if (index === -1) {
      return jsonError("Permission not found.", 404);
    }

    permissions.splice(index, 1);

    return Response.json({
      success: true,
    });
  } catch {
    return jsonError("Unable to delete permission.", 500);
  }
}