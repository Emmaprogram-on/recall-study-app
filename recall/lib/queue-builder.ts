import { Card } from './types';
import { getDueCards } from './storage';

export function buildRoundRobinQueue(cards?: Card[]): Card[] {
  const dueCards = cards ?? getDueCards();
  if (dueCards.length === 0) return [];

  const bySubject = new Map<string, Card[]>();
  for (const card of dueCards) {
    if (!bySubject.has(card.subjectId)) {
      bySubject.set(card.subjectId, []);
    }
    bySubject.get(card.subjectId)!.push(card);
  }

  const subjects = Array.from(bySubject.keys());
  const queues = subjects.map((sid) => [...bySubject.get(sid)!]);

  const result: Card[] = [];
  let active = subjects.length;

  while (active > 0) {
    active = 0;
    for (const queue of queues) {
      if (queue.length > 0) {
        result.push(queue.shift()!);
        active++;
      }
    }
  }

  return result;
}

export function buildQueueWithLimit(limit: number = 20): Card[] {
  const due = getDueCards();
  const queue = buildRoundRobinQueue(due);
  return queue.slice(0, limit);
}

export function getDueCount(): number {
  return getDueCards().length;
}

export function getDueBySubject(): Map<string, Card[]> {
  const due = getDueCards();
  const bySubject = new Map<string, Card[]>();
  for (const card of due) {
    if (!bySubject.has(card.subjectId)) {
      bySubject.set(card.subjectId, []);
    }
    bySubject.get(card.subjectId)!.push(card);
  }
  return bySubject;
}