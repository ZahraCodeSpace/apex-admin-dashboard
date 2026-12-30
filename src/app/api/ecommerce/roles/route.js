const STORE_KEY = "__APEX_ECOMMERCE_ROLES__";

const initialRoles = [
  {
    id: 1,
    name: "Administrator",
    userCount: 4,
    avatarIds: [1, 2, 3, 4],
    description: "Full access to all application features.",
    permissions: ["Dashboard", "Users", "Roles", "Settings"],
  },
  {
    id: 2,
    name: "Editor",
    userCount: 7,
    avatarIds: [5, 6, 7],
    extraUsers: 4,
    description: "Can manage and edit application content.",
    permissions: ["Dashboard", "Users", "Content"],
  },
  {
    id: 3,
    name: "Users",
    userCount: 5,
    avatarIds: [8, 9, 10],
    extraUsers: 2,
    description: "Standard user access.",
    permissions: ["Dashboard", "Profile"],
  },
  {
    id: 4,
    name: "Support",
    userCount: 6,
    avatarIds: [2, 5, 8],
    extraUsers: 3,
    description: "Customer support and assistance.",
    permissions: ["Dashboard", "Users", "Support"],
  },
  {
    id: 5,
    name: "Restricted User",
    userCount: 10,
    avatarIds: [3, 6, 9],
    extraUsers: 7,
    description: "Limited access to selected sections.",
    permissions: ["Dashboard"],
  },
];

function getRolesStore() {
  if (!globalThis[STORE_KEY]) {
    globalThis[STORE_KEY] = initialRoles.map((role) => ({
      ...role,
      avatarIds: [...role.avatarIds],
      permissions: [...role.permissions],
    }));
  }

  return globalThis[STORE_KEY];
}

function jsonError(message, status = 400) {
  return Response.json({ success: false, message }, { status });
}

export async function GET() {
  try {
    return Response.json({
      success: true,
      roles: getRolesStore(),
    });
  } catch {
    return jsonError("Unable to load roles.", 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const roles = getRolesStore();

    if (body.action === "duplicate") {
      const original = roles.find(
        (role) => role.id === Number(body.id)
      );

      if (!original) {
        return jsonError("Role not found.", 404);
      }

      const duplicateName = `${original.name} Copy`;

      if (
        roles.some(
          (role) =>
            role.name.toLowerCase() === duplicateName.toLowerCase()
        )
      ) {
        return jsonError("A role with this name already exists.", 409);
      }

      const duplicate = {
        ...original,
        id: Date.now(),
        name: duplicateName,
        userCount: 0,
        extraUsers: 0,
        avatarIds: [],
        permissions: [...original.permissions],
        isCustom: true,
      };

      roles.push(duplicate);

      return Response.json(
        { success: true, role: duplicate },
        { status: 201 }
      );
    }

    const name = String(body.name || "").trim();

    if (!name) {
      return jsonError("Role name is required.");
    }

    if (
      roles.some(
        (role) => role.name.toLowerCase() === name.toLowerCase()
      )
    ) {
      return jsonError("A role with this name already exists.", 409);
    }

    const newRole = {
      id: Date.now(),
      name,
      userCount: 0,
      avatarIds: [],
      extraUsers: 0,
      description: String(body.description || "").trim(),
      permissions: Array.isArray(body.permissions)
        ? body.permissions
        : [],
      isCustom: true,
    };

    roles.push(newRole);

    return Response.json(
      { success: true, role: newRole },
      { status: 201 }
    );
  } catch {
    return jsonError("Unable to create role.", 500);
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const roles = getRolesStore();

    const role = roles.find(
      (item) => item.id === Number(body.id)
    );

    if (!role) {
      return jsonError("Role not found.", 404);
    }

    if (body.name !== undefined) {
      const name = String(body.name).trim();

      if (!name) {
        return jsonError("Role name is required.");
      }

      const duplicate = roles.some(
        (item) =>
          item.id !== role.id &&
          item.name.toLowerCase() === name.toLowerCase()
      );

      if (duplicate) {
        return jsonError("A role with this name already exists.", 409);
      }

      role.name = name;
    }

    if (body.description !== undefined) {
      role.description = String(body.description).trim();
    }

    if (Array.isArray(body.permissions)) {
      role.permissions = body.permissions;
    }

    return Response.json({
      success: true,
      role,
    });
  } catch {
    return jsonError("Unable to update role.", 500);
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    const roles = getRolesStore();
    const index = roles.findIndex((role) => role.id === id);

    if (index === -1) {
      return jsonError("Role not found.", 404);
    }

    if (!roles[index].isCustom) {
      return jsonError(
        "Default roles cannot be deleted.",
        403
      );
    }

    roles.splice(index, 1);

    return Response.json({ success: true });
  } catch {
    return jsonError("Unable to delete role.", 500);
  }
}