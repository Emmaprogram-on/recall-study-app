'use client';

import { ActivityDay } from '@/lib/dashboard-stats';

interface ActivityCalendarProps {
  days: ActivityDay[];
}

const INTENSITY_COLORS = [
  'bg-stone-100',
  'bg-blue-200',
  'bg-blue-300',
  'bg-blue-500',
  'bg-blue-700',
];

const DAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];

export default function ActivityCalendar({ days }: ActivityCalendarProps) {
  return (
    <div>
      <h3 className="text-stone-800 font-semibold mb-4 text-sm tracking-wide uppercase">
        Study Streak
      </h3>
      <div className="grid grid-cols-10 gap-1.5">
        {days.map((day) => (
          <div
            key={day.date}
            className={`aspect-square rounded-md ${INTENSITY_COLORS[day.intensity]} transition-colors`}
            title={`${day.label}: ${day.cardsReviewed} cards, ${day.timeSpentMinutes} min`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between mt-3 text-xs text-stone-400">
        <span>Less</span>
        <div className="flex items-center gap-1">
          {INTENSITY_COLORS.map((c, i) => (
            <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
