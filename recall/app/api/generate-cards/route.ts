import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  const { notes, topicId, subjectId } = await req.json();

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `
You are a study card generator. Given the notes below, generate study cards that test genuine understanding of the concepts.

STRICT RULES:
- Never use a heading, title, or list item as a question or answer on its own
- Never create a card where the question and answer are the same word or phrase
- Only generate cards from sentences and paragraphs that explain actual concepts
- Questions must require the student to actually think, not just recall a label
- Fill-blank cards must blank out a meaningful concept word, not a random word
- Short answer questions must ask something specific, not "What is this?"
- True/False statements must be complete factual claims, not vague sentences
- Explain cards must ask about a real concept with enough context to answer

Generate between 8 and 15 cards. Return ONLY a valid JSON array, no markdown, no explanation.

Each card must follow this exact shape:
{
  "type": "short-answer" | "fill-blank" | "true-false" | "explain",
  "front": "the question or prompt shown to the student",
  "back": "the correct answer"
}

NOTES:
${notes}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Strip markdown fences if present
  const clean = text.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(clean);

  const cards = parsed.map((c: any, i: number) => ({
    id: `${topicId}-${Date.now()}-${i}`,
    topicId,
    subjectId,
    type: c.type,
    front: c.front,
    back: c.back,
    context: '',
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: 0,
    createdAt: Date.now(),
  }));

  return NextResponse.json({ cards });
}