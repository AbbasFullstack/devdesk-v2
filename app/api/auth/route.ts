import { neon } from "@neondatabase/serverless";
const sql = neon(process.env.DATABASE_URL!);
export async function POST(req: Request) {
  try {
    const { action, name, email, password } = await req.json();
    if (!email || !password) return Response.json({ error: "Email and Password chahiye" }, { status: 400 });
    await sql`CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name TEXT, email TEXT UNIQUE, password TEXT)`;
    await sql`INSERT INTO users (name, email, password) VALUES ('DevDesk Demo', 'demo@devdesk.ai', 'demo1234') ON CONFLICT (email) DO NOTHING`;
    if (action === "register") {
      const ex = await sql`SELECT * FROM users WHERE email = ${email}`;
      if (ex.length > 0) return Response.json({ error: "Account already exists - Please Login" }, { status: 400 });
      await sql`INSERT INTO users (name, email, password) VALUES (${name}, ${email}, ${password})`;
      return Response.json({ ok: true, token: "token-" + email, user: { name, email } });
    }
    if (action === "login") {
      const rows = await sql`SELECT * FROM users WHERE email = ${email}`;
      if (rows.length === 0) return Response.json({ error: "Account nahi mila - Please Register" }, { status: 404 });
      if (rows[0].password !== password) return Response.json({ error: "Password galat hai" }, { status: 401 });
      return Response.json({ ok: true, token: "token-" + email, user: { name: rows[0].name, email } });
    }
    return Response.json({ error: "Action galat hai" }, { status: 400 });
  } catch (e: any) {
    return Response.json({ error: "Auth fail: " + e.message }, { status: 500 });
  }
}
