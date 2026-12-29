'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/workspace', label: 'Overview' },
  { href: '/calendar', label: 'Calendar' },
  { href: '/tasks', label: 'To-do list' },
  { href: '/habits', label: 'Habits & goals' },
  { href: '/notes', label: 'Notes' },
  { href: '/journal', label: 'Journal' },
];

export function SpaceTabs() {
  const pathname = usePathname();
  return (
    <div className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1">
      {TABS.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`shrink-0 h-9 inline-flex items-center rounded-full px-4 text-[13px] font-semibold transition-colors border ${
              active
                ? 'border-[var(--link)]/40 bg-[var(--tint)] text-[var(--link)]'
                : 'border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
