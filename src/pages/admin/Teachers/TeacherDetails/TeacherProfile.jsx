import { Card, Button } from '../../../../components/ui';
import TeacherProfileCard from '../../../../components/teacher/TeacherProfileCard';
import { mockActivities } from '../../../../data/mock/mockActivities';
import styles from './TeacherProfile.module.css';

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const GraduationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const ProfessionalInfoCard = ({ teacher }) => {
  return (
    <Card className={styles.infoCard}>
      <Card.Header className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Thông tin chuyên môn</h3>
        <Button variant="ghost" size="sm">
          <EditIcon />
        </Button>
      </Card.Header>
      <Card.Body className={styles.cardBody}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Mã giáo viên</span>
            <span className={styles.infoValue}>{teacher.teacherCode}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Bộ môn</span>
            <span className={styles.infoValue}>{teacher.subjectName}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Học vấn</span>
            <span className={styles.infoValue}>{teacher.qualification}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Số năm kinh nghiệm</span>
            <span className={styles.infoValue}>{teacher.experienceYears} năm</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Ngày vào trường</span>
            <span className={styles.infoValue}>
              {new Date(teacher.joinDate).toLocaleDateString('vi-VN')}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Trạng thái</span>
            <span className={styles.infoValue}>
              {teacher.status === 'active' ? 'Đang công tác' : 'Đã nghỉ'}
            </span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

const ContactInfoCard = ({ teacher }) => {
  return (
    <Card className={styles.infoCard}>
      <Card.Header className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Thông tin liên hệ</h3>
        <Button variant="ghost" size="sm">
          <EditIcon />
        </Button>
      </Card.Header>
      <Card.Body className={styles.cardBody}>
        <div className={styles.infoGrid}>
          <div className={`${styles.infoItem} ${styles.fullWidth}`}>
            <div className={styles.iconLabel}>
              <MailIcon />
              <span className={styles.infoLabel}>Email</span>
            </div>
            <span className={styles.infoValue}>{teacher.email}</span>
          </div>
          <div className={`${styles.infoItem} ${styles.fullWidth}`}>
            <div className={styles.iconLabel}>
              <PhoneIcon />
              <span className={styles.infoLabel}>Số điện thoại</span>
            </div>
            <span className={styles.infoValue}>{teacher.phone}</span>
          </div>
          <div className={`${styles.infoItem} ${styles.fullWidth}`}>
            <div className={styles.iconLabel}>
              <MapPinIcon />
              <span className={styles.infoLabel}>Địa chỉ</span>
            </div>
            <span className={styles.infoValue}>{teacher.address}</span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

const TeacherTimeline = () => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'achievement':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="7" />
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
          </svg>
        );
      case 'training':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        );
      case 'event':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
          </svg>
        );
      default:
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
    }
  };

  const timelineItems = [
    { id: 1, type: 'achievement', title: 'Giảng viên xuất sắc năm 2025', description: 'Được công nhận giảng viên có thành tích xuất sắc trong năm học 2024-2025', date: '2025-06-15' },
    { id: 2, type: 'training', title: 'Hoàn thành khóa bồi dưỡng CBQL', description: 'Tham gia khóa bồi dưỡng chuyên đề về quản lý lớp học hiệu quả', date: '2025-05-20' },
    { id: 3, type: 'event', title: 'Tham gia ngày hội STEM', description: 'Hướng dẫn học sinh tham gia các hoạt động STEM của trường', date: '2025-04-10' },
    { id: 4, type: 'achievement', title: 'Giáo viên chủ nhiệm xuất sắc', description: 'Được vinh danh vì có lớp chủ nhiệm đạt thành tích cao', date: '2025-03-25' },
    { id: 5, type: 'training', title: 'Workshop công nghệ giáo dục', description: 'Tham gia workshop về ứng dụng AI trong giảng dạy', date: '2025-02-15' },
  ];

  return (
    <Card className={styles.timelineCard}>
      <Card.Header className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>Hoạt động & Thành tích</h3>
      </Card.Header>
      <Card.Body className={styles.cardBody}>
        <div className={styles.timeline}>
          {timelineItems.map((item, index) => (
            <div key={item.id} className={styles.timelineItem}>
              <div className={`${styles.timelineIcon} ${styles[item.type]}`}>
                {getActivityIcon(item.type)}
              </div>
              {index < timelineItems.length - 1 && <div className={styles.timelineLine}></div>}
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h4 className={styles.timelineTitle}>{item.title}</h4>
                  <span className={styles.timelineDate}>
                    <CalendarIcon />
                    {formatDate(item.date)}
                  </span>
                </div>
                <p className={styles.timelineDescription}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

const TeacherProfile = ({ teacherId, teacher }) => {
  return (
    <div className={styles.profileContainer}>
      <div className={styles.cardsGrid}>
        <div className={styles.profileCardWrapper}>
          <TeacherProfileCard teacher={teacher} />
        </div>
      </div>
      <div className={styles.infoGridRow}>
        <ProfessionalInfoCard teacher={teacher} />
        <ContactInfoCard teacher={teacher} />
      </div>
      <TeacherTimeline />
    </div>
  );
};

export default TeacherProfile;
