import { query } from "../lib/db.js";
import { checkPassword, makeToken, publicUser } from "../lib/auth.js";
import { json, guard, readBody } from "../lib/http.js";

export default async (req) => {
  const stop = guard(req, "POST");
  if (stop) return stop;

  try {
    const { email, password } = await readBody(req);
    const cleanEmail = String(email || "").trim().toLowerCase();

    const [user] = await query("SELECT id, email, name, password_hash FROM users WHERE email = $1", [cleanEmail]);
    // Same message for "no account" and "wrong password", so nobody can check which emails are registered.
    if (!user || !(await checkPassword(String(password || ""), user.password_hash))) {
      return json(req, 401, { error: "Email or password is incorrect." });
    }

    return json(req, 200, { token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error("login failed:", err);
    return json(req, 500, { error: "Could not log you in. Please try again." });
  }
};
