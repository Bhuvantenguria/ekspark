export type DemoMode = 'full' | 'new';
export type ThemeMode = 'dark' | 'light';
export type SparkBadge = 'No badge' | 'Small win' | 'Back at it' | 'Question' | 'Read 10 pages' | '50 min focus' | '25 min focus' | 'Morning run' | 'Writing' | 'Weekly review' | 'Rest day';
export type SparkAudience = 'Public' | 'Friends' | 'Only me';
export type PlanType = 'Habit' | 'Challenge' | 'Reading goal' | 'Routine' | 'Bucket list' | 'Project';
export type PlanVisibility = 'Private' | 'Public' | 'Unlisted';

export interface Person {
  id: string;
  name: string;
  handle: string;
  avatarIndex: number; // 0..8 into /images/people.jpg 3x3 sprite
  bio: string;
  goal: string;
  isFriend: boolean;
  isSelf?: boolean;
  requestSent?: boolean;
  weeklyMinutes: number;
  todayMinutes: number;
  monthMinutes: number;
}

export interface SparkReply {
  id: string;
  authorId: string;
  text: string;
  minutesAgo: number;
}

export interface SparkPost {
  id: string;
  authorId: string;
  text: string;
  badge?: SparkBadge;
  audience: SparkAudience;
  minutesAgo: number;
  likes: number;
  liked: boolean;
  saved: boolean;
  replies: SparkReply[];
}

export interface TaskItem {
  id: string;
  title: string;
  type: 'Task' | 'Event';
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  done: boolean;
}

export interface HabitItem {
  id: string;
  title: string;
  daysLogged: number;
  targetDays: number;
  streak: number;
  doneToday: boolean;
  schedule: number[]; // 1..7 Mon..Sun
  history: Record<string, boolean>; // YYYY-MM-DD -> completed
}

export interface TogetherMember {
  personId: string;
  completedDays: number;
  streak: number;
  doneToday: boolean;
  history: Record<string, boolean>;
}

export interface TogetherChatMessage {
  id: string;
  authorId: string;
  text: string;
  minutesAgo: number;
  spoilerPage?: number; // hidden until user bookmark >= spoilerPage
}

export interface TogetherPlan {
  id: string;
  type: PlanType;
  name: string;
  description: string;
  visibility: PlanVisibility;
  day: number;
  totalDays: number;
  status: 'active' | 'finished';
  items: string[];
  dailyCheckedItems: string[];
  members: TogetherMember[];
  chat: TogetherChatMessage[];
  bookmarkPage?: number;
  totalPages?: number;
  isSample?: boolean;
  pendingRequestFromSam?: boolean;
  creatorId: string;
}

export interface OngoingChallenge {
  id: string;
  name: string;
  type: PlanType;
  visibility: 'Public' | 'Private';
  memberCount: number;
  maxMembers: number;
  summary: string;
  day: number;
  totalDays: number;
  sample?: boolean;
  requested?: boolean;
}

export interface NoteItem {
  id: string;
  title: string;
  body: string;
  date: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  date: string;
  mood: 'Calm' | 'Happy' | 'Tired' | 'Anxious' | 'Excited' | 'Hopeful';
  template?: string;
  answers: [string, string, string];
}

export interface JournalTemplate {
  id: string;
  title: string;
  description: string;
  prompts: [string, string, string];
  custom?: boolean;
}

export interface FocusSessionRecord {
  id: string;
  minutes: number;
  label: string;
  completedAt: string; // e.g. "Dec 29 · 09:40"
  dateKey: string;
}

export interface DirectMessage {
  id: string;
  fromId: string;
  text: string;
  minutesAgo: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  minutesAgo: number;
  read: boolean;
  href: string;
}

export interface MentorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface PrizeDrop {
  id: string;
  dropCode: string;
  challenge: string;
  title: string;
  subtitle: string;
  bg: string;
  unlocked: boolean;
  rule: string;
}

