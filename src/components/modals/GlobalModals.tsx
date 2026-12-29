'use client';

import {
  Check,
  Copy,
  Crown,
  Sparkle,
  Trophy,
  X,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import {
  TOGETHER_TEMPLATES,
  type PlanType,
  type PlanVisibility,
  type SparkAudience,
  type SparkBadge,
} from '@/data/seedData';
import {
  useEkSparkStore,
  type WinModalPayload,
} from '@/store/useEkSparkStore';
import { Avatar } from '../layout/Avatar';

function ModalFrame({
  title,
  onClose,
  children,
  maxWidth = 'max-w-[480px]',
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-t-[23px] sm:rounded-[21px] border border-[var(--line)] bg-[var(--bg)] p-5 sm:p-6 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--line)] sm:hidden" />
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X size={20} weight="bold" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

const SPARK_BADGES: SparkBadge[] = [
  'No badge',
  'Small win',
  'Back at it',
  'Question',
  'Read 10 pages',
  '25 min focus',
  '50 min focus',
];

export function GlobalModals() {
  const router = useRouter();
  const activeModal = useEkSparkStore((s) => s.activeModal);
  const modalPayload = useEkSparkStore((s) => s.modalPayload);
  const closeModal = useEkSparkStore((s) => s.closeModal);
  const showToast = useEkSparkStore((s) => s.showToast);

  if (!activeModal) return null;

  switch (activeModal) {
    case 'createSpark':
      return <CreateSparkModal onClose={closeModal} prefill={modalPayload as string | undefined} />;
    case 'demoSwitch':
      return <DemoSwitchModal onClose={closeModal} />;
    case 'notifications':
      return <NotificationsModal onClose={closeModal} />;
    case 'inviteFriends':
      return <InviteFriendsModal onClose={closeModal} onCopy={() => showToast('Invite link copied')} />;
    case 'win':
      return <WinModal onClose={closeModal} payload={modalPayload as WinModalPayload} />;
    case 'plusUpsell':
      return <PlusUpsellModal onClose={closeModal} />;
    case 'startTogether':
      return (
        <StartTogetherModal
          onClose={closeModal}
          template={modalPayload as { type: PlanType; name: string; items: string[] } | undefined}
          onCreated={(id) => router.push(`/together/${id}`)}
        />
      );
    case 'customFocus':
      return <CustomFocusModal onClose={closeModal} />;
    case 'addTask':
      return <AddTaskModal onClose={closeModal} defaultDate={modalPayload as string | undefined} />;
    case 'editHabit':
      return <EditHabitModal onClose={closeModal} habitId={modalPayload as string | undefined} />;
    case 'editGoal':
      return <EditGoalModal onClose={closeModal} />;
    case 'editProfile':
      return <EditProfileModal onClose={closeModal} />;
    case 'newNote':
      return <NewNoteModal onClose={closeModal} />;
    case 'newJournal':
      return <NewJournalModal onClose={closeModal} templateTitle={modalPayload as string | undefined} />;
    case 'newJournalTemplate':
      return <NewJournalTemplateModal onClose={closeModal} />;
    case 'memberCalendar':
      return <MemberCalendarModal onClose={closeModal} payload={modalPayload as { planId: string; personId: string }} />;
    case 'mentorPrompts':
      return <MentorPromptsModal onClose={closeModal} />;
    case 'createMarathon':
      return <CreateMarathonModal onClose={closeModal} onEntered={() => router.push('/focus/group/demo')} />;
    case 'joinGroupLink':
      return <JoinGroupLinkModal onClose={closeModal} onEntered={() => router.push('/focus/group/demo')} />;
    default:
      return null;
  }
}

function CreateSparkModal({ onClose, prefill }: { onClose: () => void; prefill?: string }) {
  const me = useEkSparkStore((s) => s.getMe());
  const createSpark = useEkSparkStore((s) => s.createSpark);
  const [text, setText] = useState(prefill ?? '');
  const [audience, setAudience] = useState<SparkAudience>('Friends');
  const [badge, setBadge] = useState<SparkBadge>('No badge');

  return (
    <ModalFrame title="Create Spark" onClose={onClose}>
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <Avatar index={me.avatarIndex} name={me.name} size={40} />
          <div>
            <div className="font-bold text-[15px]">{me.name}</div>
            <div className="text-[13px] text-[var(--muted)]">@{me.handle}</div>
          </div>
        </div>
        <select
          value={audience}
          onChange={(e) => setAudience(e.target.value as SparkAudience)}
          className="h-9 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 text-[13px] font-semibold text-[var(--ink)]"
        >
          <option value="Friends">Friends</option>
          <option value="Public">Public</option>
          <option value="Only me">Only me</option>
        </select>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 500))}
        placeholder="What did you finish, notice, or try today?"
        rows={4}
        className="w-full rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-3.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--link)] focus:outline-none"
      />
      <div className="mt-1.5 text-right text-[12px] text-[var(--muted)] tabular-nums">{text.length} / 500</div>

      <div className="mt-3 flex flex-wrap gap-2">
        {SPARK_BADGES.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBadge(b)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              badge === b
                ? 'bg-[var(--tint)] text-[var(--link)] ring-1 ring-[var(--link)]/40'
                : 'bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onClose}
          className="h-11 rounded-full border border-[var(--line)] px-5 text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
        >
          Discard
        </button>
        <button
          type="button"
          disabled={!text.trim()}
          onClick={() => createSpark({ text, badge, audience })}
          className="h-11 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] disabled:opacity-45 cursor-pointer"
        >
          Post Spark
        </button>
      </div>
    </ModalFrame>
  );
}

