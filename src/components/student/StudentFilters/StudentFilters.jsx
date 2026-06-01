import { useMemo } from 'react';
import Select from '../../ui/Select';
import Button from '../../ui/Button';
import styles from './StudentFilters.module.css';

const StudentFilters = ({
  filters = {},
  onFilterChange,
  onReset,
  classes = [],
}) => {
  const uniqueGrades = useMemo(() => {
    const grades = [...new Set(classes.map(c => c.grade))].sort((a, b) => a - b);
    return grades.map(g => ({
      value: String(g),
      label: `Khoi ${g}`,
    }));
  }, [classes]);

  const filteredClasses = useMemo(() => {
    if (!filters.grade) {
      return [
        { value: '', label: 'Tat ca lop' },
        ...classes.map(c => ({
          value: c.id,
          label: c.className,
        })),
      ];
    }
    const gradeClasses = classes.filter(c => c.grade === parseInt(filters.grade));
    return [
      { value: '', label: 'Tat ca lop' },
      ...gradeClasses.map(c => ({
        value: c.id,
        label: c.className,
      })),
    ];
  }, [classes, filters.grade]);

  const handleChange = (key, value) => {
    if (onFilterChange) {
      if (key === 'grade') {
        onFilterChange({ ...filters, [key]: value, classId: '' });
      } else {
        onFilterChange({ ...filters, [key]: value });
      }
    }
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
    }
  };

  const hasActiveFilters = Object.values(filters).some(v => v && v !== '');

  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filtersRow}>
        <div className={styles.filterItem}>
          <Select
            label="Khoi"
            options={[
              { value: '', label: 'Tat ca khoi' },
              ...uniqueGrades,
            ]}
            value={filters.grade || ''}
            onChange={(val) => handleChange('grade', val)}
            placeholder="Chon khoi"
          />
        </div>

        <div className={styles.filterItem}>
          <Select
            label="Lop"
            options={filteredClasses}
            value={filters.classId || ''}
            onChange={(val) => handleChange('classId', val)}
            placeholder="Chon lop"
          />
        </div>

        <div className={styles.filterItem}>
          <Select
            label="Gioi tinh"
            options={[
              { value: '', label: 'Tat ca' },
              { value: 'Nam', label: 'Nam' },
              { value: 'Nu', label: 'Nu' },
            ]}
            value={filters.gender || ''}
            onChange={(val) => handleChange('gender', val)}
            placeholder="Chon gioi tinh"
          />
        </div>

        <div className={styles.filterItem}>
          <Select
            label="Trang thai"
            options={[
              { value: '', label: 'Tat ca' },
              { value: 'active', label: 'Dang hoc' },
              { value: 'inactive', label: 'Tam nghi' },
              { value: 'graduated', label: 'Tot nghiep' },
            ]}
            value={filters.status || ''}
            onChange={(val) => handleChange('status', val)}
            placeholder="Chon trang thai"
          />
        </div>

        <div className={styles.filterItem}>
          <Select
            label="Hoc phi"
            options={[
              { value: '', label: 'Tat ca' },
              { value: 'paid', label: 'Da dong' },
              { value: 'unpaid', label: 'Chua dong' },
              { value: 'partial', label: 'Mot phan' },
            ]}
            value={filters.tuitionStatus || ''}
            onChange={(val) => handleChange('tuitionStatus', val)}
            placeholder="Chon trang thai hoc phi"
          />
        </div>

        {hasActiveFilters && (
          <div className={`${styles.filterItem} ${styles.resetItem}`}>
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className={styles.resetBtn}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              Dat lai
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentFilters;