// ── People (Maya + 5 Friends + 3 Discover) ───────────────────────────────────
export const SEED_PEOPLE: Person[] = [
  {
    id: 'maya',
    name: 'Maya Kapoor',
    handle: 'mayak',
    avatarIndex: 0,
    bio: 'Learning product design one focused block at a time.',
    goal: 'Learn product design',
    isFriend: false,
    isSelf: true,
    weeklyMinutes: 420, // 7h 00m
    todayMinutes: 50,
    monthMinutes: 1680,
  },
  {
    id: 'aditi',
    name: 'Aditi Rao',
    handle: 'aditi',
    avatarIndex: 1,
    bio: 'Morning runner, reader, and quiet accountability partner.',
    goal: 'Run 100 km this season',
    isFriend: true,
    weeklyMinutes: 642, // 10h 42m
    todayMinutes: 75,
    monthMinutes: 2410,
  },
  {
    id: 'rohan',
    name: 'Rohan Shah',
    handle: 'rohan',
    avatarIndex: 2,
    bio: 'Building calm software in 50-minute sprints.',
    goal: 'Ship side project v1',
    isFriend: true,
    weeklyMinutes: 755, // 12h 35m
    todayMinutes: 100,
    monthMinutes: 2890,
  },
  {
    id: 'arjun',
    name: 'Arjun Mehta',
    handle: 'arjun',
    avatarIndex: 3,
    bio: 'Sketching daily and keeping streaks simple.',
    goal: 'Consistent morning routine',
    isFriend: true,
    weeklyMinutes: 569, // 9h 29m
    todayMinutes: 50,
    monthMinutes: 2040,
  },
  {
    id: 'kiara',
    name: 'Kiara Jain',
    handle: 'kiara',
    avatarIndex: 4,
    bio: 'Writing essays and showing up even on tired days.',
    goal: 'Publish 12 essays',
    isFriend: true,
    weeklyMinutes: 498, // 8h 18m
    todayMinutes: 25,
    monthMinutes: 1850,
  },
  {
    id: 'tara',
    name: 'Tara Sen',
    handle: 'tara',
    avatarIndex: 5,
    bio: 'Product designer hosting weekly portfolio reviews.',
    goal: 'Lead design critiques',
    isFriend: true,
    weeklyMinutes: 382, // 6h 22m
    todayMinutes: 40,
    monthMinutes: 1520,
  },
  {
    id: 'dev',
    name: 'Dev Patel',
    handle: 'dev',
    avatarIndex: 6,
    bio: 'Deep work mornings, bike rides at sunset.',
    goal: 'Master system design',
    isFriend: false,
    weeklyMinutes: 340, // 5h 40m
    todayMinutes: 25,
    monthMinutes: 1340,
  },
  {
    id: 'aman',
    name: 'Aman Das',
    handle: 'aman',
    avatarIndex: 7,
    bio: 'Curious about habit psychology and better sleep.',
    goal: 'Sleep before 11 PM',
    isFriend: false,
    weeklyMinutes: 295, // 4h 55m
    todayMinutes: 25,
    monthMinutes: 1120,
  },
  {
    id: 'neha',
    name: 'Neha Roy',
    handle: 'neha',
    avatarIndex: 8,
    bio: 'Tracking small daily wins and creative writing.',
    goal: 'Finish first draft',
    isFriend: false,
    weeklyMinutes: 255, // 4h 15m
    todayMinutes: 50,
    monthMinutes: 980,
  },
];

export const SAM_PERSON: Person = {
  id: 'sam',
  name: 'Sam Nair',
  handle: 'samn',
  avatarIndex: 6,
  bio: 'Just getting started with EkSpark.',
  goal: 'Build one steady daily habit',
  isFriend: false,
  isSelf: true,
  weeklyMinutes: 0,
  todayMinutes: 0,
  monthMinutes: 0,
};

