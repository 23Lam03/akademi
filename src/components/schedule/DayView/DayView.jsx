import { useMemo, useState } from 'react';
import styles from './DayView.module.css';

const HOURS = [
  { hour: 7, label: '07:00' },
  { hour: 8, label: '08:00' },
  { hour: 9, label: '09:00' },
  { hour: 10, label: '10:00' },
  { hour: 11, label: '11:00' },
  { hour: 12, label: '12:00' },
  { hour: 13, label: '13:00' },
  { hour: 14, label: '14:00' },
  { hour: 15, label: '15:00' },
  { hour: 16, label: '16:00' },
  { hour: 17, label: '17:00' },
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

const DayView = ({
  schedules = [],
  events = [],
  onEventClick,
  currentDate = new Date(),
}) => {
  const [tooltipData, setTooltipData] = useState(null);

  const dayOfWeek = currentDate.getDay() === 0 ? 7 : currentDate.getDay();

  const daySchedules = useMemo(() => {
    return schedules.filter(schedule => schedule.dayOfWeek === dayOfWeek);
  }, [schedules, dayOfWeek]);

  const getSubjectColor = (subjectId) => {
    return SUBJECT_COLORS[subjectId] || '#6b7280';
  };

  const parseTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const getEventPosition = (schedule) => {
    const startMinutes = parseTime(schedule.startTime);
    const endMinutes = parseTime(schedule.endTime);
    const dayStartMinutes = 7 * 60;
    const totalMinutes = 10 * 60;

    const top = ((startMinutes - dayStartMinutes) / totalMinutes) * 100;
    const height = ((endMinutes - startMinutes) / totalMinutes) * 100;

    return { top: `${top}%`, height: `${height}%` };
  };

  const isToday = () => {
    const today = new Date();
    return (
      currentDate.getDate() === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const currentTimePosition = () => {
    if (!isToday()) return null;
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    if (hours < 7 || hours >= 18) return null;

    const dayStartMinutes = 7 * 60;
    const totalMinutes = 10 * 60;
    const currentMinutes = hours * 60 + minutes;

    return ((currentMinutes - dayStartMinutes) / totalMinutes) * 100;
  };

  const handleEventHover = (schedule, e) => {
    const rect = e.target.getBoundingClientRect();
    setTooltipData({
      schedule,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  };

  const handleEventLeave = () => {
    setTooltipData(null);
  };

  const formatDate = () => {
    return currentDate.toLocaleDateString('vi-VN', {
      weekday: 'long',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className={styles.dayViewContainer}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          {isToday() ? 'Hôm nay' : formatDate()}
        </h3>
        <span className={styles.scheduleCount}>
          {daySchedules.length} tiết học
        </span>
      </div>

      <div className={styles.timeline}>
        {/* Current Time Line */}
        {currentTimePosition() !== null && (
          <div
            className={styles.currentTimeLine}
            style={{ top: `${currentTimePosition()}%` }}
          >
            <div className={styles.currentTimeDot} />
            <div className={styles.currentTimeBar} />
            <span className={styles.currentTimeLabel}>
              {new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        )}

        {/* Hour Grid */}
        <div className={styles.hoursGrid}>
          {HOURS.map((hour) => (
            <div key={hour.hour} className={styles.hourRow}>
              <div className={styles.hourLabel}>
                <span>{hour.label}</span>
              </div>
              <div className={styles.hourLine} />
            </div>
          ))}
        </div>

        {/* Events */}
        <div className={styles.eventsContainer}>
          {daySchedules.map((schedule) => {
            const position = getEventPosition(schedule);
            return (
              <div
                key={schedule.id}
                className={styles.eventBlock}
                style={{
                  backgroundColor: getSubjectColor(schedule.subjectId),
                  top: position.top,
                  height: position.height,
                }}
                onClick={() => onEventClick && onEventClick(schedule)}
                onMouseEnter={(e) => handleEventHover(schedule, e)}
                onMouseLeave={handleEventLeave}
              >
                <div className={styles.eventContent}>
                  <span className={styles.eventSubject}>{schedule.subjectName}</span>
                  <span className={styles.eventTime}>
                    {schedule.startTime} - {schedule.endTime}
                  </span>
                  <span className={styles.eventClass}>{schedule.className}</span>
                  <span className={styles.eventRoom}>{schedule.room}</span>
                  <span className={styles.eventTeacher}>{schedule.teacherName}</span>
                </div>
              </div>
            );
          })}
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
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{tooltipData.schedule.startTime} - {tooltipData.schedule.endTime}</span>
            </div>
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
          </div>
        </div>
      )}

      {/* Empty State */}
      {daySchedules.length === 0 && (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <p>Không có tiết học nào trong ngày này</p>
        </div>
      )}
    </div>
  );
};

export default DayView;
