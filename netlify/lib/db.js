import pg from "pg";

// One small connection pool per function instance.
// DATABASE_URL is your Neon connection string (set in .env locally and in Netlify's settings).
let pool;

export function db() {
  if (!pool) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    pool = new pg.Pool({
      connectionString: url,
      max: 1,
      ssl: url.includes("localhost") || url.includes("host=/") ? false : { rejectUnauthorized: true },
    });
  }
  return pool;
}

export async function query(text, params = []) {
  const result = await db().query(text, params);
  return result.rows;
}