// ── 13 Seeded Sparks ─────────────────────────────────────────────────────────
export const SEED_SPARKS: SparkPost[] = [
  {
    id: '1',
    authorId: 'neha',
    text: 'Finished a clean 50-minute block before checking any messages. Turned the phone face down in another room and finally cracked the opening chapter.',
    badge: '50 min focus',
    audience: 'Public',
    minutesAgo: 7,
    likes: 38,
    liked: false,
    saved: false,
    replies: [
      { id: 'r1', authorId: 'aditi', text: 'Putting the phone in another room makes such a huge difference!', minutesAgo: 5 },
      { id: 'r2', authorId: 'rohan', text: 'Solid start to the day. Keep that momentum going.', minutesAgo: 3 },
    ],
  },
  {
    id: '2',
    authorId: 'aditi',
    text: 'Early 25-minute morning run done even though the mist felt cozy enough to skip. Energy is completely different now.',
    badge: 'Morning run',
    audience: 'Friends',
    minutesAgo: 13,
    likes: 24,
    liked: true,
    saved: false,
    replies: [
      { id: 'r3', authorId: 'maya', text: 'Love this! Heading out for my evening walk after design practice.', minutesAgo: 10 },
      { id: 'r4', authorId: 'arjun', text: 'Showing up on misty mornings counts double.', minutesAgo: 8 },
    ],
  },
  {
    id: '3',
    authorId: 'maya',
    text: 'Wrapped a focused 25-minute wireframing session on the onboarding flow. Keeping each screen down to one clear decision feels calmer already.',
    badge: '25 min focus',
    audience: 'Friends',
    minutesAgo: 120,
    likes: 12,
    liked: false,
    saved: false,
    replies: [
      { id: 'r5', authorId: 'kiara', text: 'One clear decision per screen is the best rule. Excited to see it!', minutesAgo: 94 },
    ],
  },
  {
    id: '4',
    authorId: 'aman',
    text: 'How do you restart a habit after missing three days in a row without trying to overcompensate on day four?',
    badge: 'Question',
    audience: 'Public',
    minutesAgo: 26,
    likes: 19,
    liked: false,
    saved: false,
    replies: [
      { id: 'r6', authorId: 'tara', text: 'Cut the habit in half for one day just to restore the rhythm.', minutesAgo: 19 },
    ],
  },
  {
    id: '5',
    authorId: 'rohan',
    text: 'Closed two tough API bugs in one uninterrupted sprint. No tabs open besides the editor and notes.',
    badge: '50 min focus',
    audience: 'Friends',
    minutesAgo: 46,
    likes: 17,
    liked: false,
    saved: false,
    replies: [
      { id: 'r7', authorId: 'arjun', text: 'Single-tab focus is underrated.', minutesAgo: 31 },
    ],
  },
  {
    id: '6',
    authorId: 'dev',
    text: 'Small win: wrote down tomorrow’s top 3 tasks before shutting my laptop. Makes mornings effortless.',
    badge: 'Small win',
    audience: 'Public',
    minutesAgo: 60,
    likes: 15,
    liked: false,
    saved: false,
    replies: [],
  },
  {
    id: '7',
    authorId: 'kiara',
    text: 'Missed yesterday, didn’t spiral, and came back for a 20-minute draft tonight. Consistency is mostly forgiving yourself quickly.',
    badge: 'Back at it',
    audience: 'Friends',
    minutesAgo: 125,
    likes: 32,
    liked: true,
    saved: false,
    replies: [],
  },
  {
    id: '8',
    authorId: 'tara',
    text: 'What small visual detail makes a productivity app feel calm instead of loud? Collecting ideas for our next critique.',
    badge: 'Question',
    audience: 'Friends',
    minutesAgo: 300,
    likes: 8,
    liked: false,
    saved: false,
    replies: [],
  },
  {
    id: '9',
    authorId: 'arjun',
    text: 'Kept my morning stretch streak alive through a busy travel week. Five minutes on the hotel rug still counts.',
    badge: 'Small win',
    audience: 'Friends',
    minutesAgo: 540,
    likes: 11,
    liked: false,
    saved: false,
    replies: [],
  },
  {
    id: '10',
    authorId: 'aditi',
    text: 'Taking a planned rest day today. Light walk, good tea, zero guilt.',
    badge: 'Rest day',
    audience: 'Friends',
    minutesAgo: 780,
    likes: 14,
    liked: false,
    saved: false,
    replies: [],
  },
  {
    id: '11',
    authorId: 'kiara',
    text: 'Outlined the entire third essay using bullet points before writing a single polished sentence.',
    badge: 'Writing',
    audience: 'Friends',
    minutesAgo: 1020,
    likes: 17,
    liked: false,
    saved: false,
    replies: [],
  },
  {
    id: '12',
    authorId: 'rohan',
    text: 'Quick 25-minute tidy-up session clearing old bookmarks and inbox noise.',
    badge: '25 min focus',
    audience: 'Friends',
    minutesAgo: 1260,
    likes: 20,
    liked: false,
    saved: false,
    replies: [],
  },
  {
    id: '13',
    authorId: 'tara',
    text: 'Sunday weekly review complete: cut two low-impact meetings and protected Tuesday mornings for deep design work.',
    badge: 'Weekly review',
    audience: 'Public',
    minutesAgo: 1440,
    likes: 23,
    liked: false,
    saved: false,
    replies: [],
  },
];

