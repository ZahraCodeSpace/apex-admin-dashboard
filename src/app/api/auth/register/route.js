import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";

import {
  getUsersStore,
  toPublicUser,
} from "@/lib/ecommerce/users-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const scrypt = promisify(scryptCallback);

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await scrypt(password, salt, 64);

  return `${salt}:${Buffer.from(key).toString("hex")}`;
}

function createUsername(email, users) {
  const baseUsername =
    email
      .split("@")[0]
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "")
      .slice(0, 24) || "customer";

  let username = baseUsername;
  let counter = 1;

  while (
    users.some(
      (user) => user.username.toLowerCase() === username.toLowerCase()
    )
  ) {
    username = `${baseUsername}${counter}`;
    counter += 1;
  }

  return username;
}

export async function POST(request) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!name || !email || !password) {
      return Response.json(
        { message: "Name, email and password are required." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 100) {
      return Response.json(
        { message: "Name must be between 2 and 100 characters." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email) || email.length > 254) {
      return Response.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (password.length < 8 || password.length > 128) {
      return Response.json(
        { message: "Password must be between 8 and 128 characters." },
        { status: 400 }
      );
    }

    const users = getUsersStore();

    const emailExists = users.some((user) => {
      const existingEmail = String(
        user.email || user.billingEmail || ""
      )
        .trim()
        .toLowerCase();

      return existingEmail === email;
    });

    if (emailExists) {
      return Response.json(
        { message: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const username = createUsername(email, users);
    const passwordHash = await hashPassword(password);
    const nameParts = name.split(/\s+/);

    const newUser = {
      id: Math.max(0, ...users.map((user) => user.id)) + 1,

      name,
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" "),

      username,
      email,
      passwordHash,

      // Public registration can never assign an admin role.
      role: "Subscriber",

      plan: "Team",
      billing: "Auto Debit",
      status: "Active",

      avatar: "https://i.pravatar.cc/150?img=12",
      billingEmail: email,
      taxId: "",
      contact: "",
      language: "English",
      country: "",
      useAsBillingAddress: true,
    };

    users.unshift(newUser);

    return Response.json(
      {
        message: "Account created successfully.",
        user: toPublicUser(newUser),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration API error:", error);

    return Response.json(
      { message: "Unable to create account. Please try again." },
      { status: 500 }
    );
  }
}