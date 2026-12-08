export const GLOBAL_CHAT_MESSAGE_LIMIT = 200;
export const GLOBAL_CHAT_MAX_LENGTH = 1000;

export interface GlobalChatProfile {
  username: string | null;
  avatar_url: string | null;
}

export interface GlobalChatMessage {
  id: string;
  user_id: string;
  content: string;
  created_at: string;
  profile: GlobalChatProfile | null;
}

export function normalizeGlobalChatMessage(value: string) {
  const content = value.trim();
  if (!content) return { success: false as const, error: 'Write a message before sending.' };
  if (content.length > GLOBAL_CHAT_MAX_LENGTH) {
    return { success: false as const, error: `Messages must be ${GLOBAL_CHAT_MAX_LENGTH} characters or fewer.` };
  }
  return { success: true as const, content };
}

export function latestGlobalChatMessages<T extends { created_at: string }>(messages: T[]): T[] {
  return [...messages]
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    .slice(-GLOBAL_CHAT_MESSAGE_LIMIT);
}

export function canDeleteGlobalChatMessage(messageUserId: string, currentUserId: string, isAdmin: boolean) {
  return messageUserId === currentUserId || isAdmin;
}

export const CHAT_HISTORY_PAGE_SIZE = 50;

/** Only admins may browse the full message history; members see the latest messages only. */
export function canViewChatHistory(isAdmin: boolean) {
  return isAdmin === true;
}

export function chatHistoryPageCount(total: number) {
  return Math.max(1, Math.ceil(Math.max(0, total) / CHAT_HISTORY_PAGE_SIZE));
}

/** Clamps a requested page (1-based, possibly from the URL) and returns the inclusive row range to load. */
export function chatHistoryRange(requestedPage: number, total?: number) {
  let page = Number.isFinite(requestedPage) ? Math.max(1, Math.floor(requestedPage)) : 1;
  if (typeof total === 'number') page = Math.min(page, chatHistoryPageCount(total));
  const from = (page - 1) * CHAT_HISTORY_PAGE_SIZE;
  return { page, from, to: from + CHAT_HISTORY_PAGE_SIZE - 1 };
}

/** Escapes the wildcard characters of a search term so it is matched literally. */
export function chatHistorySearchPattern(term: string) {
  const cleaned = term.trim().slice(0, 100).replace(/[\\%_]/g, (char) => `\\${char}`);
  return cleaned ? `%${cleaned}%` : null;
}
