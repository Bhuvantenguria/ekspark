'use client';

import { create } from 'zustand';
import {
  SAM_PERSON,
  SEED_CHAT_THREADS,
  SEED_FOCUS_HISTORY,
  SEED_HABITS,
  SEED_JOURNAL_TEMPLATES,
  SEED_NOTIFICATIONS,
  SEED_ONGOING,
  SEED_PEOPLE,
  SEED_PRIZES,
  SEED_SPARKS,
  SEED_TASKS,
  SEED_TOGETHER_PLANS,
  SEED_WEEKLY_MINUTES,
  type DemoMode,
  type DirectMessage,
  type FocusSessionRecord,
  type HabitItem,
  type JournalEntry,
  type JournalTemplate,
  type MentorMessage,
  type NoteItem,
  type NotificationItem,
  type OngoingChallenge,
  type Person,
  type PlanType,
  type PlanVisibility,
  type PrizeDrop,
  type SparkAudience,
  type SparkBadge,
  type SparkPost,
  type TaskItem,
  type ThemeMode,
  type TogetherPlan,
} from '@/data/seedData';
import { uid } from '@/lib/utils';

export type ModalType =
  | null
  | 'createSpark'
  | 'demoSwitch'
  | 'notifications'
  | 'inviteFriends'
  | 'win'
  | 'plusUpsell'
  | 'startTogether'
  | 'customFocus'
  | 'addTask'
  | 'editHabit'
  | 'editGoal'
  | 'editProfile'
  | 'newNote'
  | 'newJournal'
  | 'newJournalTemplate'
  | 'memberCalendar'
  | 'mentorPrompts'
  | 'createMarathon'
  | 'joinGroupLink';

export interface WinModalPayload {
  title: string;
  subtitle: string;
  minutes?: number;
  canShare?: boolean;
}

export interface GroupRoomState {
  activeRoomId: string | null;
  roomName: string;
  marathonHours: 1 | 2 | 4 | 8;
  roundMinutes: 10 | 25 | 50;
  myRunning: boolean;
  myOnBreak: boolean;
  mySeconds: number;
  chatOpen: boolean;
  messages: Array<{ id: string; authorId: string; text: string; minutesAgo: number }>;
}

export interface EkSparkSnapshot {
  demoMode: DemoMode;
  theme: ThemeMode;
  isPlus: boolean;
  billingCycle: 'monthly' | 'yearly';
  hideFromRankings: boolean;
  isAuthenticated: boolean;
  referralCode: string;
  referralClicks: number;
  referralRegistered: number;
  referralVerified: number;
  people: Person[];
  sparks: SparkPost[];
  tasks: TaskItem[];
  habits: HabitItem[];
  notes: NoteItem[];
  journalEntries: JournalEntry[];
  journalTemplates: JournalTemplate[];
  togetherPlans: TogetherPlan[];
  ongoingChallenges: OngoingChallenge[];
  prizes: PrizeDrop[];
  chatThreads: Record<string, DirectMessage[]>;
  notifications: NotificationItem[];
  focusHistory: FocusSessionRecord[];
  weeklyMinutes: Array<{ label: string; minutes: number }>;
  mentorMessages: MentorMessage[];
  pendingJoinRequests: Array<{ planId: string; requesterId: string; status: 'pending' | 'approved' | 'declined' | 'withdrawn' }>;
  inviteAccepted: boolean;
  inviteDeclined: boolean;
}

const STORAGE_KEY = 'ekspark_web2';

