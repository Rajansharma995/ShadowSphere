import { query } from "../lib/db.js";
import { userIdFrom } from "../lib/auth.js";
import { json, guard, readBody } from "../lib/http.js";

export default async (req) => {
  const stop = guard(req, "POST");
  if (stop) return stop;

  const userId = userIdFrom(req);
  if (!userId) return json(req, 401, { error: "Please log in again." });

  try {
    const { tool } = await readBody(req);
    const name = String(tool || "").trim().slice(0, 80);
    if (!name) return json(req, 400, { error: "Missing tool name." });

    await query("INSERT INTO tool_uses (user_id, tool) VALUES ($1, $2)", [userId, name]);
    return json(req, 201, { ok: true });
  } catch (err) {
    console.error("save tool failed:", err);
    return json(req, 500, { error: "Could not save tool use." });
  }
};
