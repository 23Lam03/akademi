import Select from '../../ui/Select';
import styles from './ClassFilters.module.css';

const ClassFilters = ({ filters = {}, onFilterChange, onReset }) => {
  const gradeOptions = [
    { value: '', label: 'Tat ca khoi' },
    { value: '10', label: 'Khoi 10' },
    { value: '11', label: 'Khoi 11' },
    { value: '12', label: 'Khoi 12' },
  ];

  const academicYearOptions = [
    { value: '', label: 'Tat ca nam hoc' },
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
    { value: '2023-2024', label: '2023-2024' },
  ];

  const statusOptions = [
    { value: '', label: 'Tat ca trang thai' },
    { value: 'active', label: 'Hoat dong' },
    { value: 'inactive', label: 'Khong hoat dong' },
    { value: 'archived', label: 'Dong' },
  ];

  const studentCountOptions = [
    { value: '', label: 'Tat ca si so' },
    { value: '0-30', label: 'Duoi 30' },
    { value: '30-40', label: '30-40' },
    { value: '40-45', label: '40-45' },
    { value: '45+', label: 'Tren 45' },
  ];

  const handleChange = (key, value) => {
    onFilterChange?.({ ...filters, [key]: value });
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== '' && v !== undefined);

  return (
    <div className={styles.filtersWrapper}>
      <div className={styles.filters}>
        <Select
          label="Khoi"
          options={gradeOptions}
          value={filters.grade || ''}
          onChange={(val) => handleChange('grade', val)}
          placeholder="Chon khoi"
        />
        <Select
          label="Nam hoc"
          options={academicYearOptions}
          value={filters.academicYear || ''}
          onChange={(val) => handleChange('academicYear', val)}
          placeholder="Chon nam hoc"
        />
        <Select
          label="Trang thai"
          options={statusOptions}
          value={filters.status || ''}
          onChange={(val) => handleChange('status', val)}
          placeholder="Chon trang thai"
        />
        <Select
          label="Si so"
          options={studentCountOptions}
          value={filters.studentCount || ''}
          onChange={(val) => handleChange('studentCount', val)}
          placeholder="Chon si so"
        />
      </div>
      {hasActiveFilters && (
        <button className={styles.resetBtn} onClick={onReset}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          </svg>
          Xoa loc
        </button>
      )}
    </div>
  );
};

export default ClassFilters;