function createInitialSnapshot(mode: DemoMode): EkSparkSnapshot {
  if (mode === 'new') {
    return {
      demoMode: 'new',
      theme: 'dark',
      isPlus: false,
      billingCycle: 'monthly',
      hideFromRankings: false,
      isAuthenticated: true,
      referralCode: 'SAMNEW25',
      referralClicks: 0,
      referralRegistered: 0,
      referralVerified: 0,
      people: [SAM_PERSON, ...SEED_PEOPLE.filter((p) => !p.isSelf).map((p) => ({ ...p, isFriend: false }))],
      sparks: SEED_SPARKS.filter((s) => s.audience === 'Public'),
      tasks: [],
      habits: [],
      notes: [],
      journalEntries: [],
      journalTemplates: SEED_JOURNAL_TEMPLATES,
      togetherPlans: [],
      ongoingChallenges: SEED_ONGOING,
      prizes: SEED_PRIZES,
      chatThreads: {},
      notifications: [],
      focusHistory: [],
      weeklyMinutes: [
        { label: 'W', minutes: 0 },
        { label: 'T', minutes: 0 },
        { label: 'F', minutes: 0 },
        { label: 'S', minutes: 0 },
        { label: 'S', minutes: 0 },
        { label: 'M', minutes: 0 },
        { label: 'T', minutes: 0 },
      ],
      mentorMessages: [
        {
          id: 'mm-welcome-sam',
          role: 'assistant',
          text: 'Welcome to EkSpark, Sam! Tell me one habit or goal you want to build and I can help turn it into a calm first step.',
          timestamp: 'Just now',
        },
      ],
      pendingJoinRequests: [],
      inviteAccepted: false,
      inviteDeclined: false,
    };
  }

  return {
    demoMode: 'full',
    theme: 'dark',
    isPlus: false,
    billingCycle: 'monthly',
    hideFromRankings: false,
    isAuthenticated: true,
    referralCode: 'ADESH25',
    referralClicks: 2,
    referralRegistered: 0,
    referralVerified: 0,
    people: SEED_PEOPLE.map((p) => ({ ...p })),
    sparks: SEED_SPARKS.map((s) => ({ ...s, replies: [...s.replies] })),
    tasks: SEED_TASKS.map((t) => ({ ...t })),
    habits: SEED_HABITS.map((h) => ({ ...h, history: { ...h.history } })),
    notes: [],
    journalEntries: [],
    journalTemplates: SEED_JOURNAL_TEMPLATES.map((t) => ({ ...t })),
    togetherPlans: SEED_TOGETHER_PLANS.map((p) => ({
      ...p,
      items: [...p.items],
      dailyCheckedItems: [...p.dailyCheckedItems],
      members: p.members.map((m) => ({ ...m, history: { ...m.history } })),
      chat: [...p.chat],
    })),
    ongoingChallenges: SEED_ONGOING.map((c) => ({ ...c })),
    prizes: SEED_PRIZES.map((p) => ({ ...p })),
    chatThreads: Object.fromEntries(Object.entries(SEED_CHAT_THREADS).map(([k, v]) => [k, v.map((m) => ({ ...m }))])),
    notifications: SEED_NOTIFICATIONS.map((n) => ({ ...n })),
    focusHistory: SEED_FOCUS_HISTORY.map((f) => ({ ...f })),
    weeklyMinutes: SEED_WEEKLY_MINUTES.map((w) => ({ ...w })),
    mentorMessages: [
      {
        id: 'mm1',
        role: 'assistant',
        text: 'Hi Maya! Your goal right now is **Learn product design**, and you have **7h 00m** logged this week. Pick a prompt below or ask anything about today’s plan.',
        timestamp: 'Just now',
      },
    ],
    pendingJoinRequests: [],
    inviteAccepted: false,
    inviteDeclined: false,
  };
}

export interface SoloTimerState {
  plannedMinutes: number;
  remainingSeconds: number;
  running: boolean;
  hasStarted: boolean;
  taskLabel: string;
}

interface StoreActions {
  hydrated: boolean;
  hydrate: () => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  switchDemoMode: (mode: DemoMode) => void;
  setPlus: (enabled: boolean) => void;
  setBillingCycle: (cycle: 'monthly' | 'yearly') => void;
  toggleHideFromRankings: () => void;
  setAuthenticated: (auth: boolean) => void;
  updateProfile: (patch: { name?: string; handle?: string; bio?: string; goal?: string }) => void;

  // Modals & toast
  activeModal: ModalType;
  modalPayload: unknown;
  openModal: (modal: ModalType, payload?: unknown) => void;
  closeModal: () => void;
  toast: string | null;
  showToast: (msg: string) => void;

  // Sparks
  createSpark: (input: { text: string; badge: SparkBadge; audience: SparkAudience }) => void;
  toggleSparkLike: (id: string) => void;
  toggleSparkSave: (id: string) => void;
  addSparkReply: (sparkId: string, text: string) => void;
  deleteSpark: (id: string) => void;

  // Tasks
  addTask: (input: { title: string; type: 'Task' | 'Event'; date: string; time?: string }) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;

  // Habits
  addHabit: (title: string, schedule?: number[]) => void;
  toggleHabitToday: (id: string) => void;
  updateHabit: (id: string, title: string) => void;
  deleteHabit: (id: string) => void;

  // Notes & Journal
  addNote: (title: string, body: string) => void;
  deleteNote: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => void;
  deleteJournalEntry: (id: string) => void;
  addJournalTemplate: (tpl: Omit<JournalTemplate, 'id' | 'custom'>) => void;

  // Friends & Chat
  addFriend: (personId: string) => void;
  sendDirectMessage: (peerId: string, text: string) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;

  // Together
  createTogetherPlan: (input: {
    type: PlanType;
    name: string;
    items: string[];
    visibility: PlanVisibility;
    totalDays: number;
  }) => TogetherPlan;
  toggleTogetherCheckIn: (planId: string) => void;
  toggleTogetherItem: (planId: string, itemLabel: string) => void;
  updateTogetherBookmark: (planId: string, page: number) => void;
  sendTogetherChat: (planId: string, text: string) => void;
  joinSampleChallenge: (challengeId: string) => string;
  requestToJoinChallenge: (planId: string) => void;
  withdrawJoinRequest: (planId: string) => void;
  respondJoinRequest: (planId: string, decision: 'approved' | 'declined') => void;
  acceptSampleInvite: () => void;
  declineSampleInvite: () => void;
  togglePrizeUnlock: (prizeId: string) => void;

  // Focus timer (solo)
  soloTimer: SoloTimerState;
  setSoloDuration: (minutes: number) => void;
  setSoloTaskLabel: (label: string) => void;
  startSoloTimer: () => void;
  pauseSoloTimer: () => void;
  resetSoloTimer: () => void;
  tickSoloTimer: () => void;
  finishSoloTimerDemo: () => void;

