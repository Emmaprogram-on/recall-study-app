import { Card } from './types';

export async function generateCards(
  notes: string,
  topicId: string,
  subjectId: string
): Promise<Card[]> {
  const response = await fetch('/api/generate-cards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ notes, topicId, subjectId }),
  });

  if (!response.ok) throw new Error('Failed to generate cards');
  const { cards } = await response.json();
  return cards;
}