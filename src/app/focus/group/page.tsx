'use client';

import {
  ChatCircle,
  Clock,
  Coffee,
  Link as LinkIcon,
  Plus,
  UsersThree,
} from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { FocusTabs } from '@/components/FocusTabs';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function GroupFocusLobbyPage() {
  const router = useRouter();
  const enterRoom = useEkSparkStore((s) => s.enterGroupDemoRoom);
  const openModal = useEkSparkStore((s) => s.openModal);

  return (
    <AppShell title="Focus" maxMainWidth="wide">
      <FocusTabs />

      <div className="relative overflow-hidden rounded-[21px] border border-[var(--line)] bg-[#0b2722] p-7 text-white mb-6">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: 'url(/images/hero-mountain.jpg)' }}
        />
        <div className="relative z-10 max-w-[540px]">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-[#96f7d6] mb-3">
            <UsersThree size={15} weight="fill" /> Group focus
          </div>
          <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.03em]">
            Work side by side.
          </h2>
          <p className="mt-2 text-[15px] text-white/85">
            Three seats. Separate timers. Stay together for up to eight hours.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => openModal('createMarathon')}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
            >
              <Plus size={16} weight="bold" /> Create marathon
            </button>
            <button
              type="button"
              onClick={() => openModal('joinGroupLink')}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-5 text-[14px] font-semibold text-white cursor-pointer"
            >
              <LinkIcon size={16} /> Join with link
            </button>
          </div>
        </div>
      </div>

      {/* Try a session card */}
      <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5 mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[12px] font-bold uppercase tracking-wide text-[var(--link)]">Try a session</div>
          <h3 className="mt-1 text-[20px] font-bold">Study sprint</h3>
          <p className="text-[14px] text-[var(--muted)]">Aditi and Rohan · Simulated timers</p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (enterRoom('Study sprint', 2, 25)) {
              router.push('/focus/group/demo');
            }
          }}
          className="h-11 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] cursor-pointer"
        >
          Join demo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {[
          { icon: Clock, title: 'Your own pace', body: 'Start, pause, or reset your timer without interrupting anyone else.' },
          { icon: Coffee, title: 'Five-minute breaks', body: 'Step away when a round finishes and return to the same table.' },
          { icon: ChatCircle, title: 'Room chat', body: 'Quiet check-ins and quick wins live right alongside the seats.' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--tint)] text-[var(--link)]">
                <Icon size={20} weight="fill" />
              </div>
              <h4 className="font-bold text-[15px]">{item.title}</h4>
              <p className="mt-1 text-[13px] text-[var(--muted)]">{item.body}</p>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
