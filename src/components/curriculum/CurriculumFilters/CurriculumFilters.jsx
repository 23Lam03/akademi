import { Button } from '../../ui';
import { Select } from '../../ui';
import styles from './CurriculumFilters.module.css';

const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const ResetIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>
);

const CurriculumFilters = ({
  filters,
  onFilterChange,
  onReset,
  academicYears = []
}) => {
  const gradeOptions = [
    { value: '', label: 'Tất cả khối' },
    { value: 10, label: 'Khối 10' },
    { value: 11, label: 'Khối 11' },
    { value: 12, label: 'Khối 12' },
  ];

  const yearOptions = academicYears.length > 0
    ? [{ value: '', label: 'Tất cả năm học' }, ...academicYears]
    : [
        { value: '', label: 'Tất cả năm học' },
        { value: '2025-2026', label: '2025-2026' },
        { value: '2024-2025', label: '2024-2025' },
        { value: '2023-2024', label: '2023-2024' },
      ];

  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: 'active', label: 'Đang áp dụng' },
    { value: 'draft', label: 'Bản nháp' },
    { value: 'archived', label: 'Đã lưu trữ' },
  ];

  const handleChange = (key, value) => {
    onFilterChange?.(key, value);
  };

  const hasActiveFilters = filters.grade || filters.academicYear || filters.status;

  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filtersHeader}>
        <div className={styles.filtersIcon}>
          <FilterIcon />
        </div>
        <span className={styles.filtersTitle}>Bộ lọc</span>
      </div>
      
      <div className={styles.filtersGrid}>
        <div className={styles.filterItem}>
          <Select
            placeholder="Khối"
            options={gradeOptions}
            value={filters.grade}
            onChange={(val) => handleChange('grade', val)}
          />
        </div>
        
        <div className={styles.filterItem}>
          <Select
            placeholder="Năm học"
            options={yearOptions}
            value={filters.academicYear}
            onChange={(val) => handleChange('academicYear', val)}
          />
        </div>
        
        <div className={styles.filterItem}>
          <Select
            placeholder="Trạng thái"
            options={statusOptions}
            value={filters.status}
            onChange={(val) => handleChange('status', val)}
          />
        </div>
        
        {hasActiveFilters && (
          <div className={styles.filterItem}>
            <Button
              variant="secondary"
              size="sm"
              icon={ResetIcon}
              onClick={onReset}
            >
              Đặt lại
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurriculumFilters;
