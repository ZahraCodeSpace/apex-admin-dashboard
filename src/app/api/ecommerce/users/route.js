import {
  getUsersStore,
  toPublicUser,
} from "@/lib/ecommerce/users-store";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const limit = Math.max(1, Number(searchParams.get("limit")) || 10);

  const search = (searchParams.get("search") || "").trim().toLowerCase();
  const role = searchParams.get("role") || "All";
  const plan = searchParams.get("plan") || "Select Plan";
  const status = searchParams.get("status") || "Select Status";

  let filteredUsers = [...getUsersStore()];

  if (search) {
    filteredUsers = filteredUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(search) ||
        user.username.toLowerCase().includes(search) ||
        (user.email || "").toLowerCase().includes(search)
    );
  }

  if (role !== "All") {
    filteredUsers = filteredUsers.filter((user) => user.role === role);
  }

  if (plan !== "All" && plan !== "Select Plan") {
    filteredUsers = filteredUsers.filter((user) => user.plan === plan);
  }

  if (status !== "All" && status !== "Select Status") {
    filteredUsers = filteredUsers.filter((user) => user.status === status);
  }

  const total = filteredUsers.length;
  const start = (page - 1) * limit;

  return Response.json({
    users: filteredUsers
      .slice(start, start + limit)
      .map(toPublicUser),
    total,
    stats: {
      session: 21459,
      paid: 4567,
      active: 19860,
      pending: 237,
    },
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const username = String(body.username || "").trim();

    if (!name || !username) {
      return Response.json(
        { message: "Name and username are required." },
        { status: 400 }
      );
    }

    const users = getUsersStore();

    const usernameExists = users.some(
      (user) => user.username.toLowerCase() === username.toLowerCase()
    );

    if (usernameExists) {
      return Response.json(
        { message: "This username already exists." },
        { status: 409 }
      );
    }

    const parts = name.split(/\s+/);

    const newUser = {
      id: Math.max(0, ...users.map((user) => user.id)) + 1,
      name,
      firstName: parts[0] || "",
      lastName: parts.slice(1).join(" "),
      username,
      role: body.role || "Subscriber",
      plan: body.plan || "Team",
      billing: body.billing || "Auto Debit",
      status: body.status || "Pending",
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`,
      billingEmail: body.billingEmail || `${username}@gmail.com`,
      taxId: body.taxId || "Tax-8894",
      contact: body.contact || "+1 (234) 464-0600",
      language: body.language || "English",
      country: body.country || "France",
      useAsBillingAddress: body.useAsBillingAddress ?? true,
    };

    users.unshift(newUser);

    return Response.json(toPublicUser(newUser), {
      status: 201,
    });
  } catch {
    return Response.json(
      { message: "Unable to create user." },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const users = getUsersStore();

    const user = users.find((item) => item.id === Number(body.id));

    if (!user) {
      return Response.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    if (body.status !== undefined) {
      if (!["Active", "Pending", "Inactive"].includes(body.status)) {
        return Response.json(
          { message: "Invalid user status." },
          { status: 400 }
        );
      }

      user.status = body.status;
    }

    if (body.firstName !== undefined) {
      user.firstName = String(body.firstName).trim();
    }

    if (body.lastName !== undefined) {
      user.lastName = String(body.lastName).trim();
    }

    if (body.name !== undefined) {
      user.name = String(body.name).trim();
    } else if (
      body.firstName !== undefined ||
      body.lastName !== undefined
    ) {
      user.name = `${user.firstName} ${user.lastName}`.trim();
    }

    if (body.username !== undefined) {
      const username = String(body.username).trim();

      if (!username) {
        return Response.json(
          { message: "Username is required." },
          { status: 400 }
        );
      }

      const duplicate = users.some(
        (item) =>
          item.id !== user.id &&
          item.username.toLowerCase() === username.toLowerCase()
      );

      if (duplicate) {
        return Response.json(
          { message: "This username already exists." },
          { status: 409 }
        );
      }

      user.username = username;
    }

    const editableFields = [
      "billingEmail",
      "taxId",
      "contact",
      "language",
      "country",
    ];

    editableFields.forEach((field) => {
      if (body[field] !== undefined) {
        user[field] = String(body[field]).trim();
      }
    });

    if (body.useAsBillingAddress !== undefined) {
      user.useAsBillingAddress = Boolean(body.useAsBillingAddress);
    }

    return Response.json(toPublicUser(user));
  } catch {
    return Response.json(
      { message: "Unable to update user." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));

  const users = getUsersStore();
  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return Response.json(
      { message: "User not found." },
      { status: 404 }
    );
  }

  users.splice(index, 1);

  return Response.json({ success: true });
}