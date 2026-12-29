'use client';

import {
  Bell,
  BookmarkSimple,
  CaretDown,
  ChatCircle,
  Clock,
  Crown,
  Gear,
  House,
  Moon,
  Plus,
  Sparkle,
  SquaresFour,
  Sun,
  SunHorizon,
  Timer,
  UsersThree,
  UserPlus,
  Users,
  UserCircle,
  ArrowsClockwise,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn, formatDuration } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';
import { Avatar } from './Avatar';
import { Logo } from './Logo';
import { GlobalModals } from '../modals/GlobalModals';

interface AppShellProps {
  title: string;
  titleNode?: ReactNode;
  headerActions?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  hideSidebar?: boolean;
  maxMainWidth?: 'feed' | 'wide' | 'full';
}

const DESKTOP_NAV = [
  { href: '/', label: 'Home', match: (p: string) => p === '/' || p.startsWith('/spark/'), icon: House },
  { href: '/today', label: 'Today', match: (p: string) => p === '/today', icon: SunHorizon },
  { href: '/together', label: 'Together', match: (p: string) => p.startsWith('/together'), icon: UsersThree },
  { href: '/mentor', label: 'Mentor', match: (p: string) => p.startsWith('/mentor'), icon: Sparkle },
  { href: '/focus', label: 'Focus', match: (p: string) => p.startsWith('/focus'), icon: Timer },
  {
    href: '/workspace',
    label: 'My Space',
    match: (p: string) =>
      ['/workspace', '/calendar', '/tasks', '/habits', '/notes', '/journal'].some((r) => p.startsWith(r)),
    icon: SquaresFour,
  },
  { href: '/saved', label: 'Saved', match: (p: string) => p === '/saved', icon: BookmarkSimple },
];

const MOBILE_TABS = [
  { href: '/together', label: 'Together', match: (p: string) => p.startsWith('/together'), icon: UsersThree },
  { href: '/', label: 'Spark', match: (p: string) => p === '/' || p.startsWith('/spark/') || p === '/saved', icon: House },
  { href: '/mentor', label: 'Mentor', match: (p: string) => p.startsWith('/mentor'), icon: Sparkle },
  { href: '/focus', label: 'Focus', match: (p: string) => p.startsWith('/focus'), icon: Timer },
  {
    href: '/workspace',
    label: 'My Space',
    match: (p: string) =>
      ['/workspace', '/calendar', '/tasks', '/habits', '/notes', '/journal', '/today'].some((r) => p.startsWith(r)),
    icon: SquaresFour,
  },
];

