import { useState, useEffect, useRef, useMemo } from 'react';
import styles from './WeekView.module.css';

const PERIODS = [
  { period: 1, startTime: '07:00', endTime: '07:45', label: 'Tiết 1' },
  { period: 2, startTime: '07:50', endTime: '08:35', label: 'Tiết 2' },
  { period: 3, startTime: '08:40', endTime: '09:25', label: 'Tiết 3' },
  { period: 4, startTime: '09:45', endTime: '10:30', label: 'Tiết 4' },
  { period: 5, startTime: '10:35', endTime: '11:20', label: 'Tiết 5' },
  { period: 6, startTime: '11:25', endTime: '12:10', label: 'Tiết 6' },
];

const DAYS = [
  { dayOfWeek: 2, label: 'Thứ 2' },
  { dayOfWeek: 3, label: 'Thứ 3' },
  { dayOfWeek: 4, label: 'Thứ 4' },
  { dayOfWeek: 5, label: 'Thứ 5' },
  { dayOfWeek: 6, label: 'Thứ 6' },
  { dayOfWeek: 7, label: 'Thứ 7' },
];

const SUBJECT_COLORS = {
  toan: '#3b82f6',
  van: '#10b981',
  anh: '#f59e0b',
  ly: '#8b5cf6',
  hoa: '#ef4444',
  sinh: '#06b6d4',
  su: '#f97316',
  dia: '#84cc16',
  gdcd: '#ec4899',
  cn: '#6366f1',
  tin: '#14b8a6',
  td: '#a855f7',
  amnhac: '#f43f5e',
  mythuat: '#d946ef',
  qd: '#0ea5e9',
};

