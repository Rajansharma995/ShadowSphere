// Shared helpers for responses.

// Lets the Expo dev page (localhost:8081) call the functions while testing.
// The live site calls them from its own address, so it doesn't need this.
const DEV_ORIGIN = "http://localhost:8081";

export function headersFor(req) {
  const headers = { "Content-Type": "application/json" };
  if (req.headers.get("origin") === DEV_ORIGIN) {
    headers["Access-Control-Allow-Origin"] = DEV_ORIGIN;
    headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization";
    headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
  }
  return headers;
}

export function json(req, status, data) {
  return new Response(JSON.stringify(data), { status, headers: headersFor(req) });
}

// Handles the browser's pre-check and wrong methods. Returns a Response to send, or null to carry on.
export function guard(req, method) {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: headersFor(req) });
  if (req.method !== method) return json(req, 405, { error: "Method not allowed" });
  return null;
}

export async function readBody(req) {
  try {
    return await req.json();
  } catch {
    return {};
  }
}
