import { StudentLayout } from '../../../components/layout';
import { Card, Badge } from '../../../components/ui';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const stats = [
    { icon: '📊', value: '8.5', label: 'Điểm TB', color: '#3b82f6' },
    { icon: '✅', value: '98%', label: 'Tỷ lệ điểm danh', color: '#10b981' },
    { icon: '📝', value: '2', label: 'Bài tập chưa nộp', color: '#f59e0b' },
    { icon: '📚', value: '1', label: 'Sách đang mượn', color: '#8b5cf6' },
  ];

  const todayClasses = [
    { period: 1, subject: 'Toán học', teacher: 'Nguyễn Văn A', room: '301', time: '7:00 - 7:45' },
    { period: 2, subject: 'Vật lý', teacher: 'Trần Thị B', room: '302', time: '7:50 - 8:35' },
    { period: 3, subject: 'Ngữ văn', teacher: 'Lê Thị C', room: '201', time: '8:40 - 9:25' },
    { period: 4, subject: 'Tiếng Anh', teacher: 'Ngô Văn D', room: '105', time: '9:45 - 10:30' },
    { period: 5, subject: 'Hóa học', teacher: 'Phạm Thị E', room: '303', time: '10:35 - 11:20' },
  ];

  const recentGrades = [
    { subject: 'Toán học', type: 'Giữa kỳ', grade: '9.0', date: '15/05/2024' },
    { subject: 'Vật lý', type: '15 phút', grade: '8.5', date: '14/05/2024' },
    { subject: 'Ngữ văn', type: 'Miệng', grade: '8.0', date: '13/05/2024' },
  ];

  const quickActions = [
    { label: 'Xem điểm', icon: '📊', path: '/student/academic-result' },
    { label: 'Thời khóa biểu', icon: '📅', path: '/student/schedule' },
    { label: 'Mượn sách', icon: '📚', path: '/student/library' },
  ];

  return (
    <StudentLayout title="Dashboard Học sinh">
      <div className={styles.dashboard}>
        <div className={styles.welcome}>
          <h2>Chào m, Nguyễn Văn Minh - Lớp 10A1</h2>
          <p>Hôm nay là thứ Ba, ngày 30/05/2024</p>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <Card key={index} className={styles.statCard}>
              <div className={styles.statContent} style={{ borderLeftColor: stat.color }}>
                <div className={styles.statIcon} style={{ backgroundColor: `${stat.color}15` }}>
                  <span>{stat.icon}</span>
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className={styles.mainContent}>
          <Card className={styles.todayClassesCard}>
            <Card.Header title="Lịch học hôm nay" />
            <Card.Body>
              <div className={styles.classList}>
                {todayClasses.map((cls, index) => (
                  <div key={index} className={styles.classItem}>
                    <div className={styles.periodBadge}>
                      <span className={styles.periodNumber}>{cls.period}</span>
                      <span className={styles.periodTime}>{cls.time}</span>
                    </div>
                    <div className={styles.classInfo}>
                      <span className={styles.subject}>{cls.subject}</span>
                      <span className={styles.teacher}>{cls.teacher} - Phòng {cls.room}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>

          <div className={styles.sideCards}>
            <Card className={styles.gradesCard}>
              <Card.Header title="Điểm gần đây" />
              <Card.Body>
                <div className={styles.gradesList}>
                  {recentGrades.map((grade, index) => (
                    <div key={index} className={styles.gradeItem}>
                      <div className={styles.gradeInfo}>
                        <span className={styles.gradeSubject}>{grade.subject}</span>
                        <span className={styles.gradeType}>{grade.type} - {grade.date}</span>
                      </div>
                      <Badge variant="success" size="lg">{grade.grade}</Badge>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>

            <Card className={styles.actionsCard}>
              <Card.Header title="Thao tác nhanh" />
              <Card.Body>
                <div className={styles.quickActions}>
                  {quickActions.map((action, index) => (
                    <a key={index} href={action.path} className={styles.quickActionBtn}>
                      <span className={styles.quickActionIcon}>{action.icon}</span>
                      <span>{action.label}</span>
                    </a>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default Dashboard;
