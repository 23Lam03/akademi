import { useState, useMemo } from 'react';
import styles from './TeacherSchedule.module.css';
import WeekView from '../WeekView';

const SubjectColors = {
  toan: '#3b82f6',
  van: '#8b5cf6',
  anh: '#10b981',
  ly: '#f59e0b',
  hoa: '#ef4444',
  sinh: '#06b6d4',
  su: '#6366f1',
  dia: '#14b8a6',
  gdcd: '#a855f7',
  cn: '#f97316',
  tin: '#64748b',
  td: '#22c55e',
  amnhac: '#ec4899',
  mythuat: '#f43f5e',
  qd: '#78716c',
};

const ChevronLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 15L7 10L12 5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M8 5L13 10L8 15" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="3" width="14" height="13" rx="2"/>
    <path d="M2 7H16" strokeLinecap="round"/>
    <path d="M6 1V4M12 1V4" strokeLinecap="round"/>
  </svg>
);

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M9 2C9 2 6 2 5 3C4 4 3 5 3 7V14C3 14 4 15 5 15H13C14 15 15 14 15 14V7C15 5 14 4 13 3C12 2 9 2 9 2Z"/>
    <path d="M6 7H12M6 10H12M6 13H10"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="6" r="3"/>
    <path d="M2 16C2 13.2 4.2 11 7 11C9.8 11 12 13.2 12 16"/>
    <circle cx="13" cy="6" r="2.5"/>
    <path d="M14.5 11C15.3 11.7 16 12.8 16 14"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="9" cy="9" r="7"/>
    <path d="M9 5V9L12 11"/>
  </svg>
);

const TeacherSchedule = ({
  teacherId,
  schedules = [],
  teachers = [],
  onScheduleClick,
}) => {
  const [selectedTeacherId, setSelectedTeacherId] = useState(teacherId || '');
  const [currentDate, setCurrentDate] = useState(new Date());

  const handleTeacherChange = (e) => {
    setSelectedTeacherId(e.target.value);
  };

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const weekRange = useMemo(() => {
    const start = new Date(currentDate);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1);
    start.setDate(diff);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return { start, end };
  }, [currentDate]);

  const headerText = useMemo(() => {
    if (weekRange.start.getMonth() === weekRange.end.getMonth()) {
      return `Tuần ${weekRange.start.getDate()} - ${weekRange.end.getDate()} tháng ${weekRange.start.getMonth() + 1} năm ${weekRange.start.getFullYear()}`;
    }
    return `${weekRange.start.getDate()}/${weekRange.start.getMonth() + 1} - ${weekRange.end.getDate()}/${weekRange.end.getMonth() + 1}/${weekRange.end.getFullYear()}`;
  }, [weekRange]);

  const teacherSchedules = useMemo(() => {
    return schedules.filter(s => s.teacherId === selectedTeacherId);
  }, [schedules, selectedTeacherId]);

  const stats = useMemo(() => {
    const totalPeriods = teacherSchedules.length;
    const uniqueClasses = [...new Set(teacherSchedules.map(s => s.classId))].length;
    const uniqueSubjects = [...new Set(teacherSchedules.map(s => s.subjectId))].length;
    return { totalPeriods, uniqueClasses, uniqueSubjects };
  }, [teacherSchedules]);

  const selectedTeacher = teachers.find(t => t.id === selectedTeacherId);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div className={styles.teacherSelector}>
            <label className={styles.label}>Giáo viên</label>
            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={selectedTeacherId}
                onChange={handleTeacherChange}
              >
                <option value="">-- Chọn giáo viên --</option>
                {teachers.map(teacher => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.fullName} - {teacher.subjectName}
                  </option>
                ))}
              </select>
              <span className={styles.selectIcon}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6L8 10L12 6"/>
                </svg>
              </span>
            </div>
          </div>
          {selectedTeacher && (
            <div className={styles.teacherInfo}>
              <span className={styles.teacherCode}>{selectedTeacher.teacherCode}</span>
              <span className={styles.teacherSubject} style={{ '--subject-color': SubjectColors[selectedTeacher.subjectId] || '#64748b' }}>
                {selectedTeacher.subjectName}
              </span>
            </div>
          )}
        </div>
      </div>

      {selectedTeacherId && (
        <>
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <ClockIcon />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>{stats.totalPeriods}</span>
                <span className={styles.statLabel}>Tổng tiết</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <UsersIcon />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>{stats.uniqueClasses}</span>
                <span className={styles.statLabel}>Số lớp</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <BookIcon />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>{stats.uniqueSubjects}</span>
                <span className={styles.statLabel}>Số môn</span>
              </div>
            </div>
          </div>

          <div className={styles.navigation}>
            <div className={styles.navLeft}>
              <button className={styles.navButton} onClick={handlePrevWeek} type="button">
                <ChevronLeftIcon />
              </button>
              <button className={styles.todayButton} onClick={handleToday} type="button">
                <CalendarIcon />
                Hôm nay
              </button>
              <button className={styles.navButton} onClick={handleNextWeek} type="button">
                <ChevronRightIcon />
              </button>
            </div>
            <div className={styles.weekRange}>
              <span>{headerText}</span>
            </div>
          </div>

          <div className={styles.calendarWrapper}>
            <WeekView
              schedules={teacherSchedules}
              onEventClick={onScheduleClick}
              currentDate={currentDate}
            />
          </div>
        </>
      )}

      {!selectedTeacherId && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="32" cy="20" r="10"/>
              <path d="M12 56C12 45.5 21 40 32 40C43 40 52 45.5 52 56"/>
            </svg>
          </div>
          <p className={styles.emptyText}>Vui lòng chọn giáo viên để xem lịch giảng dạy</p>
        </div>
      )}
    </div>
  );
};

export default TeacherSchedule;
