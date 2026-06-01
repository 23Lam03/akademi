import { useState, useMemo } from 'react';
import styles from './StudentSchedules.module.css';
import AdminLayout from '../../../components/layout/AdminLayout/AdminLayout';
import StudentSchedule from '../../../components/schedule/StudentSchedule';
import { mockSchedules } from '../../../data/mock/mockSchedules';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockClasses } from '../../../data/mock/mockClasses';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="8" cy="8" r="5"/>
    <path d="M12 12L16 16" strokeLinecap="round"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M9 2V12M9 12L5 8M9 12L13 8"/>
    <path d="M3 14H15"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="6" r="3"/>
    <path d="M2 18C2 14.7 4.2 12 7 12C9.8 12 12 14.7 12 18"/>
    <circle cx="15" cy="6" r="2.5"/>
    <path d="M16.5 11C17.3 11.7 18 12.8 18 14"/>
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 2C10 2 7 2 6 3C5 4 4 5 4 7V16C4 16 5 17 6 17H14C15 17 16 16 16 16V7C16 5 15 4 14 3C13 2 10 2 10 2Z"/>
    <path d="M7 7H13M7 10H13M7 13H11"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="10" cy="10" r="8"/>
    <path d="M10 5V10L13 12"/>
  </svg>
);

const StudentSchedules = () => {
  const [selectedClassId, setSelectedClassId] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const classes = useMemo(() => {
    return mockClasses.filter(c => c.status === 'active');
  }, []);

  const students = useMemo(() => {
    return mockStudents.filter(s => s.status === 'active');
  }, []);

  const filteredStudents = useMemo(() => {
    let filtered = students;
    if (selectedClassId) {
      filtered = filtered.filter(s => s.classId === selectedClassId);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(s =>
        s.fullName.toLowerCase().includes(query) ||
        s.studentCode.toLowerCase().includes(query)
      );
    }
    return filtered;
  }, [students, selectedClassId, searchQuery]);

  const schedules = useMemo(() => {
    return mockSchedules;
  }, []);

  const kpis = useMemo(() => {
    const today = new Date();
    const dayOfWeek = today.getDay() === 0 ? 8 : today.getDay() + 1;

    const todaySchedules = schedules.filter(s => s.dayOfWeek === dayOfWeek);

    return {
      totalStudents: students.length,
      totalClasses: classes.length,
      periodsToday: todaySchedules.length,
    };
  }, [schedules, students, classes]);

  const handleClassChange = (e) => {
    setSelectedClassId(e.target.value);
    setSelectedStudentId('');
  };

  const handleStudentChange = (e) => {
    setSelectedStudentId(e.target.value);
  };

  const handleExport = () => {
    const selectedStudent = students.find(s => s.id === selectedStudentId);
    const selectedClass = classes.find(c => c.id === selectedClassId);

    if (!selectedClass) {
      alert('Vui lòng chọn lớp học để xuất lịch');
      return;
    }

    const classSchedule = schedules.filter(s => s.classId === selectedClassId);

    const content = [
      `LỊCH HỌC - ${selectedClass.className}`,
      `Học sinh: ${selectedStudent ? selectedStudent.fullName : 'Tất cả học sinh trong lớp'}`,
      '',
      'Ngày | Giờ | Phòng | Môn học | Giáo viên',
      ...classSchedule.map(s =>
        `${s.dayName} | ${s.startTime}-${s.endTime} | ${s.room} | ${s.subjectName} | ${s.teacherName}`
      )
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lich-hoc-${selectedClass.classCode.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.breadcrumb}>
          <span>Trang chủ</span>
          <span className={styles.separator}>/</span>
          <span>Quản trị</span>
          <span className={styles.separator}>/</span>
          <span className={styles.current}>Lịch học sinh</span>
        </div>

        <div className={styles.header}>
          <h1 className={styles.title}>Lịch học của học sinh</h1>
          <button className={styles.exportButton} onClick={handleExport} type="button">
            <DownloadIcon />
            <span>Xuất lịch</span>
          </button>
        </div>

        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon}>
              <UsersIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiValue}>{kpis.totalStudents}</span>
              <span className={styles.kpiLabel}>Tổng học sinh</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon}>
              <BookIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiValue}>{kpis.totalClasses}</span>
              <span className={styles.kpiLabel}>Tổng lớp</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon}>
              <ClockIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiValue}>{kpis.periodsToday}</span>
              <span className={styles.kpiLabel}>Tiết học hôm nay</span>
            </div>
          </div>
        </div>

        <div className={styles.selectorSection}>
          <div className={styles.searchBox}>
            <span className={styles.searchIcon}>
              <SearchIcon />
            </span>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Tìm kiếm học sinh..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.selectors}>
            <div className={styles.classSelector}>
              <label className={styles.label}>Chọn lớp</label>
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={selectedClassId}
                  onChange={handleClassChange}
                >
                  <option value="">-- Chọn lớp học --</option>
                  {classes.map(cls => (
                    <option key={cls.id} value={cls.id}>
                      {cls.className} - Khối {cls.grade}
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

            <div className={styles.studentSelector}>
              <label className={styles.label}>Chọn học sinh</label>
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={selectedStudentId}
                  onChange={handleStudentChange}
                  disabled={!selectedClassId}
                >
                  <option value="">-- Tất cả học sinh --</option>
                  {filteredStudents.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.fullName} ({student.studentCode})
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
        </div>

        <div className={styles.scheduleContainer}>
          <StudentSchedule
            studentId={selectedStudentId}
            classId={selectedClassId}
            schedules={schedules}
            students={students}
            classes={classes}
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default StudentSchedules;
