export async function POST(req: Request) {
  try {
    const { repo } = await req.json();
    const clean = repo.replace("https://github.com/", "").replace("http://github.com/", "").replace(/\/$/, "");
    const res = await fetch(`https://api.github.com/repos/${clean}/contents`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) {
      return Response.json({ error: "Repo nahi mila!" }, { status: 404 });
    }
    const data = await res.json();
    const files = data.map((f: any) => ({ name: f.name, type: f.type, path: f.path }));
    return Response.json({ repo: clean, files });
  } catch {
    return Response.json({ error: "Github fail" }, { status: 500 });
  }
}
