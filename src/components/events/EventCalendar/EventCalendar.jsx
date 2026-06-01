import { useState, useMemo } from 'react';
import styles from './EventCalendar.module.css';

const typeColors = {
  ceremony: '#f59e0b',
  academic: '#10b981',
  cultural: '#8b5cf6',
  sports: '#f97316',
  career: '#3b82f6',
  stem: '#06b6d4',
};

function EventCalendar({ events, onDateSelect, onEventClick }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const eventsByDate = useMemo(() => {
    const map = {};
    if (events) {
      events.forEach((event) => {
        const startDate = new Date(event.startDate);
        const endDate = new Date(event.endDate);
        const current = new Date(startDate);
        while (current <= endDate) {
          const dateKey = current.toISOString().split('T')[0];
          if (!map[dateKey]) {
            map[dateKey] = [];
          }
          map[dateKey].push(event);
          current.setDate(current.getDate() + 1);
        }
      });
    }
    return map;
  }, [events]);

  const getDaysArray = () => {
    const days = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevDate = new Date(year, month, -startingDayOfWeek + i + 1);
      days.push({
        date: prevDate,
        isCurrentMonth: false,
        isToday: false,
        events: [],
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateKey = date.toISOString().split('T')[0];
      const isToday = date.getTime() === today.getTime();
      days.push({
        date,
        isCurrentMonth: true,
        isToday,
        events: eventsByDate[dateKey] || [],
      });
    }

    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const nextDate = new Date(year, month + 1, i);
      days.push({
        date: nextDate,
        isCurrentMonth: false,
        isToday: false,
        events: [],
      });
    }

    return days;
  };

  const days = getDaysArray();
  const monthName = currentDate.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });

  const weekDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.navigation}>
          <button onClick={prevMonth} className={styles.navBtn} aria-label="Tháng trước">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <h3 className={styles.monthTitle}>{monthName}</h3>
          <button onClick={nextMonth} className={styles.navBtn} aria-label="Tháng sau">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
        <button onClick={goToToday} className={styles.todayBtn}>
          Hôm nay
        </button>
      </div>

      <div className={styles.weekDays}>
        {weekDays.map((day, index) => (
          <div key={index} className={styles.weekDay}>
            {day}
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        {days.map((day, index) => (
          <div
            key={index}
            className={`${styles.day} ${!day.isCurrentMonth ? styles.otherMonth : ''} ${day.isToday ? styles.today : ''}`}
            onClick={() => onDateSelect?.(day.date)}
          >
            <span className={styles.dayNumber}>{day.date.getDate()}</span>
            {day.events.length > 0 && (
              <div className={styles.events}>
                {day.events.slice(0, 2).map((event, i) => (
                  <div
                    key={i}
                    className={styles.eventDot}
                    style={{ backgroundColor: typeColors[event.type] || '#6b7280' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick?.(event);
                    }}
                    title={event.title}
                  />
                ))}
                {day.events.length > 2 && (
                  <span className={styles.moreEvents}>+{day.events.length - 2}</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.ceremony }} />
          <span>Lễ nghi</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.academic }} />
          <span>Học thuật</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.cultural }} />
          <span>Văn hóa</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.sports }} />
          <span>Thể thao</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.career }} />
          <span>Nghề nghiệp</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.stem }} />
          <span>STEM</span>
        </div>
      </div>
    </div>
  );
}

export default EventCalendar;
