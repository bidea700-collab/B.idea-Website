"use client";

import { getSupabaseConfig, isSupabaseConfigured } from "./browser";

export type AdminSession = {
  access_token: string;
  refresh_token?: string;
  expires_at?: number;
  user: {
    id: string;
    email?: string;
  };
};

export type AdminProfile = {
  id: string;
  full_name: string;
  email: string;
  role: "admin" | "editor";
  is_active: boolean;
};

const sessionKey = "bidea-admin-session";

export function getStoredAdminSession() {
  if (typeof window === "undefined") {
    return null;
  }

  const rawSession = window.localStorage.getItem(sessionKey);

  if (!rawSession) {
    return null;
  }

  try {
    return JSON.parse(rawSession) as AdminSession;
  } catch {
    window.localStorage.removeItem(sessionKey);
    return null;
  }
}

export function clearStoredAdminSession() {
  window.localStorage.removeItem(sessionKey);
}

export async function signInAdmin(email: string, password: string) {
  const { url, anonKey } = getSupabaseConfig();

  const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Unable to sign in.");
  }

  const payload = await response.json();
  const session: AdminSession = {
    access_token: payload.access_token,
    refresh_token: payload.refresh_token,
    expires_at: payload.expires_at,
    user: {
      id: payload.user.id,
      email: payload.user.email,
    },
  };

  window.localStorage.setItem(sessionKey, JSON.stringify(session));
  return session;
}

export async function fetchAdminProfile(session: AdminSession) {
  const { url, anonKey } = getSupabaseConfig();
  const response = await fetch(
    `${url}/rest/v1/profiles?id=eq.${session.user.id}&select=id,full_name,email,role,is_active&limit=1`,
    {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${session.access_token}`,
      },
    },
  );

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Unable to verify admin profile.");
  }

  const profiles = (await response.json()) as AdminProfile[];
  const profile = profiles[0];

  if (!profile || !profile.is_active || !["admin", "editor"].includes(profile.role)) {
    throw new Error("This account does not have admin access.");
  }

  return profile;
}

export async function fetchAdminRows<TRecord>(
  table: string,
  select = "*",
  limit = 5,
  query = "",
  order = "created_at.desc",
) {
  const session = getStoredAdminSession();

  if (!session || !isSupabaseConfigured()) {
    return [];
  }

  const { url, anonKey } = getSupabaseConfig();
  const queryPrefix = query ? `${query}&` : "";
  const response = await fetch(
    `${url}/rest/v1/${table}?${queryPrefix}select=${select}&order=${order}&limit=${limit}`,
    {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${session.access_token}`,
      },
    },
  );

  if (!response.ok) {
    return [];
  }

  return (await response.json()) as TRecord[];
}

export async function countAdminRows(table: string, query = "") {
  const session = getStoredAdminSession();

  if (!session || !isSupabaseConfigured()) {
    return 0;
  }

  const { url, anonKey } = getSupabaseConfig();
  const queryPrefix = query ? `${query}&` : "";
  const response = await fetch(
    `${url}/rest/v1/${table}?${queryPrefix}select=id&limit=1`,
    {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${session.access_token}`,
        Prefer: "count=exact",
      },
    },
  );

  if (!response.ok) {
    return 0;
  }

  const range = response.headers.get("content-range");
  const total = range?.split("/")[1];

  return total ? Number(total) : 0;
}

export async function updateAdminRow<TPayload extends Record<string, unknown>>(
  table: string,
  id: string,
  payload: TPayload,
) {
  const session = getStoredAdminSession();

  if (!session || !isSupabaseConfigured()) {
    throw new Error("Admin session is not available.");
  }

  const { url, anonKey } = getSupabaseConfig();
  const response = await fetch(`${url}/rest/v1/${table}?id=eq.${id}`, {
    method: "PATCH",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Could not update ${table} record.`);
  }
}

export async function insertAdminRow<TPayload extends Record<string, unknown>>(
  table: string,
  payload: TPayload,
) {
  const session = getStoredAdminSession();

  if (!session || !isSupabaseConfigured()) {
    throw new Error("Admin session is not available.");
  }

  const { url, anonKey } = getSupabaseConfig();
  const response = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Could not create ${table} record.`);
  }

  return response.json();
}

export async function upsertAdminRow<TPayload extends Record<string, unknown>>(
  table: string,
  payload: TPayload,
  onConflict = "id",
) {
  const session = getStoredAdminSession();

  if (!session || !isSupabaseConfigured()) {
    throw new Error("Admin session is not available.");
  }

  const { url, anonKey } = getSupabaseConfig();
  const response = await fetch(`${url}/rest/v1/${table}?on_conflict=${onConflict}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=representation",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Could not save ${table} record.`);
  }

  return response.json();
}

export async function uploadAdminFile(
  bucket: string,
  file: File,
  folder: string,
) {
  const session = getStoredAdminSession();

  if (!session || !isSupabaseConfigured()) {
    throw new Error("Admin session is not available.");
  }

  const { url, anonKey } = getSupabaseConfig();
  const safeFileName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "-");
  const path = `${folder}/${Date.now()}-${safeFileName}`;

  const response = await fetch(`${url}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "false",
    },
    body: file,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Could not upload file to ${bucket}.`);
  }

  return path;
}

export async function getAdminSignedFileUrl(
  bucket: string,
  path: string,
  expiresIn = 300,
) {
  const session = getStoredAdminSession();

  if (!session || !isSupabaseConfigured()) {
    throw new Error("Admin session is not available.");
  }

  const { url, anonKey } = getSupabaseConfig();
  const normalizedPath = path.replace(/^\/+/, "");
  const pathWithoutBucket = normalizedPath.startsWith(`${bucket}/`)
    ? normalizedPath.slice(bucket.length + 1)
    : normalizedPath;

  const response = await fetch(
    `${url}/storage/v1/object/sign/${bucket}/${pathWithoutBucket}`,
    {
      method: "POST",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${session.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expiresIn }),
    },
  );

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Could not create signed URL for ${bucket}.`);
  }

  const payload = (await response.json()) as { signedURL?: string };

  if (!payload.signedURL) {
    throw new Error("Supabase did not return a signed file URL.");
  }

  return payload.signedURL.startsWith("http")
    ? payload.signedURL
    : `${url}${payload.signedURL}`;
}
