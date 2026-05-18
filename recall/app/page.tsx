'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  getSubjects,
  getUserStats,
  getWeeklyStats,
  getSubjectStats,
  updateStreak,
} from '@/lib/storage';
import { getDueCount } from '@/lib/queue-builder';

interface SubjectDisplay {
  id: string;
  name: string;
  color: string;
  topicCount: number;
  cardCount: number;
  dueCount: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [subjects, setSubjects] = useState<SubjectDisplay[]>([]);
  const [dueCount, setDueCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalCards, setTotalCards] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [weeklyData, setWeeklyData] = useState({ days: [] as string[], cardsPerDay: [] as number[], timePerDay: [] as number[] });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    updateStreak();
    const stats = getUserStats();
    setStreak(stats.currentStreak);
    setTotalCards(stats.totalCardsReviewed);
    setTotalTime(stats.totalTimeMs);

    const due = getDueCount();
    setDueCount(due);

    const subjs = getSubjects().map((s) => {
      const sStats = getSubjectStats(s.id);
      return { id: s.id, name: s.name, color: s.color, ...sStats };
    });
    setSubjects(subjs);

    const weekly = getWeeklyStats();
    setWeeklyData(weekly);
  }, []);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const hours = Math.floor(minutes / 60);
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    return `${minutes}m`;
  };

  const maxCards = Math.max(...weeklyData.cardsPerDay, 1);

  if (!mounted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-12 w-32 bg-stone-200 rounded-xl" />
          <div className="grid grid-cols-3 gap-4">
            <div className="h-28 bg-white rounded-2xl border border-stone-200" />
            <div className="h-28 bg-white rounded-2xl border border-stone-200" />
            <div className="h-28 bg-white rounded-2xl border border-stone-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d9488] to-[#0f766e] p-8 text-white shadow-lg shadow-teal-900/10">
        <div className="relative z-10 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
            <p className="text-teal-100 mt-1.5 text-sm">Keep the streak alive. Review what you learned today.</p>
          </div>
          {dueCount > 0 && (
            <button
              onClick={() => router.push('/study')}
              className="px-5 py-2.5 bg-white text-[#0d9488] rounded-xl font-semibold text-sm hover:bg-teal-50 transition shadow-sm"
            >
              Review ({dueCount})
            </button>
          )}
        </div>
        {/* Decorative circles */}
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/50 transition-lift">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-lg">🔥</div>
            <div className="text-3xl font-bold text-stone-900">{streak}</div>
          </div>
          <div className="text-stone-500 text-sm font-medium">Day streak</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/50 transition-lift">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-lg">📚</div>
            <div className="text-3xl font-bold text-[#0d9488]">{dueCount}</div>
          </div>
          <div className="text-stone-500 text-sm font-medium">Cards due</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/50 transition-lift">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-lg">✓</div>
            <div className="text-3xl font-bold text-emerald-700">{totalCards}</div>
          </div>
          <div className="text-stone-500 text-sm font-medium">Total reviewed</div>
        </div>
      </div>

      {/* All caught up */}
      {dueCount === 0 && subjects.length > 0 && (
        <div className="bg-emerald-50/80 border border-emerald-200/60 rounded-2xl p-6 text-center">
          <p className="text-emerald-800 font-semibold text-lg">All caught up!</p>
          <p className="text-stone-500 text-sm mt-1">No cards due. Add more notes to keep studying.</p>
        </div>
      )}

      {/* Weekly chart */}
      {weeklyData.cardsPerDay.length > 0 && weeklyData.cardsPerDay.some((c) => c > 0) && (
        <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/50">
          <h2 className="text-stone-800 font-semibold mb-5 text-sm tracking-wide uppercase">This week</h2>
          <div className="flex items-end gap-3 h-28">
            {weeklyData.days.map((day, i) => {
              const height = Math.round((weeklyData.cardsPerDay[i] / maxCards) * 100);
              const isToday = i === weeklyData.days.length - 1;
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-stone-100 rounded-xl relative overflow-hidden" style={{ height: '80px' }}>
                    <div
                      className={`absolute bottom-0 w-full rounded-xl transition-all duration-500 ${
                        isToday ? 'bg-[#0d9488]' : 'bg-stone-300'
                      }`}
                      style={{ height: `${Math.max(height, 4)}%`, minHeight: height > 0 ? '4px' : '0' }}
                    />
                  </div>
                  <span className={`text-xs font-medium ${isToday ? 'text-[#0d9488]' : 'text-stone-400'}`}>{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link
          href="/feynman"
          className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200/60 hover:border-violet-300 transition-all duration-300 hover:shadow-md"
        >
          <div className="relative z-10">
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300 inline-block">🎓</div>
            <p className="text-stone-900 font-semibold">Feynman Mode</p>
            <p className="text-stone-500 text-sm mt-1">Explain a topic in your own words</p>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-violet-100/50 group-hover:scale-110 transition-transform duration-300" />
        </Link>
        <Link
          href="/subjects"
          className="group relative overflow-hidden rounded-2xl p-6 bg-white border border-stone-200/80 hover:border-stone-300 transition-all duration-300 hover:shadow-md"
        >
          <div className="relative z-10">
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300 inline-block">📖</div>
            <p className="text-stone-900 font-semibold">Subjects</p>
            <p className="text-stone-500 text-sm mt-1">Manage your study material</p>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-stone-100/80 group-hover:scale-110 transition-transform duration-300" />
        </Link>
      </div>

      {/* Subjects */}
      {subjects.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-stone-500 tracking-wide uppercase mb-4">Your subjects</h2>
          <div className="grid grid-cols-2 gap-4">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/subjects/${subject.id}`}
                className="group bg-white rounded-2xl p-5 hover:bg-stone-50/80 transition-all duration-200 border border-stone-200/80 hover:border-stone-300/80 shadow-sm shadow-stone-100/50 hover:shadow-md transition-lift"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-3 h-3 rounded-full ring-2 ring-white shadow-sm"
                    style={{ backgroundColor: subject.color }}
                  />
                  <span className="text-stone-900 font-semibold truncate">{subject.name}</span>
                </div>
                <div className="flex gap-4 text-xs font-medium text-stone-400">
                  <div>
                    <span className="text-stone-700">{subject.topicCount}</span> topics
                  </div>
                  <div>
                    <span className="text-stone-700">{subject.cardCount}</span> cards
                  </div>
                  <div>
                    <span className={subject.dueCount > 0 ? 'text-[#0d9488]' : 'text-stone-700'}>{subject.dueCount}</span> due
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {subjects.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200/80 shadow-sm">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-teal-50 flex items-center justify-center text-3xl shadow-inner">🌿</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">Start your journey</h2>
          <p className="text-stone-500 mb-6 max-w-xs mx-auto">Create your first subject and add notes to begin learning.</p>
          <Link
            href="/subjects"
            className="px-6 py-2.5 bg-[#0d9488] text-white rounded-xl font-medium hover:bg-[#115e59] transition shadow-sm inline-block"
          >
            Create Subject
          </Link>
        </div>
      )}

      {/* Footer time */}
      {totalTime > 0 && (
        <div className="pt-4 border-t border-stone-200/60 text-center">
          <p className="text-stone-400 text-xs">
            Total study time <span className="text-stone-600 font-medium">{formatTime(totalTime)}</span>
          </p>
        </div>
      )}
    </div>
  );
}