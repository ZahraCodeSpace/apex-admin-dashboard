import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";

export const SESSION_COOKIE_NAME = "apex_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8;

const ROLE_SUBJECTS = {
  admin: "apex-admin",
  member: "apex-member",
};

function getSecret() {
  const secret = process.env.APEX_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("APEX_SESSION_SECRET must be at least 32 characters.");
  }

  return secret;
}

export function createRoleSession(role) {
  const sub = ROLE_SUBJECTS[role];

  if (!sub) {
    throw new Error("Invalid session role.");
  }

  const payload = {
    sub,
    role,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
  };

  const encodedPayload = Buffer.from(
    JSON.stringify(payload)
  ).toString("base64url");

  const signature = createHmac("sha256", getSecret())
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function createAdminSession() {
  return createRoleSession("admin");
}

export function createMemberSession() {
  return createRoleSession("member");
}

export function verifySession(token) {
  try {
    if (typeof token !== "string") return null;

    const parts = token.split(".");
    if (parts.length !== 2) return null;

    const [encodedPayload, signature] = parts;

    const expectedSignature = createHmac("sha256", getSecret())
      .update(encodedPayload)
      .digest("base64url");

    const expectedBuffer = Buffer.from(expectedSignature);
    const actualBuffer = Buffer.from(signature);

    if (
      expectedBuffer.length !== actualBuffer.length ||
      !timingSafeEqual(expectedBuffer, actualBuffer)
    ) {
      return null;
    }

    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    );

    if (
      !payload ||
      typeof payload !== "object" ||
      payload.sub !== ROLE_SUBJECTS[payload.role] ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function verifyAdminSession(token) {
  const session = verifySession(token);
  return session?.role === "admin" ? session : null;
}

export function verifyMemberSession(token) {
  const session = verifySession(token);
  return session?.role === "member" ? session : null;
}