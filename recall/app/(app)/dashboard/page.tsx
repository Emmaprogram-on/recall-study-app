'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getSubjects, updateStreak } from '@/lib/storage';
import {
  computeDashboardStats,
  formatTime,
  DashboardStats,
} from '@/lib/dashboard-stats';
import ProgressRing from '@/components/dashboard/ProgressRing';
import StatCard from '@/components/dashboard/StatCard';
import ActivityCalendar from '@/components/dashboard/ActivityCalendar';
import SubjectMastery from '@/components/dashboard/SubjectMastery';
import UpcomingChart from '@/components/dashboard/UpcomingChart';
import { StreakIcon, BoltIcon, CheckCircleIcon, StackIcon, ClockIcon, TargetIcon } from '@/components/dashboard/StatIcons';

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [hasSubjects, setHasSubjects] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    updateStreak();
    const computed = computeDashboardStats();
    setStats(computed);
    setHasSubjects(getSubjects().length > 0);
  }, []);

  const maxWeeklyCards = Math.max(...(stats?.weeklyCards ?? [1]), 1);

  if (!mounted) {
    return (
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-40 bg-stone-200 rounded-3xl" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-28 bg-white rounded-2xl border border-stone-200" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const totalMaturity = stats.masteredCount + stats.learningCount + stats.newCount || 1;
  const newPct = Math.round((stats.newCount / totalMaturity) * 100);
  const learningPct = Math.round((stats.learningCount / totalMaturity) * 100);
  const masteredPct = Math.round((stats.masteredCount / totalMaturity) * 100);

  return (
    <div className="w-full px-6 sm:px-8 lg:px-12 py-6 space-y-6">
      {/* Welcome + Daily Goal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Welcome Banner */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] p-6 sm:p-8 text-white shadow-lg shadow-blue-900/10">
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Welcome back</h1>
                <p className="text-blue-100 mt-1.5 text-sm max-w-md">
                  Keep the streak alive. Review what you learned today and solidify long-term memory.
                </p>
              </div>
              {stats.dueCount > 0 && (
                <button
                  onClick={() => router.push('/study')}
                  className="shrink-0 px-5 py-2.5 bg-white text-[#2563eb] rounded-xl font-semibold text-sm hover:bg-blue-50 transition shadow-sm"
                >
                  Review ({stats.dueCount})
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 sm:gap-3 mt-6 flex-wrap">
              <Link
                href="/subjects"
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm font-medium backdrop-blur-sm"
              >
                 Subjects
              </Link>
              <Link
                href="/feynman"
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm font-medium backdrop-blur-sm"
              >
                 Feynman
              </Link>
              <Link
                href="/study"
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm font-medium backdrop-blur-sm"
              >
                 Study
              </Link>
            </div>
          </div>
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />
        </div>

        {/* Daily Goal */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/40 flex flex-col items-center justify-center text-center">
          <ProgressRing progress={stats.goalProgress} size={88} strokeWidth={7} />
          <p className="mt-3 text-sm font-semibold text-stone-700">
            {stats.todayReviewed} / {stats.dailyGoal} cards
          </p>
          <p className="text-xs text-stone-400 mt-0.5">Daily goal</p>
          {stats.dueCount > 0 && (
            <button
              onClick={() => router.push('/study')}
              className="mt-4 px-4 py-1.5 bg-[#2563eb] text-white rounded-lg text-xs font-semibold hover:bg-[#1d4ed8] transition"
            >
              Start Review
            </button>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard
          icon={<StreakIcon />}
          value={stats.streak}
          label="Current Streak"
          accent="#f59e0b"
          subValue={`Best: ${stats.longestStreak}`}
        />
        <StatCard
          icon={<BoltIcon />}
          value={stats.dueCount}
          label="Due Today"
          accent="#ef4444"
        />
        <StatCard
          icon={<CheckCircleIcon />}
          value={stats.todayReviewed}
          label="Reviewed Today"
          accent="#10b981"
        />
        <StatCard
          icon={<StackIcon />}
          value={stats.totalCardsCreated}
          label="Total Cards"
          accent="#3b82f6"
          subValue={`${stats.totalReviewed} reviewed`}
        />
        <StatCard
          icon={<ClockIcon />}
          value={formatTime(stats.totalStudyTimeMs)}
          label="Study Time"
          accent="#8b5cf6"
        />
        <StatCard
          icon={<TargetIcon />}
          value={`${stats.avgAccuracy}%`}
          label="Avg Accuracy"
          accent="#ec4899"
        />
      </div>

      {/* all caught up notice */}
      {stats.dueCount === 0 && hasSubjects && (
        <div className="bg-blue-50/80 border border-blue-200/60 rounded-2xl p-5 text-center">
          <p className="text-blue-800 font-semibold text-base">All caught up! 🎉</p>
          <p className="text-stone-500 text-sm mt-1">
            No cards due. Add notes or do a Feynman session to keep the momentum.
          </p>
        </div>
      )}

      {/* Weekly + Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/40">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-stone-800 font-semibold text-sm tracking-wide uppercase">
              Weekly Activity
            </h2>
            <div className="flex items-center gap-3 text-xs font-medium text-stone-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                Cards
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Time (min)
              </span>
            </div>
          </div>

          {stats.weeklyCards.some((c) => c > 0) ? (
            <div className="flex items-end gap-3 h-36">
              {stats.weeklyDays.map((day, i) => {
                const cardHeight = Math.round((stats.weeklyCards[i] / maxWeeklyCards) * 100);
                const timeMax = Math.max(...stats.weeklyTime, 1);
                const timeHeight = Math.round((stats.weeklyTime[i] / timeMax) * 100);
                const isToday = i === stats.weeklyDays.length - 1;
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full relative" style={{ height: '100px' }}>
                      {/* Time bar (background) */}
                      <div className="absolute inset-x-0 bottom-0 bg-amber-100 rounded-xl overflow-hidden" style={{ height: '100%' }}>
                        <div
                          className="absolute bottom-0 w-full bg-amber-300 rounded-xl transition-all duration-500"
                          style={{ height: `${Math.max(timeHeight, 4)}%` }}
                        />
                      </div>
                      {/* Cards bar (foreground, narrower) */}
                      <div className="absolute inset-x-2 bottom-0 rounded-xl overflow-hidden" style={{ height: '100%' }}>
                        <div
                          className={`absolute bottom-0 w-full rounded-xl transition-all duration-500 ${isToday ? 'bg-[#2563eb]' : 'bg-[#2563eb]/60'}`}
                          style={{ height: `${Math.max(cardHeight, 4)}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <span className={`text-xs font-semibold ${isToday ? 'text-[#2563eb]' : 'text-stone-400'}`}>
                        {day}
                      </span>
                      <div className="text-[10px] text-stone-400 font-medium leading-tight">
                        {stats.weeklyCards[i] > 0 ? `${stats.weeklyCards[i]}c` : ''}
                        {stats.weeklyTime[i] > 0 ? ` ${stats.weeklyTime[i]}m` : ''}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-36 flex items-center justify-center text-stone-400 text-sm">
              No study data this week yet. Start a review session!
            </div>
          )}
        </div>

        {/* Activity Calendar */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/40">
          <ActivityCalendar days={stats.activityCalendar} />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Mastery */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/40">
          {hasSubjects ? (
            <SubjectMastery subjects={stats.subjectsBreakdown} />
          ) : (
            <div className="text-center py-10">
              <p className="text-stone-400 text-sm">No subjects yet. Create one to track mastery.</p>
              <Link
                href="/subjects"
                className="mt-3 inline-block px-5 py-2 bg-[#2563eb] text-white rounded-xl text-sm font-medium hover:bg-[#1d4ed8] transition"
              >
                Create Subject
              </Link>
            </div>
          )}
        </div>

        {/* Side widgets */}
        <div className="space-y-6">
          {/* Card Maturity */}
          {stats.totalCardsCreated > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/40">
              <h3 className="text-stone-800 font-semibold mb-4 text-sm tracking-wide uppercase">
                Card Maturity
              </h3>
              <div className="h-3 rounded-full bg-stone-100 overflow-hidden flex">
                <div className="h-full bg-purple-400 transition-all duration-500" style={{ width: `${newPct}%` }} />
                <div className="h-full bg-amber-400 transition-all duration-500" style={{ width: `${learningPct}%` }} />
                <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${masteredPct}%` }} />
              </div>
              <div className="flex items-center justify-between mt-3 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span className="text-stone-500">New</span>
                  <span className="text-stone-800 font-bold">{stats.newCount}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-stone-500">Learning</span>
                  <span className="text-stone-800 font-bold">{stats.learningCount}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-stone-500">Mastered</span>
                  <span className="text-stone-800 font-bold">{stats.masteredCount}</span>
                </div>
              </div>
            </div>
          )}

          {/* Upcoming Reviews */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/40">
            <UpcomingChart data={stats.upcomingDue} />
          </div>

          {/* Recent Sessions */}
          {stats.recentSessions.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm shadow-stone-200/40">
              <h3 className="text-stone-800 font-semibold mb-4 text-sm tracking-wide uppercase">
                Recent Sessions
              </h3>
              <div className="space-y-3">
                {stats.recentSessions.map((session, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2 border-b border-stone-100 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-stone-800">
                        {new Date(session.startedAt).toLocaleDateString('en', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                      <p className="text-[11px] text-stone-400 font-medium">
                        {session.cardsReviewed} cards · {Math.round(session.timeSpentMs / 60000)}m · {session.feynmanSessions} Feynman
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-[#2563eb]">{session.accuracy}%</span>
                      <p className="text-[10px] text-stone-400 font-medium uppercase">acc</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Empty state */}
      {!hasSubjects && (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200/80 shadow-sm">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-50 flex items-center justify-center text-3xl shadow-inner">
            🌿
          </div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">Start your journey</h2>
          <p className="text-stone-500 mb-6 max-w-xs mx-auto">
            Create your first subject and add notes to begin learning.
          </p>
          <Link
            href="/subjects"
            className="px-6 py-2.5 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition shadow-sm inline-block"
          >
            Create Subject
          </Link>
        </div>
      )}
    </div>
  );
}
