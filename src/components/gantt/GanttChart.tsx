// PROJECT: CanvasFlow Pro
// MODULE: Enhanced Gantt Chart Component with Fullscreen, Mobile, Responsive

import { useMemo, useRef, useEffect, useState, useCallback } from 'react';
import { Activity } from '@/hooks/useActivities';
import { Project } from '@/hooks/useProjects';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { differenceInDays, addDays, format, startOfDay, min, max, startOfWeek, startOfMonth, endOfWeek, endOfMonth, addWeeks, addMonths } from 'date-fns';
import { BarChart3, Calendar, CalendarDays, CalendarRange, Maximize2, Minimize2, Crosshair, Clock, AlertTriangle, Link2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { calculateActivityAlarm, getActivityAlarmLabel, getActivityAlarmMessage } from '@/lib/activity-utils';

interface GanttChartProps {
  activities: Activity[];
  projects: Project[];
  onEditActivity?: (activity: Activity) => void;
  showCompleted?: boolean;
}

type ViewMode = 'day' | 'week' | 'month';

const COLUMN_WIDTH = { day: 40, week: 100, month: 120 };
const LABEL_WIDTH = 160;
const HEADER_HEIGHT = 44;
const ROW_HEIGHT = 32;
const BAR_HEIGHT = 24;

// --- Helper functions (pure, no hooks) ---

function generateColumns(start: Date, end: Date, mode: ViewMode) {
  const cols: { date: Date; label: string; subLabel?: string }[] = [];
  let current = start;
  while (current <= end) {
    switch (mode) {
      case 'day':
        cols.push({ date: current, label: format(current, 'd'), subLabel: format(current, 'EEE') });
        current = addDays(current, 1);
        break;
      case 'week':
        cols.push({ date: current, label: `W${format(current, 'w')}`, subLabel: format(current, 'MMM d') });
        current = addWeeks(current, 1);
        break;
      case 'month':
        cols.push({ date: current, label: format(current, 'MMM'), subLabel: format(current, 'yyyy') });
        current = addMonths(current, 1);
        break;
    }
  }
  return cols;
}

function calculatePosition(date: Date, chartStart: Date, mode: ViewMode): number {
  const days = differenceInDays(date, chartStart);
  switch (mode) {
    case 'week': return (days / 7) * COLUMN_WIDTH.week;
    case 'month': return (days / 30) * COLUMN_WIDTH.month;
    default: return days * COLUMN_WIDTH.day;
  }
}

function calculateWidth(start: Date, end: Date, mode: ViewMode): number {
  const days = Math.max(1, differenceInDays(end, start));
  switch (mode) {
    case 'week': return Math.max(COLUMN_WIDTH.week * 0.5, (days / 7) * COLUMN_WIDTH.week);
    case 'month': return Math.max(COLUMN_WIDTH.month * 0.5, (days / 30) * COLUMN_WIDTH.month);
    default: return Math.max(COLUMN_WIDTH.day * 0.8, days * COLUMN_WIDTH.day);
  }
}

// --- Component ---

export const GanttChart = ({ activities, projects, onEditActivity, showCompleted = false }: GanttChartProps) => {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [isFullscreen, setIsFullscreen] = useState(false);
  

  const chartActivities = useMemo(() => activities.filter(a => a.status === 'doing' || (showCompleted && a.status === 'finished')), [activities, showCompleted]);

  const { startDate, columns, todayPosition } = useMemo(() => {
    const today = startOfDay(new Date());

    if (chartActivities.length === 0) {
      const defaultStart = addDays(today, -14);
      const defaultEnd = addDays(today, 14);
      return {
        startDate: defaultStart,
        columns: generateColumns(defaultStart, defaultEnd, viewMode),
        todayPosition: 14 * COLUMN_WIDTH[viewMode],
      };
    }

    const allDates = chartActivities.flatMap(activity => {
      const start = startOfDay(new Date(activity.start_date));
      const visualEnd = calculateActivityAlarm(activity).visualEndDate;
      return [start, visualEnd];
    });

    const minDate = min([...allDates, today]);
    const maxDate = max([...allDates, addDays(today, 14)]);

    let chartStart: Date, chartEnd: Date;
    switch (viewMode) {
      case 'week':
        chartStart = startOfWeek(addDays(minDate, -7), { weekStartsOn: 1 });
        chartEnd = endOfWeek(addDays(maxDate, 7), { weekStartsOn: 1 });
        break;
      case 'month':
        chartStart = startOfMonth(addMonths(minDate, -1));
        chartEnd = endOfMonth(addMonths(maxDate, 1));
        break;
      default:
        chartStart = addDays(minDate, -7);
        chartEnd = addDays(maxDate, 7);
    }

    return {
      startDate: chartStart,
      columns: generateColumns(chartStart, chartEnd, viewMode),
      todayPosition: calculatePosition(today, chartStart, viewMode),
    };
  }, [chartActivities, viewMode]);

  // Smooth scroll to center today
  const scrollToToday = useCallback((smooth = true) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const containerWidth = container.clientWidth;
      const scrollTarget = LABEL_WIDTH + todayPosition - (containerWidth / 2);
      container.scrollTo({
        left: Math.max(0, scrollTarget),
        behavior: smooth ? 'smooth' : 'auto',
      });
    }
  }, [todayPosition]);

  // Auto-scroll on mount and view change
  useEffect(() => {
    scrollToToday(false);
  }, [scrollToToday, viewMode]);



  // Fullscreen toggle
  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(prev => !prev);
  }, []);

  // Lock body scroll when CSS-fullscreen is active
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isFullscreen]);

  // Re-center after fullscreen change
  useEffect(() => {
    const timer = setTimeout(() => scrollToToday(true), 150);
    return () => clearTimeout(timer);
  }, [isFullscreen, scrollToToday]);

  const getProjectColor = (projectId: string | null) => {
    if (!projectId) return 'hsl(var(--muted))';
    const project = projects.find(p => p.id === projectId);
    return project?.color || 'hsl(var(--muted))';
  };

  const totalWidth = columns.length * COLUMN_WIDTH[viewMode];

  return (
    <TooltipProvider>
      <div
        ref={chartContainerRef}
        className={cn(
          'transition-all duration-300',
          isFullscreen && 'fixed inset-0 z-50 bg-background p-4 flex flex-col'
        )}
      >
        <Card className={cn('h-full', isFullscreen && 'flex-1 flex flex-col')}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-5 w-5 text-primary" />
                {t.ganttChart}
              </CardTitle>

              <div className="flex items-center gap-1 flex-wrap">
                {/* Center on Today */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => scrollToToday(true)}>
                      <Crosshair className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{t.centerToday}</TooltipContent>
                </Tooltip>

                {/* Fullscreen toggle */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={toggleFullscreen}>
                      {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{isFullscreen ? t.exitFullscreen : t.fullscreen}</TooltipContent>
                </Tooltip>

                {/* View Mode Switcher */}
                <ToggleGroup type="single" value={viewMode} onValueChange={(v) => v && setViewMode(v as ViewMode)}>
                  <ToggleGroupItem value="day" aria-label={t.dayView} className="text-xs px-3">
                    <CalendarDays className="h-4 w-4 mr-1" />
                    {!isMobile && t.dayView}
                  </ToggleGroupItem>
                  <ToggleGroupItem value="week" aria-label={t.weekView} className="text-xs px-3">
                    <CalendarRange className="h-4 w-4 mr-1" />
                    {!isMobile && t.weekView}
                  </ToggleGroupItem>
                  <ToggleGroupItem value="month" aria-label={t.monthView} className="text-xs px-3">
                    <Calendar className="h-4 w-4 mr-1" />
                    {!isMobile && t.monthView}
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>
          </CardHeader>

          <CardContent className={cn(isFullscreen && 'flex-1 overflow-hidden')}>


            {chartActivities.length === 0 ? (
              <div className="flex items-center justify-center h-40 text-muted-foreground">
                {showCompleted ? t.noActivities : t.noDoingActivities}
              </div>
            ) : (
              <div
                ref={scrollContainerRef}
                className="overflow-auto relative"
                style={{
                  maxHeight: isFullscreen ? 'calc(100vh - 10rem)' : '400px',
                  touchAction: 'pan-x pan-y pinch-zoom',
                }}
              >
                {/* Full grid: labels column + timeline columns */}
                <div style={{ width: LABEL_WIDTH + totalWidth, minHeight: HEADER_HEIGHT + chartActivities.length * ROW_HEIGHT + 16 }}>

                  {/* ── Sticky Date Header Row ── */}
                  <div className="flex sticky top-0 z-30 bg-card" style={{ height: HEADER_HEIGHT }}>
                    {/* Top-left corner cell: sticky both ways */}
                    <div
                      className="sticky left-0 z-40 bg-card border-b border-r border-border"
                      style={{ width: LABEL_WIDTH, minWidth: LABEL_WIDTH, height: HEADER_HEIGHT }}
                    />
                    {/* Date column headers */}
                    {columns.map((col, i) => (
                      <div
                        key={i}
                        className="flex-shrink-0 text-center border-b border-r border-border/50 bg-card flex flex-col justify-center"
                        style={{ width: COLUMN_WIDTH[viewMode], height: HEADER_HEIGHT }}
                      >
                        <div className="text-xs font-medium text-foreground">{col.label}</div>
                        {col.subLabel && (
                          <div className="text-[10px] text-muted-foreground">{col.subLabel}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* ── Body: sticky labels + scrollable bars ── */}
                  <div className="relative" style={{ width: LABEL_WIDTH + totalWidth }}>
                    {/* Grid background columns */}
                    <div className="absolute flex pointer-events-none" style={{ left: LABEL_WIDTH, top: 0, bottom: 0 }}>
                      {columns.map((col, i) => {
                        const isToday = viewMode === 'day' &&
                          format(col.date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
                        return (
                          <div
                            key={i}
                            className={cn(
                              "flex-shrink-0 h-full border-r border-border/30",
                              isToday && "bg-primary/5"
                            )}
                            style={{ width: COLUMN_WIDTH[viewMode] }}
                          />
                        );
                      })}
                    </div>

                    {/* Today marker line */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-destructive z-20 pointer-events-none"
                      style={{ left: LABEL_WIDTH + todayPosition }}
                    >
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-destructive whitespace-nowrap bg-card px-1 rounded">
                        {t.today}
                      </span>
                    </div>

                    {/* Activity rows */}
                    <div className="pt-2">
                      {chartActivities.map(activity => {
                        const activityStart = startOfDay(new Date(activity.start_date));
                        const alarmInfo = calculateActivityAlarm(activity, chartActivities);
                        const alarmState = alarmInfo.state;
                        const alarmLabel = getActivityAlarmLabel(alarmState, t);
                        const alarmMessage = getActivityAlarmMessage(alarmInfo, t);
                        const visualEnd = alarmInfo.visualEndDate;

                        const barLeft = calculatePosition(activityStart, startDate, viewMode);
                        const barWidth = calculateWidth(activityStart, visualEnd, viewMode);
                        const progressPercent = activity.progress || 0;
                        const progressWidth = (progressPercent / 100) * barWidth;

                        const projectName = projects.find(p => p.id === activity.project_id)?.name;
                        const fullLabel = projectName ? `${projectName} - ${activity.title}` : activity.title;

                        return (
                          <div key={activity.id} className="relative" style={{ height: ROW_HEIGHT }}>
                            {/* Sticky label with marquee */}
                            <div
                              className="absolute top-0 left-0 sticky z-30 bg-card flex items-center border-r border-border/50 overflow-hidden"
                              style={{ width: LABEL_WIDTH, height: ROW_HEIGHT, left: 0, position: 'sticky' }}
                            >
                              <div className="gantt-marquee-container relative w-full overflow-hidden px-2">
                                <span className="gantt-marquee-text text-sm text-foreground font-medium whitespace-nowrap inline-block">
                                  {fullLabel}
                                </span>
                              </div>
                            </div>

                            {/* Bar */}
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div
                                  className={cn(
                                    'gantt-bar absolute rounded-md cursor-pointer transition-all hover:ring-2 hover:ring-primary/50 hover:ring-offset-1',
                                    alarmState === 'critical' && 'critical-alarm'
                                  )}
                                  data-testid={`gantt-bar-${activity.id}`}
                                  data-alarm-state={alarmState}
                                  style={{
                                    left: LABEL_WIDTH + barLeft,
                                    top: (ROW_HEIGHT - BAR_HEIGHT) / 2,
                                    width: barWidth,
                                    height: BAR_HEIGHT,
                                    backgroundColor: getProjectColor(activity.project_id),
                                    border: alarmInfo.color ? `2px ${alarmState === 'pending_closure' ? 'dotted' : alarmState === 'deviation' ? 'dashed' : 'solid'} ${alarmInfo.color}` : undefined,
                                    boxShadow: alarmState === 'attention' ? `0 0 0 2px ${alarmInfo.color}44, 0 0 10px ${alarmInfo.color}88` : undefined,
                                  }}
                                  onClick={() => onEditActivity?.(activity)}
                                  role="button"
                                  tabIndex={0}
                                  aria-label={`${fullLabel} (${activity.status === 'finished' ? t.finished : t.doing})${alarmLabel ? ` - ${alarmLabel}` : ''}`}
                                  onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onEditActivity?.(activity); } }}
                                >
                                  <div
                                    className="absolute inset-y-0 left-0 rounded-l-md transition-all"
                                    style={{ width: progressWidth, backgroundColor: 'rgba(255, 255, 255, 0.35)' }}
                                  />
                                  <div
                                    className="absolute inset-y-1 left-1 rounded transition-all"
                                    style={{ width: Math.max(0, progressWidth - 8), backgroundColor: 'rgba(0, 0, 0, 0.2)' }}
                                  />
                                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white z-10">
                                    {progressPercent}%
                                  </span>
                                  {alarmState === 'attention' && (
                                    <Clock className="absolute -right-5 top-1 h-3.5 w-3.5" style={{ color: alarmInfo.color || undefined }} aria-hidden="true" />
                                  )}
                                  {alarmState === 'deviation' && (
                                    <AlertTriangle className="absolute -right-5 top-1 h-3.5 w-3.5" style={{ color: alarmInfo.color || undefined }} aria-hidden="true" />
                                  )}
                                  {alarmState === 'critical' && (
                                    <span className="absolute left-full top-0.5 ml-1 rounded px-1 py-0.5 text-[8px] font-bold leading-none text-white whitespace-nowrap" style={{ backgroundColor: alarmInfo.color || undefined }}>
                                      {t.criticalBadge}
                                    </span>
                                  )}
                                  {alarmState === 'blocked' && (
                                    <Link2 className="absolute -left-5 top-1 h-3.5 w-3.5" style={{ color: alarmInfo.color || undefined }} aria-hidden="true" />
                                  )}
                                </div>
                              </TooltipTrigger>
                              <TooltipContent
                                side="top"
                                style={{ borderColor: alarmInfo.color || undefined }}
                                data-testid={`gantt-tooltip-${activity.id}`}
                              >
                                <p className="font-medium">{fullLabel}</p>
                                {activity.status === 'finished' && (
                                  <p className="text-sm">{t.completedAt}: {format(visualEnd, 'PP')}</p>
                                )}
                                {alarmLabel && alarmMessage && (
                                  <div className="mt-1 max-w-xs" data-testid={`gantt-alarm-${alarmState}`}>
                                    <p className="text-sm font-semibold" style={{ color: alarmInfo.color || undefined }}>{alarmLabel}</p>
                                    <p className="text-sm">{alarmMessage}</p>
                                  </div>
                                )}
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
};
