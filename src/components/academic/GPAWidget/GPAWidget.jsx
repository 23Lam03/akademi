import styles from './GPAWidget.module.css';

// Icons
const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const TrophyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);

const CreditIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const GPAWidget = ({
  semesterGpa = 0,
  yearGpa = 0,
  totalCredits = 0,
  ranking = { classRank: null, gradeRank: null },
}) => {
  // Determine color based on GPA
  const getGpaColor = (gpa) => {
    if (gpa >= 9) return '#fbbf24'; // gold
    if (gpa >= 8) return '#16a34a'; // green
    if (gpa >= 6.5) return '#2563eb'; // blue
    if (gpa >= 5) return '#f59e0b'; // yellow
    return '#dc2626'; // red
  };

  // Calculate progress to next GPA level
  const getProgressToNextLevel = (gpa) => {
    if (gpa >= 9) return 100;
    if (gpa >= 8) return Math.round(((gpa - 8) / 1) * 100);
    if (gpa >= 6.5) return Math.round(((gpa - 6.5) / 1.5) * 100);
    if (gpa >= 5) return Math.round(((gpa - 5) / 1.5) * 100);
    return Math.round((gpa / 5) * 100);
  };

  // Get next level label
  const getNextLevelLabel = (gpa) => {
    if (gpa >= 9) return 'Mức cao nhất';
    if (gpa >= 8) return 'Xuất sắc (9.0)';
    if (gpa >= 6.5) return 'Giỏi (8.0)';
    if (gpa >= 5) return 'Khá (6.5)';
    return 'Trung bình (5.0)';
  };

  const semesterColor = getGpaColor(semesterGpa);
  const yearColor = getGpaColor(yearGpa);
  const progress = getProgressToNextLevel(yearGpa);
  const nextLevel = getNextLevelLabel(yearGpa);

  return (
    <div className={styles.container}>
      {/* GPA Display */}
      <div className={styles.gpaSection}>
        <div className={styles.gpaMain}>
          <div className={styles.gpaDisplay}>
            <span 
              className={styles.gpaValue}
              style={{ color: yearColor }}
            >
              {yearGpa.toFixed(2)}
            </span>
            <span className={styles.gpaLabel}>GPA Năm học</span>
          </div>
          <div className={styles.gpaSecondary}>
            <div className={styles.gpaItem}>
              <span className={styles.gpaItemLabel}>GPA Học kỳ</span>
              <span 
                className={styles.gpaItemValue}
                style={{ color: semesterColor }}
              >
                {semesterGpa.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>Tiến bộ</span>
            <span className={styles.nextLevel}>{nextLevel}</span>
          </div>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ 
                width: `${progress}%`,
                backgroundColor: yearColor,
              }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        <div className={styles.statItem}>
          <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
            <CreditIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{totalCredits}</span>
            <span className={styles.statLabel}>Tín chỉ đạt được</span>
          </div>
        </div>

        {ranking.classRank && (
          <div className={styles.statItem}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
              <TrophyIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>#{ranking.classRank}</span>
              <span className={styles.statLabel}>Xếp hạng lớp</span>
            </div>
          </div>
        )}

        {ranking.gradeRank && (
          <div className={styles.statItem}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
              <StarIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>#{ranking.gradeRank}</span>
              <span className={styles.statLabel}>Xếp hạng khối</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GPAWidget;
