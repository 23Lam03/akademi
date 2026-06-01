import { useState } from 'react';
import { Button, Select, Input } from '../../ui';
import styles from './GradeFilters.module.css';

// Icons
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const ResetIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>
);

const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const GradeFilters = ({
  filters = {},
  onFilterChange,
  onReset,
  classes = [],
  subjects = [],
  semesters = ['HK1', 'HK2'],
  academicYears = ['2024-2025', '2025-2026'],
  showSearch = true,
  showGradeFilter = true,
}) => {
  const [searchTerm, setSearchTerm] = useState(filters.search || '');
  const [debouncedSearch, setDebouncedSearch] = useState(filters.search || '');

  // Debounce search
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(value);
      onFilterChange?.({ ...filters, search: value });
    }, 300);
    return () => clearTimeout(timeoutId);
  };

  // Handle filter change
  const handleChange = (key, value) => {
    onFilterChange?.({ ...filters, [key]: value });
  };

  // Handle reset
  const handleReset = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    onReset?.();
  };

  // Check if any filter is active
  const hasActiveFilters = Object.values(filters).some(v => v && v !== '');

  // Class options
  const classOptions = [
    { value: '', label: 'Tất cả lớp' },
    ...classes.map(c => ({ value: c.id, label: c.className })),
  ];

  // Subject options
  const subjectOptions = [
    { value: '', label: 'Tất cả môn' },
    ...subjects.map(s => ({ value: s.id, label: s.subjectName })),
  ];

  // Semester options
  const semesterOptions = [
    { value: '', label: 'Tất cả HK' },
    { value: 'HK1', label: 'Học kỳ 1' },
    { value: 'HK2', label: 'Học kỳ 2' },
  ];

  // Academic year options
  const yearOptions = [
    { value: '', label: 'Tất cả năm' },
    ...academicYears.map(y => ({ value: y, label: y })),
  ];

  // Grade options
  const gradeOptions = [
    { value: '', label: 'Tất cả' },
    { value: 'A', label: 'Xuất sắc (A)' },
    { value: 'B', label: 'Giỏi (B)' },
    { value: 'C', label: 'Khá (C)' },
    { value: 'D', label: 'TB (D)' },
    { value: 'F', label: 'Yếu (F)' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.filtersRow}>
        {showSearch && (
          <div className={styles.searchBox}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, mã học sinh..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        )}

        <Select
          value={filters.classId || ''}
          onChange={(value) => handleChange('classId', value)}
          options={classOptions}
          placeholder="Lớp"
          allowClear
          style={{ minWidth: '120px' }}
        />

        <Select
          value={filters.subjectId || ''}
          onChange={(value) => handleChange('subjectId', value)}
          options={subjectOptions}
          placeholder="Môn học"
          allowClear
          style={{ minWidth: '140px' }}
        />

        <Select
          value={filters.semester || ''}
          onChange={(value) => handleChange('semester', value)}
          options={semesterOptions}
          placeholder="Học kỳ"
          allowClear
          style={{ minWidth: '120px' }}
        />

        <Select
          value={filters.academicYear || ''}
          onChange={(value) => handleChange('academicYear', value)}
          options={yearOptions}
          placeholder="Năm học"
          allowClear
          style={{ minWidth: '140px' }}
        />

        {showGradeFilter && (
          <Select
            value={filters.letterGrade || ''}
            onChange={(value) => handleChange('letterGrade', value)}
            options={gradeOptions}
            placeholder="Xếp loại"
            allowClear
            style={{ minWidth: '140px' }}
          />
        )}

        {hasActiveFilters && (
          <Button variant="ghost" onClick={handleReset}>
            <ResetIcon />
            <span>Đặt lại</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default GradeFilters;
