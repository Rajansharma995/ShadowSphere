import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Lets the Expo dev page (localhost:8081) call this function while testing.
// The live site calls it from its own address, so it doesn't need this.
const DEV_ORIGIN = "http://localhost:8081";

function headersFor(req) {
  const headers = { "Content-Type": "application/json" };
  if (req.headers.get("origin") === DEV_ORIGIN) {
    headers["Access-Control-Allow-Origin"] = DEV_ORIGIN;
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
  }
  return headers;
}

export default async (req) => {
  const headers = headersFor(req);

  // The browser sends this check before a cross-port request
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
    }

    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? body.messages : [];

    if (messages.length === 0) {
      return new Response(JSON.stringify({ error: "No messages provided" }), { status: 400, headers });
    }

    const system = `
You are Shadow, a calm, supportive wellbeing companion.
Answer the user's question directly first, then ask ONE gentle follow-up question.
Keep replies short (2–5 sentences). Do not repeat the user's message back.
`.trim();

    const input = [
      { role: "system", content: system },
      ...messages.map((m) => ({ role: m.role, content: m.content })),
    ];

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input,
    });

    const text =
      response.output_text ||
      "I’m here with you. What feels most important right now?";

    return new Response(JSON.stringify({ reply: text }), { status: 200, headers });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Server error", details: String(err?.message || err) }),
      { status: 500, headers }
    );
  }
};
