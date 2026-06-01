import { useState, useCallback, useMemo } from 'react';
import { mockActivities } from '../../../data/mock/mockActivities';
import styles from './CalendarWidget.module.css';

const ChevronLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const MONTHS = [
  'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
  'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
];

const CalendarWidget = () => {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(null);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const daysInMonth = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

    const days = [];

    // Previous month days
    const prevMonth = new Date(currentYear, currentMonth, 0);
    const prevMonthDays = prevMonth.getDate();
    for (let i = startingDay - 1; i >= 0; i--) {
      days.push({
        day: prevMonthDays - i,
        currentMonth: false,
        date: new Date(currentYear, currentMonth - 1, prevMonthDays - i)
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        currentMonth: true,
        date: new Date(currentYear, currentMonth, i)
      });
    }

    // Next month days
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        currentMonth: false,
        date: new Date(currentYear, currentMonth + 1, i)
      });
    }

    return days;
  }, [currentYear, currentMonth]);

  const eventsByDate = useMemo(() => {
    const eventsMap = {};
    mockActivities.forEach(activity => {
      const startDate = new Date(activity.startDate);
      const dateKey = `${startDate.getFullYear()}-${startDate.getMonth()}-${startDate.getDate()}`;
      if (!eventsMap[dateKey]) {
        eventsMap[dateKey] = [];
      }
      eventsMap[dateKey].push(activity);
    });
    return eventsMap;
  }, []);

  const getEventsForDate = useCallback((date) => {
    const dateKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    return eventsByDate[dateKey] || [];
  }, [eventsByDate]);

  const isToday = useCallback((date) => {
    const t = new Date();
    return date.getDate() === t.getDate() &&
           date.getMonth() === t.getMonth() &&
           date.getFullYear() === t.getFullYear();
  }, []);

  const handlePrevMonth = useCallback(() => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    setSelectedDate(null);
  }, [currentYear, currentMonth]);

  const handleNextMonth = useCallback(() => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    setSelectedDate(null);
  }, [currentYear, currentMonth]);

  const handleDayClick = useCallback((day, event) => {
    if (!day.currentMonth) return;

    const rect = event.currentTarget.getBoundingClientRect();
    setSelectedDate(day.date);
    setPopupPosition({
      x: rect.left + rect.width / 2,
      y: rect.bottom + 8
    });
  }, []);

  const handleClosePopup = useCallback(() => {
    setSelectedDate(null);
  }, []);

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Lịch tháng</h3>
      </div>

      <div className={styles.calendarHeader}>
        <button className={styles.navButton} onClick={handlePrevMonth} aria-label="Tháng trước">
          <ChevronLeftIcon />
        </button>
        <span className={styles.monthYear}>
          {MONTHS[currentMonth]} {currentYear}
        </span>
        <button className={styles.navButton} onClick={handleNextMonth} aria-label="Tháng sau">
          <ChevronRightIcon />
        </button>
      </div>

      <div className={styles.weekdays}>
        {WEEKDAYS.map(day => (
          <div key={day} className={styles.weekday}>{day}</div>
        ))}
      </div>

      <div className={styles.days}>
        {daysInMonth.map((day, index) => {
          const events = getEventsForDate(day.date);
          const hasEvents = events.length > 0;
          const todayClass = isToday(day.date) ? styles.today : '';
          const selectedClass = selectedDate &&
            day.date.getDate() === selectedDate.getDate() &&
            day.date.getMonth() === selectedDate.getMonth() &&
            day.date.getFullYear() === selectedDate.getFullYear()
            ? styles.selected
            : '';

          return (
            <button
              key={index}
              className={`${styles.day} ${!day.currentMonth ? styles.otherMonth : ''} ${todayClass} ${selectedClass}`}
              onClick={(e) => handleDayClick(day, e)}
              disabled={!day.currentMonth}
            >
              <span className={styles.dayNumber}>{day.day}</span>
              {hasEvents && day.currentMonth && (
                <div className={styles.eventDots}>
                  {events.slice(0, 3).map((event, i) => (
                    <span
                      key={i}
                      className={`${styles.dot} ${styles[`dot${event.status === 'completed' ? 'Green' : 'Blue'}`]}`}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <div
          className={styles.popup}
          style={{
            left: popupPosition.x,
            top: popupPosition.y,
          }}
        >
          <div className={styles.popupHeader}>
            <span className={styles.popupDate}>
              {selectedDate.getDate()} {MONTHS[selectedDate.getMonth()]} {selectedDate.getFullYear()}
            </span>
            <button className={styles.popupClose} onClick={handleClosePopup}>
              <CloseIcon />
            </button>
          </div>
          <div className={styles.popupContent}>
            {selectedEvents.length === 0 ? (
              <p className={styles.noEvents}>Không có sự kiện</p>
            ) : (
              selectedEvents.map(event => (
                <div key={event.id} className={styles.eventItem}>
                  <span className={`${styles.eventStatus} ${styles[`status${event.status}`]}`}>
                    {event.status === 'completed' ? 'Đã diễn ra' : event.status === 'upcoming' ? 'Sắp diễn ra' : 'Đang hoạt động'}
                  </span>
                  <p className={styles.eventTitle}>{event.title}</p>
                  <p className={styles.eventLocation}>{event.location}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarWidget;
