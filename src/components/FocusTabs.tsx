'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/focus', label: 'Solo timer' },
  { href: '/focus/group', label: 'Group focus' },
  { href: '/focus/leaderboard', label: 'Leaderboard' },
];

export function FocusTabs() {
  const pathname = usePathname();
  return (
    <div className="mb-5 inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
      {TABS.map((t) => {
        const active =
          t.href === '/focus'
            ? pathname === '/focus'
            : pathname.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`h-9 inline-flex items-center rounded-full px-4 text-[14px] font-semibold transition-colors ${
              active ? 'bg-[var(--bg)] text-[var(--ink)] shadow-xs' : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
