'use client';

interface HabitHeatmapProps {
  history: Record<string, boolean>;
  weeks?: number;
}

export function HabitHeatmap({ history, weeks = 12 }: HabitHeatmapProps) {
  const totalDays = weeks * 7;
  const base = new Date(2026, 11, 29);
  const cells: Array<{ key: string; done: boolean; label: string }> = [];

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    cells.push({ key, done: Boolean(history[key]), label });
  }

  return (
    <div className="overflow-x-auto pb-1">
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${weeks}, minmax(10px, 14px))`,
          gridTemplateRows: 'repeat(7, 12px)',
          gridAutoFlow: 'column',
        }}
        role="img"
        aria-label={`${weeks}-week habit check-in grid`}
      >
        {cells.map((c) => (
          <div
            key={c.key}
            title={`${c.label}: ${c.done ? 'Completed' : 'No check-in'}`}
            className={`rounded-[3px] transition-colors ${
              c.done ? 'bg-[var(--brand)]' : 'bg-[var(--surface)] border border-[var(--line)]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
