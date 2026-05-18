import {
  Subject,
  Topic,
  Card,
  CardReview,
  FeynmanSession,
  SessionLog,
  UserStats,
  UserRating,
} from "./types";

const KEYS = {
  subjects: "recall_subjects",
  topics: "recall_topics",
  cards: "recall_cards",
  cardReviews: "recall_card_reviews",
  feynmanSessions: "recall_feynman_sessions",
  userStats: "recall_user_stats",
};

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

function generateId(): string {
  return crypto.randomUUID();
}

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function initUserStats(): UserStats {
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastStudyDate: null,
    totalCardsReviewed: 0,
    totalFeynmanSessions: 0,
    totalTimeMs: 0,
    sessionLog: [],
  };
}

export function getSubjects(): Subject[] {
  return getItem<Subject[]>(KEYS.subjects, []);
}

export function createSubject(name: string, color: string): Subject {
  const subjects = getSubjects();
  const subject: Subject = {
    id: generateId(),
    name,
    color,
    createdAt: Date.now(),
  };
  subjects.push(subject);
  setItem(KEYS.subjects, subjects);
  return subject;
}

export function updateSubject(
  id: string,
  updates: Partial<Pick<Subject, "name" | "color">>,
): Subject | null {
  const subjects = getSubjects();
  const index = subjects.findIndex((s) => s.id === id);
  if (index === -1) return null;
  subjects[index] = { ...subjects[index], ...updates };
  setItem(KEYS.subjects, subjects);
  return subjects[index];
}

export function deleteSubject(id: string): void {
  const subjects = getSubjects().filter((s) => s.id !== id);
  const topics = getTopics().filter((t) => t.subjectId !== id);
  const cards = getCards().filter((c) => c.subjectId !== id);
  const cardReviews = getCardReviews().filter(
    (r) => !cards.find((c) => c.id === r.cardId),
  );
  const feynmanSessions = getFeynmanSessions().filter(
    (f) => f.subjectId !== id,
  );
  setItem(KEYS.subjects, subjects);
  setItem(KEYS.topics, topics);
  setItem(KEYS.cards, cards);
  setItem(KEYS.cardReviews, cardReviews);
  setItem(KEYS.feynmanSessions, feynmanSessions);
}

export function getTopics(subjectId?: string): Topic[] {
  const topics = getItem<Topic[]>(KEYS.topics, []);
  return subjectId ? topics.filter((t) => t.subjectId === subjectId) : topics;
}