// ── Seeded Tasks / Calendar (12 items Dec 23 – Jan 6) ────────────────────────
export const SEED_TASKS: TaskItem[] = [
  { id: 't1', title: 'Sketch the onboarding flow', type: 'Task', date: '2026-12-29', time: '09:00', done: false },
  { id: 't2', title: 'Portfolio review with Tara', type: 'Event', date: '2026-12-29', time: '14:30', done: false },
  { id: 't3', title: 'Pick a new running route', type: 'Task', date: '2026-12-29', time: '18:00', done: false },
  { id: 't4', title: 'Draft typography scale notes', type: 'Task', date: '2026-12-30', time: '10:30', done: false },
  { id: 't5', title: 'Design system coffee chat', type: 'Event', date: '2026-12-30', time: '16:00', done: false },
  { id: 't6', title: 'Audit mobile tap targets', type: 'Task', date: '2026-12-31', time: '11:00', done: false },
  { id: 't7', title: 'New Year planning reflection', type: 'Event', date: '2027-01-01', time: '10:00', done: false },
  { id: 't8', title: 'Export case study wireframes', type: 'Task', date: '2027-01-02', time: '15:00', done: false },
  { id: 't9', title: 'Group study sprint check-in', type: 'Event', date: '2027-01-04', time: '09:30', done: false },
  { id: 't10', title: 'Write accessibility checklist', type: 'Task', date: '2027-01-06', time: '14:00', done: false },
  { id: 't11', title: 'Set up Figma component tokens', type: 'Task', date: '2026-12-26', time: '11:00', done: true },
  { id: 't12', title: 'Collect UI inspiration references', type: 'Task', date: '2026-12-23', time: '17:00', done: true },
];

function buildHabitHistory(pattern: 'high' | 'medium' | 'steady'): Record<string, boolean> {
  const history: Record<string, boolean> = {};
  const today = new Date(2026, 11, 29);
  for (let i = 0; i < 84; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (i === 0) {
      history[key] = pattern === 'high';
    } else if (i <= 6) {
      history[key] = pattern !== 'medium' || i % 2 === 1;
    } else if (pattern === 'high') {
      history[key] = (i * 7 + 3) % 11 !== 0;
    } else if (pattern === 'steady') {
      history[key] = (i * 5 + 1) % 4 !== 0;
    } else {
      history[key] = (i * 3 + 2) % 5 !== 0;
    }
  }
  return history;
}

export const SEED_HABITS: HabitItem[] = [
  {
    id: 'h1',
    title: 'Read 10 pages',
    daysLogged: 61,
    targetDays: 84,
    streak: 7,
    doneToday: true,
    schedule: [1, 2, 3, 4, 5, 6, 7],
    history: buildHabitHistory('high'),
  },
  {
    id: 'h2',
    title: 'Practice UI design',
    daysLogged: 48,
    targetDays: 49,
    streak: 5,
    doneToday: false,
    schedule: [1, 2, 3, 4, 5],
    history: buildHabitHistory('steady'),
  },
  {
    id: 'h3',
    title: 'Evening walk',
    daysLogged: 36,
    targetDays: 84,
    streak: 3,
    doneToday: false,
    schedule: [1, 2, 3, 4, 5, 6, 7],
    history: buildHabitHistory('medium'),
  },
];

function buildMemberHistory(doneDays: number, doneToday: boolean): Record<string, boolean> {
  const history: Record<string, boolean> = {};
  for (let d = 1; d <= 30; d++) {
    if (d === 9) history[`day-${d}`] = doneToday;
    else if (d < 9) history[`day-${d}`] = d <= doneDays;
    else history[`day-${d}`] = false;
  }
  return history;
}

