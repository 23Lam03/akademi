import { useState, useMemo } from 'react';
import styles from './ActivityCalendar.module.css';

const typeColors = {
  sports: '#3b82f6',
  art: '#8b5cf6',
  academic: '#10b981',
  volunteer: '#f97316',
  soft_skills: '#ec4899',
};

function ActivityCalendar({ activities, onDayClick, selectedDate }) {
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

  const activitiesByDate = useMemo(() => {
    const map = {};
    if (activities) {
      activities.forEach((activity) => {
        const startDate = new Date(activity.startDate);
        const endDate = new Date(activity.endDate);
        const current = new Date(startDate);
        while (current <= endDate) {
          const dateKey = current.toISOString().split('T')[0];
          if (!map[dateKey]) {
            map[dateKey] = [];
          }
          map[dateKey].push(activity);
          current.setDate(current.getDate() + 1);
        }
      });
    }
    return map;
  }, [activities]);

  const getDaysArray = () => {
    const days = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevDate = new Date(year, month, -startingDayOfWeek + i + 1);
      days.push({
        date: prevDate,
        isCurrentMonth: false,
        isToday: false,
        isSelected: false,
        activities: [],
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateKey = date.toISOString().split('T')[0];
      const isToday = date.getTime() === today.getTime();
      const isSelected = selectedDate && date.toISOString().split('T')[0] === selectedDate;
      days.push({
        date,
        isCurrentMonth: true,
        isToday,
        isSelected,
        activities: activitiesByDate[dateKey] || [],
      });
    }

    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const nextDate = new Date(year, month + 1, i);
      days.push({
        date: nextDate,
        isCurrentMonth: false,
        isToday: false,
        isSelected: false,
        activities: [],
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
            className={`${styles.day} ${!day.isCurrentMonth ? styles.otherMonth : ''} ${day.isToday ? styles.today : ''} ${day.isSelected ? styles.selected : ''}`}
            onClick={() => onDayClick?.(day.date)}
          >
            <span className={styles.dayNumber}>{day.date.getDate()}</span>
            {day.activities.length > 0 && (
              <div className={styles.dots}>
                {day.activities.slice(0, 3).map((activity, i) => (
                  <span
                    key={i}
                    className={styles.dot}
                    style={{ backgroundColor: typeColors[activity.type] || '#6b7280' }}
                  />
                ))}
                {day.activities.length > 3 && (
                  <span className={styles.moreDots}>+{day.activities.length - 3}</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.sports }} />
          <span>Thể thao</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.art }} />
          <span>Nghệ thuật</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.academic }} />
          <span>Học thuật</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.volunteer }} />
          <span>Tình nguyện</span>
        </div>
        <div className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: typeColors.soft_skills }} />
          <span>Kỹ năng mềm</span>
        </div>
      </div>
    </div>
  );
}

export default ActivityCalendar;
