import { describe, expect, it } from 'vitest';
import type { Activity } from '@/hooks/useActivities';
import { getActivityDropStatus } from '@/lib/board-drag';

describe('moving activity cards between columns', () => {
  const activity = { id: 'task', status: 'todo' } as Activity;
  it.each(['todo', 'doing', 'finished'] as const)('allows dropping into %s from another column', status => {
    expect(getActivityDropStatus({ ...activity, status: status === 'todo' ? 'finished' : 'todo' }, status)).toBe(status);
  });
  it('does not save when dropped into the same column', () => {
    expect(getActivityDropStatus(activity, 'todo')).toBeNull();
  });
  it('does not save on cancellation or an invalid destination', () => {
    expect(getActivityDropStatus(activity, undefined)).toBeNull();
    expect(getActivityDropStatus(activity, 'task')).toBeNull();
    expect(getActivityDropStatus(undefined, 'doing')).toBeNull();
  });
});