export const SEED_TOGETHER_PLANS: TogetherPlan[] = [
  {
    id: 'walk',
    type: 'Habit',
    name: 'Morning walk',
    description: 'Walk for 20 minutes outside at your own pace and check in once a day.',
    visibility: 'Private',
    day: 9,
    totalDays: 30,
    status: 'active',
    items: ['Walk for 20 minutes'],
    dailyCheckedItems: [],
    creatorId: 'maya',
    members: [
      { personId: 'maya', completedDays: 8, streak: 8, doneToday: false, history: buildMemberHistory(8, false) },
      { personId: 'aditi', completedDays: 9, streak: 9, doneToday: true, history: buildMemberHistory(9, true) },
      { personId: 'rohan', completedDays: 9, streak: 9, doneToday: true, history: buildMemberHistory(9, true) },
      { personId: 'kiara', completedDays: 9, streak: 9, doneToday: true, history: buildMemberHistory(9, true) },
      { personId: 'arjun', completedDays: 8, streak: 4, doneToday: false, history: buildMemberHistory(8, false) },
    ],
    chat: [
      { id: 'c1', authorId: 'aditi', text: 'Breezy 25-minute loop done before 7:30. Feels great!', minutesAgo: 22 },
      { id: 'c2', authorId: 'rohan', text: 'Caught the sunrise along the park trail. Who else is heading out?', minutesAgo: 15 },
    ],
  },
  {
    id: 'book',
    type: 'Reading goal',
    name: 'The Little Prince',
    description: 'Read together without spoilers. Notes past page 60 unlock automatically.',
    visibility: 'Private',
    day: 9,
    totalDays: 30,
    status: 'active',
    items: ['Read 1 chapter'],
    dailyCheckedItems: [],
    bookmarkPage: 38,
    totalPages: 96,
    creatorId: 'rohan',
    members: [
      { personId: 'maya', completedDays: 6, streak: 3, doneToday: false, history: buildMemberHistory(6, false) },
      { personId: 'rohan', completedDays: 8, streak: 5, doneToday: true, history: buildMemberHistory(8, true) },
      { personId: 'kiara', completedDays: 7, streak: 4, doneToday: false, history: buildMemberHistory(7, false) },
    ],
    chat: [
      { id: 'b1', authorId: 'kiara', text: 'The asteroid drawings made me smile right away.', minutesAgo: 65 },
      {
        id: 'b2',
        authorId: 'rohan',
        text: 'The conversation with the fox changed how I read the beginning.',
        minutesAgo: 28,
        spoilerPage: 60,
      },
    ],
  },
  {
    id: 'reset',
    type: 'Routine',
    name: '30-day reset',
    description: 'Six small daily anchors to steady your energy and focus.',
    visibility: 'Private',
    day: 9,
    totalDays: 30,
    status: 'active',
    items: ['Morning walk', 'Read 10 pages', 'Practice UI design', 'Stretch', 'Plan tomorrow', 'Write a reflection'],
    dailyCheckedItems: ['Morning walk', 'Read 10 pages'],
    creatorId: 'maya',
    members: [
      { personId: 'maya', completedDays: 8, streak: 6, doneToday: false, history: buildMemberHistory(8, false) },
      { personId: 'aditi', completedDays: 9, streak: 9, doneToday: true, history: buildMemberHistory(9, true) },
      { personId: 'tara', completedDays: 7, streak: 3, doneToday: false, history: buildMemberHistory(7, false) },
    ],
    chat: [
      { id: 'rs1', authorId: 'tara', text: 'Even checking off 4 of 6 feels like a win on busy days.', minutesAgo: 180 },
    ],
  },
];

