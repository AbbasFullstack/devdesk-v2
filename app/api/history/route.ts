import { neon } from "@neondatabase/serverless";
const sql = neon(process.env.DATABASE_URL!);
export async function POST(req: Request) {
  try {
    const { email, title, msgs } = await req.json();
    await sql`CREATE TABLE IF NOT EXISTS chats (id SERIAL PRIMARY KEY, email TEXT, title TEXT, msgs JSONB, created_at TIMESTAMP DEFAULT NOW())`;
    await sql`INSERT INTO chats (email, title, msgs) VALUES (${email}, ${title}, ${JSON.stringify(msgs)})`;
    return Response.json({ ok: true });
  } catch (e: any) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const email = url.searchParams.get("email") || "";
    await sql`CREATE TABLE IF NOT EXISTS chats (id SERIAL PRIMARY KEY, email TEXT, title TEXT, msgs JSONB, created_at TIMESTAMP DEFAULT NOW())`;
    const rows = await sql`SELECT * FROM chats WHERE email = ${email} ORDER BY id DESC LIMIT 10`;
    return Response.json({ chats: rows });
  } catch (e: any) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
