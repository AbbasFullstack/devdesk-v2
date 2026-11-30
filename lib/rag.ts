import { readFile } from "fs/promises";
import { join } from "path";

export async function getFileContext(filePath: string) {
  try {
    const full = join(process.cwd(), filePath);
    const text = await readFile(full, "utf-8");
    return text.slice(0, 4000);
  } catch {
    return "";
  }
}

export function findRelevantLines(fileText: string, question: string) {
  const qWords = question.toLowerCase().split(" ").filter((w) => w.length > 3);
  const lines = fileText.split("\n");
  const found = lines.filter((line) => qWords.some((w) => line.toLowerCase().includes(w)));
  return found.slice(0, 10).join("\n");
}
