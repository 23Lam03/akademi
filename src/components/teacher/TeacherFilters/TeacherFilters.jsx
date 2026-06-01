import Select from '../../ui/Select';
import Button from '../../ui/Button';
import styles from './TeacherFilters.module.css';

const TeacherFilters = ({
  filters = {},
  onFilterChange,
  onReset,
  subjects = [],
  classes = [],
}) => {
  const subjectOptions = subjects.map((s) => ({
    value: s.id || s.subjectId,
    label: s.subjectName || s.name,
  }));

  const experienceOptions = [
    { value: '0-2', label: 'Dưới 3 năm' },
    { value: '3-5', label: '3-5 năm' },
    { value: '6-10', label: '6-10 năm' },
    { value: '11-15', label: '11-15 năm' },
    { value: '15+', label: 'Trên 15 năm' },
  ];

  const statusOptions = [
    { value: 'active', label: 'Đang dạy' },
    { value: 'inactive', label: 'Tạm nghỉ' },
    { value: 'onleave', label: 'Nghỉ phép' },
    { value: 'retired', label: 'Đã nghỉ' },
  ];

  const genderOptions = [
    { value: 'Nam', label: 'Nam' },
    { value: 'Nữ', label: 'Nữ' },
  ];

  const degreeOptions = [
    { value: 'Cử nhân', label: 'Cử nhân' },
    { value: 'Giáo viên', label: 'Giáo viên' },
    { value: 'Giáo viên chính', label: 'Giáo viên chính' },
    { value: 'Thạc sĩ', label: 'Thạc sĩ' },
    { value: 'Tiến sĩ', label: 'Tiến sĩ' },
  ];

  const handleChange = (name, value) => {
    onFilterChange?.({
      ...filters,
      [name]: value,
    });
  };

  const handleReset = () => {
    onReset?.();
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== '' && value !== null && value !== undefined
  );

  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filtersWrapper}>
        <div className={styles.filterGroup}>
          <Select
            label="Môn học"
            options={subjectOptions}
            value={filters.subjectId || ''}
            onChange={(val) => handleChange('subjectId', val)}
            placeholder="Tất cả môn học"
          />
        </div>

        <div className={styles.filterGroup}>
          <Select
            label="Kinh nghiệm"
            options={experienceOptions}
            value={filters.experience || ''}
            onChange={(val) => handleChange('experience', val)}
            placeholder="Tất cả kinh nghiệm"
          />
        </div>

        <div className={styles.filterGroup}>
          <Select
            label="Trạng thái"
            options={statusOptions}
            value={filters.status || ''}
            onChange={(val) => handleChange('status', val)}
            placeholder="Tất cả trạng thái"
          />
        </div>

        <div className={styles.filterGroup}>
          <Select
            label="Giới tính"
            options={genderOptions}
            value={filters.gender || ''}
            onChange={(val) => handleChange('gender', val)}
            placeholder="Tất cả giới tính"
          />
        </div>

        <div className={styles.filterGroup}>
          <Select
            label="Trình độ"
            options={degreeOptions}
            value={filters.qualification || ''}
            onChange={(val) => handleChange('qualification', val)}
            placeholder="Tất cả trình độ"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <div className={styles.resetWrapper}>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Đặt lại
          </Button>
        </div>
      )}
    </div>
  );
};

export default TeacherFilters;
