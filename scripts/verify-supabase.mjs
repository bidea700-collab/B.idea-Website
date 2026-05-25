import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const envPath = resolve(process.cwd(), ".env.local");

const requiredTables = [
  "profiles",
  "inquiries",
  "bookings",
  "services",
  "portfolio_projects",
  "portfolio_media",
  "testimonials",
  "blog_posts",
  "careers",
  "career_applications",
  "site_settings",
];

const publicReadChecks = [
  ["services", "id", "is_active=eq.true"],
  ["portfolio_projects", "id", "is_published=eq.true"],
  ["testimonials", "id", "is_published=eq.true"],
  ["blog_posts", "id", "status=eq.published"],
  ["careers", "id", "is_active=eq.true"],
  ["site_settings", "id", "limit=1"],
];

const publicBuckets = [
  "portfolio-media",
  "blog-images",
  "testimonial-images",
  "site-assets",
];

const uploadBuckets = [
  "career-resumes",
  "inquiry-references",
];

function loadEnvFile(path) {
  try {
    const content = readFileSync(path, "utf8");
    return Object.fromEntries(
      content
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith("#"))
        .map((line) => {
          const separator = line.indexOf("=");
          const key = line.slice(0, separator).trim();
          const value = line.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
          return [key, value];
        }),
    );
  } catch {
    return {};
  }
}

function decodeJwtPayload(token) {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(Buffer.from(normalized, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

async function checkRestTable(url, anonKey, table) {
  const response = await fetch(
    `${url}/rest/v1/${table}?select=id&limit=1`,
    {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
    },
  );

  return {
    ok: response.ok,
    status: response.status,
    body: response.ok ? "" : await response.text(),
  };
}

async function checkPublicRead(url, anonKey, table, select, query) {
  const response = await fetch(
    `${url}/rest/v1/${table}?${query}&select=${select}`,
    {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
    },
  );

  return {
    ok: response.ok,
    status: response.status,
    rows: response.ok ? (await response.json()).length : 0,
    body: response.ok ? "" : await response.text(),
  };
}

async function checkPublicBucketRead(url, anonKey, bucket) {
  const response = await fetch(
    `${url}/storage/v1/object/public/${bucket}/.bidea-verification-missing-file`,
    {
      headers: {
        apikey: anonKey,
      },
    },
  );

  const body = await response.text();
  const bucketExists = !body.includes("Bucket not found");

  return {
    ok: bucketExists,
    status: response.status,
    body,
  };
}

async function checkAnonUploadBucket(url, anonKey, bucket) {
  const path = `.verification/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}.txt`;
  const response = await fetch(`${url}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "text/plain",
      "x-upsert": "false",
    },
    body: "",
  });

  if (response.ok) {
    await fetch(`${url}/storage/v1/object/${bucket}/${path}`, {
      method: "DELETE",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
    });
  }

  return {
    ok: response.ok,
    status: response.status,
    body: response.ok ? "" : await response.text(),
  };
}

function printResult(ok, label, extra = "") {
  const mark = ok ? "PASS" : "FAIL";
  console.log(`${mark} ${label}${extra ? ` - ${extra}` : ""}`);
}

function summarizeError(value) {
  if (!value) {
    return "";
  }

  return value
    .replace(/[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+/g, "[redacted-jwt]")
    .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
    .slice(0, 180)
    .replace(/\s+/g, " ")
    .trim();
}

const env = {
  ...process.env,
  ...loadEnvFile(envPath),
};

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !anonKey) {
  console.error("FAIL Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  process.exit(1);
}

const projectRef = supabaseUrl.match(/^https:\/\/([a-z0-9-]+)\.supabase\.co$/i)?.[1];
const jwtPayload = decodeJwtPayload(anonKey);
const jwtRef = jwtPayload?.ref;

console.log("B.Idea Supabase verification");
console.log(`Project URL ref: ${projectRef || "unknown"}`);
console.log(`Anon key role: ${jwtPayload?.role || "unknown"}`);
printResult(Boolean(projectRef), "Supabase URL format");
printResult(jwtPayload?.role === "anon", "Anon key role is anon");
printResult(!jwtRef || !projectRef || jwtRef === projectRef, "Anon key project ref matches URL");
if (jwtPayload?.exp) {
  const expiry = new Date(jwtPayload.exp * 1000);
  printResult(expiry > new Date(), "Anon key JWT is not expired", expiry.toISOString());
}
console.log("");

let hasFailure = false;

console.log("Tables");
for (const table of requiredTables) {
  const result = await checkRestTable(supabaseUrl, anonKey, table);
  const ok = result.ok || result.status === 401 || result.status === 403;
  hasFailure ||= !ok;
  printResult(ok, table, `HTTP ${result.status}${result.body ? `, ${summarizeError(result.body)}` : ""}`);
}

console.log("");
console.log("Public read policies");
for (const [table, select, query] of publicReadChecks) {
  const result = await checkPublicRead(supabaseUrl, anonKey, table, select, query);
  hasFailure ||= !result.ok;
  printResult(
    result.ok,
    table,
    `HTTP ${result.status}, rows visible: ${result.rows}${result.body ? `, ${summarizeError(result.body)}` : ""}`,
  );
}

console.log("");
console.log("Public storage buckets");
for (const bucket of publicBuckets) {
  const result = await checkPublicBucketRead(supabaseUrl, anonKey, bucket);
  hasFailure ||= !result.ok;
  printResult(result.ok, bucket, `HTTP ${result.status}${result.body ? `, ${summarizeError(result.body)}` : ""}`);
}

console.log("");
console.log("Anon upload buckets");
for (const bucket of uploadBuckets) {
  const result = await checkAnonUploadBucket(supabaseUrl, anonKey, bucket);
  hasFailure ||= !result.ok;
  printResult(result.ok, bucket, `HTTP ${result.status}${result.body ? `, ${summarizeError(result.body)}` : ""}`);
}

console.log("");
if (hasFailure) {
  console.log("Some checks failed. Confirm the SQL was run in this exact Supabase project, then reload the PostgREST schema cache from Supabase if needed.");
  process.exit(1);
}

console.log("All Supabase checks passed.");
