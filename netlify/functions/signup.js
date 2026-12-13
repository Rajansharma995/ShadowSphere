import { query } from "../lib/db.js";
import { hashPassword, makeToken, publicUser } from "../lib/auth.js";
import { json, guard, readBody } from "../lib/http.js";

export default async (req) => {
  const stop = guard(req, "POST");
  if (stop) return stop;

  try {
    const { name, email, password } = await readBody(req);
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(name || "").trim() || "Shadow Explorer";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return json(req, 400, { error: "Please enter a valid email address." });
    }
    if (String(password || "").length < 8) {
      return json(req, 400, { error: "Password must be at least 8 characters." });
    }

    const existing = await query("SELECT id FROM users WHERE email = $1", [cleanEmail]);
    if (existing.length) {
      return json(req, 409, { error: "This email is already registered. Please log in." });
    }

    const hash = await hashPassword(password);
    const [user] = await query(
      "INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3) RETURNING id, email, name",
      [cleanEmail, cleanName.slice(0, 80), hash]
    );

    return json(req, 201, { token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error("signup failed:", err);
    return json(req, 500, { error: "Could not create your account. Please try again." });
  }
};
