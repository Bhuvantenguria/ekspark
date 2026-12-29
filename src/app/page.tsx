'use client';

import { Image as ImageIcon, Plus } from '@phosphor-icons/react';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { FeedRightAside } from '@/components/RightAside';
import { SparkCard } from '@/components/SparkCard';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function HomePage() {
  const [tab, setTab] = useState<'forYou' | 'friends'>('forYou');
  const [draft, setDraft] = useState('');
  const sparks = useEkSparkStore((s) => s.sparks);
  const people = useEkSparkStore((s) => s.people);
  const me = useEkSparkStore((s) => s.getMe());
  const createSpark = useEkSparkStore((s) => s.createSpark);
  const openModal = useEkSparkStore((s) => s.openModal);

  const friendIds = new Set(people.filter((p) => p.isFriend || p.isSelf).map((p) => p.id));
  const filtered =
    tab === 'forYou'
      ? sparks
      : sparks.filter((p) => friendIds.has(p.authorId));

  const handleQuickPost = () => {
    if (!draft.trim()) return;
    createSpark({ text: draft, badge: 'No badge', audience: 'Friends' });
    setDraft('');
  };

  return (
    <AppShell
      title="Home"
      titleNode={
        <div className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--surface)] p-1 border border-[var(--line)]">
          <button
            type="button"
            onClick={() => setTab('forYou')}
            className={`h-8 whitespace-nowrap rounded-full px-3 sm:px-4 text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer ${
              tab === 'forYou' ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs' : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            For you
          </button>
          <button
            type="button"
            onClick={() => setTab('friends')}
            className={`h-8 whitespace-nowrap rounded-full px-3 sm:px-4 text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer ${
              tab === 'friends' ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs' : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            Friends
          </button>
        </div>
      }
      aside={<FeedRightAside />}
    >
      {/* Quick Composer */}
      <div className="mb-4 rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
        <div className="flex items-center gap-3">
          <Avatar index={me.avatarIndex} name={me.name} size={40} />
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleQuickPost();
              }
            }}
            placeholder="What are you working on?"
            className="h-11 flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-[15px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--link)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => openModal('createSpark', draft)}
            aria-label="Open full composer"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
          >
            <ImageIcon size={20} />
          </button>
          <button
            type="button"
            onClick={() => (draft.trim() ? handleQuickPost() : openModal('createSpark'))}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--brand)] px-4 text-[14px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
          >
            <Plus size={16} weight="bold" className="sm:hidden" />
            <span>Spark</span>
          </button>
        </div>
      </div>

      {/* Feed list */}
      <section aria-label={tab === 'forYou' ? 'For you feed' : 'Friends feed'}>
        {filtered.length === 0 ? (
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-10 text-center">
            <h2 className="text-[18px] font-bold">No friend Sparks yet</h2>
            <p className="mt-1 text-[14px] text-[var(--muted)]">
              Add friends to see their check-ins and focus updates here.
            </p>
          </div>
        ) : (
          filtered.map((post) => <SparkCard key={post.id} post={post} />)
        )}
      </section>
    </AppShell>
  );
}
