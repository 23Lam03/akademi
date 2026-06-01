import Button from '../../ui/Button';
import Badge from '../../ui/Badge';
import styles from './TeacherProfileCard.module.css';

const TeacherProfileCard = ({ teacher, classInfo, onEdit }) => {
  if (!teacher) return null;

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
        return <Badge variant="success" dot>Đang dạy</Badge>;
      case 'inactive':
        return <Badge variant="warning" dot>Tạm nghỉ</Badge>;
      case 'onleave':
        return <Badge variant="info" dot>Nghỉ phép</Badge>;
      case 'retired':
        return <Badge variant="default" dot>Đã nghỉ</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const getAge = (dateOfBirth) => {
    if (!dateOfBirth) return '-';
    const today = new Date();
    const birth = new Date(dateOfBirth);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const formatSalary = (salary) => {
    if (!salary) return '-';
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(salary);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatarSection}>
          <div
            className={styles.avatar}
            style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
          >
            {teacher.avatar ? (
              <img src={teacher.avatar} alt={teacher.fullName} className={styles.avatarImage} />
            ) : (
              <span className={styles.avatarInitials}>
                {teacher.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>
          <div className={styles.avatarInfo}>
            <h2 className={styles.teacherName}>{teacher.fullName}</h2>
            <span className={styles.teacherCode}>{teacher.teacherCode}</span>
            {getStatusBadge(teacher.status)}
          </div>
        </div>
        {onEdit && (
          <Button variant="primary" size="sm" onClick={() => onEdit(teacher)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Chỉnh sửa
          </Button>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Thông tin cá nhân
          </h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Ngày sinh</span>
              <span className={styles.infoValue}>
                {formatDate(teacher.dateOfBirth)}
                {teacher.dateOfBirth && <span className={styles.age}>({getAge(teacher.dateOfBirth)} tuổi)</span>}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Giới tính</span>
              <span className={styles.infoValue}>{teacher.gender || '-'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>{teacher.email || '-'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>SĐT</span>
              <span className={styles.infoValue}>{teacher.phone || '-'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Địa chỉ</span>
              <span className={styles.infoValue}>{teacher.address || '-'}</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            Thông tin chuyên môn
          </h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Môn dạy</span>
              <span className={styles.infoValue}>
                <span className={styles.subjectBadge}>{teacher.subjectName || '-'}</span>
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Trình độ</span>
              <span className={styles.infoValue}>{teacher.qualification || '-'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Kinh nghiệm</span>
              <span className={styles.infoValue}>
                {teacher.experienceYears ? `${teacher.experienceYears} năm` : '-'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Chuyên môn</span>
              <span className={styles.infoValue}>{teacher.specialization || '-'}</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
            Thông tin công việc
          </h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Ngày tham gia</span>
              <span className={styles.infoValue}>{formatDate(teacher.joinDate)}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Lương cơ bản</span>
              <span className={styles.infoValue}>{formatSalary(teacher.salary)}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Lớp chủ nhiệm</span>
              <span className={styles.infoValue}>
                {classInfo?.className || teacher.homeroomClass || '-'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfileCard;