function DemoSwitchModal({ onClose }: { onClose: () => void }) {
  const demoMode = useEkSparkStore((s) => s.demoMode);
  const switchDemoMode = useEkSparkStore((s) => s.switchDemoMode);

  return (
    <ModalFrame title="Preview accounts" onClose={onClose}>
      <p className="text-[14px] text-[var(--muted)] mb-4">
        Switch between an active member with history and a fresh account. Changes persist in this browser.
      </p>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => switchDemoMode('full')}
          className={`flex items-center gap-3 rounded-[16px] border p-4 text-left transition-colors cursor-pointer ${
            demoMode === 'full' ? 'border-[var(--link)] bg-[var(--tint)]/50' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--link)]/40'
          }`}
        >
          <Avatar index={0} name="Maya Kapoor" size={44} />
          <div className="flex-1">
            <div className="font-bold text-[15px]">Maya · Active member</div>
            <div className="text-[13px] text-[var(--muted)]">Existing habits, 3 Together plans, friends, and 7h focus history</div>
          </div>
          {demoMode === 'full' && <Check size={20} weight="bold" className="text-[var(--link)]" />}
        </button>

        <button
          type="button"
          onClick={() => switchDemoMode('new')}
          className={`flex items-center gap-3 rounded-[16px] border p-4 text-left transition-colors cursor-pointer ${
            demoMode === 'new' ? 'border-[var(--link)] bg-[var(--tint)]/50' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--link)]/40'
          }`}
        >
          <Avatar index={6} name="Sam Nair" size={44} />
          <div className="flex-1">
            <div className="font-bold text-[15px]">Sam · New member</div>
            <div className="text-[13px] text-[var(--muted)]">Fresh onboarding state with public Sparks only</div>
          </div>
          {demoMode === 'new' && <Check size={20} weight="bold" className="text-[var(--link)]" />}
        </button>
      </div>
      <p className="mt-4 text-[12px] text-[var(--muted)]">
        Demo only. Keep the account switcher out of production builds.
      </p>
    </ModalFrame>
  );
}

function NotificationsModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const notifications = useEkSparkStore((s) => s.notifications);
  const markAllRead = useEkSparkStore((s) => s.markAllNotificationsRead);
  const markRead = useEkSparkStore((s) => s.markNotificationRead);

  return (
    <ModalFrame title="Notifications" onClose={onClose}>
      {notifications.length === 0 ? (
        <p className="py-8 text-center text-[14px] text-[var(--muted)]">No notifications yet.</p>
      ) : (
        <>
          <div className="mb-3 flex justify-end">
            <button type="button" onClick={markAllRead} className="text-[13px] font-semibold text-[var(--link)] cursor-pointer">
              Mark all read
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {notifications.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  markRead(n.id);
                  onClose();
                  router.push(n.href);
                }}
                className={`flex items-start gap-3 rounded-[14px] border p-3.5 text-left transition-colors cursor-pointer ${
                  n.read ? 'border-[var(--line)] bg-[var(--card)]' : 'border-[var(--link)]/40 bg-[var(--tint)]/35'
                }`}
              >
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-transparent' : 'bg-[var(--brand)]'}`} />
                <div>
                  <div className="text-[14px] font-bold text-[var(--ink)]">{n.title}</div>
                  <div className="mt-0.5 text-[13px] text-[var(--muted)]">{n.body}</div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </ModalFrame>
  );
}

