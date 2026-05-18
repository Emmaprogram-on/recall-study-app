export type CardType = 'fill-blank' | 'explain' | 'true-false' | 'short-answer';

export type UserRating = 'hard' | 'medium' | 'easy';

export interface Subject {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  notes: string;
  createdAt: number;
  updatedAt: number;
}

export interface Card {
  id: string;
  topicId: string;
  subjectId: string;
  type: CardType;
  front: string;
  back: string;
  context: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: number;
  createdAt: number;
}

export interface CardReview {
  cardId: string;
  rating: UserRating;
  quality: number;
  reviewedAt: number;
}

export interface FeynmanSession {
  id: string;
  topicId: string;
  subjectId: string;
  topicNotes: string;
  explanation: string;
  critique: FeynmanCritique;
  rating: UserRating;
  createdAt: number;
}

export interface FeynmanCritique {
  vaguePoints: string[];
  undefinedTerms: string[];
  skippedConcepts: string[];
  overallFeedback: string;
}

export interface SessionLog {
  date: string;
  startedAt: number;
  cardsReviewed: number;
  feynmanSessions: number;
  timeSpentMs: number;
  accuracy: number;
}

export const SUBJECT_COLORS = [
  '#ef4444', // red
  '#f97316', // orange
  '#eab308', // yellow
  '#22c55e', // green
  '#14b8a6', // teal
  '#3b82f6', // blue
  '#8b5cf6', // violet
  '#ec4899', // pink
] as const;

export interface UserStats {
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string | null;
  totalCardsReviewed: number;
  totalFeynmanSessions: number;
  totalTimeMs: number;
  sessionLog: SessionLog[];
}

export interface SM2Params {
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: number;
}