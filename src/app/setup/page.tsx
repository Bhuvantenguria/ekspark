'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function SetupPage() {
  const router = useRouter();
  const updateProfile = useEkSparkStore((s) => s.updateProfile);
  const addHabit = useEkSparkStore((s) => s.addHabit);
  const [name, setName] = useState('Maya Kapoor');
  const [goal, setGoal] = useState('Learn product design');
  const [habit, setHabit] = useState('Read 10 pages');

  return (
    <AuthSplitLayout title="Make it yours" subtitle="Pick one goal and one tiny daily habit to start.">
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => {
          e.preventDefault();
          updateProfile({ name, goal });
          if (habit.trim()) addHabit(habit);
          router.push('/today');
        }}
      >
        <div>
          <label className="mb-1 block text-[13px] font-semibold text-[var(--muted)]">Display name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
        </div>
        <div>
          <label className="mb-1 block text-[13px] font-semibold text-[var(--muted)]">Your goal</label>
          <input value={goal} onChange={(e) => setGoal(e.target.value)} className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
        </div>
        <div>
          <label className="mb-1 block text-[13px] font-semibold text-[var(--muted)]">Daily habit</label>
          <input value={habit} onChange={(e) => setHabit(e.target.value)} className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px]" />
        </div>
        <button type="submit" className="mt-2 h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer">
          Open my dashboard
        </button>
      </form>
    </AuthSplitLayout>
  );
}
