import { query } from "../lib/db.js";
import { userIdFrom } from "../lib/auth.js";
import { json, guard, readBody } from "../lib/http.js";

const MOODS = ["Great", "Good", "Okay", "Bad", "Awful"];

export default async (req) => {
  const stop = guard(req, "POST");
  if (stop) return stop;

  const userId = userIdFrom(req);
  if (!userId) return json(req, 401, { error: "Please log in again." });

  try {
    const { mood, note } = await readBody(req);
    if (!MOODS.includes(mood)) return json(req, 400, { error: "Unknown mood." });

    const [row] = await query(
      "INSERT INTO moods (user_id, mood, note) VALUES ($1, $2, $3) RETURNING id, mood, note, created_at",
      [userId, mood, String(note || "").slice(0, 2000)]
    );
    return json(req, 201, { mood: row });
  } catch (err) {
    console.error("save mood failed:", err);
    return json(req, 500, { error: "Could not save your check-in." });
  }
};