function InviteFriendsModal({ onClose, onCopy }: { onClose: () => void; onCopy: () => void }) {
  const code = useEkSparkStore((s) => s.referralCode);
  const clicks = useEkSparkStore((s) => s.referralClicks);
  const registered = useEkSparkStore((s) => s.referralRegistered);
  const verified = useEkSparkStore((s) => s.referralVerified);
  const inviteUrl = `https://ekspark.app/join?ref=${code}`;

  return (
    <ModalFrame title="Invite friends" onClose={onClose}>
      <p className="text-[14px] text-[var(--muted)] mb-4">
        Share your personal link to invite friends into EkSpark. Demo attribution uses code <strong className="text-[var(--ink)]">{code}</strong>.
      </p>
      <div className="flex items-center gap-2 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-3">
        <code className="flex-1 truncate text-[13px] text-[var(--ink)]">{inviteUrl}</code>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(inviteUrl).catch(() => {});
            onCopy();
          }}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--brand)] px-3.5 text-[13px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          <Copy size={15} weight="bold" />
          <span>Copy</span>
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--card)] p-3 text-center">
          <div className="text-[20px] font-bold tabular-nums">{clicks}</div>
          <div className="text-[12px] text-[var(--muted)]">Clicks</div>
        </div>
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--card)] p-3 text-center">
          <div className="text-[20px] font-bold tabular-nums">{registered}</div>
          <div className="text-[12px] text-[var(--muted)]">Registered</div>
        </div>
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--card)] p-3 text-center">
          <div className="text-[20px] font-bold tabular-nums">{verified}</div>
          <div className="text-[12px] text-[var(--muted)]">Verified</div>
        </div>
      </div>
    </ModalFrame>
  );
}

function WinModal({ onClose, payload }: { onClose: () => void; payload: WinModalPayload }) {
  const openModal = useEkSparkStore((s) => s.openModal);
  return (
    <ModalFrame title="Achievement unlocked" onClose={onClose}>
      <div className="flex flex-col items-center text-center py-3">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--reward)]/20 text-[var(--reward)]">
          <Trophy size={34} weight="fill" />
        </div>
        <h3 className="text-[22px] font-bold text-[var(--ink)]">{payload?.title ?? 'Nice work!'}</h3>
        <p className="mt-2 max-w-[340px] text-[14px] text-[var(--muted)]">{payload?.subtitle}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {payload?.canShare && (
            <button
              type="button"
              onClick={() => openModal('createSpark', `Just completed a ${payload.minutes ?? 25}-minute focus session!`)}
              className="h-11 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
            >
              Share a Spark
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-full border border-[var(--line)] px-6 text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
          >
            {payload?.canShare ? 'Keep it private' : 'Done'}
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}

function PlusUpsellModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalFrame title="Included with EkSpark Plus" onClose={onClose}>
      <div className="rounded-[16px] border border-[var(--reward)]/35 bg-[var(--reward)]/10 p-4 mb-4">
        <div className="flex items-center gap-2 text-[var(--reward)] font-bold">
          <Crown size={20} weight="fill" />
          <span>Go further with Mentor</span>
        </div>
        <p className="mt-1.5 text-[14px] text-[var(--ink)]/90">
          Unlock goal breakdowns, weekly reviews, custom journal templates, and 26-week habit heatmaps.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Link
          href="/plans"
          onClick={onClose}
          className="flex h-12 items-center justify-center rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)]"
        >
          See Plus plans
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="h-11 rounded-full border border-[var(--line)] text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
        >
          Keep using free Mentor
        </button>
      </div>
    </ModalFrame>
  );
}