  // Group focus room
  groupRoom: GroupRoomState;
  enterGroupDemoRoom: (roomName?: string, marathonHours?: 1 | 2 | 4 | 8, roundMinutes?: 10 | 25 | 50) => boolean;
  leaveGroupRoom: () => void;
  toggleGroupMyTimer: () => void;
  startGroupBreak: () => void;
  stopGroupRound: () => void;
  toggleGroupChat: () => void;
  sendGroupMessage: (text: string) => void;
  tickGroupRoom: () => void;

  // Mentor
  sendMentorPrompt: (prompt: string) => 'ok' | 'requires_plus';
  resetMentorChat: () => void;

  // Helpers
  getMe: () => Person;
}

export type EkSparkStore = EkSparkSnapshot & StoreActions;

function persist(state: EkSparkSnapshot) {
  if (typeof window === 'undefined') return;
  try {
    const key = `${STORAGE_KEY}_${state.demoMode}`;
    window.localStorage.setItem(key, JSON.stringify({
      demoMode: state.demoMode,
      theme: state.theme,
      isPlus: state.isPlus,
      billingCycle: state.billingCycle,
      hideFromRankings: state.hideFromRankings,
      isAuthenticated: state.isAuthenticated,
      referralCode: state.referralCode,
      referralClicks: state.referralClicks,
      referralRegistered: state.referralRegistered,
      referralVerified: state.referralVerified,
      people: state.people,
      sparks: state.sparks,
      tasks: state.tasks,
      habits: state.habits,
      notes: state.notes,
      journalEntries: state.journalEntries,
      journalTemplates: state.journalTemplates,
      togetherPlans: state.togetherPlans,
      ongoingChallenges: state.ongoingChallenges,
      prizes: state.prizes,
      chatThreads: state.chatThreads,
      notifications: state.notifications,
      focusHistory: state.focusHistory,
      weeklyMinutes: state.weeklyMinutes,
      mentorMessages: state.mentorMessages,
      pendingJoinRequests: state.pendingJoinRequests,
      inviteAccepted: state.inviteAccepted,
      inviteDeclined: state.inviteDeclined,
    }));
    window.localStorage.setItem(`${STORAGE_KEY}_active_mode`, state.demoMode);
    window.localStorage.setItem(`${STORAGE_KEY}_theme`, state.theme);
  } catch {
    // Ignore storage quota errors in restricted browsers.
  }
}

