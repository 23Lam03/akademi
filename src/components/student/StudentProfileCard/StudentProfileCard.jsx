import Badge from '../../ui/Badge';
import { formatDate } from '../../../utils/helpers';
import styles from './StudentProfileCard.module.css';

const StudentProfileCard = ({
  student,
  classInfo,
  onEdit,
}) => {
  if (!student) return null;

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
        return <Badge variant="success" dot>Dang hoc</Badge>;
      case 'inactive':
        return <Badge variant="warning" dot>Tam nghi</Badge>;
      case 'graduated':
        return <Badge variant="info" dot>Tot nghiep</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const initials = student.fullName
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || '??';

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div
          className={styles.avatarLarge}
          style={{ backgroundColor: getInitialsColor(student.fullName) }}
        >
          <span className={styles.avatarInitials}>{initials}</span>
        </div>
        <div className={styles.headerInfo}>
          <h2 className={styles.studentName}>{student.fullName}</h2>
          <p className={styles.studentCode}>{student.studentCode}</p>
          {getStatusBadge(student.status)}
        </div>
        {onEdit && (
          <button className={styles.editBtn} onClick={onEdit} title="Chinh sua">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Thong tin ca nhan
          </h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Ngay sinh</span>
              <span className={styles.infoValue}>
                {student.dateOfBirth ? formatDate(student.dateOfBirth) : '-'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Gioi tinh</span>
              <span className={styles.infoValue}>{student.gender || '-'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>{student.email || '-'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>So dien thoai</span>
              <span className={styles.infoValue}>{student.phone || '-'}</span>
            </div>
            <div className={`${styles.infoItem} ${styles.fullWidth}`}>
              <span className={styles.infoLabel}>Dia chi</span>
              <span className={styles.infoValue}>{student.address || '-'}</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            Thong tin hoc vu
          </h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Lop</span>
              <span className={styles.infoValue}>
                {student.className || (classInfo?.className) || '-'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Khoi</span>
              <span className={styles.infoValue}>
                {classInfo?.grade ? `Khoi ${classInfo.grade}` : '-'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Ngay nhap hoc</span>
              <span className={styles.infoValue}>
                {student.enrollmentDate ? formatDate(student.enrollmentDate) : '-'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Diem TB</span>
              <span className={styles.infoValue}>
                {student.averageScore ? student.averageScore.toFixed(1) : '-'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileCard;
