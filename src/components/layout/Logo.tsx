'use client';

import { cn } from '@/lib/utils';

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="9" fill="#00E6A0" />
        <path
          d="M9.5 16.5C9.5 12.634 12.41 9.5 16 9.5C19.59 9.5 22.5 12.35 22.5 16.1C22.5 16.65 22.44 17.1 22.34 17.45H12.9C13.28 19.05 14.62 20 16.38 20C17.65 20 18.75 19.52 19.6 18.72L21.55 20.62C20.25 21.88 18.42 22.65 16.25 22.65C12.35 22.65 9.5 20.08 9.5 16.5ZM12.92 14.95H19.12C18.88 13.38 17.68 12.22 16 12.22C14.32 12.22 13.18 13.35 12.92 14.95Z"
          fill="#0D1117"
        />
        <path
          d="M19.8 6.5L13.6 15.8H17.3L14.2 25.5L21.6 14.2H17.8L19.8 6.5Z"
          fill="#00E6A0"
          stroke="#0D1117"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path d="M21.2 4.8L19.2 8.9L23.4 7.6L21.2 4.8Z" fill="#FFDA36" />
      </svg>
      {!compact && (
        <span className="text-[21px] font-bold tracking-[-0.04em] text-[var(--ink)]">
          ekspark
        </span>
      )}
    </span>
  );
}
