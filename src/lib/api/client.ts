import type {
  AdminReferralsQuery,
  AdminReportDTO,
  ApiFailure,
  CheckoutResponse,
  CommentDTO,
  ConversationDTO,
  CreateFocusSessionBody,
  CreateGoalBody,
  CreateHabitBody,
  CreateJournalBody,
  CreateReportBody,
  CreateSparkBody,
  CreateTaskBody,
  DirectMessageDTO,
  EntitlementResponse,
  FeedScope,
  FocusRankingRow,
  FocusSessionDTO,
  FocusVersionBody,
  FriendshipDTO,
  GoalDTO,
  HabitDTO,
  HealthLiveResponse,
  HealthReadyResponse,
  JournalDTO,
  LocalDate,
  MeResponse,
  MediaDownloadResponse,
  MediaUploadRequestBody,
  MediaUploadResponse,
  MentorMemoryDTO,
  MentorMemoryWriteBody,
  MentorMessageDTO,
  MentorThreadDTO,
  MentorUsageResponse,
  NoteDTO,
  NotificationDTO,
  OkResponse,
  Paginated,
  PaginationQuery,
  PatchGoalBody,
  PatchHabitBody,
  PatchJournalBody,
  PatchMeBody,
  PatchMePreferencesBody,
  PatchSparkBody,
  PatchTaskBody,
  PlanDTO,
  PostAuthBootstrapBody,
  PostReferralClickBody,
  PublicProfileResponse,
  ReferralFunnel,
  ReferralsMeResponse,
  ReportAction,
  SparkDTO,
  TaskDTO,
  TodayResponse,
  UUID,
} from './contracts';

export class EkSparkApiError extends Error {
  status: number;
  code: string;
  requestId?: string;

