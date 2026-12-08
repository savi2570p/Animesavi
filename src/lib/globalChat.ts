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
