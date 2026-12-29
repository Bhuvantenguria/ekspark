/**
 * EkSpark REST v1 API Contract Types — Contract 1.0.0 · OpenAPI 3.0.3 · Snapshot a4ae796
 * Covers all 95 client operations across 16 endpoint groups as documented in:
 * https://app.notion.com/p/EkSpark-Frontend-Backend-API-Contract-445351fa93e6810fb984d94cb7c8cda2
 *
 * NOTE: Together groups, challenge approvals, reward claims, and group focus rooms
 * are prototype-only features without v1 backend routes yet; see src/store/useEkSparkStore.ts.
 */

export type UUID = string;
export type Instant = string; // ISO 8601 with timezone, normally UTC Z
export type LocalDate = string; // YYYY-MM-DD in profile timezone
export type Integer = number;
export type UrlString = string;

export interface ApiFailure {
  code: string; // e.g. HTTP_401, HTTP_403, HTTP_404, HTTP_422
  message: string;
  requestId: UUID;
}

export interface Paginated<T> {
  items: T[];
  next: string | null;
}

export interface PaginationQuery {
  limit?: Integer; // 1–50, default 20
  cursor?: string; // maxLength 64
}

export interface OkResponse {
  ok: boolean;
}

// ── Health (2) ────────────────────────────────────────────────────────────────
export interface HealthLiveResponse { status: 'live' }
export interface HealthReadyResponse { status: 'ready' }

// ── Identity & Preferences (6) ───────────────────────────────────────────────
export type ThemePreference = 'system' | 'light' | 'dark';

export interface MemberPreferences {
  timezone: string;
  theme: ThemePreference;
  privacy: {
    discoverable?: boolean;
  };
}

export interface MeResponse {
  id: UUID;
  handle: string;
  displayName: string;
  avatarAssetId?: UUID | null;
  verified: boolean;
  preferences: MemberPreferences;
}

export interface PostAuthBootstrapBody {
  referralCode?: string;
  campaignId?: UUID;
}

export interface PatchMeBody {
  handle?: string; // /^[a-z0-9_]{3,32}$/
  displayName?: string; // 1..80
  avatarAssetId?: UUID | null;
}

export interface PatchMePreferencesBody {
  timezone?: string; // IANA tz, 1..80
  theme?: ThemePreference;
  privacy?: { discoverable?: boolean };
}

export interface PublicProfileResponse {
  id: UUID;
  handle: string;
  displayName: string;
  avatarAssetId?: UUID | null;
}

// ── Referrals & Campaign Analytics (3) ───────────────────────────────────────
export interface PostReferralClickBody {
  code: string; // 1..64
  campaignId?: UUID;
}

export interface ReferralFunnel {
  clicks: number;
  created: number;
  verified: number;
  activated: number;
  paid: number;
}

export interface ReferralsMeResponse extends ReferralFunnel {
  code: string;
}

export interface AdminReferralsQuery {
  campaignId?: UUID;
  source?: string; // 1..80
  referrerId?: UUID;
  date?: LocalDate;
}

// ── Dashboard & Calendar (1) ─────────────────────────────────────────────────
export type ItemStatus = 'open' | 'done';

export interface TodayHabit {
  id: UUID;
  title: string;
  goal_id?: UUID | null;
  schedule: Integer[]; // 1 (Mon) .. 7 (Sun)
  created_at: Instant;
  completed: boolean;
  streak: number;
}

export interface TaskDTO {
  id: UUID;
  title: string;
  status?: ItemStatus;
  goal_id?: UUID | null;
  due_at?: Instant | null;
  created_at: Instant;
}

export interface TodayResponse {
  date: LocalDate;
  habits: TodayHabit[];
  tasks: TaskDTO[];
  completed: number;
}

// ── Goals (5) ────────────────────────────────────────────────────────────────
export interface GoalDTO {
  id: UUID;
  title: string;
  status?: ItemStatus;
  created_at: Instant;
}

export interface CreateGoalBody { title: string; status?: ItemStatus }
export interface PatchGoalBody { title?: string; status?: ItemStatus }

// ── Tasks (5) ────────────────────────────────────────────────────────────────
export interface CreateTaskBody {
  title: string;
  status?: ItemStatus;
  goal_id?: UUID | null;
  due_at?: Instant | null;
}
export interface PatchTaskBody {
  title?: string;
  status?: ItemStatus;
  goal_id?: UUID | null;
  due_at?: Instant | null;
}

// ── Habits & Streaks (6) ─────────────────────────────────────────────────────
export interface HabitDTO {
  id: UUID;
  title: string;
  goal_id?: UUID | null;
  schedule: Integer[];
  created_at: Instant;
}
export interface CreateHabitBody {
  title: string;
  goal_id?: UUID | null;
  schedule: Integer[];
}
export interface PatchHabitBody {
  title?: string;
  goal_id?: UUID | null;
  schedule?: Integer[];
}

