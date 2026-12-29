'use client';

import { BookmarkSimple } from '@phosphor-icons/react';
import { AppShell } from '@/components/layout/AppShell';
import { FeedRightAside } from '@/components/RightAside';
import { SparkCard } from '@/components/SparkCard';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function SavedPage() {
  const saved = useEkSparkStore((s) => s.sparks.filter((p) => p.saved));

  return (
    <AppShell title="Saved" aside={<FeedRightAside />}>
      {saved.length === 0 ? (
        <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-12 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--muted)]">
            <BookmarkSimple size={24} />
          </div>
          <h2 className="text-[18px] font-bold">No saved Sparks</h2>
          <p className="mt-1 text-[14px] text-[var(--muted)]">Bookmark a Spark to find it here.</p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--line)]">
          {saved.map((post) => (
            <SparkCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
