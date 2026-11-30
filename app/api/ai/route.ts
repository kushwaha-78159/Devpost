import { NextResponse } from "next/server";

export const runtime = "nodejs";
type Payload = { question?: string; subject?: string; topic?: string; mode?: string };
function fallback(question: string, topic: string) {
  const lower = question.toLowerCase();
  if (lower.includes("dominant") || lower.includes("recessive") || topic.toLowerCase().includes("inheritance")) return "A helpful way to think about it: alleles are versions of a gene. In a simple dominant–recessive pattern, one dominant allele can affect the trait, while a recessive trait usually appears when two recessive copies are inherited. For example, Aa shows the dominant pattern, but aa shows the recessive one. Try sketching a small Punnett square to see how the alleles can combine.";
  if (lower.includes("dna") || lower.includes("protein")) return "Start with the information flow: DNA stores a set of instructions. A cell copies a section into messenger RNA (transcription), then a ribosome reads that message to assemble a protein (translation). Think of DNA as the original recipe and mRNA as a working copy. Which step would you like to practice?";
  return `Let's work through ${topic || "this Biology idea"} one step at a time. First, identify the key concept in your question. Then connect it to a concrete example and check how the parts relate. If you share a specific term or problem, I can help break it into a simpler explanation and a practice question. This is the built-in demo response; add a server-side provider key for live AI.`;
}
export async function POST(request: Request) {
  let body: Payload;
  try { body = await request.json() as Payload; } catch { return NextResponse.json({ error: "Please send a valid JSON question." }, { status: 400 }); }
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 1200) : "";
  if (!question) return NextResponse.json({ error: "Add a question to continue." }, { status: 400 });
  const topic = typeof body.topic === "string" ? body.topic.slice(0, 120) : "Biology";
  const subject = typeof body.subject === "string" ? body.subject.slice(0, 80) : "Biology";
  if (process.env.OPENAI_API_KEY) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }, body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", temperature: 0.4, messages: [{ role: "system", content: `You are a careful ${subject} tutor for a Class 12 student focused on ${topic}. Explain simply, show steps when useful, never shame the learner, and ask one short check-for-understanding question. Be honest about uncertainty.` }, { role: "user", content: question }] }), signal: AbortSignal.timeout(20000) });
      if (!response.ok) throw new Error(`OpenAI returned ${response.status}`);
      const data = await response.json(); const answer = data.choices?.[0]?.message?.content;
      if (typeof answer === "string") return NextResponse.json({ answer, provider: "openai" });
    } catch { return NextResponse.json({ answer: fallback(question, topic), provider: "demo", notice: "AI provider unavailable; showing the demo explanation." }); }
  }
  if (process.env.GEMINI_API_KEY) {
    try {
      const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ systemInstruction: { parts: [{ text: `You are a careful ${subject} tutor for a Class 12 student focused on ${topic}. Explain simply, show steps when useful, never shame the learner, and ask one short check-for-understanding question. Be honest about uncertainty.` }] }, contents: [{ parts: [{ text: question }] }] }), signal: AbortSignal.timeout(20000) });
      if (!response.ok) throw new Error(`Gemini returned ${response.status}`);
      const data = await response.json(); const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (typeof answer === "string") return NextResponse.json({ answer, provider: "gemini" });
    } catch { return NextResponse.json({ answer: fallback(question, topic), provider: "demo", notice: "AI provider unavailable; showing the demo explanation." }); }
  }
  return NextResponse.json({ answer: fallback(question, topic), provider: "demo" });
}