export function createTopic(
  subjectId: string,
  name: string,
  notes: string = "",
): Topic {
  const topics = getTopics();
  const topic: Topic = {
    id: generateId(),
    subjectId,
    name,
    notes,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  topics.push(topic);
  setItem(KEYS.topics, topics);
  return topic;
}

export function updateTopic(
  id: string,
  updates: Partial<Pick<Topic, "name" | "notes">>,
): Topic | null {
  const topics = getTopics();
  const index = topics.findIndex((t) => t.id === id);
  if (index === -1) return null;
  topics[index] = { ...topics[index], ...updates, updatedAt: Date.now() };
  setItem(KEYS.topics, topics);
  return topics[index];
}

export function deleteTopic(id: string): void {
  const topics = getTopics().filter((t) => t.id !== id);
  const cards = getCards().filter((c) => c.topicId !== id);
  const cardReviews = getCardReviews().filter(
    (r) => !cards.find((c) => c.id === r.cardId),
  );
  const feynmanSessions = getFeynmanSessions().filter((f) => f.topicId !== id);
  setItem(KEYS.topics, topics);
  setItem(KEYS.cards, cards);
  setItem(KEYS.cardReviews, cardReviews);
  setItem(KEYS.feynmanSessions, feynmanSessions);
}

export function getCards(topicId?: string): Card[] {
  const cards = getItem<Card[]>(KEYS.cards, []);
  return topicId ? cards.filter((c) => c.topicId === topicId) : cards;
}

export function getCard(id: string): Card | null {
  return getCards().find((c) => c.id === id) ?? null;
}

export function addCard(
  topicId: string,
  subjectId: string,
  type: Card["type"],
  front: string,
  back: string,
  context: string,
): Card {
  const cards = getCards();
  const card: Card = {
    id: generateId(),
    topicId,
    subjectId,
    type,
    front,
    back,
    context,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: Date.now(),
    createdAt: Date.now(),
  };
  cards.push(card);
  setItem(KEYS.cards, cards);
  return card;
}

export function updateCardSchedule(
  id: string,
  easeFactor: number,
  interval: number,
  repetitions: number,
  nextReview: number,
): Card | null {
  const cards = getCards();
  const index = cards.findIndex((c) => c.id === id);
  if (index === -1) return null;
  cards[index] = {
    ...cards[index],
    easeFactor,
    interval,
    repetitions,
    nextReview,
  };
  setItem(KEYS.cards, cards);
  return cards[index];
}

export function deleteCard(id: string): void {
  setItem(
    KEYS.cards,
    getCards().filter((c) => c.id !== id),
  );
  setItem(
    KEYS.cardReviews,
    getCardReviews().filter((r) => r.cardId !== id),
  );
}

export function getDueCards(): Card[] {
  const now = Date.now();
  return getCards().filter((c) => c.nextReview <= now);
}

export function getCardReviews(cardId?: string): CardReview[] {
  const reviews = getItem<CardReview[]>(KEYS.cardReviews, []);
  return cardId ? reviews.filter((r) => r.cardId === cardId) : reviews;
}

export function addCardReview(
  cardId: string,
  rating: UserRating,
  quality: number,
): CardReview {
  const reviews = getCardReviews();
  const review: CardReview = {
    cardId,
    rating,
    quality,
    reviewedAt: Date.now(),
  };
  reviews.push(review);
  setItem(KEYS.cardReviews, reviews);
  return review;
}

export function getFeynmanSessions(topicId?: string): FeynmanSession[] {
  const sessions = getItem<FeynmanSession[]>(KEYS.feynmanSessions, []);
  return topicId ? sessions.filter((f) => f.topicId === topicId) : sessions;
}

export function addFeynmanSession(
  topicId: string,
  subjectId: string,
  topicNotes: string,
  explanation: string,
  critique: FeynmanSession["critique"],
  rating: UserRating,
): FeynmanSession {
  const sessions = getFeynmanSessions();
  const session: FeynmanSession = {
    id: generateId(),
    topicId,
    subjectId,
    topicNotes,
    explanation,
    critique,
    rating,
    createdAt: Date.now(),
  };
  sessions.push(session);
  setItem(KEYS.feynmanSessions, sessions);
  return session;
}

export function getUserStats(): UserStats {
  return getItem<UserStats>(KEYS.userStats, initUserStats());
}

export function updateStreak(): UserStats {
  const stats = getUserStats();
  const today = getToday();
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  if (stats.lastStudyDate === today) {
    return stats;
  }
  if (stats.lastStudyDate === yesterday) {
    stats.currentStreak += 1;
  } else if (stats.lastStudyDate !== null) {
    stats.currentStreak = 1;
  } else {
    stats.currentStreak = 1;
  }
  if (stats.currentStreak > stats.longestStreak) {
    stats.longestStreak = stats.currentStreak;
  }
  stats.lastStudyDate = today;
  setItem(KEYS.userStats, stats);
  return stats;
}

export function logSession(
  cardsReviewed: number,
  feynmanSessions: number,
  timeSpentMs: number,
  accuracy: number,
): void {
  const stats = getUserStats();
  stats.totalCardsReviewed += cardsReviewed;
  stats.totalFeynmanSessions += feynmanSessions;
  stats.totalTimeMs += timeSpentMs;
  stats.sessionLog.push({
    date: getToday(),
    startedAt: Date.now(),
    cardsReviewed,
    feynmanSessions,
    timeSpentMs,
    accuracy,
  });
  setItem(KEYS.userStats, stats);
}

export function getTopicStats(topicId: string): {
  mastery: number;
  due: number;
  total: number;
} {
  const cards = getCards(topicId);
  const now = Date.now();
  const due = cards.filter((c) => c.nextReview <= now).length;
  const reviewed = getCardReviews().filter((r) =>
    cards.some((c) => c.id === r.cardId),
  ).length;
  const total = cards.length;
  const mastery = total > 0 ? Math.round((reviewed / total) * 100) : 0;
  return { mastery, due, total };
}

export function getSubjectStats(subjectId: string): {
  topicCount: number;
  cardCount: number;
  dueCount: number;
} {
  const topics = getTopics(subjectId);
  const cards = getCards().filter((c) => c.subjectId === subjectId);
  const now = Date.now();
  const dueCount = cards.filter((c) => c.nextReview <= now).length;
  return { topicCount: topics.length, cardCount: cards.length, dueCount };
}

export function getWeeklyStats(): {
  days: string[];
  cardsPerDay: number[];
  timePerDay: number[];
} {
  const stats = getUserStats();
  const days: string[] = [];
  const cardsPerDay: number[] = [];
  const timePerDay: number[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const dateStr = d.toISOString().split("T")[0];
    const label = d.toLocaleDateString("en", { weekday: "short" });
    days.push(label);
    const log = stats.sessionLog.find((l) => l.date === dateStr);
    cardsPerDay.push(log?.cardsReviewed ?? 0);
    timePerDay.push(log ? Math.round((log.timeSpentMs / 60000) * 10) / 10 : 0);
  }

  return { days, cardsPerDay, timePerDay };
}