  constructor(status: number, failure: Partial<ApiFailure>) {
    super(failure.message ?? `Request failed (${status})`);
    this.name = 'EkSparkApiError';
    this.status = status;
    this.code = failure.code ?? `HTTP_${status}`;
    this.requestId = failure.requestId;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  query?: Record<string, string | number | undefined>;
  idempotencyKey?: string;
  publicRoute?: boolean;
}

const API_BASE =
  (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_API_URL) ||
  'http://127.0.0.1:3001/api/v1';

export const USE_MOCK_API =
  typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_USE_MOCK_API !== 'false' : true;

let accessTokenGetter: () => string | null = () => null;

export function configureAuthTokenProvider(getter: () => string | null) {
  accessTokenGetter = getter;
}

function buildUrl(path: string, query?: Record<string, string | number | undefined>): string {
  const base = API_BASE.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${base}${cleanPath}`);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null) {
        url.searchParams.set(k, String(v));
      }
    }
  }
  return url.toString();
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const method = options.method ?? 'GET';
  const headers: Record<string, string> = { Accept: 'application/json' };

  if (!options.publicRoute) {
    const token = accessTokenGetter();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  if (options.idempotencyKey) {
    headers['Idempotency-Key'] = options.idempotencyKey;
  }

  let body: string | undefined;
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }

  const res = await fetch(buildUrl(path, options.query), { method, headers, body });

  if (!res.ok) {
    let payload: Partial<ApiFailure> = {};
    try {
      payload = (await res.json()) as Partial<ApiFailure>;
    } catch {
      payload = { code: `HTTP_${res.status}`, message: res.statusText || 'Request failed' };
    }
    throw new EkSparkApiError(res.status, payload);
  }

  return (await res.json()) as T;
}

function encode(segment: string): string {
  return encodeURIComponent(segment);
}

/**
 * Typed REST v1 client covering all 95 documented EkSpark operations.
 */
export const eksparkApi = {
  // Health (2)
  healthLive: () => request<HealthLiveResponse>('/health/live', { publicRoute: true }),
  healthReady: () => request<HealthReadyResponse>('/health/ready', { publicRoute: true }),

  // Identity & Preferences (6)
  authBootstrap: (body?: PostAuthBootstrapBody) =>
    request<MeResponse>('/auth/bootstrap', { method: 'POST', body }),
  getMe: () => request<MeResponse>('/me'),
  patchMe: (body?: PatchMeBody) => request<MeResponse>('/me', { method: 'PATCH', body }),
  patchMePreferences: (body?: PatchMePreferencesBody) =>
    request<MeResponse>('/me/preferences', { method: 'PATCH', body }),
  getProfileByHandle: (handle: string) =>
    request<PublicProfileResponse>(`/profiles/${encode(handle.toLowerCase())}`),
  deleteMe: () => request<OkResponse>('/me', { method: 'DELETE' }),

  // Referrals (3)
  postReferralClick: (body: PostReferralClickBody) =>
    request<OkResponse>('/referrals/clicks', { method: 'POST', body, publicRoute: true }),
  getReferralsMe: () => request<ReferralsMeResponse>('/referrals/me'),
  getAdminReferrals: (query?: AdminReferralsQuery) =>
    request<ReferralFunnel>('/admin/referrals', { query: query as Record<string, string | undefined> }),

  // Today (1)
  getToday: (date?: LocalDate) => request<TodayResponse>('/today', { query: { date } }),

  // Goals (5)
  listGoals: (query?: PaginationQuery) =>
    request<Paginated<GoalDTO>>('/goals', { query: query as Record<string, string | number | undefined> }),
  createGoal: (body: CreateGoalBody, idempotencyKey?: string) =>
    request<GoalDTO>('/goals', { method: 'POST', body, idempotencyKey }),
  getGoal: (id: UUID) => request<GoalDTO>(`/goals/${encode(id)}`),
  patchGoal: (id: UUID, body: PatchGoalBody) =>
    request<GoalDTO>(`/goals/${encode(id)}`, { method: 'PATCH', body }),
  deleteGoal: (id: UUID) => request<OkResponse>(`/goals/${encode(id)}`, { method: 'DELETE' }),

  // Tasks (5)
  listTasks: (query?: PaginationQuery) =>
    request<Paginated<TaskDTO>>('/tasks', { query: query as Record<string, string | number | undefined> }),
  createTask: (body: CreateTaskBody, idempotencyKey?: string) =>
    request<TaskDTO>('/tasks', { method: 'POST', body, idempotencyKey }),
  getTask: (id: UUID) => request<TaskDTO>(`/tasks/${encode(id)}`),
  patchTask: (id: UUID, body: PatchTaskBody) =>
    request<TaskDTO>(`/tasks/${encode(id)}`, { method: 'PATCH', body }),
  deleteTask: (id: UUID) => request<OkResponse>(`/tasks/${encode(id)}`, { method: 'DELETE' }),

  // Habits (6)
  listHabits: (query?: PaginationQuery) =>
    request<Paginated<HabitDTO>>('/habits', { query: query as Record<string, string | number | undefined> }),
  createHabit: (body: CreateHabitBody, idempotencyKey?: string) =>
    request<HabitDTO>('/habits', { method: 'POST', body, idempotencyKey }),
  patchHabit: (id: UUID, body: PatchHabitBody) =>
    request<HabitDTO>(`/habits/${encode(id)}`, { method: 'PATCH', body }),
  checkInHabit: (id: UUID, date: LocalDate) =>
    request<OkResponse>(`/habits/${encode(id)}/checkins/${encode(date)}`, { method: 'PUT' }),
  undoHabitCheckIn: (id: UUID, date: LocalDate) =>
    request<OkResponse>(`/habits/${encode(id)}/checkins/${encode(date)}`, { method: 'DELETE' }),
  archiveHabit: (id: UUID) => request<OkResponse>(`/habits/${encode(id)}`, { method: 'DELETE' }),

  // Notes & Journal (8)
  listNotes: (query?: PaginationQuery) =>
    request<Paginated<NoteDTO>>('/notes', { query: query as Record<string, string | number | undefined> }),
  createNote: (body: { body: string }, idempotencyKey?: string) =>
    request<NoteDTO>('/notes', { method: 'POST', body, idempotencyKey }),
  patchNote: (id: UUID, body: { body?: string }) =>
    request<NoteDTO>(`/notes/${encode(id)}`, { method: 'PATCH', body }),
  deleteNote: (id: UUID) => request<OkResponse>(`/notes/${encode(id)}`, { method: 'DELETE' }),
  listJournal: (query?: PaginationQuery) =>
    request<Paginated<JournalDTO>>('/journal', { query: query as Record<string, string | number | undefined> }),
  createJournal: (body: CreateJournalBody, idempotencyKey?: string) =>
    request<JournalDTO>('/journal', { method: 'POST', body, idempotencyKey }),
  patchJournal: (id: UUID, body: PatchJournalBody) =>
    request<JournalDTO>(`/journal/${encode(id)}`, { method: 'PATCH', body }),
  deleteJournal: (id: UUID) => request<OkResponse>(`/journal/${encode(id)}`, { method: 'DELETE' }),

  // Focus & Rankings (8)
  startFocusSession: (body: CreateFocusSessionBody, idempotencyKey?: string) =>
    request<FocusSessionDTO>('/focus/sessions', { method: 'POST', body, idempotencyKey }),
  getActiveFocusSession: () => request<FocusSessionDTO | null>('/focus/sessions/active'),
  pauseFocusSession: (id: UUID, body: FocusVersionBody, idempotencyKey?: string) =>
    request<FocusSessionDTO>(`/focus/sessions/${encode(id)}/pause`, { method: 'POST', body, idempotencyKey }),
  resumeFocusSession: (id: UUID, body: FocusVersionBody, idempotencyKey?: string) =>
    request<FocusSessionDTO>(`/focus/sessions/${encode(id)}/resume`, { method: 'POST', body, idempotencyKey }),
  completeFocusSession: (id: UUID, body: FocusVersionBody, idempotencyKey?: string) =>
    request<FocusSessionDTO>(`/focus/sessions/${encode(id)}/complete`, { method: 'POST', body, idempotencyKey }),
  cancelFocusSession: (id: UUID, body: FocusVersionBody, idempotencyKey?: string) =>
    request<FocusSessionDTO>(`/focus/sessions/${encode(id)}/cancel`, { method: 'POST', body, idempotencyKey }),
  getFocusHistory: (query?: PaginationQuery) =>
    request<Paginated<FocusSessionDTO>>('/focus/history', { query: query as Record<string, string | number | undefined> }),
  getFocusRankings: () => request<FocusRankingRow[]>('/focus/rankings'),

  // Friends & Blocks (8)
  listFriends: (query?: PaginationQuery) =>
    request<Paginated<FriendshipDTO>>('/friends', { query: query as Record<string, string | number | undefined> }),
  listFriendRequests: (query?: PaginationQuery) =>
    request<Paginated<FriendshipDTO>>('/friends/requests', { query: query as Record<string, string | number | undefined> }),
  sendFriendRequest: (userId: UUID) =>
    request<FriendshipDTO>('/friends/requests', { method: 'POST', body: { userId } }),
  acceptFriendRequest: (id: UUID) =>
    request<OkResponse>(`/friends/requests/${encode(id)}/accept`, { method: 'POST' }),
  declineFriendRequest: (id: UUID) =>
    request<OkResponse>(`/friends/requests/${encode(id)}/decline`, { method: 'POST' }),
  removeFriendOrRequest: (id: UUID) => request<OkResponse>(`/friends/${encode(id)}`, { method: 'DELETE' }),
  blockUser: (userId: UUID) => request<OkResponse>(`/blocks/${encode(userId)}`, { method: 'PUT' }),
  unblockUser: (userId: UUID) => request<OkResponse>(`/blocks/${encode(userId)}`, { method: 'DELETE' }),

  // Space & Sparks (14)
  getFeed: (query?: PaginationQuery & { scope?: FeedScope }) =>
    request<Paginated<SparkDTO>>('/feed', { query: query as Record<string, string | number | undefined> }),
  listSparks: (query?: PaginationQuery & { scope?: FeedScope }) =>
    request<Paginated<SparkDTO>>('/sparks', { query: query as Record<string, string | number | undefined> }),
  createSpark: (body: CreateSparkBody, idempotencyKey?: string) =>
    request<SparkDTO>('/sparks', { method: 'POST', body, idempotencyKey }),
  listSaved: (query?: PaginationQuery & { scope?: FeedScope }) =>
    request<Paginated<SparkDTO>>('/saved', { query: query as Record<string, string | number | undefined> }),
  getSpark: (id: UUID) => request<SparkDTO>(`/sparks/${encode(id)}`),
  patchSpark: (id: UUID, body?: PatchSparkBody) =>
    request<SparkDTO>(`/sparks/${encode(id)}`, { method: 'PATCH', body }),
  deleteSpark: (id: UUID) => request<OkResponse>(`/sparks/${encode(id)}`, { method: 'DELETE' }),
  listSparkComments: (id: UUID, query?: PaginationQuery) =>
    request<Paginated<CommentDTO>>(`/sparks/${encode(id)}/comments`, {
      query: query as Record<string, string | number | undefined>,
    }),
  createSparkComment: (id: UUID, body: { body: string }, idempotencyKey?: string) =>
    request<CommentDTO>(`/sparks/${encode(id)}/comments`, { method: 'POST', body, idempotencyKey }),
  deleteComment: (id: UUID) => request<OkResponse>(`/comments/${encode(id)}`, { method: 'DELETE' }),
  chargeSpark: (id: UUID) => request<OkResponse>(`/sparks/${encode(id)}/charge`, { method: 'PUT' }),
  unchargeSpark: (id: UUID) => request<OkResponse>(`/sparks/${encode(id)}/charge`, { method: 'DELETE' }),
  bookmarkSpark: (id: UUID) => request<OkResponse>(`/sparks/${encode(id)}/bookmark`, { method: 'PUT' }),
  unbookmarkSpark: (id: UUID) => request<OkResponse>(`/sparks/${encode(id)}/bookmark`, { method: 'DELETE' }),

  // Messages & Notifications (8)
  listConversations: (query?: PaginationQuery) =>
    request<Paginated<ConversationDTO>>('/conversations', {
      query: query as Record<string, string | number | undefined>,
    }),
  openConversation: (userId: UUID) =>
    request<ConversationDTO>('/conversations', { method: 'POST', body: { userId } }),
  listMessages: (conversationId: UUID, query?: PaginationQuery) =>
    request<Paginated<DirectMessageDTO>>(`/conversations/${encode(conversationId)}/messages`, {
      query: query as Record<string, string | number | undefined>,
    }),
  sendMessage: (conversationId: UUID, body: { body: string; client_message_id: UUID }) =>
    request<DirectMessageDTO>(`/conversations/${encode(conversationId)}/messages`, {
      method: 'POST',
      body,
    }),
  listNotifications: (query?: PaginationQuery) =>
    request<Paginated<NotificationDTO>>('/notifications', {
      query: query as Record<string, string | number | undefined>,
    }),
  markNotificationRead: (id: UUID) =>
    request<NotificationDTO>(`/notifications/${encode(id)}`, { method: 'PATCH' }),
  registerDevice: (token: string) =>
    request<OkResponse>('/devices', { method: 'POST', body: { token } }),
  unregisterDevice: (token: string) =>
    request<OkResponse>('/devices', { method: 'DELETE', body: { token } }),

  // Media (3)
  createMediaUpload: (body: MediaUploadRequestBody) =>
    request<MediaUploadResponse>('/media/uploads', { method: 'POST', body }),
  completeMediaUpload: (id: UUID) =>
    request<OkResponse>(`/media/${encode(id)}/complete`, { method: 'POST' }),
  getMediaDownloadUrl: (id: UUID) =>
    request<MediaDownloadResponse>(`/media/${encode(id)}/download`),

  // Mentor & Memory (12)
  getMentorUsage: () => request<MentorUsageResponse>('/mentor/usage'),
  listMentorThreads: (query?: PaginationQuery) =>
    request<Paginated<MentorThreadDTO>>('/mentor/threads', {
      query: query as Record<string, string | number | undefined>,
    }),
  createMentorThread: (idempotencyKey?: string) =>
    request<MentorThreadDTO>('/mentor/threads', { method: 'POST', idempotencyKey }),
  listMentorMessages: (threadId: UUID, query?: PaginationQuery) =>
    request<Paginated<MentorMessageDTO>>(`/mentor/threads/${encode(threadId)}/messages`, {
      query: query as Record<string, string | number | undefined>,
    }),
  sendMentorMessage: (threadId: UUID, body: { content: string }, idempotencyKey: string) =>
    request<MentorMessageDTO>(`/mentor/threads/${encode(threadId)}/messages`, {
      method: 'POST',
      body,
      idempotencyKey,
    }),
  deleteMentorThread: (threadId: UUID) =>
    request<OkResponse>(`/mentor/threads/${encode(threadId)}`, { method: 'DELETE' }),
  listMentorMemories: (query?: PaginationQuery) =>
    request<Paginated<MentorMemoryDTO>>('/mentor/memories', {
      query: query as Record<string, string | number | undefined>,
    }),
  createMentorMemory: (body: MentorMemoryWriteBody, idempotencyKey?: string) =>
    request<MentorMemoryDTO>('/mentor/memories', { method: 'POST', body, idempotencyKey }),
  getMentorMemory: (id: UUID) => request<MentorMemoryDTO>(`/mentor/memories/${encode(id)}`),
  patchMentorMemory: (id: UUID, body: MentorMemoryWriteBody) =>
    request<MentorMemoryDTO>(`/mentor/memories/${encode(id)}`, { method: 'PATCH', body }),
  deleteMentorMemory: (id: UUID) =>
    request<OkResponse>(`/mentor/memories/${encode(id)}`, { method: 'DELETE' }),
  clearMentorMemories: () => request<OkResponse>('/mentor/memories', { method: 'DELETE' }),

  // Prime & Billing (3)
  listPlans: () => request<PlanDTO[]>('/plans', { publicRoute: true }),
  getBillingEntitlement: () => request<EntitlementResponse>('/billing/entitlement'),
  startBillingCheckout: (idempotencyKey?: string) =>
    request<CheckoutResponse>('/billing/checkout', { method: 'POST', idempotencyKey }),

  // Reports & Moderation (3)
  createReport: (body: CreateReportBody) =>
    request<OkResponse>('/reports', { method: 'POST', body }),
  listAdminReports: (query?: PaginationQuery) =>
    request<Paginated<AdminReportDTO>>('/admin/reports', {
      query: query as Record<string, string | number | undefined>,
    }),
  resolveAdminReport: (id: UUID, action: ReportAction) =>
    request<OkResponse>(`/admin/reports/${encode(id)}/resolve`, { method: 'POST', body: { action } }),
};