function StartTogetherModal({
  onClose,
  template,
  onCreated,
}: {
  onClose: () => void;
  template?: { type: PlanType; name: string; items: string[] };
  onCreated: (id: string) => void;
}) {
  const createPlan = useEkSparkStore((s) => s.createTogetherPlan);
  const [type, setType] = useState<PlanType>(template?.type ?? 'Habit');
  const [name, setName] = useState(template?.name ?? '');
  const [itemsText, setItemsText] = useState(template?.items?.join('\n') ?? 'Walk for 20 minutes');
  const [visibility, setVisibility] = useState<PlanVisibility>('Private');
  const [totalDays, setTotalDays] = useState(30);

  const handleSubmit = () => {
    if (!name.trim()) return;
    const items = itemsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 6);
    const created = createPlan({ type, name, items, visibility, totalDays });
    onClose();
    onCreated(created.id);
  };

  return (
    <ModalFrame title="Start together" onClose={onClose} maxWidth="max-w-[520px]">
      <div className="flex flex-col gap-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Activity type</label>
          <div className="flex flex-wrap gap-2">
            {TOGETHER_TEMPLATES.map((t) => (
              <button
                key={t.type}
                type="button"
                onClick={() => {
                  setType(t.type);
                  if (!name.trim()) setName(t.name);
                }}
                className={`rounded-full px-3 py-1.5 text-[13px] font-semibold cursor-pointer ${
                  type === t.type
                    ? 'bg-[var(--tint)] text-[var(--link)] ring-1 ring-[var(--link)]/40'
                    : 'bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {t.type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Plan name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Morning walk"
            className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[15px] text-[var(--ink)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">One item per line · up to 6</label>
          <textarea
            rows={3}
            value={itemsText}
            onChange={(e) => setItemsText(e.target.value)}
            className="w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-3.5 text-[14px] text-[var(--ink)]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Who can join?</label>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as PlanVisibility)}
              className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3 text-[14px] text-[var(--ink)]"
            >
              <option value="Private">Private · I approve requests</option>
              <option value="Public">Public · Anyone can join</option>
              <option value="Unlisted">Unlisted · Invite link only</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Target days</label>
            <input
              type="number"
              min={7}
              max={90}
              value={totalDays}
              onChange={(e) => setTotalDays(Number(e.target.value) || 30)}
              className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14px] text-[var(--ink)] tabular-nums"
            />
          </div>
        </div>

        <button
          type="button"
          disabled={!name.trim()}
          onClick={handleSubmit}
          className="mt-1 h-12 w-full rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] disabled:opacity-45 cursor-pointer"
        >
          Create &amp; invite
        </button>
      </div>
    </ModalFrame>
  );
}

function CustomFocusModal({ onClose }: { onClose: () => void }) {
  const setSoloDuration = useEkSparkStore((s) => s.setSoloDuration);
  const current = useEkSparkStore((s) => s.soloTimer.plannedMinutes);
  const [mins, setMins] = useState(current);
  return (
    <ModalFrame title="Custom focus" onClose={onClose}>
      <label className="mb-2 block text-[13px] font-semibold text-[var(--muted)]">Minutes (1–180)</label>
      <input
        type="number"
        min={1}
        max={180}
        value={mins}
        onChange={(e) => setMins(Number(e.target.value))}
        className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[18px] font-bold tabular-nums"
      />
      <button
        type="button"
        onClick={() => {
          setSoloDuration(mins);
          onClose();
        }}
        className="mt-4 h-12 w-full rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer"
      >
        Set timer
      </button>
    </ModalFrame>
  );
}

function AddTaskModal({ onClose, defaultDate }: { onClose: () => void; defaultDate?: string }) {
  const addTask = useEkSparkStore((s) => s.addTask);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'Task' | 'Event'>('Task');
  const [date, setDate] = useState(defaultDate ?? '2026-12-29');
  const [time, setTime] = useState('15:00');
  return (
    <ModalFrame title="Add task" onClose={onClose}>
      <div className="flex flex-col gap-3.5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[15px]"
        />
        <div className="grid grid-cols-3 gap-2.5">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'Task' | 'Event')}
            className="h-11 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3 text-[14px]"
          >
            <option value="Task">Task</option>
            <option value="Event">Event</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-11 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-2 text-[13px]"
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="h-11 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-2 text-[13px]"
          />
        </div>
        <button
          type="button"
          disabled={!title.trim()}
          onClick={() => {
            addTask({ title, type, date, time });
            onClose();
          }}
          className="h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] disabled:opacity-45 cursor-pointer"
        >
          Save
        </button>
      </div>
    </ModalFrame>
  );
}

function EditHabitModal({ onClose, habitId }: { onClose: () => void; habitId?: string }) {
  const habits = useEkSparkStore((s) => s.habits);
  const addHabit = useEkSparkStore((s) => s.addHabit);
  const updateHabit = useEkSparkStore((s) => s.updateHabit);
  const deleteHabit = useEkSparkStore((s) => s.deleteHabit);
  const existing = habits.find((h) => h.id === habitId);
  const [title, setTitle] = useState(existing?.title ?? '');

  return (
    <ModalFrame title={existing ? 'Edit habit' : 'Add a habit'} onClose={onClose}>
      <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Habit name</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Walk for 20 minutes"
        className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[15px]"
      />
      <div className="mt-5 flex items-center justify-between gap-2">
        {existing ? (
          <button
            type="button"
            onClick={() => {
              deleteHabit(existing.id);
              onClose();
            }}
            className="h-11 rounded-full border border-[var(--danger)]/50 px-5 text-[14px] font-semibold text-[var(--danger)] cursor-pointer"
          >
            Delete
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          disabled={!title.trim()}
          onClick={() => {
            if (existing) updateHabit(existing.id, title);
            else addHabit(title);
            onClose();
          }}
          className="h-11 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] disabled:opacity-45 cursor-pointer"
        >
          Save habit
        </button>
      </div>
    </ModalFrame>
  );
}

function EditGoalModal({ onClose }: { onClose: () => void }) {
  const me = useEkSparkStore((s) => s.getMe());
  const updateProfile = useEkSparkStore((s) => s.updateProfile);
  const [goal, setGoal] = useState(me.goal);
  return (
    <ModalFrame title="Edit goal" onClose={onClose}>
      <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Current goal</label>
      <input
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[15px]"
      />
      <button
        type="button"
        disabled={!goal.trim()}
        onClick={() => {
          updateProfile({ goal });
          onClose();
        }}
        className="mt-4 h-12 w-full rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer"
      >
        Save goal
      </button>
    </ModalFrame>
  );
}

function EditProfileModal({ onClose }: { onClose: () => void }) {
  const me = useEkSparkStore((s) => s.getMe());
  const updateProfile = useEkSparkStore((s) => s.updateProfile);
  const [name, setName] = useState(me.name);
  const [handle, setHandle] = useState(me.handle);
  const [bio, setBio] = useState(me.bio);
  const [goal, setGoal] = useState(me.goal);
  return (
    <ModalFrame title="Edit profile" onClose={onClose}>
      <div className="flex flex-col gap-3.5">
        <div>
          <label className="mb-1 block text-[13px] font-semibold text-[var(--muted)]">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="h-11 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14px]" />
        </div>
        <div>
          <label className="mb-1 block text-[13px] font-semibold text-[var(--muted)]">Username</label>
          <input value={handle} onChange={(e) => setHandle(e.target.value)} className="h-11 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14px]" />
        </div>
        <div>
          <label className="mb-1 block text-[13px] font-semibold text-[var(--muted)]">Bio</label>
          <textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} className="w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-3 text-[14px]" />
        </div>
        <div>
          <label className="mb-1 block text-[13px] font-semibold text-[var(--muted)]">Current goal</label>
          <input value={goal} onChange={(e) => setGoal(e.target.value)} className="h-11 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14px]" />
        </div>
        <button
          type="button"
          onClick={() => {
            updateProfile({ name, handle, bio, goal });
            onClose();
          }}
          className="h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          Save changes
        </button>
      </div>
    </ModalFrame>
  );
}

function NewNoteModal({ onClose }: { onClose: () => void }) {
  const addNote = useEkSparkStore((s) => s.addNote);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  return (
    <ModalFrame title="Private note" onClose={onClose}>
      <div className="flex flex-col gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="h-12 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[15px]"
        />
        <textarea
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write here…"
          className="w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-3.5 text-[14px]"
        />
        <button
          type="button"
          disabled={!body.trim() && !title.trim()}
          onClick={() => {
            addNote(title, body);
            onClose();
          }}
          className="h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          Save privately
        </button>
      </div>
    </ModalFrame>
  );
}

function NewJournalModal({ onClose, templateTitle }: { onClose: () => void; templateTitle?: string }) {
  const templates = useEkSparkStore((s) => s.journalTemplates);
  const addEntry = useEkSparkStore((s) => s.addJournalEntry);
  const matched = templates.find((t) => t.title === templateTitle) ?? templates[0];
  const [title, setTitle] = useState(templateTitle ?? 'Evening reflection');
  const [date, setDate] = useState('2026-12-29');
  const [mood, setMood] = useState<'Calm' | 'Happy' | 'Tired' | 'Anxious' | 'Excited' | 'Hopeful'>('Calm');
  const [a0, setA0] = useState('');
  const [a1, setA1] = useState('');
  const [a2, setA2] = useState('');

  return (
    <ModalFrame title="Write an entry" onClose={onClose} maxWidth="max-w-[540px]">
      <div className="flex flex-col gap-3.5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Entry title"
          className="h-11 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[15px]"
        />
        {/* Clean stacked label/input layout fixes the live site's narrow "Mo / od" wrapping quirk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[var(--muted)]">Entry date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3 text-[14px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-semibold text-[var(--muted)] whitespace-nowrap">Mood</label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value as typeof mood)}
              className="h-11 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3 text-[14px]"
            >
              {['Calm', 'Happy', 'Tired', 'Anxious', 'Excited', 'Hopeful'].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>
        {matched.prompts.map((prompt, idx) => (
          <div key={prompt}>
            <label className="mb-1 block text-[13px] font-medium text-[var(--muted)]">{prompt}</label>
            <textarea
              rows={2}
              value={idx === 0 ? a0 : idx === 1 ? a1 : a2}
              onChange={(e) => (idx === 0 ? setA0(e.target.value) : idx === 1 ? setA1(e.target.value) : setA2(e.target.value))}
              className="w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-3 text-[14px]"
            />
          </div>
        ))}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[12px] text-[var(--muted)]">Only on this device</span>
          <button
            type="button"
            onClick={() => {
              addEntry({ title, date, mood, template: matched.title, answers: [a0, a1, a2] });
              onClose();
            }}
            className="h-11 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
          >
            Save entry
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}

function NewJournalTemplateModal({ onClose }: { onClose: () => void }) {
  const addTemplate = useEkSparkStore((s) => s.addJournalTemplate);
  const [title, setTitle] = useState('');
  const [p1, setP1] = useState('What stood out today?');
  const [p2, setP2] = useState('What am I grateful for?');
  const [p3, setP3] = useState('One gentle intention for tomorrow:');
  return (
    <ModalFrame title="New journal template" onClose={onClose}>
      <div className="flex flex-col gap-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Template name" className="h-11 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14px]" />
        <input value={p1} onChange={(e) => setP1(e.target.value)} className="h-10 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-3 text-[13px]" />
        <input value={p2} onChange={(e) => setP2(e.target.value)} className="h-10 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-3 text-[13px]" />
        <input value={p3} onChange={(e) => setP3(e.target.value)} className="h-10 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-3 text-[13px]" />
        <button
          type="button"
          disabled={!title.trim()}
          onClick={() => {
            addTemplate({ title, description: 'Custom Plus template', prompts: [p1, p2, p3] });
            onClose();
          }}
          className="h-11 rounded-full bg-[var(--brand)] text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          Save template
        </button>
      </div>
    </ModalFrame>
  );
}

function MemberCalendarModal({
  onClose,
  payload,
}: {
  onClose: () => void;
  payload: { planId: string; personId: string };
}) {
  const plan = useEkSparkStore((s) => s.togetherPlans.find((p) => p.id === payload?.planId));
  const person = useEkSparkStore((s) => s.people.find((p) => p.id === payload?.personId));
  const member = plan?.members.find((m) => m.personId === payload?.personId);
  if (!plan || !person || !member) return null;

  return (
    <ModalFrame title={`${person.name} · ${plan.name}`} onClose={onClose}>
      <div className="mb-4 flex items-center gap-3">
        <Avatar index={person.avatarIndex} name={person.name} size={42} />
        <div>
          <div className="font-bold">{member.completedDays}/{plan.totalDays} days completed</div>
          <div className="text-[13px] text-[var(--muted)]">{member.streak} day current streak</div>
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: plan.totalDays }, (_, i) => {
          const day = i + 1;
          const done = Boolean(member.history[`day-${day}`]);
          const future = day > plan.day;
          return (
            <div
              key={day}
              className={`flex h-10 items-center justify-center rounded-[10px] text-[13px] font-bold tabular-nums border ${
                done
                  ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]'
                  : future
                    ? 'border-[var(--line)]/50 bg-[var(--card)] text-[var(--muted)]/50'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </ModalFrame>
  );
}

function MentorPromptsModal({ onClose }: { onClose: () => void }) {
  const sendMentorPrompt = useEkSparkStore((s) => s.sendMentorPrompt);
  const prompts = [
    { label: 'Plan my day', plus: false },
    { label: 'Break down my goal', plus: true },
    { label: 'Review my week', plus: true },
  ];
  return (
    <ModalFrame title="Ask Mentor" onClose={onClose}>
      <div className="flex flex-col gap-2.5">
        {prompts.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              onClose();
              sendMentorPrompt(p.label);
            }}
            className="flex items-center justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 text-left font-semibold hover:border-[var(--link)]/50 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Sparkle size={18} weight="fill" className="text-[var(--link)]" />
              {p.label}
            </span>
            {p.plus && <span className="text-[12px] font-bold text-[var(--reward)]">Plus</span>}
          </button>
        ))}
      </div>
    </ModalFrame>
  );
}