export const TOGETHER_TEMPLATES: Array<{
  type: PlanType;
  name: string;
  items: string[];
  description: string;
}> = [
  { type: 'Habit', name: 'Morning walk', items: ['Walk for 20 minutes'], description: 'Build a daily walk habit with friends.' },
  { type: 'Challenge', name: 'Phone-free mornings', items: ['No social apps first 45 min'], description: 'Protect your first hour from scrolling.' },
  { type: 'Reading goal', name: 'The Little Prince', items: ['Read 10 pages'], description: 'Spoiler-safe shared reading tracker.' },
  { type: 'Routine', name: '30-day reset', items: ['Morning walk', 'Read 10 pages', 'Stretch', 'Plan tomorrow'], description: 'Gentle daily anchors to rebuild momentum.' },
  { type: 'Bucket list', name: 'Weekend escapes', items: ['Jaipur', 'Agra', 'Rishikesh'], description: 'Collect shared trips and places to visit.' },
  { type: 'Project', name: 'Build a portfolio', items: ['Pick 3 projects', 'Write case study', 'Publish site'], description: 'Move a creative project across the line.' },
];

export const SEED_ONGOING: OngoingChallenge[] = [
  {
    id: 'demoWalk',
    name: 'Morning walk club',
    type: 'Habit',
    visibility: 'Public',
    memberCount: 4,
    maxMembers: 10,
    summary: '20 minutes a day · Join directly to test shared check-ins.',
    day: 9,
    totalDays: 30,
    sample: true,
  },
  {
    id: 'noScroll',
    name: 'Phone-free mornings',
    type: 'Challenge',
    visibility: 'Private',
    memberCount: 6,
    maxMembers: 8,
    summary: 'First 45 minutes offline · Creator approval required.',
    day: 5,
    totalDays: 21,
  },
  {
    id: 'deepSprint',
    name: 'Deep work mornings',
    type: 'Project',
    visibility: 'Public',
    memberCount: 7,
    maxMembers: 12,
    summary: 'One 50-minute session before noon, five days a week.',
    day: 12,
    totalDays: 30,
  },
];

export const SEED_PRIZES: PrizeDrop[] = [
  { id: 'p1', dropCode: 'DROP 01', challenge: 'Smoke-free', title: 'Chocolate cig', subtitle: 'Sweet replacement, zero smoke.', bg: '#ffe6a9', unlocked: false, rule: 'Complete 7 smoke-free check-ins' },
  { id: 'p2', dropCode: 'DROP 02', challenge: 'No fast food', title: 'Double burger', subtitle: 'Framed forever as a memory.', bg: '#a4eed5', unlocked: false, rule: 'Hit 14 clean meal check-ins' },
  { id: 'p3', dropCode: 'DROP 03', challenge: 'Early mornings', title: 'The relapse pillow', subtitle: 'Strictly decorative before 7 AM.', bg: '#d0bfff', unlocked: false, rule: 'Wake up early 5 days in a row' },
  { id: 'p4', dropCode: 'DROP 04', challenge: 'No texting your ex', title: 'Unsent letter', subtitle: 'Sealed with dignity and glitter.', bg: '#ffc0a7', unlocked: false, rule: 'Keep a 10-day streak intact' },
  { id: 'p5', dropCode: 'DROP 05', challenge: 'No added sugar', title: 'Chocolate bar', subtitle: 'Zero calories in pixel form.', bg: '#ffdc65', unlocked: false, rule: 'Finish 21 sugar-free days' },
  { id: 'p6', dropCode: 'DROP 06', challenge: 'No caffeine', title: 'Decaf betrayal', subtitle: 'Still tastes like willpower.', bg: '#b2ddff', unlocked: false, rule: 'Survive 7 mornings caffeine-free' },
  { id: 'p7', dropCode: 'DROP 07', challenge: '10,000 steps', title: 'Getaway cab', subtitle: 'You earned the scenic shortcut.', bg: '#ffc5d7', unlocked: false, rule: 'Log 30 daily walk check-ins' },
];

