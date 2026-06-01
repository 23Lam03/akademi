import { useState, useMemo } from 'react';
import styles from './StudentSchedule.module.css';
import WeekView from '../WeekView';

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

const StudentSchedule = ({
  studentId,
  classId,
  schedules = [],
  students = [],
  classes = [],
  onScheduleClick,
}) => {
  const [selectedClassId, setSelectedClassId] = useState(classId || '');
  const [selectedStudentId, setSelectedStudentId] = useState(studentId || '');
  const [currentDate, setCurrentDate] = useState(new Date());

  const handleClassChange = (e) => {
    setSelectedClassId(e.target.value);
    setSelectedStudentId('');
  };

  const handleStudentChange = (e) => {
    setSelectedStudentId(e.target.value);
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

  const filteredStudents = useMemo(() => {
    if (!selectedClassId) return [];
    return students.filter(s => s.classId === selectedClassId && s.status === 'active');
  }, [students, selectedClassId]);

  const studentSchedules = useMemo(() => {
    if (!selectedClassId) return [];
    return schedules.filter(s => s.classId === selectedClassId);
  }, [schedules, selectedClassId]);

  const stats = useMemo(() => {
    const totalPeriods = studentSchedules.length;
    const uniqueSubjects = [...new Set(studentSchedules.map(s => s.subjectId))].length;
    return { totalPeriods, uniqueSubjects };
  }, [studentSchedules]);

  const selectedStudent = students.find(s => s.id === selectedStudentId);
  const selectedClass = classes.find(c => c.id === selectedClassId);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div className={styles.selectGroup}>
            <div className={styles.selector}>
              <label className={styles.label}>Lớp học</label>
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={selectedClassId}
                  onChange={handleClassChange}
                >
                  <option value="">-- Chọn lớp học --</option>
                  {classes.map(cls => (
                    <option key={cls.id} value={cls.id}>
                      {cls.className} - {cls.grade ? `Khối ${cls.grade}` : ''}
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

            <div className={styles.selector}>
              <label className={styles.label}>Học sinh</label>
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={selectedStudentId}
                  onChange={handleStudentChange}
                  disabled={!selectedClassId}
                >
                  <option value="">-- Chọn học sinh --</option>
                  {filteredStudents.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.fullName}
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
          </div>

          {selectedClass && (
            <div className={styles.classInfo}>
              <span className={styles.classCode}>{selectedClass.classCode}</span>
              <span className={styles.classRoom}>Phòng: {selectedClass.room}</span>
            </div>
          )}
        </div>
      </div>

      {selectedClassId && (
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
                <BookIcon />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>{stats.uniqueSubjects}</span>
                <span className={styles.statLabel}>Số môn</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>
                <UsersIcon />
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>{filteredStudents.length}</span>
                <span className={styles.statLabel}>Sĩ số lớp</span>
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
              schedules={studentSchedules}
              onEventClick={onScheduleClick}
              currentDate={currentDate}
            />
          </div>
        </>
      )}

      {!selectedClassId && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="8" y="12" width="48" height="40" rx="4"/>
              <path d="M8 22H56"/>
              <path d="M20 8V16M44 8V16"/>
              <path d="M24 32H40M32 32V48"/>
            </svg>
          </div>
          <p className={styles.emptyText}>Vui lòng chọn lớp học để xem lịch học</p>
        </div>
      )}
    </div>
  );
};

export default StudentSchedule;
