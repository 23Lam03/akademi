import { useMemo, useState } from 'react';
import styles from './AgendaView.module.css';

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

const AgendaView = ({
  schedules = [],
  events = [],
  onEventClick,
  currentDate = new Date(),
}) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getWeekDates = useMemo(() => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);

    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  }, [currentDate]);

  const groupedSchedules = useMemo(() => {
    const filtered = selectedFilter === 'all' 
      ? schedules 
      : schedules.filter(s => s.classId === selectedFilter);

    const sorted = [...filtered].sort((a, b) => {
      const dayCompare = a.dayOfWeek - b.dayOfWeek;
      if (dayCompare !== 0) return dayCompare;
      return a.startTime.localeCompare(b.startTime);
    });

    const grouped = {};
    getWeekDates.forEach(date => {
      const dateKey = date.toISOString().split('T')[0];
      const dayOfWeek = date.getDay() === 0 ? 7 : date.getDay();
      grouped[dateKey] = {
        date,
        dayOfWeek,
        schedules: sorted.filter(s => s.dayOfWeek === dayOfWeek),
      };
    });

    return grouped;
  }, [schedules, selectedFilter, getWeekDates]);

  const getSubjectColor = (subjectId) => {
    return SUBJECT_COLORS[subjectId] || '#6b7280';
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      day: 'numeric',
      month: 'numeric',
    });
  };

  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const uniqueClasses = useMemo(() => {
    const classes = new Map();
    schedules.forEach(s => {
      if (!classes.has(s.classId)) {
        classes.set(s.classId, { id: s.classId, name: s.className });
      }
    });
    return Array.from(classes.values());
  }, [schedules]);

  const hasAnySchedules = Object.values(groupedSchedules).some(day => day.schedules.length > 0);

  return (
    <div className={styles.agendaViewContainer}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h3 className={styles.title}>Lịch giảng dạy tuần</h3>
          <span className={styles.subtitle}>
            {getWeekDates[0].toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })} -{' '}
            {getWeekDates[6].toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric' })}
          </span>
        </div>
        <div className={styles.filters}>
          <button
            className={`${styles.filterButton} ${selectedFilter === 'all' ? styles.active : ''}`}
            onClick={() => setSelectedFilter('all')}
          >
            Tất cả
          </button>
          {uniqueClasses.slice(0, 5).map((cls) => (
            <button
              key={cls.id}
              className={`${styles.filterButton} ${selectedFilter === cls.id ? styles.active : ''}`}
              onClick={() => setSelectedFilter(cls.id)}
            >
              {cls.name}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.agendaList}>
        {hasAnySchedules ? (
          Object.entries(groupedSchedules).map(([dateKey, { date, dayOfWeek, schedules: daySchedules }]) => (
            <div key={dateKey} className={styles.dayGroup}>
              <div className={`${styles.dayHeader} ${isToday(date) ? styles.today : ''}`}>
                <div className={styles.dayInfo}>
                  <span className={styles.dayName}>
                    {date.toLocaleDateString('vi-VN', { weekday: 'long' })}
                  </span>
                  <span className={styles.dayDate}>
                    {date.toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })}
                  </span>
                </div>
                <span className={styles.scheduleCount}>
                  {daySchedules.length} tiết
                </span>
              </div>

              <div className={styles.daySchedules}>
                {daySchedules.length > 0 ? (
                  daySchedules.map((schedule) => (
                    <div
                      key={schedule.id}
                      className={styles.scheduleItem}
                      onClick={() => onEventClick && onEventClick(schedule)}
                    >
                      <div
                        className={styles.scheduleColor}
                        style={{ backgroundColor: getSubjectColor(schedule.subjectId) }}
                      />
                      <div className={styles.scheduleContent}>
                        <div className={styles.scheduleMain}>
                          <span className={styles.subjectName}>{schedule.subjectName}</span>
                          <span className={styles.className}>{schedule.className}</span>
                        </div>
                        <div className={styles.scheduleMeta}>
                          <div className={styles.metaItem}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="10" />
                              <polyline points="12 6 12 12 16 14" />
                            </svg>
                            <span>{schedule.startTime} - {schedule.endTime}</span>
                          </div>
                          <div className={styles.metaItem}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                              <circle cx="12" cy="7" r="4" />
                            </svg>
                            <span>{schedule.teacherName}</span>
                          </div>
                          <div className={styles.metaItem}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                              <polyline points="9 22 9 12 15 12 15 22" />
                            </svg>
                            <span>{schedule.room}</span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.scheduleActions}>
                        <button className={styles.actionButton} onClick={(e) => {
                          e.stopPropagation();
                        }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className={styles.noSchedule}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>Không có tiết học</span>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className={styles.emptyState}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <p>Không có sự kiện nào</p>
            <span>Thêm lịch giảng dạy để hiển thị tại đây</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgendaView;