const WeekView = ({
  schedules = [],
  events = [],
  onEventClick,
  onEventDrop,
  onSlotSelect,
  currentDate = new Date(),
}) => {
  const [draggedEvent, setDraggedEvent] = useState(null);
  const [dragOverCell, setDragOverCell] = useState(null);
  const [tooltipData, setTooltipData] = useState(null);
  const [currentTimePosition, setCurrentTimePosition] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const updateCurrentTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      if (hours >= 7 && hours < 13) {
        const startHour = 7;
        const totalMinutes = (hours - startHour) * 60 + minutes;
        const percentage = (totalMinutes / (6 * 60 + 10)) * 100;
        setCurrentTimePosition(Math.min(percentage, 100));
      } else {
        setCurrentTimePosition(null);
      }
    };

    updateCurrentTime();
    const interval = setInterval(updateCurrentTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const weekDates = useMemo(() => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);

    return DAYS.map((d, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);
      return { ...d, date };
    });
  }, [currentDate]);

  const getSchedulesForCell = (dayOfWeek, period) => {
    return schedules.filter(
      (schedule) =>
        schedule.dayOfWeek === dayOfWeek &&
        schedule.period === period
    );
  };

  const getSchedulesForDayPeriod = (dayOfWeek, period) => {
    return PERIODS.filter(p => p.period === period).flatMap(p => 
      schedules.filter(
        (schedule) =>
          schedule.dayOfWeek === dayOfWeek &&
          schedule.startTime === p.startTime
      )
    );
  };

  const getSubjectColor = (subjectId) => {
    return SUBJECT_COLORS[subjectId] || '#6b7280';
  };

  const handleDragStart = (e, schedule) => {
    setDraggedEvent(schedule);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', schedule.id);
    e.target.classList.add(styles.dragging);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove(styles.dragging);
    setDraggedEvent(null);
    setDragOverCell(null);
  };

  const handleDragOver = (e, dayOfWeek, period) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverCell({ dayOfWeek, period });
  };

  const handleDragLeave = () => {
    setDragOverCell(null);
  };

  const handleDrop = (e, dayOfWeek, period) => {
    e.preventDefault();
    if (draggedEvent) {
      const newStartTime = PERIODS.find(p => p.period === period)?.startTime;
      const newEndTime = PERIODS.find(p => p.period === period)?.endTime;
      
      if (onEventDrop) {
        onEventDrop(draggedEvent.id, dayOfWeek, period, newStartTime, newEndTime);
      }
    } else {
      if (onSlotSelect) {
        onSlotSelect(dayOfWeek, period);
      }
    }
    setDraggedEvent(null);
    setDragOverCell(null);
  };

  const handleCellClick = (dayOfWeek, period) => {
    if (!draggedEvent && onSlotSelect) {
      onSlotSelect(dayOfWeek, period);
    }
  };

  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isCurrentTimeCell = (dayOfWeek, period) => {
    if (!currentTimePosition) return false;
    const now = new Date();
    const day = now.getDay();
    return day === dayOfWeek;
  };

  const renderTooltip = (schedule, e) => {
    const rect = e.target.getBoundingClientRect();
    setTooltipData({
      schedule,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  };

  return (
    <div className={styles.weekViewContainer}>
      <div className={styles.gridWrapper} ref={gridRef}>
        <div className={styles.grid}>
          {/* Header Row */}
          <div className={styles.headerRow}>
            <div className={styles.periodHeader}>Tiết</div>
            {weekDates.map(({ dayOfWeek, label, date }) => (
              <div
                key={dayOfWeek}
                className={`${styles.dayHeader} ${isToday(date) ? styles.today : ''}`}
              >
                <span className={styles.dayLabel}>{label}</span>
                <span className={styles.dateLabel}>{date.getDate()}</span>
              </div>
            ))}
          </div>

          {/* Time Grid */}
          <div className={styles.timeGrid}>
            {/* Current Time Indicator */}
            {currentTimePosition !== null && (
              <div
                className={styles.currentTimeLine}
                style={{
                  top: `calc(${currentTimePosition}% + 48px)`,
                }}
              >
                <div className={styles.currentTimeDot} />
                <div className={styles.currentTimeBar} />
              </div>
            )}

            {/* Period Rows */}
            {PERIODS.map((period) => (
              <div key={period.period} className={styles.periodRow}>
                <div className={styles.periodLabel}>
                  <span className={styles.periodNumber}>{period.label}</span>
                  <span className={styles.periodTime}>
                    {period.startTime}-{period.endTime}
                  </span>
                </div>
                {weekDates.map(({ dayOfWeek, date }) => {
                  const cellSchedules = getSchedulesForDayPeriod(dayOfWeek, period.period);
                  const isOver = dragOverCell?.dayOfWeek === dayOfWeek && dragOverCell?.period === period.period;
                  const isCurrentCell = isCurrentTimeCell(dayOfWeek, period.period);

                  return (
                    <div
                      key={`${dayOfWeek}-${period.period}`}
                      className={`${styles.cell} ${isOver ? styles.dragOver : ''} ${isCurrentCell ? styles.currentCell : ''}`}
                      onDragOver={(e) => handleDragOver(e, dayOfWeek, period.period)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, dayOfWeek, period.period)}
                      onClick={() => handleCellClick(dayOfWeek, period.period)}
                    >
                      {cellSchedules.map((schedule) => (
                        <div
                          key={schedule.id}
                          className={`${styles.eventBlock} ${draggedEvent?.id === schedule.id ? styles.dragging : ''}`}
                          style={{
                            backgroundColor: getSubjectColor(schedule.subjectId),
                          }}
                          draggable
                          onDragStart={(e) => handleDragStart(e, schedule)}
                          onDragEnd={handleDragEnd}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onEventClick) onEventClick(schedule);
                          }}
                          onMouseEnter={(e) => renderTooltip(schedule, e)}
                          onMouseLeave={() => setTooltipData(null)}
                        >
                          <div className={styles.eventContent}>
                            <span className={styles.eventSubject}>{schedule.subjectName}</span>
                            <span className={styles.eventClass}>{schedule.className}</span>
                            <span className={styles.eventRoom}>{schedule.room}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltipData && (
        <div
          className={styles.tooltip}
          style={{
            left: tooltipData.x,
            top: tooltipData.y,
          }}
        >
          <div className={styles.tooltipHeader}>
            <span
              className={styles.tooltipColor}
              style={{ backgroundColor: getSubjectColor(tooltipData.schedule.subjectId) }}
            />
            <span className={styles.tooltipSubject}>{tooltipData.schedule.subjectName}</span>
          </div>
          <div className={styles.tooltipBody}>
            <div className={styles.tooltipRow}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span>{tooltipData.schedule.className}</span>
            </div>
            <div className={styles.tooltipRow}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{tooltipData.schedule.teacherName}</span>
            </div>
            <div className={styles.tooltipRow}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span>{tooltipData.schedule.room}</span>
            </div>
            <div className={styles.tooltipRow}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{tooltipData.schedule.startTime} - {tooltipData.schedule.endTime}</span>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {schedules.length === 0 && (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <p>Không có lịch giảng dạy trong tuần này</p>
        </div>
      )}

      {/* Legend */}
      <div className={styles.legend}>
        <span className={styles.legendTitle}>Màu môn học:</span>
        {Object.entries(SUBJECT_COLORS).slice(0, 8).map(([subject, color]) => (
          <div key={subject} className={styles.legendItem}>
            <span className={styles.legendColor} style={{ backgroundColor: color }} />
            <span className={styles.legendLabel}>{subject}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeekView;
