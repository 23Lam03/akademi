import { useState, useMemo } from 'react';
import styles from './CalendarView.module.css';
import WeekView from '../WeekView';
import MonthView from '../MonthView';
import DayView from '../DayView';
import AgendaView from '../AgendaView';

const CalendarView = ({
  schedules = [],
  events = [],
  onEventClick,
  onDateChange,
  viewMode: externalViewMode,
  onViewModeChange,
  currentDate: externalCurrentDate,
}) => {
  const [internalViewMode, setInternalViewMode] = useState('week');
  const [internalCurrentDate, setInternalCurrentDate] = useState(new Date());

  const viewMode = externalViewMode ?? internalViewMode;
  const setViewMode = onViewModeChange ?? setInternalViewMode;
  const currentDate = externalCurrentDate ?? internalCurrentDate;

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  const handleNavigate = (direction) => {
    const newDate = new Date(currentDate);
    switch (viewMode) {
      case 'day':
        newDate.setDate(newDate.getDate() + direction);
        break;
      case 'week':
        newDate.setDate(newDate.getDate() + direction * 7);
        break;
      case 'month':
        newDate.setMonth(newDate.getMonth() + direction);
        break;
      case 'agenda':
        newDate.setDate(newDate.getDate() + direction * 7);
        break;
      default:
        break;
    }
    if (onDateChange) {
      onDateChange(newDate);
    } else {
      setInternalCurrentDate(newDate);
    }
  };

  const handleToday = () => {
    const today = new Date();
    if (onDateChange) {
      onDateChange(today);
    } else {
      setInternalCurrentDate(today);
    }
  };

  const headerText = useMemo(() => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    switch (viewMode) {
      case 'day':
        return currentDate.toLocaleDateString('vi-VN', options);
      case 'week': {
        const startOfWeek = new Date(currentDate);
        const day = startOfWeek.getDay();
        const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
        startOfWeek.setDate(diff);
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        if (startOfWeek.getMonth() === endOfWeek.getMonth()) {
          return `Tuần ${startOfWeek.getDate()} - ${endOfWeek.getDate()} tháng ${startOfWeek.getMonth() + 1} năm ${startOfWeek.getFullYear()}`;
        }
        return `${startOfWeek.getDate()}/${startOfWeek.getMonth() + 1} - ${endOfWeek.getDate()}/${endOfWeek.getMonth() + 1}/${endOfWeek.getFullYear()}`;
      }
      case 'month':
        return currentDate.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });
      case 'agenda': {
        const startOfWeek = new Date(currentDate);
        const day = startOfWeek.getDay();
        const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
        startOfWeek.setDate(diff);
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        return `Danh sách - ${startOfWeek.toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })} - ${endOfWeek.toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric' })}`;
      }
      default:
        return currentDate.toLocaleDateString('vi-VN', options);
    }
  }, [currentDate, viewMode]);

  const viewModes = [
    { id: 'day', label: 'Ngày' },
    { id: 'week', label: 'Tuần' },
    { id: 'month', label: 'Tháng' },
    { id: 'agenda', label: 'Lịch biểu' },
  ];

  const renderView = () => {
    switch (viewMode) {
      case 'day':
        return (
          <DayView
            schedules={schedules}
            events={events}
            onEventClick={onEventClick}
            currentDate={currentDate}
          />
        );
      case 'week':
        return (
          <WeekView
            schedules={schedules}
            events={events}
            onEventClick={onEventClick}
            currentDate={currentDate}
          />
        );
      case 'month':
        return (
          <MonthView
            schedules={schedules}
            events={events}
            onEventClick={onEventClick}
            currentDate={currentDate}
          />
        );
      case 'agenda':
        return (
          <AgendaView
            schedules={schedules}
            events={events}
            onEventClick={onEventClick}
            currentDate={currentDate}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.calendarContainer}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h2 className={styles.title}>Lịch giảng dạy</h2>
          <p className={styles.subtitle}>{headerText}</p>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.addButton} type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Thêm sự kiện</span>
          </button>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.navigation}>
          <button className={styles.navButton} onClick={() => handleNavigate(-1)} type="button" aria-label="Quay lại">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className={styles.todayButton} onClick={handleToday} type="button">
            Hôm nay
          </button>
          <button className={styles.navButton} onClick={() => handleNavigate(1)} type="button" aria-label="Tiếp theo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className={styles.viewModeTabs}>
          {viewModes.map((mode) => (
            <button
              key={mode.id}
              className={`${styles.viewModeTab} ${viewMode === mode.id ? styles.active : ''}`}
              onClick={() => handleViewModeChange(mode.id)}
              type="button"
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className={styles.viewModeSelector}>
          <select
            className={styles.select}
            value={viewMode}
            onChange={(e) => handleViewModeChange(e.target.value)}
          >
            {viewModes.map((mode) => (
              <option key={mode.id} value={mode.id}>
                {mode.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.calendarBody}>
        {renderView()}
      </div>
    </div>
  );
};

export default CalendarView;