export const SEED_JOURNAL_TEMPLATES: JournalTemplate[] = [
  { id: 'jt1', title: 'Morning clarity', description: 'Set one grounded focus before the noise starts.', prompts: ['What matters most today?', 'What might distract me?', 'One small way to make today easier:'] },
  { id: 'jt2', title: 'Evening reflection', description: 'Close the loop and let the rest wait until tomorrow.', prompts: ['What went well today?', 'What felt heavy or unfinished?', 'Tomorrow starts smoothly if I:'] },
  { id: 'jt3', title: 'Clear your mind', description: 'Put racing thoughts on paper without editing.', prompts: ['What is taking up mental space right now?', 'What is actually within my control?', 'One gentle next step:'] },
  { id: 'jt4', title: 'Gratitude', description: 'Notice three quiet things that steadied you.', prompts: ['A person I appreciate today:', 'A small moment that felt calm:', 'Something working well right now:'] },
  { id: 'jt5', title: 'Self-discovery', description: 'Spot patterns in your energy and curiosity.', prompts: ['When did I feel most engaged lately?', 'What drained me faster than expected?', 'What do I want more of next week?'] },
  { id: 'jt6', title: 'Learn from a setback', description: 'Turn a missed day into useful information.', prompts: ['What happened without blame?', 'What tripped me up before the miss?', 'How will I adjust tomorrow?'] },
  { id: 'jt7', title: 'Weekly review', description: 'Step back and pick next week’s focus.', prompts: ['Top win from this week:', 'What slipped and why?', 'One priority for next week:'] },
  { id: 'jt8', title: 'Make a decision', description: 'Weigh trade-offs cleanly on one page.', prompts: ['The decision in one sentence:', 'Best outcome vs. likely downside:', 'What I would advise a friend:'] },
  { id: 'jt9', title: 'Letter to my future self', description: 'Capture what you hope to remember in 90 days.', prompts: ['Where I am right now:', 'The habit I am building:', 'What I want to thank myself for:'] },
  { id: 'jt10', title: 'Emotional reset', description: 'Slow down when pressure spikes.', prompts: ['What emotion is loudest right now?', 'What does my body need first?', 'One kind sentence for myself:'] },
];

export const SEED_CHAT_THREADS: Record<string, DirectMessage[]> = {
  aditi: [
    { id: 'dm1', fromId: 'aditi', text: 'Morning! Still up for a 25-minute focus session?', minutesAgo: 35 },
    { id: 'dm2', fromId: 'maya', text: 'Yes! Starting right after I sketch the onboarding screen.', minutesAgo: 28 },
  ],
  rohan: [
    { id: 'dm3', fromId: 'rohan', text: 'Finished The Little Prince last night — wait till you reach page 60!', minutesAgo: 110 },
  ],
  arjun: [
    { id: 'dm4', fromId: 'arjun', text: 'Walked 20 minutes around the lake today. Count me in for tomorrow.', minutesAgo: 300 },
  ],
  kiara: [
    { id: 'dm5', fromId: 'kiara', text: 'Really liked your wireframe Spark. Super clean spacing.', minutesAgo: 520 },
  ],
  tara: [
    { id: 'dm6', fromId: 'tara', text: 'Portfolio review moved to 14:30 today — see you then!', minutesAgo: 700 },
  ],
};

export const SEED_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', title: 'Aditi Rao sent a message', body: 'Morning! Still up for a 25-minute focus session?', minutesAgo: 35, read: false, href: '/chat/aditi' },
  { id: 'n2', title: 'Kiara Jain replied to your Spark', body: 'One clear decision per screen is the best rule.', minutesAgo: 94, read: false, href: '/spark/3' },
  { id: 'n3', title: 'Weekend escapes invitation', body: 'Aditi Rao invited you to a Bucket list plan (3 places).', minutesAgo: 210, read: false, href: '/together/request' },
];

export const SEED_FOCUS_HISTORY: FocusSessionRecord[] = [
  { id: 'fs1', minutes: 50, label: 'Sketch the onboarding flow', completedAt: 'Dec 29 · 08:10', dateKey: '2026-12-29' },
  { id: 'fs2', minutes: 25, label: 'Practice UI design', completedAt: 'Dec 28 · 19:20', dateKey: '2026-12-28' },
  { id: 'fs3', minutes: 50, label: 'Component tokens audit', completedAt: 'Dec 27 · 10:05', dateKey: '2026-12-27' },
];

// W T F S S M T (total = 420m = 7h 00m for Maya)
export const SEED_WEEKLY_MINUTES = [
  { label: 'W', minutes: 50 },
  { label: 'T', minutes: 75 },
  { label: 'F', minutes: 60 },
  { label: 'S', minutes: 45 },
  { label: 'S', minutes: 80 },
  { label: 'M', minutes: 60 },
  { label: 'T', minutes: 50 },
];