function loadModeSnapshot(mode: DemoMode): EkSparkSnapshot {
  if (typeof window === 'undefined') return createInitialSnapshot(mode);
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEY}_${mode}`);
    const savedTheme = window.localStorage.getItem(`${STORAGE_KEY}_theme`) as ThemeMode | null;
    if (!raw) {
      const fresh = createInitialSnapshot(mode);
      if (savedTheme === 'light' || savedTheme === 'dark') fresh.theme = savedTheme;
      return fresh;
    }
    const parsed = JSON.parse(raw) as Partial<EkSparkSnapshot>;
    return {
      ...createInitialSnapshot(mode),
      ...parsed,
      demoMode: mode,
      theme: savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : (parsed.theme ?? 'dark'),
    };
  } catch {
    return createInitialSnapshot(mode);
  }
}

function applyThemeToDom(theme: ThemeMode) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
}

const DEFAULT_GROUP_ROOM: GroupRoomState = {
  activeRoomId: null,
  roomName: 'Study sprint',
  marathonHours: 2,
  roundMinutes: 25,
  myRunning: false,
  myOnBreak: false,
  mySeconds: 25 * 60,
  chatOpen: false,
  messages: [
    { id: 'gm1', authorId: 'aditi', text: 'Working through UI wireframes for the next 25 mins.', minutesAgo: 12 },
    { id: 'gm2', authorId: 'rohan', text: 'Refactoring API error states — silent sprint mode.', minutesAgo: 8 },
    { id: 'gm3', authorId: 'aditi', text: 'Good luck everyone!', minutesAgo: 3 },
  ],
};

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useEkSparkStore = create<EkSparkStore>((set, get) => ({
  ...createInitialSnapshot('full'),
  hydrated: false,
  activeModal: null,
  modalPayload: null,
  toast: null,
  soloTimer: {
    plannedMinutes: 25,
    remainingSeconds: 25 * 60,
    running: false,
    hasStarted: false,
    taskLabel: 'Sketch the onboarding flow',
  },
  groupRoom: { ...DEFAULT_GROUP_ROOM },

  hydrate: () => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paramDemo = params.get('demo');
    let mode: DemoMode = 'full';
    if (paramDemo === 'new') mode = 'new';
    else if (paramDemo === 'full') mode = 'full';
    else {
      const saved = window.localStorage.getItem(`${STORAGE_KEY}_active_mode`);
      if (saved === 'new' || saved === 'full') mode = saved;
    }
    const snap = loadModeSnapshot(mode);
    applyThemeToDom(snap.theme);
    set({ ...snap, hydrated: true });
  },

  setTheme: (theme) => {
    applyThemeToDom(theme);
    set((s) => {
      const next = { ...s, theme };
      persist(next);
      return { theme };
    });
  },

  toggleTheme: () => {
    const nextTheme: ThemeMode = get().theme === 'dark' ? 'light' : 'dark';
    get().setTheme(nextTheme);
  },

  switchDemoMode: (mode) => {
    const snap = loadModeSnapshot(mode);
    applyThemeToDom(snap.theme);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(`${STORAGE_KEY}_active_mode`, mode);
    }
    set({
      ...snap,
      activeModal: null,
      modalPayload: null,
      soloTimer: {
        plannedMinutes: 25,
        remainingSeconds: 25 * 60,
        running: false,
        hasStarted: false,
        taskLabel: mode === 'new' ? 'First focus block' : 'Sketch the onboarding flow',
      },
    });
    get().showToast(mode === 'new' ? 'Switched to Sam · New member' : 'Switched to Maya · Active member');
  },

  setPlus: (isPlus) => {
    set((s) => {
      persist({ ...s, isPlus });
      return { isPlus };
    });
    get().showToast(isPlus ? 'EkSpark Plus demo activated' : 'Switched back to Free plan');
  },

  setBillingCycle: (billingCycle) => {
    set((s) => {
      persist({ ...s, billingCycle });
      return { billingCycle };
    });
  },

  toggleHideFromRankings: () => {
    set((s) => {
      const hideFromRankings = !s.hideFromRankings;
      persist({ ...s, hideFromRankings });
      return { hideFromRankings };
    });
  },

  setAuthenticated: (isAuthenticated) => {
    set((s) => {
      persist({ ...s, isAuthenticated });
      return { isAuthenticated };
    });
  },

  updateProfile: (patch) => {
    set((s) => {
      const people = s.people.map((p) =>
        p.isSelf
          ? {
              ...p,
              ...(patch.name !== undefined ? { name: patch.name } : {}),
              ...(patch.handle !== undefined ? { handle: patch.handle.toLowerCase().replace(/[^a-z0-9_]/g, '') } : {}),
              ...(patch.bio !== undefined ? { bio: patch.bio } : {}),
              ...(patch.goal !== undefined ? { goal: patch.goal } : {}),
            }
          : p
      );
      persist({ ...s, people });
      return { people };
    });
    get().showToast('Profile saved');
  },

  openModal: (activeModal, modalPayload = null) => set({ activeModal, modalPayload }),
  closeModal: () => set({ activeModal: null, modalPayload: null }),

  showToast: (toast) => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast });
    toastTimer = setTimeout(() => set({ toast: null }), 2800);
  },

  // Sparks
  createSpark: ({ text, badge, audience }) => {
    const me = get().getMe();
    const newPost: SparkPost = {
      id: `sp-${uid().slice(0, 8)}`,
      authorId: me.id,
      text: text.trim(),
      badge: badge === 'No badge' ? undefined : badge,
      audience,
      minutesAgo: 0,
      likes: 0,
      liked: false,
      saved: false,
      replies: [],
    };
    set((s) => {
      const sparks = [newPost, ...s.sparks];
      persist({ ...s, sparks });
      return { sparks, activeModal: null, modalPayload: null };
    });
    get().showToast('Spark posted');
  },

  toggleSparkLike: (id) => {
    set((s) => {
      const sparks = s.sparks.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      );
      persist({ ...s, sparks });
      return { sparks };
    });
  },

  toggleSparkSave: (id) => {
    let savedNow = false;
    set((s) => {
      const sparks = s.sparks.map((p) => {
        if (p.id !== id) return p;
        savedNow = !p.saved;
        return { ...p, saved: savedNow };
      });
      persist({ ...s, sparks });
      return { sparks };
    });
    get().showToast(savedNow ? 'Saved to bookmarks' : 'Removed from saved');
  },

  addSparkReply: (sparkId, text) => {
    const me = get().getMe();
    set((s) => {
      const sparks = s.sparks.map((p) =>
        p.id === sparkId
          ? {
              ...p,
              replies: [...p.replies, { id: `rep-${uid().slice(0, 6)}`, authorId: me.id, text: text.trim(), minutesAgo: 0 }],
            }
          : p
      );
      persist({ ...s, sparks });
      return { sparks };
    });
  },

  deleteSpark: (id) => {
    set((s) => {
      const sparks = s.sparks.filter((p) => p.id !== id);
      persist({ ...s, sparks });
      return { sparks };
    });
    get().showToast('Spark deleted');
  },

  // Tasks
  addTask: ({ title, type, date, time }) => {
    const item: TaskItem = {
      id: `t-${uid().slice(0, 8)}`,
      title: title.trim(),
      type,
      date,
      time,
      done: false,
    };
    set((s) => {
      const tasks = [item, ...s.tasks];
      persist({ ...s, tasks });
      return { tasks };
    });
    get().showToast(`Added "${title.trim()}"`);
  },

  toggleTask: (id) => {
    let completedTitle: string | null = null;
    set((s) => {
      const tasks = s.tasks.map((t) => {
        if (t.id !== id) return t;
        const done = !t.done;
        if (done) completedTitle = t.title;
        return { ...t, done };
      });
      persist({ ...s, tasks });
      return { tasks };
    });
    if (completedTitle) {
      get().openModal('win', {
        title: 'Task complete!',
        subtitle: `Checked off "${completedTitle}". Keep the steady rhythm going.`,
        canShare: false,
      } satisfies WinModalPayload);
    }
  },

  deleteTask: (id) => {
    set((s) => {
      const tasks = s.tasks.filter((t) => t.id !== id);
      persist({ ...s, tasks });
      return { tasks };
    });
  },

  // Habits
  addHabit: (title, schedule = [1, 2, 3, 4, 5, 6, 7]) => {
    const item: HabitItem = {
      id: `h-${uid().slice(0, 8)}`,
      title: title.trim(),
      daysLogged: 0,
      targetDays: 84,
      streak: 0,
      doneToday: false,
      schedule,
      history: {},
    };
    set((s) => {
      const habits = [...s.habits, item];
      persist({ ...s, habits });
      return { habits };
    });
    get().showToast('Habit added');
  },

  toggleHabitToday: (id) => {
    set((s) => {
      const todayKey = '2026-12-29';
      const habits = s.habits.map((h) => {
        if (h.id !== id) return h;
        const doneToday = !h.doneToday;
        return {
          ...h,
          doneToday,
          daysLogged: doneToday ? h.daysLogged + 1 : Math.max(0, h.daysLogged - 1),
          streak: doneToday ? h.streak + 1 : Math.max(0, h.streak - 1),
          history: { ...h.history, [todayKey]: doneToday },
        };
      });
      persist({ ...s, habits });
      return { habits };
    });
  },

  updateHabit: (id, title) => {
    set((s) => {
      const habits = s.habits.map((h) => (h.id === id ? { ...h, title: title.trim() } : h));
      persist({ ...s, habits });
      return { habits };
    });
    get().showToast('Habit updated');
  },

  deleteHabit: (id) => {
    set((s) => {
      const habits = s.habits.filter((h) => h.id !== id);
      persist({ ...s, habits });
      return { habits };
    });
    get().showToast('Habit deleted');
  },

  // Notes & Journal
  addNote: (title, body) => {
    const note: NoteItem = {
      id: `note-${uid().slice(0, 8)}`,
      title: title.trim() || 'Untitled note',
      body: body.trim(),
      date: '2026-12-29',
    };
    set((s) => {
      const notes = [note, ...s.notes];
      persist({ ...s, notes });
      return { notes };
    });
    get().showToast('Note saved privately');
  },

  deleteNote: (id) => {
    set((s) => {
      const notes = s.notes.filter((n) => n.id !== id);
      persist({ ...s, notes });
      return { notes };
    });
  },

  addJournalEntry: (entry) => {
    const created: JournalEntry = { ...entry, id: `j-${uid().slice(0, 8)}` };
    set((s) => {
      const journalEntries = [created, ...s.journalEntries];
      persist({ ...s, journalEntries });
      return { journalEntries };
    });
    get().showToast('Journal entry saved on this device');
  },

  deleteJournalEntry: (id) => {
    set((s) => {
      const journalEntries = s.journalEntries.filter((j) => j.id !== id);
      persist({ ...s, journalEntries });
      return { journalEntries };
    });
  },

  addJournalTemplate: (tpl) => {
    const created: JournalTemplate = { ...tpl, id: `jt-${uid().slice(0, 6)}`, custom: true };
    set((s) => {
      const journalTemplates = [...s.journalTemplates, created];
      persist({ ...s, journalTemplates });
      return { journalTemplates };
    });
    get().showToast('Custom template created');
  },

  // Friends & Chat
  addFriend: (personId) => {
    set((s) => {
      const people = s.people.map((p) => (p.id === personId ? { ...p, isFriend: true, requestSent: true } : p));
      persist({ ...s, people });
      return { people };
    });
    get().showToast('Friend added');
  },

  sendDirectMessage: (peerId, text) => {
    const me = get().getMe();
    const msg: DirectMessage = { id: `dm-${uid().slice(0, 8)}`, fromId: me.id, text: text.trim(), minutesAgo: 0 };
    set((s) => {
      const existing = s.chatThreads[peerId] ?? [];
      const chatThreads = { ...s.chatThreads, [peerId]: [...existing, msg] };
      persist({ ...s, chatThreads });
      return { chatThreads };
    });
  },

  markAllNotificationsRead: () => {
    set((s) => {
      const notifications = s.notifications.map((n) => ({ ...n, read: true }));
      persist({ ...s, notifications });
      return { notifications };
    });
  },

  markNotificationRead: (id) => {
    set((s) => {
      const notifications = s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
      persist({ ...s, notifications });
      return { notifications };
    });
  },

  // Together
  createTogetherPlan: ({ type, name, items, visibility, totalDays }) => {
    const me = get().getMe();
    const plan: TogetherPlan = {
      id: `plan-${uid().slice(0, 6)}`,
      type,
      name: name.trim(),
      description: `${type} · ${visibility} plan · ${totalDays} days`,
      visibility,
      day: 1,
      totalDays,
      status: 'active',
      items: items.length ? items.slice(0, 6) : ['Daily check-in'],
      dailyCheckedItems: [],
      creatorId: me.id,
      members: [
        {
          personId: me.id,
          completedDays: 0,
          streak: 0,
          doneToday: false,
          history: {},
        },
      ],
      chat: [],
    };
    set((s) => {
      const togetherPlans = [plan, ...s.togetherPlans];
      persist({ ...s, togetherPlans });
      return { togetherPlans };
    });
    get().showToast(`Created "${plan.name}"`);
    return plan;
  },

  toggleTogetherCheckIn: (planId) => {
    const me = get().getMe();
    set((s) => {
      const togetherPlans = s.togetherPlans.map((plan) => {
        if (plan.id !== planId) return plan;
        const members = plan.members.map((m) => {
          if (m.personId !== me.id) return m;
          const doneToday = !m.doneToday;
          return {
            ...m,
            doneToday,
            completedDays: doneToday ? m.completedDays + 1 : Math.max(0, m.completedDays - 1),
            streak: doneToday ? m.streak + 1 : Math.max(0, m.streak - 1),
            history: { ...m.history, [`day-${plan.day}`]: doneToday },
          };
        });
        return { ...plan, members };
      });
      persist({ ...s, togetherPlans });
      return { togetherPlans };
    });
  },

  toggleTogetherItem: (planId, itemLabel) => {
    set((s) => {
      const togetherPlans = s.togetherPlans.map((plan) => {
        if (plan.id !== planId) return plan;
        const has = plan.dailyCheckedItems.includes(itemLabel);
        const dailyCheckedItems = has
          ? plan.dailyCheckedItems.filter((i) => i !== itemLabel)
          : [...plan.dailyCheckedItems, itemLabel];
        return { ...plan, dailyCheckedItems };
      });
      persist({ ...s, togetherPlans });
      return { togetherPlans };
    });
  },

  updateTogetherBookmark: (planId, page) => {
    const safePage = Math.max(0, page);
    set((s) => {
      const togetherPlans = s.togetherPlans.map((plan) =>
        plan.id === planId
          ? { ...plan, bookmarkPage: Math.min(plan.totalPages ?? 96, safePage) }
          : plan
      );
      persist({ ...s, togetherPlans });
      return { togetherPlans };
    });
    get().showToast(`Bookmark updated to page ${safePage}`);
  },

  sendTogetherChat: (planId, text) => {
    const me = get().getMe();
    set((s) => {
      const togetherPlans = s.togetherPlans.map((plan) =>
        plan.id === planId
          ? {
              ...plan,
              chat: [
                ...plan.chat,
                { id: `tc-${uid().slice(0, 6)}`, authorId: me.id, text: text.trim(), minutesAgo: 0 },
              ],
            }
          : plan
      );
      persist({ ...s, togetherPlans });
      return { togetherPlans };
    });
  },

  joinSampleChallenge: (challengeId) => {
    const me = get().getMe();
    const existing = get().togetherPlans.find((p) => p.id === challengeId);
    if (existing) return existing.id;

    const ch = get().ongoingChallenges.find((c) => c.id === challengeId);
    const plan: TogetherPlan = {
      id: challengeId,
      type: ch?.type ?? 'Habit',
      name: ch?.name ?? 'Morning walk club',
      description: ch?.summary ?? 'Sample ongoing challenge.',
      visibility: ch?.visibility ?? 'Public',
      day: ch?.day ?? 9,
      totalDays: ch?.totalDays ?? 30,
      status: 'active',
      items: ['Walk for 20 minutes'],
      dailyCheckedItems: [],
      isSample: true,
      creatorId: 'aditi',
      members: [
        { personId: me.id, completedDays: 0, streak: 0, doneToday: false, history: {} },
        { personId: 'aditi', completedDays: 8, streak: 8, doneToday: true, history: { 'day-9': true } },
        { personId: 'rohan', completedDays: 9, streak: 9, doneToday: true, history: { 'day-9': true } },
        { personId: 'kiara', completedDays: 7, streak: 3, doneToday: false, history: {} },
      ],
      chat: [
        { id: 'sc1', authorId: 'aditi', text: 'Welcome to the club! Check in whenever your 20 minutes are done.', minutesAgo: 18 },
      ],
    };
    set((s) => {
      const togetherPlans = [plan, ...s.togetherPlans];
      persist({ ...s, togetherPlans });
      return { togetherPlans };
    });
    get().showToast(`Joined "${plan.name}"`);
    return plan.id;
  },

  requestToJoinChallenge: (planId) => {
    const me = get().getMe();
    set((s) => {
      const ongoingChallenges = s.ongoingChallenges.map((c) => (c.id === planId ? { ...c, requested: true } : c));
      const pendingJoinRequests = [
        ...s.pendingJoinRequests.filter((r) => !(r.planId === planId && r.requesterId === me.id)),
        { planId, requesterId: me.id, status: 'pending' as const },
      ];
      persist({ ...s, ongoingChallenges, pendingJoinRequests });
      return { ongoingChallenges, pendingJoinRequests };
    });
    get().showToast('Request sent · waiting for creator approval');
  },

  withdrawJoinRequest: (planId) => {
    const me = get().getMe();
    set((s) => {
      const ongoingChallenges = s.ongoingChallenges.map((c) => (c.id === planId ? { ...c, requested: false } : c));
      const pendingJoinRequests = s.pendingJoinRequests.map((r) =>
        r.planId === planId && r.requesterId === me.id ? { ...r, status: 'withdrawn' as const } : r
      );
      persist({ ...s, ongoingChallenges, pendingJoinRequests });
      return { ongoingChallenges, pendingJoinRequests };
    });
    get().showToast('Join request withdrawn');
  },

  respondJoinRequest: (planId, decision) => {
    set((s) => {
      const pendingJoinRequests = s.pendingJoinRequests.map((r) =>
        r.planId === planId ? { ...r, status: decision } : r
      );
      persist({ ...s, pendingJoinRequests });
      return { pendingJoinRequests };
    });
    get().showToast(decision === 'approved' ? 'Member approved' : 'Request declined');
  },

  acceptSampleInvite: () => {
    const me = get().getMe();
    const existing = get().togetherPlans.find((p) => p.id === 'weekend-escapes');
    if (!existing) {
      const plan: TogetherPlan = {
        id: 'weekend-escapes',
        type: 'Bucket list',
        name: 'Weekend escapes',
        description: 'Sample invite from Aditi Rao · 3 places to visit together.',
        visibility: 'Private',
        day: 1,
        totalDays: 30,
        status: 'active',
        items: ['Jaipur', 'Agra', 'Rishikesh'],
        dailyCheckedItems: [],
        creatorId: 'aditi',
        members: [
          { personId: me.id, completedDays: 0, streak: 0, doneToday: false, history: {} },
          { personId: 'aditi', completedDays: 1, streak: 1, doneToday: true, history: { 'day-1': true } },
        ],
        chat: [{ id: 'we1', authorId: 'aditi', text: 'Vote on which city we should plan first!', minutesAgo: 10 }],
      };
      set((s) => {
        const togetherPlans = [plan, ...s.togetherPlans];
        persist({ ...s, togetherPlans, inviteAccepted: true });
        return { togetherPlans, inviteAccepted: true };
      });
    } else {
      set((s) => {
        persist({ ...s, inviteAccepted: true });
        return { inviteAccepted: true };
      });
    }
    get().showToast('Joined Weekend escapes!');
  },

  declineSampleInvite: () => {
    set((s) => {
      persist({ ...s, inviteDeclined: true });
      return { inviteDeclined: true };
    });
    get().showToast('Invitation declined');
  },

  togglePrizeUnlock: (prizeId) => {
    set((s) => {
      const prizes = s.prizes.map((p) => (p.id === prizeId ? { ...p, unlocked: !p.unlocked } : p));
      persist({ ...s, prizes });
      return { prizes };
    });
  },

  // Focus Solo Timer
  setSoloDuration: (minutes) => {
    const safe = Math.min(180, Math.max(1, Math.round(minutes)));
    set({
      soloTimer: {
        ...get().soloTimer,
        plannedMinutes: safe,
        remainingSeconds: safe * 60,
        running: false,
        hasStarted: false,
      },
    });
  },

  setSoloTaskLabel: (taskLabel) => set((s) => ({ soloTimer: { ...s.soloTimer, taskLabel } })),

  startSoloTimer: () => {
    set((s) => ({ soloTimer: { ...s.soloTimer, running: true, hasStarted: true } }));
  },

  pauseSoloTimer: () => {
    set((s) => ({ soloTimer: { ...s.soloTimer, running: false } }));
  },

  resetSoloTimer: () => {
    const mins = get().soloTimer.plannedMinutes;
    set((s) => ({
      soloTimer: { ...s.soloTimer, remainingSeconds: mins * 60, running: false, hasStarted: false },
    }));
  },

  tickSoloTimer: () => {
    const st = get().soloTimer;
    if (!st.running) return;
    if (st.remainingSeconds <= 1) {
      get().finishSoloTimerDemo();
      return;
    }
    set({ soloTimer: { ...st, remainingSeconds: st.remainingSeconds - 1 } });
  },

  finishSoloTimerDemo: () => {
    const st = get().soloTimer;
    const mins = st.plannedMinutes;
    const record: FocusSessionRecord = {
      id: `fs-${uid().slice(0, 6)}`,
      minutes: mins,
      label: st.taskLabel || 'Focus session',
      completedAt: 'Dec 29 · Now',
      dateKey: '2026-12-29',
    };
    set((s) => {
      const focusHistory = [record, ...s.focusHistory];
      const weeklyMinutes = s.weeklyMinutes.map((w, idx) =>
        idx === s.weeklyMinutes.length - 1 ? { ...w, minutes: w.minutes + mins } : w
      );
      const people = s.people.map((p) =>
        p.isSelf
          ? {
              ...p,
              weeklyMinutes: p.weeklyMinutes + mins,
              todayMinutes: p.todayMinutes + mins,
              monthMinutes: p.monthMinutes + mins,
            }
          : p
      );
      persist({ ...s, focusHistory, weeklyMinutes, people });
      return {
        focusHistory,
        weeklyMinutes,
        people,
        soloTimer: { ...st, remainingSeconds: mins * 60, running: false, hasStarted: false },
        activeModal: 'win',
        modalPayload: {
          title: 'Focus session complete!',
          subtitle: `You finished ${mins} minutes on "${record.label}". Added to your 7-day total and ranking.`,
          minutes: mins,
          canShare: true,
        } satisfies WinModalPayload,
      };
    });
  },

  // Group Focus Room
  enterGroupDemoRoom: (roomName = 'Study sprint', marathonHours = 2, roundMinutes = 25) => {
    if (get().soloTimer.running || get().soloTimer.hasStarted) {
      get().showToast('Reset or finish your solo session first.');
      return false;
    }
    set({
      groupRoom: {
        ...DEFAULT_GROUP_ROOM,
        activeRoomId: 'demo',
        roomName,
        marathonHours,
        roundMinutes,
        mySeconds: roundMinutes * 60,
        myRunning: false,
        myOnBreak: false,
        chatOpen: false,
      },
    });
    return true;
  },

  leaveGroupRoom: () => {
    set({ groupRoom: { ...DEFAULT_GROUP_ROOM, activeRoomId: null } });
  },

  toggleGroupMyTimer: () => {
    set((s) => ({
      groupRoom: { ...s.groupRoom, myRunning: !s.groupRoom.myRunning, myOnBreak: false },
    }));
  },

  startGroupBreak: () => {
    set((s) => ({
      groupRoom: { ...s.groupRoom, myOnBreak: true, myRunning: true, mySeconds: 5 * 60 },
    }));
  },

  stopGroupRound: () => {
    set((s) => ({
      groupRoom: {
        ...s.groupRoom,
        myOnBreak: false,
        myRunning: false,
        mySeconds: s.groupRoom.roundMinutes * 60,
      },
    }));
  },

  toggleGroupChat: () => {
    set((s) => ({ groupRoom: { ...s.groupRoom, chatOpen: !s.groupRoom.chatOpen } }));
  },

  sendGroupMessage: (text) => {
    const me = get().getMe();
    set((s) => ({
      groupRoom: {
        ...s.groupRoom,
        messages: [
          ...s.groupRoom.messages,
          { id: `gm-${uid().slice(0, 6)}`, authorId: me.id, text: text.trim(), minutesAgo: 0 },
        ],
      },
    }));
  },

  tickGroupRoom: () => {
    const gr = get().groupRoom;
    if (!gr.activeRoomId || !gr.myRunning) return;
    if (gr.mySeconds <= 1) {
      set({
        groupRoom: {
          ...gr,
          myRunning: false,
          myOnBreak: false,
          mySeconds: gr.roundMinutes * 60,
        },
      });
      get().showToast(gr.myOnBreak ? 'Break finished — ready for the next round' : 'Focus round complete!');
      return;
    }
    set({ groupRoom: { ...gr, mySeconds: gr.mySeconds - 1 } });
  },

  // Mentor
  sendMentorPrompt: (prompt) => {
    const text = prompt.trim();
    const isPlusPrompt = /break down my goal|review my week/i.test(text);
    if (isPlusPrompt && !get().isPlus) {
      get().openModal('plusUpsell');
      return 'requires_plus';
    }

    const me = get().getMe();
    const weeklyTotal = get().weeklyMinutes.reduce((acc, w) => acc + w.minutes, 0);
    const hrs = Math.floor(weeklyTotal / 60);
    const mins = weeklyTotal % 60;
    const formattedTotal = `${hrs}h ${String(mins).padStart(2, '0')}m`;

    let reply = '';
    if (/plan my day/i.test(text)) {
      const openTasks = get().tasks.filter((t) => !t.done && t.date === '2026-12-29').slice(0, 3);
      reply = openTasks.length
        ? `Here’s a calm plan for today:\n1. Start with **${openTasks[0].title}** (${openTasks[0].time ?? '25 min focus'}).\n2. Protect a break before **${openTasks[1]?.title ?? 'your afternoon block'}**.\n3. Close the day with one habit check-in.`
        : 'You have an open calendar today. Pick one 25-minute task, complete a single habit, and call it a strong start.';
    } else if (/break down my goal/i.test(text)) {
      reply = `**3-step breakdown for "${me.goal}"** (Plus):\n1. **Foundation (Week 1):** Study 3 real onboarding flows and sketch one wireflow per day.\n2. **Practice (Week 2):** Rebuild one calm screen with consistent spacing and contrast.\n3. **Feedback (Week 3):** Share a draft Spark or review it with Tara for focused critique.`;
    } else if (/review my week/i.test(text)) {
      reply = `**Weekly review** (Plus):\n• Focus time logged: **${formattedTotal}** across the last 7 days.\n• Habits completed today: **${get().habits.filter((h) => h.doneToday).length}/${get().habits.length || 0}**.\n• Next week tip: Keep your strongest morning slot protected and batch quick admin tasks after 16:00.`;
    } else {
      reply = `Got it — for "${text}", try shrinking the first step to something you can finish in one 25-minute block today. Notes and journal entries stay separate from Mentor context.`;
    }

    const userMsg: MentorMessage = { id: `mm-u-${uid().slice(0, 6)}`, role: 'user', text, timestamp: 'Just now' };
    const botMsg: MentorMessage = { id: `mm-a-${uid().slice(0, 6)}`, role: 'assistant', text: reply, timestamp: 'Just now' };

    set((s) => {
      const mentorMessages = [...s.mentorMessages, userMsg, botMsg];
      persist({ ...s, mentorMessages });
      return { mentorMessages };
    });
    return 'ok';
  },

  resetMentorChat: () => {
    const me = get().getMe();
    set((s) => {
      const mentorMessages: MentorMessage[] = [
        {
          id: `mm-reset-${uid().slice(0, 6)}`,
          role: 'assistant',
          text: `Fresh thread ready, ${me.name.split(' ')[0]}. What would you like to focus on?`,
          timestamp: 'Just now',
        },
      ];
      persist({ ...s, mentorMessages });
      return { mentorMessages };
    });
  },

  getMe: () => get().people.find((p) => p.isSelf) ?? SEED_PEOPLE[0],
}));
