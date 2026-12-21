// PROJECT: CanvasFlow Pro
// MODULE: Activity Card Component

import { useState, type CSSProperties } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Progress } from '@/components/ui/progress';
import { Activity } from '@/hooks/useActivities';
import { Project } from '@/hooks/useProjects';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDeleteDialog } from '@/components/ui/confirm-delete-dialog';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { RichTextDisplay } from '@/components/ui/rich-text-editor';
import { MoreHorizontal, ArrowRight, Calendar, Clock, AlertTriangle, ChevronDown, ChevronUp, FileText, CheckCircle2, Link2, GripVertical } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { calculateActivityAlarm, getActivityAlarmLabel, getActivityAlarmMessage } from '@/lib/activity-utils';

interface ActivityCardProps {
  activity: Activity;
  activities?: Activity[];
  project?: Project;
  onMove: (status: 'todo' | 'doing' | 'finished') => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const ActivityCard = ({
  activity,
  activities = [],
  project,
  onMove,
  onEdit,
  onDelete,
}: ActivityCardProps) => {
  const { t } = useLanguage();
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, isDragging } = useDraggable({ id: activity.id });
  const [notesOpen, setNotesOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const hasNotes = activity.notes && activity.notes !== '<p></p>';

  // Use shared alarm calculation (single source of truth)
  const alarmInfo = calculateActivityAlarm(activity, activities);
  const alarmState = alarmInfo.state;
  const alarmLabel = getActivityAlarmLabel(alarmState, t);
  const alarmMessage = getActivityAlarmMessage(alarmInfo, t);
  const AlarmIcon = alarmState === 'pending_closure'
    ? CheckCircle2
    : alarmState === 'blocked'
      ? Link2
      : alarmState === 'attention'
        ? Clock
        : AlertTriangle;
  
  // Calculate days info for display
  const daysInfo = (() => {
    if (alarmState === 'ghost') {
      const startDate = new Date(activity.start_date);
      const today = new Date();
      const daysLate = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      return { label: t.startWarning, days: daysLate };
    }

    return null;
  })();

  return (
    <Card
      ref={setNodeRef}
      className={cn(
        'group cursor-pointer transition-all hover:shadow-md',
        isDragging && 'opacity-40',
        alarmInfo.color && 'activity-alarm-pulse',
        alarmState === 'ghost' && 'ghost-warning border-muted-foreground'
      )}
      style={{
        '--alarm-color': alarmInfo.color || undefined,
        borderTopWidth: alarmInfo.color ? 2 : undefined,
        borderRightWidth: alarmInfo.color ? 2 : undefined,
        borderBottomWidth: alarmInfo.color ? 2 : undefined,
        borderLeftWidth: '4px',
        borderTopStyle: alarmState === 'pending_closure' ? 'dotted' : alarmState === 'deviation' ? 'dashed' : undefined,
        borderRightStyle: alarmState === 'pending_closure' ? 'dotted' : alarmState === 'deviation' ? 'dashed' : undefined,
        borderBottomStyle: alarmState === 'pending_closure' ? 'dotted' : alarmState === 'deviation' ? 'dashed' : undefined,
        borderLeftStyle: alarmState === 'pending_closure' ? 'dotted' : alarmState === 'deviation' ? 'dashed' : undefined,
        borderTopColor: alarmInfo.color || undefined,
        borderRightColor: alarmInfo.color || undefined,
        borderBottomColor: alarmInfo.color || undefined,
        borderLeftColor: alarmInfo.color || project?.color || 'hsl(var(--border))',
      } as CSSProperties}
    >
      <CardContent className="p-3">
        <div className="flex items-start justify-between gap-2">
          <button
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            aria-label={`${t.dragActivity}: ${activity.title}`}
            title={t.dragActivity}
            className="shrink-0 rounded p-1 text-muted-foreground cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ touchAction: 'none' }}
          >
            <GripVertical className="h-4 w-4" />
          </button>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm truncate">{activity.title}</h4>
            {project && (
              <span 
                className="inline-block text-xs px-2 py-0.5 rounded-full mt-1"
                style={{ 
                  backgroundColor: `${project.color}20`,
                  color: project.color,
                }}
              >
                {project.name}
              </span>
            )}
            {!project && (
              <span className="inline-block text-xs px-2 py-0.5 rounded-full mt-1 bg-muted text-muted-foreground">
                {t.privateActivity}
              </span>
            )}
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                aria-label={`${t.edit}: ${activity.title}`}
                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit}>
                {t.edit}
              </DropdownMenuItem>
              {activity.status !== 'todo' && (
                <DropdownMenuItem onClick={() => onMove('todo')}>
                  <ArrowRight className="h-4 w-4 mr-2" />
                  {t.moveToTodo}
                </DropdownMenuItem>
              )}
              {activity.status !== 'doing' && (
                <DropdownMenuItem onClick={() => onMove('doing')}>
                  <ArrowRight className="h-4 w-4 mr-2" />
                  {t.moveToDoing}
                </DropdownMenuItem>
              )}
              {activity.status !== 'finished' && (
                <DropdownMenuItem onClick={() => onMove('finished')}>
                  <ArrowRight className="h-4 w-4 mr-2" />
                  {t.moveToFinished}
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => setDeleteConfirmOpen(true)} className="text-destructive">
                {t.delete}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {format(new Date(activity.start_date), 'MMM d')}
          </div>
          {activity.duration_days && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {activity.duration_days} {t.daysLabel}
            </div>
          )}
        </div>
        {activity.status === 'finished' && activity.completed_at && (
          <p className="mt-2 text-xs text-muted-foreground">{t.completedAt}: {format(new Date(activity.completed_at), 'PP')}</p>
        )}
        
        {daysInfo && (
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-muted-foreground">
            <AlertTriangle className="h-3 w-3" />
            {daysInfo.label} (+{daysInfo.days} {t.daysLabel})
          </div>
        )}

        {alarmMessage && alarmLabel && (
          <div
            className="flex items-start gap-1.5 mt-2 text-xs"
            style={{ color: alarmInfo.color || undefined }}
            title={alarmMessage}
            data-testid={`activity-alarm-${alarmState}`}
          >
            <AlarmIcon className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">{alarmLabel}</p>
              <p className="leading-snug">{alarmMessage}</p>
            </div>
          </div>
        )}
        
        {/* Progress bar for doing activities */}
        {activity.status === 'doing' && (
          <div className="mt-2 flex items-center gap-2">
            <Progress value={activity.progress || 0} className="h-2 flex-1" />
            <span className="text-xs font-medium text-muted-foreground min-w-[32px] text-right">
              {activity.progress || 0}%
            </span>
          </div>
        )}
        
        {/* Collapsible Notes Section */}
        {hasNotes && (
          <Collapsible open={notesOpen} onOpenChange={setNotesOpen} className="mt-2">
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground w-full justify-start"
              >
                <FileText className="h-3 w-3 mr-1" />
                {notesOpen ? t.hideNotes : t.showNotes}
                {notesOpen ? <ChevronUp className="h-3 w-3 ml-auto" /> : <ChevronDown className="h-3 w-3 ml-auto" />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 pt-2 border-t">
              <RichTextDisplay content={activity.notes || ''} className="text-xs" />
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>

      <ConfirmDeleteDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={() => {
          setDeleteConfirmOpen(false);
          onDelete();
        }}
        itemName={activity.title}
      />
    </Card>
  );
};