export function AppShell({
  title,
  titleNode,
  headerActions,
  aside,
  children,
  hideSidebar = false,
  maxMainWidth = 'feed',
}: AppShellProps) {
  const pathname = usePathname();
  const demoMode = useEkSparkStore((s) => s.demoMode);
  const theme = useEkSparkStore((s) => s.theme);
  const isPlus = useEkSparkStore((s) => s.isPlus);
  const toggleTheme = useEkSparkStore((s) => s.toggleTheme);
  const openModal = useEkSparkStore((s) => s.openModal);
  const notifications = useEkSparkStore((s) => s.notifications);
  const soloTimer = useEkSparkStore((s) => s.soloTimer);
  const toast = useEkSparkStore((s) => s.toast);
  const me = useEkSparkStore((s) => s.getMe());

  const unreadCount = notifications.filter((n) => !n.read).length;
  const [accountOpen, setAccountOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  if (hideSidebar) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        {children}
        <GlobalModals />
        {toast && <ToastBanner message={toast} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="mx-auto flex w-full max-w-[1380px] md:px-4 lg:px-7">
        {/* Desktop Sidebar: 226px full on >=1151px, 83px icon rail on 768..1150px */}
        <aside
          aria-label="Primary navigation"
          className="hidden md:sticky md:top-0 md:flex md:h-screen md:shrink-0 md:flex-col md:justify-between md:border-r md:border-[var(--line)] md:py-5 md:pr-3 md:w-[76px] xl:w-[226px] xl:pr-4"
        >
          <div className="flex flex-col gap-5">
            <Link
              href="/"
              className="flex h-11 items-center rounded-[12px] px-2 xl:px-3 hover:bg-[var(--surface)] transition-colors"
              aria-label="EkSpark Home"
            >
              <span className="xl:hidden">
                <Logo compact />
              </span>
              <span className="hidden xl:inline-flex">
                <Logo />
              </span>
            </Link>

            <nav className="flex flex-col gap-1">
              {DESKTOP_NAV.map((item) => {
                const active = item.match(pathname);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={item.label}
                    className={cn(
                      'flex h-11 items-center justify-center xl:justify-start gap-3 rounded-[15px] px-3 text-[15px] transition-colors',
                      active
                        ? 'bg-[var(--tint)] font-bold text-[var(--link)]'
                        : 'font-medium text-[var(--ink)] hover:bg-[var(--surface)]'
                    )}
                  >
                    <Icon size={24} weight={active ? 'fill' : 'regular'} className="shrink-0" />
                    <span className="hidden xl:inline truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => openModal('createSpark')}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-3 text-[15px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] transition-colors cursor-pointer"
              aria-label="Create Spark"
            >
              <Plus size={20} weight="bold" className="shrink-0" />
              <span className="hidden xl:inline">Create Spark</span>
            </button>
          </div>

          <div className="flex flex-col gap-1 pt-4 border-t border-[var(--line)]/60">
            <Link
              href="/plans"
              title="EkSpark Plus"
              className={cn(
                'flex h-11 items-center justify-center xl:justify-start gap-3 rounded-[15px] px-3 text-[15px] transition-colors',
                pathname === '/plans'
                  ? 'bg-[var(--tint)] font-bold text-[var(--reward)]'
                  : 'font-semibold text-[var(--reward)] hover:bg-[var(--surface)]'
              )}
            >
              <Crown size={22} weight={isPlus || pathname === '/plans' ? 'fill' : 'regular'} className="shrink-0" />
              <span className="hidden xl:inline truncate">
                {isPlus ? 'EkSpark Plus · Active' : 'EkSpark Plus'}
              </span>
            </Link>
            <Link
              href="/settings"
              title="Settings"
              className={cn(
                'flex h-11 items-center justify-center xl:justify-start gap-3 rounded-[15px] px-3 text-[15px] transition-colors',
                pathname === '/settings'
                  ? 'bg-[var(--tint)] font-bold text-[var(--link)]'
                  : 'font-medium text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
              )}
            >
              <Gear size={22} weight={pathname === '/settings' ? 'fill' : 'regular'} className="shrink-0" />
              <span className="hidden xl:inline truncate">Settings</span>
            </Link>
          </div>
        </aside>

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col pb-24 md:pb-10">
          {/* Sticky Top Header (84px desktop, compact mobile) */}
          <header className="sticky top-0 z-30 flex h-[64px] md:h-[84px] items-center justify-between gap-3 border-b border-[var(--line)]/70 bg-[var(--bg)]/95 px-4 backdrop-blur-md md:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              {/* Mobile logo or avatar shortcut */}
              <Link href="/" className="md:hidden shrink-0" aria-label="EkSpark Home">
                <Logo compact />
              </Link>
              {titleNode ?? (
                <h1 className="truncate text-[22px] md:text-[29px] font-bold leading-tight tracking-[-0.03em] text-[var(--ink)]">
                  {title}
                </h1>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {soloTimer.running && !pathname.startsWith('/focus') && (
                <Link
                  href="/focus"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--tint)] px-3 text-[13px] font-bold text-[var(--link)] tabular-nums"
                >
                  <Clock size={16} weight="fill" />
                  <span>{formatDuration(soloTimer.remainingSeconds)}</span>
                </Link>
              )}

              {/* Demo account switcher pill */}
              <button
                type="button"
                aria-label="Switch demo account"
                onClick={() => openModal('demoSwitch')}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 sm:px-3 text-[13px] font-semibold text-[var(--ink)] hover:border-[var(--link)]/50 transition-colors cursor-pointer"
              >
                <span>{demoMode === 'new' ? 'Sam' : 'Maya'}</span>
                <CaretDown size={14} weight="bold" className="text-[var(--muted)]" />
              </button>

              {/* Paper / Midnight theme toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Paper theme' : 'Switch to Midnight theme'}
                title={theme === 'dark' ? 'Paper theme' : 'Midnight theme'}
                className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun size={20} weight="regular" /> : <Moon size={20} weight="regular" />}
              </button>

              {/* Notifications */}
              <button
                type="button"
                onClick={() => openModal('notifications')}
                aria-label="Notifications"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <Bell size={20} weight={unreadCount > 0 ? 'fill' : 'regular'} />
                {unreadCount > 0 && (
                  <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[var(--brand)] ring-2 ring-[var(--bg)]" />
                )}
              </button>

              {/* Avatar Popover */}
              <div className="relative" ref={popoverRef}>
                <button
                  type="button"
                  onClick={() => setAccountOpen((v) => !v)}
                  aria-label="Profile and friends"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:ring-2 hover:ring-[var(--brand)]/50 transition-all cursor-pointer"
                >
                  <Avatar index={me.avatarIndex} name={me.name} size={34} />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] p-2 shadow-2xl z-50">
                    <div className="px-3 py-2.5 border-b border-[var(--line)] mb-1">
                      <div className="font-bold text-[15px] text-[var(--ink)] truncate">{me.name}</div>
                      <div className="text-[13px] text-[var(--muted)]">@{me.handle}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setAccountOpen(false); openModal('demoSwitch'); }}
                      className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--bg)]/60 cursor-pointer"
                    >
                      <ArrowsClockwise size={18} />
                      <span>Switch demo account</span>
                    </button>
                    <Link
                      href="/profile"
                      onClick={() => setAccountOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--bg)]/60"
                    >
                      <UserCircle size={18} />
                      <span>My profile</span>
                    </Link>
                    <Link
                      href="/friends"
                      onClick={() => setAccountOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--bg)]/60"
                    >
                      <Users size={18} />
                      <span>Friends</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => { setAccountOpen(false); openModal('inviteFriends'); }}
                      className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--bg)]/60 cursor-pointer"
                    >
                      <UserPlus size={18} />
                      <span>Invite friends</span>
                    </button>
                    <Link
                      href="/settings"
                      onClick={() => setAccountOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--bg)]/60"
                    >
                      <Gear size={18} />
                      <span>Settings</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Messages shortcut */}
              <Link
                href="/chat"
                aria-label="Messages"
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors',
                  pathname.startsWith('/chat')
                    ? 'bg-[var(--tint)] text-[var(--link)]'
                    : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                )}
              >
                <ChatCircle size={20} weight={pathname.startsWith('/chat') ? 'fill' : 'regular'} />
              </Link>
            </div>
          </header>

          {/* Content Grid */}
          <div className="flex flex-1 gap-7 px-4 pt-5 md:px-6 lg:px-8">
            <main
              className={cn(
                'min-w-0 flex-1',
                maxMainWidth === 'feed' && !aside && 'max-w-[740px]',
                maxMainWidth === 'wide' && 'max-w-[960px]',
                maxMainWidth === 'full' && 'max-w-none'
              )}
            >
              {headerActions && <div className="mb-4">{headerActions}</div>}
              {children}
            </main>
            {aside && (
              <div className="hidden lg:block lg:w-[304px] xl:w-[320px] shrink-0">
                <div className="sticky top-[104px] flex flex-col gap-4">{aside}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile 5-Tab Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 flex h-[68px] items-center justify-around border-t border-[var(--line)] bg-[var(--bg)]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        {MOBILE_TABS.map((tab) => {
          const active = tab.match(pathname);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex min-w-[60px] flex-col items-center justify-center gap-1 rounded-[12px] py-1.5 text-[11px] transition-colors',
                active ? 'font-bold text-[var(--link)]' : 'font-medium text-[var(--muted)]'
              )}
            >
              <Icon size={23} weight={active ? 'fill' : 'regular'} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Create Spark FAB on feed */}
      {pathname === '/' && (
        <button
          type="button"
          onClick={() => openModal('createSpark')}
          aria-label="Create Spark"
          className="fixed bottom-[82px] right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)] shadow-lg md:hidden cursor-pointer"
        >
          <Plus size={26} weight="bold" />
        </button>
      )}

      <GlobalModals />
      {toast && <ToastBanner message={toast} />}
    </div>
  );
}

function ToastBanner({ message }: { message: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-[14px] font-semibold text-[var(--ink)] shadow-xl"
    >
      {message}
    </div>
  );
}
