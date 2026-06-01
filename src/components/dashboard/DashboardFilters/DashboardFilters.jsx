import { useState, useCallback } from 'react';
import { mockClasses } from '../../../data/mock/mockClasses';
import styles from './DashboardFilters.module.css';

const FilterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 5H17M6.667 10H13.333M9.167 15H10.833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const academicYears = [
  { value: '2025-2026', label: '2025-2026' },
  { value: '2024-2025', label: '2024-2025' },
  { value: '2023-2024', label: '2023-2024' },
];

const grades = [
  { value: 'all', label: 'Tất cả' },
  { value: '10', label: 'Khối 10' },
  { value: '11', label: 'Khối 11' },
  { value: '12', label: 'Khối 12' },
];

const DashboardFilters = ({ onFilterChange, initialFilters = {} }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedYear, setSelectedYear] = useState(initialFilters.academicYear || '2025-2026');
  const [selectedGrade, setSelectedGrade] = useState(initialFilters.grade || 'all');
  const [selectedClass, setSelectedClass] = useState(initialFilters.classId || 'all');

  const classesForGrade = selectedGrade === 'all'
    ? mockClasses
    : mockClasses.filter(c => c.grade === parseInt(selectedGrade));

  const classOptions = [
    { value: 'all', label: 'Tất cả' },
    ...classesForGrade.map(c => ({ value: c.id, label: c.classCode || c.className }))
  ];

  const handleApply = useCallback(() => {
    if (onFilterChange) {
      onFilterChange({
        academicYear: selectedYear,
        grade: selectedGrade,
        classId: selectedClass
      });
    }
    setIsExpanded(false);
  }, [selectedYear, selectedGrade, selectedClass, onFilterChange]);

  const handleReset = useCallback(() => {
    setSelectedYear('2025-2026');
    setSelectedGrade('all');
    setSelectedClass('all');
    if (onFilterChange) {
      onFilterChange({
        academicYear: '2025-2026',
        grade: 'all',
        classId: 'all'
      });
    }
  }, [onFilterChange]);

  const hasActiveFilters = selectedYear !== '2025-2026' || selectedGrade !== 'all' || selectedClass !== 'all';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button
          className={styles.toggleButton}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          <FilterIcon />
          <span>Bộ lọc</span>
          {hasActiveFilters && <span className={styles.filterBadge} />}
          <span className={`${styles.chevron} ${isExpanded ? styles.chevronUp : ''}`}>
            <ChevronDownIcon />
          </span>
        </button>

        <button
          className={styles.mobileToggle}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label="Mở bộ lọc"
        >
          <FilterIcon />
          {hasActiveFilters && <span className={styles.filterBadgeSmall} />}
        </button>
      </div>

      <div className={`${styles.filtersWrapper} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label className={styles.label}>Năm học</label>
            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                {academicYears.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <span className={styles.selectIcon}><ChevronDownIcon /></span>
            </div>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.label}>Khối</label>
            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={selectedGrade}
                onChange={(e) => {
                  setSelectedGrade(e.target.value);
                  setSelectedClass('all');
                }}
              >
                {grades.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <span className={styles.selectIcon}><ChevronDownIcon /></span>
            </div>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.label}>Lớp</label>
            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                {classOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <span className={styles.selectIcon}><ChevronDownIcon /></span>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.applyButton} onClick={handleApply}>
              Áp dụng
            </button>
            {hasActiveFilters && (
              <button className={styles.resetButton} onClick={handleReset}>
                <CloseIcon />
                Đặt lại
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const getFilteredData = (data, filters) => {
  if (!data || !Array.isArray(data)) return [];

  return data.filter(item => {
    if (filters.academicYear && item.academicYear) {
      if (item.academicYear !== filters.academicYear) return false;
    }
    if (filters.grade && item.grade) {
      if (item.grade !== parseInt(filters.grade)) return false;
    }
    if (filters.classId && filters.classId !== 'all' && item.classId) {
      if (item.classId !== filters.classId) return false;
    }
    return true;
  });
};

export default DashboardFilters;
