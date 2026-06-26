import { SessionLog } from './types';
import {
  getCards,
  getCardReviews,
  getSubjects,
  getTopics,
  getUserStats,
  getFeynmanSessions,
} from './storage';
import { getDueCount } from './queue-builder';

const DAY_MS = 86400000;

export interface SubjectBreakdown {
  subjectId: string;
  subjectName: string;
  color: string;
  topicCount: number;
  cardCount: number;
  dueCount: number;
  masteryPercent: number;
}

export interface ActivityDay {
  date: string;
  label: string;
  cardsReviewed: number;
  timeSpentMinutes: number;
  hasActivity: boolean;
  intensity: number; // 0-4
}

export interface DashboardStats {
  streak: number;
  longestStreak: number;
  dueCount: number;
  totalReviewed: number;
  totalCardsCreated: number;
  totalStudyTimeMs: number;
  totalFeynmanSessions: number;
  avgAccuracy: number;
  masteredCount: number;
  learningCount: number;
  newCount: number;
  todayReviewed: number;
  dailyGoal: number;
  goalProgress: number; // 0-100
  subjectsBreakdown: SubjectBreakdown[];
  upcomingDue: number[];
  recentSessions: SessionLog[];
  activityCalendar: ActivityDay[];
  weeklyDays: string[];
  weeklyCards: number[];
  weeklyTime: number[];
}

function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

export function computeDashboardStats(): DashboardStats {
  const stats = getUserStats();
  const allCards = getCards();
  const allReviews = getCardReviews();
  const subjects = getSubjects();
  const topics = getTopics();
  const feynman = getFeynmanSessions();
  const todayStr = getTodayStr();
  const now = Date.now();

  const masteredCount = allCards.filter((c) => c.interval >= 21).length;
  const learningCount = allCards.filter(
    (c) => c.repetitions > 0 && c.interval < 21,
  ).length;
  const newCount = allCards.filter((c) => c.repetitions === 0).length;

  const todaySession = stats.sessionLog.find((s) => s.date === todayStr);
  const todayReviewed = todaySession?.cardsReviewed ?? 0;
  const dailyGoal = 20;
  const goalProgress = Math.min(
    100,
    Math.round((todayReviewed / dailyGoal) * 100),
  );

  const avgAccuracy =
    stats.sessionLog.length > 0
      ? Math.round(
          (stats.sessionLog.reduce((sum, s) => sum + s.accuracy, 0) /
            stats.sessionLog.length) *
            10,
        ) / 10
      : 0;

  // Upcoming due for next 7 days (cumulative would be better? let's do per-day)
  const upcomingDue = Array.from({ length: 7 }, (_, i) => {
    const start = now + i * DAY_MS;
    const end = now + (i + 1) * DAY_MS;
    return allCards.filter((c) => c.nextReview > start && c.nextReview <= end)
      .length;
  });

  // Activity calendar (last 50 days for a 10x5 grid)
  const activityCalendar: ActivityDay[] = [];
  for (let i = 49; i >= 0; i--) {
    const d = new Date(Date.now() - i * DAY_MS);
    const dateStr = d.toISOString().split('T')[0];
    const log = stats.sessionLog.find((s) => s.date === dateStr);
    const cardsReviewed = log?.cardsReviewed ?? 0;
    const timeSpentMinutes = log ? Math.round(log.timeSpentMs / 60000) : 0;
    let intensity = 0;
    if (cardsReviewed > 0) intensity = 1;
    if (cardsReviewed >= 10) intensity = 2;
    if (cardsReviewed >= 20) intensity = 3;
    if (cardsReviewed >= 40) intensity = 4;
    activityCalendar.push({
      date: dateStr,
      label: d.toLocaleDateString('en', { month: 'short', day: 'numeric' }),
      cardsReviewed,
      timeSpentMinutes,
      hasActivity: cardsReviewed > 0,
      intensity,
    });
  }

  // Subject breakdown
  const subjectsBreakdown: SubjectBreakdown[] = subjects.map((s) => {
    const sCards = allCards.filter((c) => c.subjectId === s.id);
    const sTopics = topics.filter((t) => t.subjectId === s.id);
    const dueCount = sCards.filter((c) => c.nextReview <= now).length;
    const reviewedCount = allReviews.filter((r) =>
      sCards.some((c) => c.id === r.cardId),
    ).length;
    const total = sCards.length;
    const masteryPercent = total > 0 ? Math.round((reviewedCount / total) * 100) : 0;
    return {
      subjectId: s.id,
      subjectName: s.name,
      color: s.color,
      topicCount: sTopics.length,
      cardCount: total,
      dueCount,
      masteryPercent,
    };
  });

  const recentSessions = [...stats.sessionLog].reverse().slice(0, 5);

  // Weekly stats
  const weeklyDays: string[] = [];
  const weeklyCards: number[] = [];
  const weeklyTime: number[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * DAY_MS);
    const dateStr = d.toISOString().split('T')[0];
    const label = d.toLocaleDateString('en', { weekday: 'short' });
    weeklyDays.push(label);
    const log = stats.sessionLog.find((l) => l.date === dateStr);
    weeklyCards.push(log?.cardsReviewed ?? 0);
    weeklyTime.push(log ? Math.round(log.timeSpentMs / 60000) : 0);
  }

  return {
    streak: stats.currentStreak,
    longestStreak: stats.longestStreak,
    dueCount: getDueCount(),
    totalReviewed: stats.totalCardsReviewed,
    totalCardsCreated: allCards.length,
    totalStudyTimeMs: stats.totalTimeMs,
    totalFeynmanSessions: feynman.length,
    avgAccuracy,
    masteredCount,
    learningCount,
    newCount,
    todayReviewed,
    dailyGoal,
    goalProgress,
    subjectsBreakdown,
    upcomingDue,
    recentSessions,
    activityCalendar,
    weeklyDays,
    weeklyCards,
    weeklyTime,
  };
}

export function formatTime(ms: number): string {
  const minutes = Math.floor(ms / 60000);
  const hours = Math.floor(minutes / 60);
  if (hours > 0) return `${hours}h ${minutes % 60}m`;
  return `${minutes}m`;
}
