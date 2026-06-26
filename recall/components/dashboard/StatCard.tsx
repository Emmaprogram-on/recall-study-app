'use client';

import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  value: string | number;
  label: string;
  accent?: string;
  subValue?: string;
}

export default function StatCard({ icon, value, label, accent = '#2563eb', subValue }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm shadow-stone-200/40 transition-lift hover:border-stone-300/80">
      <div className="flex items-center gap-3 mb-2.5">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#eff6ff]">
          <span style={{ color: accent }}>{icon}</span>
        </div>
        <div className="text-2xl font-bold text-stone-900 leading-none">{value}</div>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-stone-500 text-xs font-semibold uppercase tracking-wide">{label}</div>
        {subValue && <div className="text-stone-400 text-xs font-medium">{subValue}</div>}
      </div>
    </div>
  );
}
