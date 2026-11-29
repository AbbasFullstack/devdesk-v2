import { chatWithAI } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const reply = await chatWithAI(messages || []);
    return Response.json({ reply });
  } catch {
    return Response.json({ reply: "Error - AI se jawab nahi aaya!" }, { status: 500 });
  }
}
