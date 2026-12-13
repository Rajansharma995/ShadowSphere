import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// JWT_SECRET is a long random string you choose (set in .env locally and in Netlify's settings).
function secret() {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) throw new Error("JWT_SECRET is missing or shorter than 32 characters");
  return s;
}

export const hashPassword = (password) => bcrypt.hash(password, 10);
export const checkPassword = (password, hash) => bcrypt.compare(password, hash);

export function makeToken(user) {
  return jwt.sign({ sub: user.id }, secret(), { expiresIn: "30d" });
}

// Returns the logged-in user's id, or null if the token is missing, wrong or expired.
export function userIdFrom(req) {
  const header = req.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return null;
  try {
    const payload = jwt.verify(token, secret());
    return Number(payload.sub) || null;
  } catch {
    return null;
  }
}

export function publicUser(row) {
  return { id: row.id, email: row.email, name: row.name };
}