// ── Notes & Journal (8) ──────────────────────────────────────────────────────
export interface NoteDTO {
  id: UUID;
  body: string;
  created_at: Instant;
}
export interface JournalDTO {
  id: UUID;
  body: string;
  local_date: LocalDate;
  template?: string | null;
  created_at: Instant;
}
export interface CreateJournalBody {
  body: string;
  local_date: LocalDate;
  template?: string | null;
}
export interface PatchJournalBody {
  body?: string;
  local_date?: LocalDate;
  template?: string | null;
}

// ── Focus & Rankings (8) ─────────────────────────────────────────────────────
export type FocusPlannedSeconds = 600 | 1500 | 3000;
export type FocusSessionState = 'active' | 'paused' | 'completed' | 'cancelled';

export interface FocusSessionDTO {
  id: UUID;
  planned_seconds: FocusPlannedSeconds;
  habit_id?: UUID | null;
  state: FocusSessionState;
  started_at: Instant;
  ended_at: Instant | null;
  accumulated_seconds: number;
  last_resumed_at: Instant | null;
  version: Integer;
}

export interface CreateFocusSessionBody {
  planned_seconds: FocusPlannedSeconds;
  habit_id?: UUID | null;
}

export interface FocusVersionBody { version: Integer }

export interface FocusRankingRow {
  handle: string;
  seconds: number;
}

// ── Friends & Blocks (8) ─────────────────────────────────────────────────────
export interface FriendshipDTO {
  id: UUID;
  a: UUID;
  b: UUID;
  requester: UUID;
  status: 'accepted' | 'pending';
}

// ── Space & Sparks (14) ──────────────────────────────────────────────────────
export type SparkVisibility = 'public' | 'friends';
export type FeedScope = 'friends' | 'all';

export interface SparkDTO {
  id: UUID;
  body: string;
  visibility: SparkVisibility;
  focus_session_id?: UUID | null;
  author_id: UUID;
  created_at: Instant;
  author_handle?: string;
  author_name?: string;
  charged?: boolean;
  bookmarked?: boolean;
  charge_count?: Integer;
  comment_count?: Integer;
}

export interface CreateSparkBody {
  body: string;
  visibility: SparkVisibility;
  focus_session_id?: UUID | null;
}

export interface PatchSparkBody {
  body?: string;
  visibility?: SparkVisibility;
}

export interface CommentDTO {
  id: UUID;
  body: string;
  author_id: UUID;
  post_id: UUID;
  created_at: Instant;
}

// ── Messages & Notifications (8) ─────────────────────────────────────────────
export interface ConversationDTO {
  id: UUID;
  a: UUID;
  b: UUID;
}

export interface DirectMessageDTO {
  id: UUID;
  body: string;
  client_message_id: UUID;
  sender_id: UUID;
  conversation_id: UUID;
  created_at: Instant;
}

export interface NotificationDTO {
  id: UUID;
  conversation_id: UUID;
  type: 'message';
  read_at: Instant | null;
}

// ── Media & Avatars (3) ──────────────────────────────────────────────────────
export interface MediaUploadRequestBody {
  mime: 'image/png' | 'image/jpeg' | 'image/webp';
  bytes: Integer; // 1..5242880
}
export interface MediaUploadResponse {
  id: UUID;
  url: UrlString;
  fields: Record<string, string>;
}
export interface MediaDownloadResponse { url: UrlString }

// ── Mentor & Memory (12) ─────────────────────────────────────────────────────
export interface MentorUsageResponse {
  remaining: Integer;
  reset_at: Instant | null;
  expires_at: Instant | null;
}
export interface MentorThreadDTO { id: UUID; created_at: Instant }
export interface MentorMessageDTO {
  id: UUID;
  role: 'assistant' | 'user';
  content: string;
  created_at: Instant;
}
export interface MentorMemoryDTO {
  id: UUID;
  content: string;
  consent: boolean;
}
export interface MentorMemoryWriteBody {
  content: string; // 1..200
  consent: true;
}

// ── Prime & Billing (3) ──────────────────────────────────────────────────────
export interface PlanDTO {
  code: 'prime';
  amount_minor: 14900;
  currency: 'INR';
}
export interface EntitlementResponse { prime: boolean }
export interface CheckoutResponse {
  subscriptionId: UUID;
  provider: 'sandbox';
}

// ── Reports & Moderation (3) ─────────────────────────────────────────────────
export type ReportTargetType = 'spark' | 'comment';
export type ReportReason = 'spam' | 'abuse' | 'other';
export type ReportAction = 'dismiss' | 'hide';

export interface CreateReportBody {
  targetType: ReportTargetType;
  targetId: UUID;
  reason: ReportReason;
}

export interface AdminReportDTO {
  id: UUID;
  targetType: ReportTargetType;
  targetId: UUID;
  reason: ReportReason;
  body: string | null;
}

/**
 * Exhaustive manifest of all 95 REST v1 client operations for contract verification.
 */
