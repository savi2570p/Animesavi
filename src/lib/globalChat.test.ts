import { describe, expect, it } from 'vitest';
import {
  canDeleteGlobalChatMessage,
  GLOBAL_CHAT_MESSAGE_LIMIT,
  latestGlobalChatMessages,
  normalizeGlobalChatMessage,
} from './globalChat';

describe('Global Chat messages', () => {
  it('trims a valid message before sending', () => {
    expect(normalizeGlobalChatMessage('  Hello everyone!  ')).toEqual({ success: true, content: 'Hello everyone!' });
  });

  it('rejects empty messages', () => {
    expect(normalizeGlobalChatMessage('   ')).toEqual({ success: false, error: 'Write a message before sending.' });
  });

  it('rejects messages over 1,000 characters', () => {
    expect(normalizeGlobalChatMessage('a'.repeat(1001)).success).toBe(false);
  });

  it('keeps only the latest 200 messages in chronological display order', () => {
    const messages = Array.from({ length: 205 }, (_, index) => ({
      id: index,
      created_at: new Date(Date.UTC(2026, 0, 1, 0, 0, index)).toISOString(),
    })).reverse();
    const result = latestGlobalChatMessages(messages);
    expect(result).toHaveLength(GLOBAL_CHAT_MESSAGE_LIMIT);
    expect(result[0].id).toBe(5);
    expect(result.at(-1)?.id).toBe(204);
  });
});

describe('Global Chat moderation', () => {
  it('lets a member delete their own message', () => {
    expect(canDeleteGlobalChatMessage('member-1', 'member-1', false)).toBe(true);
  });

  it('does not let a member delete someone else\'s message', () => {
    expect(canDeleteGlobalChatMessage('member-1', 'member-2', false)).toBe(false);
  });

  it('lets an admin moderate another member\'s message', () => {
    expect(canDeleteGlobalChatMessage('member-1', 'admin-1', true)).toBe(true);
  });
});
