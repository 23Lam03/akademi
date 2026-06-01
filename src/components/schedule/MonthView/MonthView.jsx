import { useMemo } from 'react';
import styles from './MonthView.module.css';

const DAYS_OF_WEEK = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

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

const MonthView = ({
  schedules = [],
  events = [],
  onEventClick,
  currentDate = new Date(),
}) => {
  const getMonthData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    const dayOfWeek = firstDay.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    startDate.setDate(firstDay.getDate() + diff);

    const weeks = [];
    let currentWeek = [];
    let current = new Date(startDate);

    while (current <= lastDay || currentWeek.length > 0) {
      currentWeek.push(new Date(current));
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      current.setDate(current.getDate() + 1);
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        const nextDay = new Date(current);
        nextDay.setDate(current.getDate() + 1);
        currentWeek.push(new Date(nextDay));
        current = nextDay;
      }
      weeks.push(currentWeek);
    }

    return { weeks, firstDay, lastDay };
  }, [currentDate]);

  const getSchedulesForDay = (date) => {
    const dayOfWeek = date.getDay() === 0 ? 7 : date.getDay();
    return schedules.filter(schedule => schedule.dayOfWeek === dayOfWeek);
  };

  const getSubjectColor = (subjectId) => {
    return SUBJECT_COLORS[subjectId] || '#6b7280';
  };

  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isCurrentMonth = (date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const handleDayClick = (date) => {
    if (onEventClick) {
      const daySchedules = getSchedulesForDay(date);
      onEventClick({ date, schedules: daySchedules });
    }
  };

  return (
    <div className={styles.monthViewContainer}>
      <div className={styles.calendar}>
        {/* Header */}
        <div className={styles.header}>
          {DAYS_OF_WEEK.map((day, index) => (
            <div key={day} className={styles.dayOfWeekHeader}>
              <span className={index === 6 ? styles.sunday : ''}>{day}</span>
            </div>
          ))}
        </div>

        {/* Weeks */}
        <div className={styles.weeks}>
          {getMonthData.weeks.map((week, weekIndex) => (
            <div key={weekIndex} className={styles.week}>
              {week.map((date, dayIndex) => {
                const daySchedules = getSchedulesForDay(date);
                const isCurrentMonthDay = isCurrentMonth(date);
                const isTodayDay = isToday(date);
                const maxVisibleEvents = 3;
                const visibleEvents = daySchedules.slice(0, maxVisibleEvents);
                const overflowCount = daySchedules.length - maxVisibleEvents;

                return (
                  <div
                    key={dayIndex}
                    className={`${styles.day} ${!isCurrentMonthDay ? styles.otherMonth : ''} ${isTodayDay ? styles.today : ''} ${dayIndex === 6 ? styles.sunday : ''}`}
                    onClick={() => handleDayClick(date)}
                  >
                    <div className={styles.dayHeader}>
                      <span className={styles.dayNumber}>{date.getDate()}</span>
                    </div>
                    <div className={styles.events}>
                      {visibleEvents.map((schedule) => (
                        <div
                          key={schedule.id}
                          className={styles.eventDot}
                          style={{ backgroundColor: getSubjectColor(schedule.subjectId) }}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onEventClick) onEventClick(schedule);
                          }}
                          title={`${schedule.subjectName} - ${schedule.className}`}
                        />
                      ))}
                      {overflowCount > 0 && (
                        <span className={styles.overflow}>+{overflowCount}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Event List for Selected Day */}
      {events.length > 0 && (
        <div className={styles.eventList}>
          <h3 className={styles.eventListTitle}>Sự kiện trong tháng</h3>
          <div className={styles.events}>
            {events.slice(0, 5).map((event) => (
              <div
                key={event.id}
                className={styles.eventItem}
                onClick={() => onEventClick && onEventClick(event)}
              >
                <span
                  className={styles.eventColor}
                  style={{ backgroundColor: getSubjectColor(event.subjectId) }}
                />
                <div className={styles.eventDetails}>
                  <span className={styles.eventSubject}>{event.subjectName}</span>
                  <span className={styles.eventMeta}>
                    {event.className} - {event.room}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {schedules.length === 0 && events.length === 0 && (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <p>Không có lịch giảng dạy trong tháng này</p>
        </div>
      )}
    </div>
  );
};

export default MonthView;
