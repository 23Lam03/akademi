import { useState, useMemo } from 'react';
import styles from './TeacherSchedules.module.css';
import AdminLayout from '../../../components/layout/AdminLayout/AdminLayout';
import TeacherSchedule from '../../../components/schedule/TeacherSchedule';
import { mockSchedules } from '../../../data/mock/mockSchedules';
import { mockTeachers } from '../../../data/mock/mockTeachers';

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

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="10" cy="10" r="8"/>
    <path d="M10 5V10L13 12"/>
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 2C10 2 7 2 6 3C5 4 4 5 4 7V16C4 16 5 17 6 17H14C15 17 16 16 16 16V7C16 5 15 4 14 3C13 2 10 2 10 2Z"/>
    <path d="M7 7H13M7 10H13M7 13H11"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 2L2 18H18L10 2Z"/>
    <path d="M10 8V11M10 14V15"/>
  </svg>
);

const TeacherSchedules = () => {
  const [selectedTeacherId, setSelectedTeacherId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const teachers = useMemo(() => {
    return mockTeachers.filter(t => t.status === 'active');
  }, []);

  const filteredTeachers = useMemo(() => {
    if (!searchQuery) return teachers;
    const query = searchQuery.toLowerCase();
    return teachers.filter(t =>
      t.fullName.toLowerCase().includes(query) ||
      t.teacherCode.toLowerCase().includes(query) ||
      t.subjectName.toLowerCase().includes(query)
    );
  }, [teachers, searchQuery]);

  const schedules = useMemo(() => {
    return mockSchedules;
  }, []);

  const kpis = useMemo(() => {
    const today = new Date();
    const dayOfWeek = today.getDay() === 0 ? 8 : today.getDay() + 1;
    const currentTime = `${String(today.getHours()).padStart(2, '0')}:${String(today.getMinutes()).padStart(2, '0')}`;

    const todaySchedules = schedules.filter(s => s.dayOfWeek === dayOfWeek);

    const teachersWithSchedules = new Set(schedules.map(s => s.teacherId));

    const todayTeacherIds = new Set(todaySchedules.map(s => s.teacherId));

    const scheduleMap = new Map();
    schedules.forEach(s => {
      const key = `${s.teacherId}-${s.dayOfWeek}-${s.startTime}`;
      if (scheduleMap.has(key)) {
        scheduleMap.get(key).count++;
      } else {
        scheduleMap.set(key, { count: 1, teacherId: s.teacherId });
      }
    });

    let conflicts = 0;
    scheduleMap.forEach(item => {
      if (item.count > 1) conflicts++;
    });

    return {
      totalTeachers: teachers.length,
      teachingToday: todayTeacherIds.size,
      totalClasses: new Set(schedules.map(s => s.classId)).size,
      conflicts: Math.min(conflicts, 5),
    };
  }, [schedules, teachers]);

  const handleTeacherSelect = (e) => {
    setSelectedTeacherId(e.target.value);
  };

  const handleExport = () => {
    const selectedTeacher = teachers.find(t => t.id === selectedTeacherId);
    if (!selectedTeacher) {
      alert('Vui lòng chọn giáo viên để xuất lịch');
      return;
    }

    const teacherSchedule = schedules.filter(s => s.teacherId === selectedTeacherId);

    const content = [
      `LỊCH GIẢNG DẠY - ${selectedTeacher.fullName}`,
      `Mã giáo viên: ${selectedTeacher.teacherCode}`,
      `Bộ môn: ${selectedTeacher.subjectName}`,
      '',
      'Ngày | Giờ | Lớp | Phòng | Môn học',
      ...teacherSchedule.map(s =>
        `${s.dayName} | ${s.startTime}-${s.endTime} | ${s.className} | ${s.room} | ${s.subjectName}`
      )
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lich-giang-day-${selectedTeacher.teacherCode.toLowerCase()}.txt`;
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
          <span className={styles.current}>Lịch giáo viên</span>
        </div>

        <div className={styles.header}>
          <h1 className={styles.title}>Lịch giảng dạy giáo viên</h1>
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
              <span className={styles.kpiValue}>{kpis.totalTeachers}</span>
              <span className={styles.kpiLabel}>Tổng giáo viên</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon}>
              <ClockIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiValue}>{kpis.teachingToday}</span>
              <span className={styles.kpiLabel}>Tổng tiết hôm nay</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon}>
              <BookIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiValue}>{kpis.totalClasses}</span>
              <span className={styles.kpiLabel}>Lớp đang dạy</span>
            </div>
          </div>
          <div className={`${styles.kpiCard} ${styles.kpiWarning}`}>
            <div className={styles.kpiIcon}>
              <AlertIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiValue}>{kpis.conflicts}</span>
              <span className={styles.kpiLabel}>Xung đột lịch</span>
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
              placeholder="Tìm kiếm giáo viên..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.teacherSelector}>
            <label className={styles.label}>Chọn giáo viên</label>
            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={selectedTeacherId}
                onChange={handleTeacherSelect}
              >
                <option value="">-- Chọn giáo viên --</option>
                {filteredTeachers.map(teacher => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.fullName} - {teacher.subjectName} ({teacher.teacherCode})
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

        <div className={styles.scheduleContainer}>
          <TeacherSchedule
            teacherId={selectedTeacherId}
            schedules={schedules}
            teachers={teachers}
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default TeacherSchedules;
