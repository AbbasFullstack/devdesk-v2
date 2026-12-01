export async function POST(req: Request) {
  try {
    const { repo, file } = await req.json();
    const clean = repo.replace("https://github.com/", "").replace("http://github.com/", "").replace(/\/$/, "");
    if (file) {
      const raw = await fetch(`https://raw.githubusercontent.com/${clean}/main/${file}`);
      if (raw.ok) {
        const text = await raw.text();
        return Response.json({ repo: clean, file, text: text.slice(0, 4000) });
      }
      const raw2 = await fetch(`https://raw.githubusercontent.com/${clean}/master/${file}`);
      const text2 = await raw2.text();
      return Response.json({ repo: clean, file, text: text2.slice(0, 4000) });
    }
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
    return Response.json({ error: "Repo fail" }, { status: 500 });
  }
}
