import styles from './AcademicCard.module.css';

// Icons
const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const TrophyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);

const AcademicCard = ({
  student = {},
  semesterResult = null,
  yearResult = null,
  onClick,
}) => {
  // Get letter grade color
  const getGradeColor = (gpa) => {
    if (gpa >= 9) return '#16a34a';
    if (gpa >= 8) return '#2563eb';
    if (gpa >= 6.5) return '#d97706';
    if (gpa >= 5) return '#dc2626';
    return '#b91c1c';
  };

  // Get conduct label
  const getConductLabel = (conduct) => {
    switch (conduct) {
      case 'tot': return 'Tốt';
      case 'kha': return 'Khá';
      case 'tb': return 'Trung bình';
      case 'yeu': return 'Yếu';
      default: return 'Chưa đánh giá';
    }
  };

  // Get status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'pass':
        return { label: 'Đạt', variant: 'success' };
      case 'fail':
        return { label: 'Không đạt', variant: 'danger' };
      case 'probation':
        return { label: 'Cảnh báo', variant: 'warning' };
      default:
        return { label: 'Chưa xếp loại', variant: 'default' };
    }
  };

  const statusBadge = semesterResult ? getStatusBadge(semesterResult.status) : null;

  return (
    <div className={styles.card} onClick={onClick}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.avatar}>
          <UserIcon />
        </div>
        <div className={styles.studentInfo}>
          <h4 className={styles.studentName}>{student.fullName || 'Chưa có tên'}</h4>
          <span className={styles.studentCode}>{student.studentCode || student.id}</span>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.stats}>
        {semesterResult && (
          <>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Học kỳ GPA</span>
              <span 
                className={styles.statValue}
                style={{ color: getGradeColor(semesterResult.gpa) }}
              >
                {semesterResult.gpa?.toFixed(2) || '-'}
              </span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Xếp loại HK</span>
              <span className={styles.rankBadge}>
                #{semesterResult.rank || '-'}
              </span>
            </div>
          </>
        )}

        {yearResult && (
          <>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Năm GPA</span>
              <span 
                className={styles.statValue}
                style={{ color: getGradeColor(yearResult.yearGpa) }}
              >
                {yearResult.yearGpa?.toFixed(2) || '-'}
              </span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Xếp loại năm</span>
              <span className={styles.rankBadge}>
                #{yearResult.rank || '-'}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.footerItem}>
          <BookIcon />
          <span>Lớp: {student.className || '-'}</span>
        </div>
        <div className={styles.footerItem}>
          <StarIcon />
          <span>Hạnh kiểm: {getConductLabel(semesterResult?.conduct || yearResult?.conduct)}</span>
        </div>
      </div>

      {statusBadge && (
        <div className={`${styles.statusBadge} ${styles[statusBadge.variant]}`}>
          {statusBadge.label}
        </div>
      )}
    </div>
  );
};

export default AcademicCard;
