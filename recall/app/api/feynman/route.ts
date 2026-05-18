import { NextRequest, NextResponse } from 'next/server';
import { FeynmanCritique } from '@/lib/types';

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'GEMINI_API_KEY not configured' }, { status: 500 });
  }

  try {
    const { topicNotes, explanation, topicName } = await request.json();

    if (!explanation?.trim()) {
      return NextResponse.json({ error: 'No explanation provided' }, { status: 400 });
    }

    const prompt = `You are a study critique assistant using the Feynman technique.

A student is learning about: "${topicName}"

Original study material (for reference only):
---
${topicNotes}
---

Student's explanation:
---
${explanation}
---

Analyze the student's explanation and produce a structured critique. Your response must be valid JSON with this exact structure:
{
  "vaguePoints": ["array of strings - things that are stated but not explained clearly"],
  "undefinedTerms": ["array of strings - technical terms used without explanation"],
  "skippedConcepts": ["array of strings - important topics from the material that were not mentioned"],
  "overallFeedback": "a single string with encouraging and constructive overall feedback"
}

Rules:
- If there are no vague points, return an empty array []
- If there are no undefined terms, return an empty array []
- If no concepts were skipped, return an empty array []
- overallFeedback should be 1-2 sentences maximum
- Be constructive, not harsh
- Focus on gaps that matter for understanding, not minor word choices
- Return ONLY the JSON, nothing else`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 2048,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini API error response:', err);
      return NextResponse.json({ error: `Gemini API error: ${err}` }, { status: 502 });
    }

    const data = await response.json();
    console.log('Gemini response:', JSON.stringify(data, null, 2));
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

    console.log('Raw text:', rawText);

    let critique: FeynmanCritique;
    try {
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        critique = JSON.parse(jsonMatch[0]);
      } else {
        critique = JSON.parse(rawText);
      }
    } catch {
      critique = {
        vaguePoints: [],
        undefinedTerms: [],
        skippedConcepts: [],
        overallFeedback: rawText || 'Unable to analyze explanation.',
      };
    }

    return NextResponse.json({ critique });
  } catch (err) {
    console.error('Feynman analysis error:', err);
    return NextResponse.json({ error: 'Failed to analyze explanation' }, { status: 500 });
  }
}