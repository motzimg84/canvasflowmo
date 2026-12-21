import type { Activity } from '@/hooks/useActivities';

// Drops change status only; the board keeps its existing hierarchical ordering.
export function getActivityDropStatus(activity: Activity | undefined, target: string | number | undefined): Activity['status'] | null {
  if (!activity || (target !== 'todo' && target !== 'doing' && target !== 'finished')) return null;
  return activity.status === target ? null : target;
}