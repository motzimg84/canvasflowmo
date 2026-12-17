import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderHook, act, cleanup, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Activity, useActivities } from '@/hooks/useActivities';
import { calculateActivityAlarm } from '@/lib/activity-utils';

const mocks = vi.hoisted(() => ({ update: vi.fn(), delete: vi.fn(), select: vi.fn() }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'owner' } }) }));
vi.mock('@/contexts/LanguageContext', () => ({ useLanguage: () => ({ t: {} }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  from: () => ({ update: mocks.update, delete: mocks.delete, select: mocks.select }),
  channel: () => ({ on: () => ({ subscribe: () => ({}) }) }), removeChannel: vi.fn(),
} }));

const activity: Activity = {
  id: 'task', title: 'Team Meeting', user_id: 'owner', project_id: null,
  status: 'finished', start_date: '2026-12-01T00:00:00', duration_days: 2,
  progress: 80, notes: null, completed_at: '2026-12-05T12:00:00',
  created_at: '2026-12-01T00:00:00', updated_at: '2026-12-05T12:00:00',
};
afterEach(() => { cleanup(); vi.useRealTimers(); vi.clearAllMocks(); });

describe('activity completion', () => {
  it('updates to finished without deleting the activity or changing its planned dates', async () => {
    mocks.select.mockReturnValue({ eq: () => ({ order: async () => ({ data: [activity], error: null }) }) });
    mocks.update.mockReturnValue({ eq: () => ({ select: () => ({ single: async () => ({ data: activity, error: null }) }) }) });
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useActivities(), {
      wrapper: ({ children }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>,
    });
    await act(async () => { await result.current.updateActivity.mutateAsync({ id: 'task', status: 'finished' }); });
    expect(mocks.update).toHaveBeenCalledWith({ status: 'finished' });
    expect(mocks.delete).not.toHaveBeenCalled();
    await waitFor(() => expect(result.current.finishedActivities).toEqual([activity]));
    client.clear();
  });

  it('freezes completed bars at the recorded completion day regardless of today', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-17T12:00:00'));
    const first = calculateActivityAlarm(activity);
    vi.setSystemTime(new Date('2027-03-17T12:00:00'));
    const later = calculateActivityAlarm(activity);
    expect(first.visualEndDate).toEqual(new Date('2026-12-05T00:00:00'));
    expect(later.visualEndDate).toEqual(first.visualEndDate);
    expect(later.state).toBe('normal');
    expect(later.isOverdue).toBe(false);
    expect(activity.duration_days).toBe(2);
  });

  it('freezes activities without planned duration too', () => {
    expect(calculateActivityAlarm({ ...activity, duration_days: null }).visualEndDate)
      .toEqual(new Date('2026-12-05T00:00:00'));
  });

  it('keeps active overdue tasks anchored and growing to today', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-17T12:00:00'));
    const alarm = calculateActivityAlarm({ ...activity, status: 'doing', completed_at: null });
    expect(alarm.state).toBe('critical');
    expect(alarm.visualEndDate).toEqual(new Date('2026-12-17T00:00:00'));
    expect(alarm.plannedEndDate).toEqual(new Date('2026-12-03T00:00:00'));
  });
});