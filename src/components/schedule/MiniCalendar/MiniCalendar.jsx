import { useMemo } from 'react';
import styles from './MiniCalendar.module.css';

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

const MiniCalendar = ({
  currentDate = new Date(),
  events = [],
  schedules = [],
  onDateSelect,
}) => {
  const monthData = useMemo(() => {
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

    return { weeks, year, month };
  }, [currentDate]);

  const getEventsForDay = (date) => {
    const dayOfWeek = date.getDay() === 0 ? 7 : date.getDay();
    const daySchedules = schedules.filter(s => s.dayOfWeek === dayOfWeek);
    return [...daySchedules];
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

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    if (onDateSelect) {
      onDateSelect(newDate);
    }
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    if (onDateSelect) {
      onDateSelect(newDate);
    }
  };

  const handleDateClick = (date) => {
    if (onDateSelect) {
      onDateSelect(date);
    }
  };

  const monthName = currentDate.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });

  return (
    <div className={styles.miniCalendarContainer}>
      <div className={styles.header}>
        <button className={styles.navButton} onClick={handlePrevMonth} type="button" aria-label="Tháng trước">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span className={styles.monthTitle}>{monthName}</span>
        <button className={styles.navButton} onClick={handleNextMonth} type="button" aria-label="Tháng sau">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className={styles.weekDays}>
        {DAYS_OF_WEEK.map((day, index) => (
          <div key={day} className={`${styles.weekDay} ${index === 6 ? styles.sunday : ''}`}>
            {day}
          </div>
        ))}
      </div>

      <div className={styles.days}>
        {monthData.weeks.map((week, weekIndex) => (
          <div key={weekIndex} className={styles.week}>
            {week.map((date, dayIndex) => {
              const dayEvents = getEventsForDay(date);
              const isCurrentMonthDay = isCurrentMonth(date);
              const isTodayDay = isToday(date);

              return (
                <div
                  key={dayIndex}
                  className={`${styles.day} ${!isCurrentMonthDay ? styles.otherMonth : ''} ${isTodayDay ? styles.today : ''} ${dayIndex === 6 ? styles.sunday : ''}`}
                  onClick={() => handleDateClick(date)}
                >
                  <span className={styles.dayNumber}>{date.getDate()}</span>
                  {dayEvents.length > 0 && (
                    <div className={styles.eventDots}>
                      {dayEvents.slice(0, 3).map((event, eventIndex) => (
                        <span
                          key={eventIndex}
                          className={styles.eventDot}
                          style={{ backgroundColor: getSubjectColor(event.subjectId) }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className={styles.legend}>
        <span className={styles.legendTitle}>Chú thích:</span>
        <div className={styles.legendItems}>
          {Object.entries(SUBJECT_COLORS).slice(0, 5).map(([subject, color]) => (
            <div key={subject} className={styles.legendItem}>
              <span className={styles.legendDot} style={{ backgroundColor: color }} />
              <span className={styles.legendLabel}>{subject}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MiniCalendar;
