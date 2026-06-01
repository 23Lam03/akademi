import { Select, Button } from '../../ui';
import styles from './SubjectFilters.module.css';

const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const ResetIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>
);

const gradeOptions = [
  { value: '', label: 'Tất cả khối' },
  { value: '10', label: 'Khối 10' },
  { value: '11', label: 'Khối 11' },
  { value: '12', label: 'Khối 12' },
  { value: 'all', label: 'Tất cả khối' },
];

const statusOptions = [
  { value: '', label: 'Tất cả trạng thái' },
  { value: 'active', label: 'Hoạt động' },
  { value: 'inactive', label: 'Không hoạt động' },
  { value: 'archived', label: 'Lưu trữ' },
];

const typeOptions = [
  { value: '', label: 'Tất cả loại' },
  { value: 'required', label: 'Bắt buộc' },
  { value: 'optional', label: 'Tự chọn' },
];

const SubjectFilters = ({ filters, onFilterChange, onReset }) => {
  const hasActiveFilters = filters.grade || filters.status || filters.type;

  return (
    <div className={styles.filterBar}>
      <div className={styles.filterIcon}>
        <FilterIcon />
      </div>
      
      <div className={styles.filters}>
        <Select
          placeholder="Khối"
          options={gradeOptions}
          value={filters.grade || ''}
          onChange={(val) => onFilterChange('grade', val)}
        />
        
        <Select
          placeholder="Trạng thái"
          options={statusOptions}
          value={filters.status || ''}
          onChange={(val) => onFilterChange('status', val)}
        />
        
        <Select
          placeholder="Loại môn học"
          options={typeOptions}
          value={filters.type || ''}
          onChange={(val) => onFilterChange('type', val)}
        />
      </div>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          icon={ResetIcon}
          onClick={onReset}
        >
          Đặt lại
        </Button>
      )}
    </div>
  );
};

export default SubjectFilters;
