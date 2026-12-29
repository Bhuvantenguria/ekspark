'use client';

import type { ReactNode } from 'react';
import { Logo } from '@/components/layout/Logo';

export function AuthSplitLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[var(--bg)] text-[var(--ink)]">
      {/* Left Scene */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#0a1e1a] p-10 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-85"
          style={{ backgroundImage: 'url(/images/auth-scene.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071614]/85 via-transparent to-[#071614]/40" />
        <div className="relative z-10">
          <Logo />
        </div>
        <div className="relative z-10 max-w-[420px]">
          <h2 className="text-[40px] font-bold leading-[1.08] tracking-[-0.03em]">
            Small steps. Shared wins.
          </h2>
          <p className="mt-3 text-[16px] text-white/80">
            A calm workspace for daily habits, focus sprints, and friends who keep you steady.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em]">{title}</h1>
          <p className="mt-1.5 text-[15px] text-[var(--muted)]">{subtitle}</p>
          <div className="mt-7">{children}</div>
          <p className="mt-8 text-[12px] text-[var(--muted)]">
            Use sample data only. Changes are stored in this browser.
          </p>
        </div>
      </div>
    </div>
  );
}
