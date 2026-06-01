import { Badge } from '../../../../components/ui';
import styles from './CurriculumInfo.module.css';

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const GradeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const CurriculumInfo = ({ curriculum }) => {
  if (!curriculum) return null;

  const statusVariants = {
    active: 'success',
    draft: 'warning',
    archived: 'secondary'
  };

  const statusLabels = {
    active: 'Đang áp dụng',
    draft: 'Bản nháp',
    archived: 'Đã lưu trữ'
  };

  return (
    <div className={styles.info}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <h2 className={styles.title}>{curriculum.name}</h2>
          <Badge variant={statusVariants[curriculum.status]} size="md">
            {statusLabels[curriculum.status]}
          </Badge>
        </div>
        <p className={styles.code}>{curriculum.code}</p>
      </div>

      <div className={styles.description}>
        <p>{curriculum.description || 'Không có mô tả'}</p>
      </div>

      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <GradeIcon />
          <span className={styles.metaLabel}>Khối:</span>
          <span className={styles.metaValue}>Khối {curriculum.grade}</span>
        </div>
        <div className={styles.metaItem}>
          <CalendarIcon />
          <span className={styles.metaLabel}>Năm học:</span>
          <span className={styles.metaValue}>{curriculum.academicYear}</span>
        </div>
        <div className={styles.metaItem}>
          <BookIcon />
          <span className={styles.metaLabel}>Số môn:</span>
          <span className={styles.metaValue}>{curriculum.totalSubjects || 0}</span>
        </div>
        <div className={styles.metaItem}>
          <BookIcon />
          <span className={styles.metaLabel}>Số tín chỉ:</span>
          <span className={styles.metaValue}>{curriculum.totalCredits || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default CurriculumInfo;
