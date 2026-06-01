import { Card, Button, Badge } from '../../../../components/ui';
import { mockActivities } from '../../../../data/mock/mockActivities';
import styles from './StudentProfile.module.css';

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const ActivityIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const StudentProfileCard = ({ student, classData }) => {
  return (
    <Card>
      <Card.Header className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Thông tin học sinh</h3>
        <Button variant="ghost" size="sm">
          <EditIcon />
        </Button>
      </Card.Header>
      <Card.Body className={styles.cardBody}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Họ và tên</span>
            <span className={styles.infoValue}>{student.fullName}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Mã học sinh</span>
            <span className={styles.infoValue}>{student.studentCode}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Giới tính</span>
            <span className={styles.infoValue}>{student.gender}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Ngày sinh</span>
            <span className={styles.infoValue}>
              {new Date(student.dateOfBirth).toLocaleDateString('vi-VN')}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Lớp</span>
            <span className={styles.infoValue}>{student.className || classData?.className || 'Chưa phân lớp'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Ngày nhập học</span>
            <span className={styles.infoValue}>
              {new Date(student.enrollmentDate).toLocaleDateString('vi-VN')}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Email</span>
            <span className={styles.infoValue}>{student.email}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Số điện thoại</span>
            <span className={styles.infoValue}>{student.phone}</span>
          </div>
          <div className={`${styles.infoItem} ${styles.fullWidth}`}>
            <span className={styles.infoLabel}>Địa chỉ</span>
            <span className={styles.infoValue}>{student.address}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Điểm TB</span>
            <span className={styles.infoValue}>
              <Badge variant={student.averageScore >= 8 ? 'success' : student.averageScore >= 6.5 ? 'warning' : 'danger'}>
                {student.averageScore}
              </Badge>
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Hạnh kiểm</span>
            <span className={styles.infoValue}>
              <Badge variant={student.conduct === 'Tốt' ? 'success' : student.conduct === 'Khá' ? 'warning' : 'secondary'}>
                {student.conduct}
              </Badge>
            </span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

const ParentInfoCard = ({ student }) => {
  return (
    <Card>
      <Card.Header className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Thông tin phụ huynh</h3>
        <Button variant="ghost" size="sm">
          <EditIcon />
        </Button>
      </Card.Header>
      <Card.Body className={styles.cardBody}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Họ tên phụ huynh</span>
            <span className={styles.infoValue}>{student.parentName}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Số điện thoại</span>
            <span className={styles.infoValue}>{student.parentPhone}</span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

const StudentTimeline = ({ studentId, studentName }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getActivityIcon = (status) => {
    switch (status) {
      case 'completed':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        );
      case 'upcoming':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
      case 'active':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 4 23 10 17 10" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
        );
      default:
        return <ActivityIcon />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Đã hoàn thành</Badge>;
      case 'upcoming':
        return <Badge variant="warning">Sắp tới</Badge>;
      case 'active':
        return <Badge variant="info">Đang diễn ra</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <Card>
      <Card.Header className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Hoạt động của học sinh</h3>
      </Card.Header>
      <Card.Body className={styles.cardBody}>
        <div className={styles.timeline}>
          {mockActivities.slice(0, 5).map((activity, index) => (
            <div key={activity.id} className={styles.timelineItem}>
              <div className={`${styles.timelineIcon} ${styles[activity.status]}`}>
                {getActivityIcon(activity.status)}
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h4 className={styles.timelineTitle}>{activity.title}</h4>
                  {getStatusBadge(activity.status)}
                </div>
                <p className={styles.timelineDescription}>{activity.description}</p>
                <div className={styles.timelineMeta}>
                  <span className={styles.timelineDate}>
                    <CalendarIcon />
                    {formatDate(activity.startDate)}
                    {activity.startDate !== activity.endDate && ` - ${formatDate(activity.endDate)}`}
                  </span>
                  <span className={styles.timelineLocation}>
                    <MapPinIcon />
                    {activity.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

const StudentProfile = ({ student, classData }) => {
  return (
    <div className={styles.profileContainer}>
      <div className={styles.cardsGrid}>
        <StudentProfileCard student={student} classData={classData} />
        <ParentInfoCard student={student} />
      </div>
      <StudentTimeline studentId={student.id} studentName={student.fullName} />
    </div>
  );
};

export default StudentProfile;
