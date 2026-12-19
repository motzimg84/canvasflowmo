// PROJECT: CanvasFlow Pro
// MODULE: Shared Activity Utility Functions
// PURPOSE: Single source of truth for alarm states across Canvas and Gantt views

import { addDays, startOfDay, isPast } from 'date-fns';
import { Activity } from '@/hooks/useActivities';
import type { Translations } from '@/lib/i18n';

export type AlarmState = 'critical' | 'pending_closure' | 'deviation' | 'attention' | 'blocked' | 'ghost' | 'normal';

export const ACTIVITY_ALARM_COLORS = {
  critical: '#DC2626',
  pending_closure: '#2563EB',
  deviation: '#EA580C',
  attention: '#D97706',
  blocked: '#7C3AED',
} as const;

export interface ActivityAlarmInfo {
  state: AlarmState;
  color: string | null;
  isOverdue: boolean;
  daysOverdue: number;
  hoursRemaining: number;
  plannedEndDate: Date | null;
  visualEndDate: Date;
  predecessorId: string | null;
}

function getPlannedEndDate(activity: Activity, startDate: Date): Date | null {
  return activity.duration_days ? addDays(startDate, activity.duration_days) : null;
}

function findDelayedPredecessor(activity: Activity, activities: Activity[], today: Date, activityStart: Date): Activity | null {
  const candidates = activities
    .filter(candidate => {
      if (candidate.id === activity.id || candidate.status !== 'doing') return false;
      if (candidate.project_id !== activity.project_id) return false;

      const candidateStart = startOfDay(new Date(candidate.start_date));
      const startsEarlier = candidateStart.getTime() < activityStart.getTime();
      const startsTogetherEarlier = candidateStart.getTime() === activityStart.getTime()
        && `${candidate.created_at || ''}:${candidate.id}`.localeCompare(`${activity.created_at || ''}:${activity.id}`) < 0;
      if (!startsEarlier && !startsTogetherEarlier) return false;

      const predecessorEnd = getPlannedEndDate(candidate, candidateStart);
      return Boolean(predecessorEnd && today.getTime() > predecessorEnd.getTime() && (candidate.progress ?? 0) < 100);
    })
    .sort((a, b) => {
      const dateDifference = new Date(b.start_date).getTime() - new Date(a.start_date).getTime();
      if (dateDifference !== 0) return dateDifference;
      return `${b.created_at || ''}:${b.id}`.localeCompare(`${a.created_at || ''}:${a.id}`);
    });

  return candidates[0] || null;
}

/**
 * Calculate the alarm state for an activity.
 * This is the SINGLE SOURCE OF TRUTH for both Canvas cards and Gantt bars.
 *
 * In-progress alarms use strict priority order: critical, pending closure,
 * execution deviation, attention window, then dependency/blocked.
 * Delayed-start ghost warnings remain exclusive to to-do activities.
 */
export function calculateActivityAlarm(activity: Activity, activities: Activity[] = []): ActivityAlarmInfo {
  const today = startOfDay(new Date());
  const startDate = startOfDay(new Date(activity.start_date));
  const plannedEndDate = getPlannedEndDate(activity, startDate);
  const progress = activity.progress ?? 0;

  // Default visual end is today for auto-growth activities without duration.
  let visualEndDate = plannedEndDate || today;
  let isOverdue = false;
  let daysOverdue = 0;
  let hoursRemaining = 0;
  let state: AlarmState = 'normal';
  let predecessorId: string | null = null;

  // Completed activities never auto-grow; preserve their recorded end boundary.
  if (activity.status === 'finished') {
    visualEndDate = startOfDay(new Date(activity.completed_at || activity.updated_at || activity.start_date));
  }

  if (activity.status === 'doing') {
    if (plannedEndDate && today.getTime() > plannedEndDate.getTime()) {
      isOverdue = true;
      daysOverdue = Math.floor((today.getTime() - plannedEndDate.getTime()) / (1000 * 60 * 60 * 24));
      visualEndDate = today;
    } else if (plannedEndDate) {
      hoursRemaining = Math.max(0, (plannedEndDate.getTime() - today.getTime()) / (1000 * 60 * 60));
    }

    if (progress < 100 && daysOverdue > 5) {
      state = 'critical';
    } else if (progress === 100) {
      state = 'pending_closure';
    } else if (progress < 100 && daysOverdue >= 1 && daysOverdue <= 4) {
      state = 'deviation';
    } else if (progress < 80 && hoursRemaining > 0 && hoursRemaining <= 48) {
      state = 'attention';
    } else {
      const predecessor = findDelayedPredecessor(activity, activities, today, startDate);
      if (predecessor) {
        state = 'blocked';
        predecessorId = predecessor.id;
      }
    }
  }

  if (activity.status === 'todo' && isPast(startDate)) {
    state = 'ghost';
  }

  return {
    state,
    color: ACTIVITY_ALARM_COLORS[state as keyof typeof ACTIVITY_ALARM_COLORS] || null,
    isOverdue,
    daysOverdue,
    hoursRemaining,
    plannedEndDate,
    visualEndDate,
    predecessorId,
  };
}

export function getActivityAlarmLabel(state: AlarmState, t: Translations): string | null {
  const labels: Partial<Record<AlarmState, string>> = {
    critical: t.criticalRisk,
    pending_closure: t.pendingClosure,
    deviation: t.executionDeviation,
    attention: t.attentionWindow,
    blocked: t.dependencyBlocked,
  };
  return labels[state] || null;
}

export function getActivityAlarmMessage(alarm: ActivityAlarmInfo, t: Translations): string | null {
  const dayCount = `${alarm.daysOverdue}d`;
  const messages: Partial<Record<AlarmState, string>> = {
    critical: t.criticalRiskMessage.replace('{count}', dayCount),
    pending_closure: t.pendingClosureMessage,
    deviation: t.executionDeviationMessage.replace('{count}', dayCount),
    attention: t.attentionWindowMessage,
    blocked: t.dependencyBlockedMessage,
  };
  return messages[alarm.state] || null;
}
