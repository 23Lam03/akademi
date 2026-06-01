import { useMemo } from 'react';
import styles from './ScheduleFilters.module.css';

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M2 4H16M4 9H14M6 14H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ResetIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 8C2 4.68629 4.68629 2 8 2C10.2208 2 12.1599 3.20643 13.1973 5M14 8C14 11.3137 11.3137 14 8 14C5.77915 14 3.84008 12.7936 2.80273 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 2V5H15M4 14V11H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ScheduleFilters = ({
  filters = {},
  onFilterChange,
  onReset,
  classes = [],
  teachers = [],
  subjects = [],
  rooms = [],
}) => {
  const grades = useMemo(() => {
    const uniqueGrades = [...new Set(classes.map((c) => c.grade))].sort((a, b) => a - b);
    return uniqueGrades;
  }, [classes]);

  const classesByGrade = useMemo(() => {
    const grouped = {};
    classes.forEach((cls) => {
      if (!grouped[cls.grade]) {
        grouped[cls.grade] = [];
      }
      grouped[cls.grade].push(cls);
    });
    return grouped;
  }, [classes]);

  const daysOfWeek = [
    { value: '', label: 'Tất cả' },
    { value: '2', label: 'Thứ 2' },
    { value: '3', label: 'Thứ 3' },
    { value: '4', label: 'Thứ 4' },
    { value: '5', label: 'Thứ 5' },
    { value: '6', label: 'Thứ 6' },
    { value: '7', label: 'Thứ 7' },
  ];

  const statuses = [
    { value: '', label: 'Tất cả' },
    { value: 'active', label: 'Hoạt động' },
    { value: 'inactive', label: 'Không hoạt động' },
    { value: 'pending', label: 'Chờ duyệt' },
  ];

  const handleChange = (key, value) => {
    if (key === 'grade' && value) {
      onFilterChange?.({ ...filters, grade: value, classId: '' });
    } else {
      onFilterChange?.({ ...filters, [key]: value });
    }
  };

  const hasActiveFilters = useMemo(() => {
    return Object.entries(filters).some(([key, value]) => {
      if (key === 'grade' || key === 'classId') return false;
      return value && value !== '';
    }) || filters.grade || filters.classId;
  }, [filters]);

  const handleReset = () => {
    onReset?.();
  };

  return (
    <div className={styles.filtersWrapper}>
      <div className={styles.filtersHeader}>
        <div className={styles.filtersTitle}>
          <FilterIcon />
          <span>Bộ lọc</span>
        </div>
        {hasActiveFilters && (
          <button className={styles.resetBtn} onClick={handleReset}>
            <ResetIcon />
            <span>Đặt lại</span>
          </button>
        )}
      </div>
      <div className={styles.filtersGrid}>
        <div className={styles.filterGroup}>
          <label className={styles.label}>Khối</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={filters.grade || ''}
              onChange={(e) => handleChange('grade', e.target.value)}
            >
              <option value="">Tất cả</option>
              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  Khối {grade}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}>
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Lớp</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={filters.classId || ''}
              onChange={(e) => handleChange('classId', e.target.value)}
              disabled={!filters.grade}
            >
              <option value="">Tất cả</option>
              {filters.grade && classesByGrade[filters.grade]?.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.className}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}>
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Giáo viên</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={filters.teacherId || ''}
              onChange={(e) => handleChange('teacherId', e.target.value)}
            >
              <option value="">Tất cả</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.fullName}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}>
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Môn học</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={filters.subjectId || ''}
              onChange={(e) => handleChange('subjectId', e.target.value)}
            >
              <option value="">Tất cả</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.subjectName}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}>
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Phòng</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={filters.roomId || ''}
              onChange={(e) => handleChange('roomId', e.target.value)}
            >
              <option value="">Tất cả</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.roomCode} - {room.roomName}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}>
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Ngày</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={filters.dayOfWeek || ''}
              onChange={(e) => handleChange('dayOfWeek', e.target.value)}
            >
              {daysOfWeek.map((day) => (
                <option key={day.value} value={day.value}>
                  {day.label}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}>
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Trạng thái</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={filters.status || ''}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}>
              <ChevronDownIcon />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleFilters;
