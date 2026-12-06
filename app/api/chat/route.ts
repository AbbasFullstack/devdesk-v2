import { chatWithAI } from "@/lib/ai";
import { getFileContext, findRelevantLines } from "@/lib/rag";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const last = messages[messages.length - 1]?.content || "";
    const fileText = await getFileContext("lib/auth.ts");
    const evidence = findRelevantLines(fileText, last);
    const withContext = [
      ...messages,
      { role: "system", content: "Use this file evidence to answer. File: lib/auth.ts\n" + evidence },
    ];
    const reply = await chatWithAI(withContext);
    return Response.json({ reply, evidence: evidence + " | Lines: " + withContext.length });
  } catch {
    return Response.json({ reply: "Error - AI se jawab nahi aaya!" }, { status: 500 });
  }
}
