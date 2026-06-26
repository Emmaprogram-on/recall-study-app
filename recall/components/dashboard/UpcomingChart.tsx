'use client';

interface UpcomingChartProps {
  data: number[];
}

export default function UpcomingChart({ data }: UpcomingChartProps) {
  const max = Math.max(...data, 1);
  const labels = ['Today', '+1', '+2', '+3', '+4', '+5', '+6'];

  return (
    <div>
      <h3 className="text-stone-800 font-semibold mb-4 text-sm tracking-wide uppercase">
        Upcoming Reviews
      </h3>
      <div className="flex items-end gap-2 h-24">
        {data.map((value, i) => {
          const height = Math.round((value / max) * 100);
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
              <div className="w-full bg-stone-100 rounded-lg relative overflow-hidden" style={{ height: '64px' }}>
                <div
                  className="absolute bottom-0 w-full rounded-lg bg-[#2563eb]/80 transition-all duration-500"
                  style={{ height: `${Math.max(height, 4)}%` }}
                />
              </div>
              <span className="text-[10px] font-semibold text-stone-400 uppercase">{labels[i]}</span>
              <span className="text-[10px] font-bold text-stone-700">{value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
