import { useMemo, useState } from 'react';
import styles from './ScheduleTimeline.module.css';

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

const ScheduleTimeline = ({
  schedules = [],
  events = [],
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('morning');
  const [tooltipData, setTooltipData] = useState(null);

  const currentDate = new Date();
  const weekDates = useMemo(() => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      return date;
    });
  }, []);

  const dayNames = ['CN', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

  const morningSchedules = useMemo(() => {
    return schedules.filter(s => {
      const startHour = parseInt(s.startTime.split(':')[0], 10);
      return startHour >= 7 && startHour < 12;
    });
  }, [schedules]);

  const afternoonSchedules = useMemo(() => {
    return schedules.filter(s => {
      const startHour = parseInt(s.startTime.split(':')[0], 10);
      return startHour >= 12 && startHour < 18;
    });
  }, [schedules]);

  const displayedSchedules = selectedPeriod === 'morning' ? morningSchedules : afternoonSchedules;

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
    
    let dayStartMinutes, totalMinutes;
    if (selectedPeriod === 'morning') {
      dayStartMinutes = 7 * 60;
      totalMinutes = 5 * 60;
    } else {
      dayStartMinutes = 12 * 60;
      totalMinutes = 5 * 60;
    }

    const top = ((startMinutes - dayStartMinutes) / totalMinutes) * 100;
    const height = ((endMinutes - startMinutes) / totalMinutes) * 100;

    return {
      top: `${Math.max(0, Math.min(top, 100))}%`,
      height: `${Math.max(2, Math.min(height, 100 - top))}%`
    };
  };

  const getDayPosition = (schedule) => {
    const dayOfWeek = schedule.dayOfWeek === 0 ? 6 : schedule.dayOfWeek - 1;
    return `${(dayOfWeek / 7) * 100}%`;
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

  const isToday = (index) => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    return index === dayOfWeek;
  };

  return (
    <div className={styles.timelineContainer}>
      <div className={styles.header}>
        <h3 className={styles.title}>Timeline giảng dạy</h3>
        <div className={styles.periodTabs}>
          <button
            className={`${styles.periodTab} ${selectedPeriod === 'morning' ? styles.active : ''}`}
            onClick={() => setSelectedPeriod('morning')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            <span>Buổi sáng (7:00 - 12:00)</span>
          </button>
          <button
            className={`${styles.periodTab} ${selectedPeriod === 'afternoon' ? styles.active : ''}`}
            onClick={() => setSelectedPeriod('afternoon')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <span>Buổi chiều (12:00 - 17:00)</span>
          </button>
        </div>
      </div>

      <div className={styles.timeline}>
        {/* Day Headers */}
        <div className={styles.dayHeaders}>
          <div className={styles.timeAxis}></div>
          {weekDates.map((date, index) => (
            <div
              key={index}
              className={`${styles.dayHeader} ${isToday(index + 1) ? styles.today : ''} ${index === 0 ? styles.sunday : ''}`}
            >
              <span className={styles.dayName}>{dayNames[index + 1]}</span>
              <span className={styles.dayDate}>{date.getDate()}</span>
            </div>
          ))}
        </div>

        {/* Timeline Grid */}
        <div className={styles.timelineGrid}>
          {/* Time Axis */}
          <div className={styles.timeAxis}>
            {selectedPeriod === 'morning' ? (
              <>
                <div className={styles.timeMarker} style={{ top: '0%' }}>7:00</div>
                <div className={styles.timeMarker} style={{ top: '20%' }}>8:00</div>
                <div className={styles.timeMarker} style={{ top: '40%' }}>9:00</div>
                <div className={styles.timeMarker} style={{ top: '60%' }}>10:00</div>
                <div className={styles.timeMarker} style={{ top: '80%' }}>11:00</div>
                <div className={styles.timeMarker} style={{ top: '100%' }}>12:00</div>
              </>
            ) : (
              <>
                <div className={styles.timeMarker} style={{ top: '0%' }}>12:00</div>
                <div className={styles.timeMarker} style={{ top: '20%' }}>13:00</div>
                <div className={styles.timeMarker} style={{ top: '40%' }}>14:00</div>
                <div className={styles.timeMarker} style={{ top: '60%' }}>15:00</div>
                <div className={styles.timeMarker} style={{ top: '80%' }}>16:00</div>
                <div className={styles.timeMarker} style={{ top: '100%' }}>17:00</div>
              </>
            )}
          </div>

          {/* Day Columns */}
          <div className={styles.dayColumns}>
            {weekDates.map((date, index) => (
              <div
                key={index}
                className={`${styles.dayColumn} ${isToday(index + 1) ? styles.today : ''}`}
              >
                {/* Hour Lines */}
                <div className={styles.hourLines}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className={styles.hourLine} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Events Layer */}
          <div className={styles.eventsLayer}>
            {displayedSchedules.map((schedule) => {
              const position = getEventPosition(schedule);
              const dayPosition = getDayPosition(schedule);
              
              return (
                <div
                  key={schedule.id}
                  className={styles.eventBlock}
                  style={{
                    backgroundColor: getSubjectColor(schedule.subjectId),
                    top: position.top,
                    left: dayPosition,
                    width: `${100 / 7 - 2}%`,
                    height: position.height,
                  }}
                  onMouseEnter={(e) => handleEventHover(schedule, e)}
                  onMouseLeave={handleEventLeave}
                >
                  <div className={styles.eventContent}>
                    <span className={styles.eventSubject}>{schedule.subjectName}</span>
                    <span className={styles.eventTime}>{schedule.startTime}</span>
                  </div>
                </div>
              );
            })}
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
              </svg>
              <span>{tooltipData.schedule.className}</span>
            </div>
            <div className={styles.tooltipRow}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{tooltipData.schedule.startTime} - {tooltipData.schedule.endTime}</span>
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
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{tooltipData.schedule.teacherName}</span>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {displayedSchedules.length === 0 && (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <p>Không có lịch giảng dạy trong buổi này</p>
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

export default ScheduleTimeline;
