import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { TokenManager } from './TokenManager';
const { insert } = vi.hoisted(() => ({ insert: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  auth: { getUser: async () => ({ data: { user: { id: 'admin-id' } } }) },
  from: () => ({ insert, select: () => ({ neq: () => ({ order: async () => ({ data: [] }) }) }) }),
} }));
vi.mock('@/components/ui/select', () => ({
  Select: ({ children, value, onValueChange }: any) => <select aria-label="Access Duration" value={value} onChange={e => onValueChange(e.target.value)}>{children}</select>,
  SelectTrigger: () => null, SelectValue: () => null,
  SelectContent: ({ children }: any) => <>{children}</>,
  SelectItem: ({ children, value }: any) => <option value={value}>{children}</option>,
}));
afterEach(cleanup);
beforeEach(() => { insert.mockReset(); insert.mockResolvedValue({ error: null }); });
it('creates a 30-day token restricted to one redemption per account', async () => {
  render(<TokenManager />);
  const select = await screen.findByLabelText('Access Duration');
  fireEvent.change(select, { target: { value: '720' } });
  fireEvent.click(screen.getByRole('button', { name: 'Generate Token' }));
  await waitFor(() => expect(insert).toHaveBeenCalledWith({ duration_hours: 720, once_per_account: true, created_by: 'admin-id' }));
});
it('preserves existing shorter-duration token behavior', async () => {
  render(<TokenManager />);
  await screen.findByLabelText('Access Duration');
  fireEvent.click(screen.getByRole('button', { name: 'Generate Token' }));
  await waitFor(() => expect(insert).toHaveBeenCalledWith({ duration_hours: 24, once_per_account: false, created_by: 'admin-id' }));
});
