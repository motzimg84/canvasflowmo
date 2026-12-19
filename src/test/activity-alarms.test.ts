import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { Activity } from '@/hooks/useActivities';
import {
  ACTIVITY_ALARM_COLORS,
  calculateActivityAlarm,
  getActivityAlarmMessage,
} from '@/lib/activity-utils';
import { translations } from '@/lib/i18n';

function makeActivity(overrides: Partial<Activity> = {}): Activity {
  return {
    id: 'task',
    title: 'Task',
    user_id: 'owner',
    project_id: 'project',
    status: 'doing',
    start_date: '2026-12-10T00:00:00',
    duration_days: 5,
    progress: 50,
    notes: null,
    completed_at: null,
    created_at: '2026-12-01T00:00:00',
    updated_at: '2026-12-01T00:00:00',
    ...overrides,
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-12-19T12:00:00'));
});

afterEach(() => {
  vi.useRealTimers();
});

describe('in-progress alarm priority and thresholds', () => {
  it('marks tasks more than five days overdue as critical risk', () => {
    const alarm = calculateActivityAlarm(makeActivity({ start_date: '2026-12-01T00:00:00', duration_days: 5, progress: 99 }));
    expect(alarm.state).toBe('critical');
    expect(alarm.daysOverdue).toBe(13);
    expect(alarm.color).toBe(ACTIVITY_ALARM_COLORS.critical);
    expect(getActivityAlarmMessage(alarm, translations.en)).toContain('(+13d)');
  });

  it('marks 100% complete in-progress tasks as pending closure even when overdue', () => {
    const alarm = calculateActivityAlarm(makeActivity({ start_date: '2026-12-01T00:00:00', duration_days: 5, progress: 100 }));
    expect(alarm.state).toBe('pending_closure');
    expect(alarm.color).toBe(ACTIVITY_ALARM_COLORS.pending_closure);
  });

  it('marks one to four overdue days as execution deviation', () => {
    const alarm = calculateActivityAlarm(makeActivity({ progress: 75 }));
    expect(alarm.state).toBe('deviation');
    expect(alarm.daysOverdue).toBe(4);
    expect(alarm.color).toBe(ACTIVITY_ALARM_COLORS.deviation);
    expect(getActivityAlarmMessage(alarm, translations.es)).toContain('(+4d)');
  });

  it('marks tasks below 80% with at most 48 hours remaining as attention window', () => {
    const alarm = calculateActivityAlarm(makeActivity({ start_date: '2026-12-18T00:00:00', duration_days: 2, progress: 79 }));
    expect(alarm.state).toBe('attention');
    expect(alarm.hoursRemaining).toBe(24);
    expect(alarm.color).toBe(ACTIVITY_ALARM_COLORS.attention);
  });

  it('marks tasks waiting on a delayed earlier in-progress task as blocked', () => {
    const predecessor = makeActivity({ id: 'predecessor', start_date: '2026-12-01T00:00:00', duration_days: 2, progress: 40 });
    const activity = makeActivity({ id: 'dependent', start_date: '2026-12-10T00:00:00', duration_days: 20, progress: 80 });
    const alarm = calculateActivityAlarm(activity, [predecessor, activity]);
    expect(alarm.state).toBe('blocked');
    expect(alarm.predecessorId).toBe('predecessor');
    expect(alarm.color).toBe(ACTIVITY_ALARM_COLORS.blocked);
  });

  it('gives attention window priority over a blocked dependency', () => {
    const predecessor = makeActivity({ id: 'predecessor', start_date: '2026-12-01T00:00:00', duration_days: 2, progress: 40 });
    const activity = makeActivity({ id: 'dependent', start_date: '2026-12-18T00:00:00', duration_days: 2, progress: 40 });
    expect(calculateActivityAlarm(activity, [predecessor, activity]).state).toBe('attention');
  });

  it('does not infer a blocked dependency from another project', () => {
    const predecessor = makeActivity({ id: 'predecessor', project_id: 'other-project', start_date: '2026-12-01T00:00:00', duration_days: 2 });
    const activity = makeActivity({ id: 'dependent', duration_days: 20, progress: 80 });
    expect(calculateActivityAlarm(activity, [predecessor, activity]).state).toBe('normal');
  });

  it('keeps the exact five-day boundary below critical risk', () => {
    const alarm = calculateActivityAlarm(makeActivity({ start_date: '2026-12-10T00:00:00', duration_days: 4, progress: 20 }));
    expect(alarm.daysOverdue).toBe(5);
    expect(alarm.state).toBe('normal');
  });
});
