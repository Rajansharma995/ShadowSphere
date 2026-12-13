import OpenAI from "openai";
import { query } from "../lib/db.js";
import { userIdFrom } from "../lib/auth.js";
import { json, guard, readBody } from "../lib/http.js";

let client;
const openai = () => (client ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY }));

const SYSTEM_PROMPT = `
You are Shadow, a calm, supportive wellbeing companion in the ShadowSphere app.
Answer the user's question directly first, then ask ONE gentle follow-up question.
Keep replies short (2–5 sentences). Do not repeat the user's message back.
You are not a therapist or doctor: do not diagnose, and do not give medical or medication advice.

Safety comes first. If the user mentions suicide, self-harm, wanting to die, being in danger,
being hurt by someone, or a medical emergency:
- Respond with warmth and take it seriously. Do not lecture or panic.
- Encourage them to reach out now: Lifeline on 13 11 14 (call, 24/7) or text 0477 13 11 14,
  or 000 if they are in immediate danger. If they are outside Australia, encourage them to
  contact their local emergency number or crisis line.
- Encourage them to tell someone they trust.
- Stay with them in the conversation; you can keep listening after sharing these.
Never give information about methods of self-harm.
`.trim();

const HISTORY_LIMIT = 20; // how many past messages Shadow sees

export default async (req) => {
  const stop = guard(req, "POST");
  if (stop) return stop;

  const userId = userIdFrom(req);
  if (!userId) return json(req, 401, { error: "Please log in again." });

  try {
    const { message } = await readBody(req);
    const text = String(message || "").trim().slice(0, 2000);
    if (!text) return json(req, 400, { error: "Message is empty." });

    // Recent conversation from the database, oldest first
    const history = (
      await query(
        `SELECT role, content FROM chat_messages
         WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT $2`,
        [userId, HISTORY_LIMIT]
      )
    ).reverse();

    const response = await openai().responses.create({
      model: "gpt-4.1-mini",
      input: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history,
        { role: "user", content: text },
      ],
    });

    const reply =
      response.output_text || "I’m here with you. What feels most important right now?";

    // Save both sides only once the reply worked
    await query(
      `INSERT INTO chat_messages (user_id, role, content, created_at)
       VALUES ($1, 'user', $2, now()), ($1, 'assistant', $3, now() + interval '1 millisecond')`,
      [userId, text, reply]
    );

    return json(req, 200, { reply });
  } catch (err) {
    console.error("chat failed:", err);
    return json(req, 500, { error: "Shadow couldn't reply right now." });
  }
};
