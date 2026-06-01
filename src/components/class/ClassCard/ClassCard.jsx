import Badge from '../../ui/Badge';
import styles from './ClassCard.module.css';

const ClassCard = ({ cls, teacher, studentCount, onClick }) => {
  const maxStudents = cls.maxStudents || 45;
  const fillRate = maxStudents > 0 ? Math.round((studentCount / maxStudents) * 100) : 0;

  const getFillRateColor = (rate) => {
    if (rate >= 90) return '#EF4444';
    if (rate >= 70) return '#F59E0B';
    return '#10B981';
  };

  const getInitialsColor = (name) => {
    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm">Hoat dong</Badge>;
      case 'inactive':
        return <Badge variant="warning" size="sm">Khong hoat dong</Badge>;
      case 'archived':
        return <Badge variant="default" size="sm">Dong</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  return (
    <div className={styles.card} onClick={() => onClick?.(cls)}>
      <div className={styles.header}>
        <div className={styles.classInfo}>
          <h3 className={styles.className}>{cls.className}</h3>
          <span className={styles.classCode}>{cls.classCode}</span>
        </div>
        {getStatusBadge(cls.status)}
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
            <span>Khoi {cls.grade}</span>
          </div>
          <div className={styles.metaItem}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Phong {cls.room || '-'}</span>
          </div>
        </div>

        {teacher && (
          <div className={styles.teacher}>
            <div
              className={styles.teacherAvatar}
              style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
            >
              {teacher.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div className={styles.teacherInfo}>
              <span className={styles.teacherLabel}>GVCN</span>
              <span className={styles.teacherName}>{teacher.fullName}</span>
            </div>
          </div>
        )}

        <div className={styles.studentStats}>
          <div className={styles.studentInfo}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>{studentCount || 0}/{maxStudents} hoc sinh</span>
          </div>
          <div className={styles.fillRateBar}>
            <div
              className={styles.fillRateProgress}
              style={{
                width: `${Math.min(fillRate, 100)}%`,
                backgroundColor: getFillRateColor(fillRate),
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <span className={styles.academicYear}>{cls.academicYear || '2025-2026'}</span>
        <button className={styles.viewBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ClassCard;
