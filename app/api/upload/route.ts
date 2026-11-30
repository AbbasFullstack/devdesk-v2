export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    if (!file) {
      return Response.json({ error: "No file" }, { status: 400 });
    }
    const text = await file.text();
    return Response.json({
      name: file.name,
      size: file.size,
      text: text.slice(0, 4000),
    });
  } catch {
    return Response.json({ error: "Upload fail" }, { status: 500 });
  }
}
