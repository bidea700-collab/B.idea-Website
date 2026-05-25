const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured() {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes("your-supabase") &&
      !supabaseAnonKey.includes("your-supabase"),
  );
}

export function getSupabaseConfig() {
  if (!isSupabaseConfigured() || !supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase is not configured yet.");
  }

  return {
    url: supabaseUrl.replace(/\/$/, ""),
    anonKey: supabaseAnonKey,
  };
}

export async function insertPublicRow<TPayload extends Record<string, unknown>>(
  table: string,
  payload: TPayload,
) {
  const { url, anonKey } = getSupabaseConfig();

  const response = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Could not submit ${table} record.`);
  }
}

export async function uploadPublicFile(
  bucket: string,
  file: File,
  folder: string,
) {
  const { url, anonKey } = getSupabaseConfig();
  const safeFileName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "-");
  const path = `${folder}/${Date.now()}-${safeFileName}`;

  const response = await fetch(`${url}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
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