function CreateMarathonModal({ onClose, onEntered }: { onClose: () => void; onEntered: () => void }) {
  const enter = useEkSparkStore((s) => s.enterGroupDemoRoom);
  const [name, setName] = useState('Evening study marathon');
  const [hours, setHours] = useState<1 | 2 | 4 | 8>(2);
  const [round, setRound] = useState<10 | 25 | 50>(25);

  return (
    <ModalFrame title="Create marathon" onClose={onClose}>
      <div className="flex flex-col gap-4">
        <input value={name} onChange={(e) => setName(e.target.value)} className="h-11 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14px]" />
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Marathon length</label>
          <div className="grid grid-cols-4 gap-2">
            {([1, 2, 4, 8] as const).map((h) => (
              <button key={h} type="button" onClick={() => setHours(h)} className={`h-10 rounded-full text-[13px] font-semibold cursor-pointer ${hours === h ? 'bg-[var(--brand)] text-[var(--on-brand)]' : 'bg-[var(--surface)] text-[var(--muted)]'}`}>
                {h} hr
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[var(--muted)]">Focus round</label>
          <div className="grid grid-cols-3 gap-2">
            {([10, 25, 50] as const).map((r) => (
              <button key={r} type="button" onClick={() => setRound(r)} className={`h-10 rounded-full text-[13px] font-semibold cursor-pointer ${round === r ? 'bg-[var(--brand)] text-[var(--on-brand)]' : 'bg-[var(--surface)] text-[var(--muted)]'}`}>
                {r} min
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (enter(name, hours, round)) {
              onClose();
              onEntered();
            }
          }}
          className="h-12 rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          Open room
        </button>
      </div>
    </ModalFrame>
  );
}

function JoinGroupLinkModal({ onClose, onEntered }: { onClose: () => void; onEntered: () => void }) {
  const enter = useEkSparkStore((s) => s.enterGroupDemoRoom);
  const [link, setLink] = useState('https://ekspark.app/group/demo');
  return (
    <ModalFrame title="Join with link" onClose={onClose}>
      <input value={link} onChange={(e) => setLink(e.target.value)} className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[14px]" />
      <button
        type="button"
        onClick={() => {
          if (enter('Study sprint', 2, 25)) {
            onClose();
            onEntered();
          }
        }}
        className="mt-4 h-12 w-full rounded-full bg-[var(--brand)] text-[15px] font-semibold text-[var(--on-brand)] cursor-pointer"
      >
        Join room
      </button>
    </ModalFrame>
  );
}
