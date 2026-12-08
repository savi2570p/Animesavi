import { describe, expect, it } from 'vitest';
import {
  canViewChatHistory,
  CHAT_HISTORY_PAGE_SIZE,
  chatHistoryPageCount,
  chatHistoryRange,
  chatHistorySearchPattern,
  GLOBAL_CHAT_MESSAGE_LIMIT,
} from './globalChat';

describe('Chat History', () => {
  it('is only available to admins', () => {
    expect(canViewChatHistory(true)).toBe(true);
    expect(canViewChatHistory(false)).toBe(false);
  });

  it('reaches messages older than the latest 200', () => {
    const total = GLOBAL_CHAT_MESSAGE_LIMIT + 137;
    const pages = chatHistoryPageCount(total);
    const last = chatHistoryRange(pages, total);
    expect(pages * CHAT_HISTORY_PAGE_SIZE).toBeGreaterThanOrEqual(total);
    expect(last.from).toBeGreaterThanOrEqual(GLOBAL_CHAT_MESSAGE_LIMIT);
    expect(last.to).toBeGreaterThanOrEqual(total - 1);
  });

  it('clamps invalid or out-of-range pages', () => {
    expect(chatHistoryRange(Number.NaN)).toEqual({ page: 1, from: 0, to: 49 });
    expect(chatHistoryRange(-3)).toEqual({ page: 1, from: 0, to: 49 });
    expect(chatHistoryRange(99, 120)).toEqual({ page: 3, from: 100, to: 149 });
    expect(chatHistoryPageCount(0)).toBe(1);
  });

  it('matches search text literally', () => {
    expect(chatHistorySearchPattern('  100%_done ')).toBe('%100\\%\\_done%');
    expect(chatHistorySearchPattern('   ')).toBeNull();
  });
});
