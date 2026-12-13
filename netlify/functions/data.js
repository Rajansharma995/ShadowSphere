import { query } from "../lib/db.js";
import { userIdFrom, publicUser } from "../lib/auth.js";
import { json, guard } from "../lib/http.js";

// Everything the app needs after login: the user, recent moods, chat history and last tool.
export default async (req) => {
  const stop = guard(req, "GET");
  if (stop) return stop;

  const userId = userIdFrom(req);
  if (!userId) return json(req, 401, { error: "Please log in again." });

  try {
    const [user] = await query("SELECT id, email, name FROM users WHERE id = $1", [userId]);
    if (!user) return json(req, 401, { error: "Please log in again." });

    const moods = await query(
      `SELECT id, mood, note, created_at FROM moods
       WHERE user_id = $1 ORDER BY created_at DESC LIMIT 30`,
      [userId]
    );
    const chat = await query(
      `SELECT id, role, content, created_at FROM chat_messages
       WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT 50`,
      [userId]
    );
    const [tool] = await query(
      "SELECT tool FROM tool_uses WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT 1",
      [userId]
    );
    const [{ count }] = await query("SELECT count(*)::int AS count FROM moods WHERE user_id = $1", [userId]);

    return json(req, 200, {
      user: publicUser(user),
      moods: moods.reverse(), // oldest first, for the chart
      chat: chat.reverse(),
      lastTool: tool?.tool || null,
      moodCount: count,
    });
  } catch (err) {
    console.error("data failed:", err);
    return json(req, 500, { error: "Could not load your data." });
  }
};
