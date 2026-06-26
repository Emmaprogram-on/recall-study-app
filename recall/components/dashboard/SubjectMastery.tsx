'use client';

import Link from 'next/link';
import { SubjectBreakdown } from '@/lib/dashboard-stats';

interface SubjectMasteryProps {
  subjects: SubjectBreakdown[];
}

export default function SubjectMastery({ subjects }: SubjectMasteryProps) {
  if (subjects.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-stone-800 font-semibold text-sm tracking-wide uppercase">
          Subject Mastery
        </h3>
        <span className="text-xs text-stone-400 font-medium">{subjects.length} subjects</span>
      </div>
      <div className="space-y-4">
        {subjects.map((s) => (
          <Link
            key={s.subjectId}
            href={`/subjects/${s.subjectId}`}
            className="block group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-2.5 h-2.5 rounded-full ring-2 ring-white shadow-sm"
                  style={{ backgroundColor: s.color }}
                />
                <span className="text-sm font-semibold text-stone-800 group-hover:text-[#2563eb] transition-colors">
                  {s.subjectName}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-stone-400 font-medium">
                <span>
                  <span className="text-stone-600">{s.cardCount}</span> cards
                </span>
                <span>
                  <span className={s.dueCount > 0 ? 'text-amber-600 font-semibold' : 'text-stone-600'}>
                    {s.dueCount}
                  </span>{' '}
                  due
                </span>
              </div>
            </div>
            <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${s.masteryPercent}%`,
                  backgroundColor: s.color,
                }}
              />
            </div>
            <div className="mt-1 text-[11px] text-stone-400 font-medium">
              {s.masteryPercent}% reviewed
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