export const EKSPARK_API_OPERATIONS = [
  // Health (2)
  'GET /api/v1/health/live',
  'GET /api/v1/health/ready',
  // Identity & preferences (6)
  'POST /api/v1/auth/bootstrap',
  'GET /api/v1/me',
  'PATCH /api/v1/me',
  'PATCH /api/v1/me/preferences',
  'GET /api/v1/profiles/{handle}',
  'DELETE /api/v1/me',
  // Referrals (3)
  'POST /api/v1/referrals/clicks',
  'GET /api/v1/referrals/me',
  'GET /api/v1/admin/referrals',
  // Today (1)
  'GET /api/v1/today',
  // Goals (5)
  'GET /api/v1/goals',
  'POST /api/v1/goals',
  'GET /api/v1/goals/{id}',
  'PATCH /api/v1/goals/{id}',
  'DELETE /api/v1/goals/{id}',
  // Tasks (5)
  'GET /api/v1/tasks',
  'POST /api/v1/tasks',
  'GET /api/v1/tasks/{id}',
  'PATCH /api/v1/tasks/{id}',
  'DELETE /api/v1/tasks/{id}',
  // Habits (6)
  'GET /api/v1/habits',
  'POST /api/v1/habits',
  'PATCH /api/v1/habits/{id}',
  'PUT /api/v1/habits/{id}/checkins/{date}',
  'DELETE /api/v1/habits/{id}/checkins/{date}',
  'DELETE /api/v1/habits/{id}',
  // Notes & journal (8)
  'GET /api/v1/notes',
  'POST /api/v1/notes',
  'PATCH /api/v1/notes/{id}',
  'DELETE /api/v1/notes/{id}',
  'GET /api/v1/journal',
  'POST /api/v1/journal',
  'PATCH /api/v1/journal/{id}',
  'DELETE /api/v1/journal/{id}',
  // Focus & rankings (8)
  'POST /api/v1/focus/sessions',
  'GET /api/v1/focus/sessions/active',
  'POST /api/v1/focus/sessions/{id}/pause',
  'POST /api/v1/focus/sessions/{id}/resume',
  'POST /api/v1/focus/sessions/{id}/complete',
  'POST /api/v1/focus/sessions/{id}/cancel',
  'GET /api/v1/focus/history',
  'GET /api/v1/focus/rankings',
  // Friends & blocks (8)
  'GET /api/v1/friends',
  'GET /api/v1/friends/requests',
  'POST /api/v1/friends/requests',
  'POST /api/v1/friends/requests/{id}/accept',
  'POST /api/v1/friends/requests/{id}/decline',
  'DELETE /api/v1/friends/{id}',
  'PUT /api/v1/blocks/{id}',
  'DELETE /api/v1/blocks/{id}',
  // Space & Sparks (14)
  'GET /api/v1/feed',
  'GET /api/v1/sparks',
  'POST /api/v1/sparks',
  'GET /api/v1/saved',
  'GET /api/v1/sparks/{id}',
  'PATCH /api/v1/sparks/{id}',
  'DELETE /api/v1/sparks/{id}',
  'GET /api/v1/sparks/{id}/comments',
  'POST /api/v1/sparks/{id}/comments',
  'DELETE /api/v1/comments/{id}',
  'PUT /api/v1/sparks/{id}/charge',
  'DELETE /api/v1/sparks/{id}/charge',
  'PUT /api/v1/sparks/{id}/bookmark',
  'DELETE /api/v1/sparks/{id}/bookmark',
  // Messages & notifications (8)
  'GET /api/v1/conversations',
  'POST /api/v1/conversations',
  'GET /api/v1/conversations/{id}/messages',
  'POST /api/v1/conversations/{id}/messages',
  'GET /api/v1/notifications',
  'PATCH /api/v1/notifications/{id}',
  'POST /api/v1/devices',
  'DELETE /api/v1/devices',
  // Media (3)
  'POST /api/v1/media/uploads',
  'POST /api/v1/media/{id}/complete',
  'GET /api/v1/media/{id}/download',
  // Mentor & memory (12)
  'GET /api/v1/mentor/usage',
  'GET /api/v1/mentor/threads',
  'POST /api/v1/mentor/threads',
  'GET /api/v1/mentor/threads/{id}/messages',
  'POST /api/v1/mentor/threads/{id}/messages',
  'DELETE /api/v1/mentor/threads/{id}',
  'GET /api/v1/mentor/memories',
  'POST /api/v1/mentor/memories',
  'GET /api/v1/mentor/memories/{id}',
  'PATCH /api/v1/mentor/memories/{id}',
  'DELETE /api/v1/mentor/memories/{id}',
  'DELETE /api/v1/mentor/memories',
  // Prime & billing (3)
  'GET /api/v1/plans',
  'GET /api/v1/billing/entitlement',
  'POST /api/v1/billing/checkout',
  // Reports & moderation (3)
  'POST /api/v1/reports',
  'GET /api/v1/admin/reports',
  'POST /api/v1/admin/reports/{id}/resolve',
] as const;
