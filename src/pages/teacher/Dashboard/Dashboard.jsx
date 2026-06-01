import TeacherLayout from '../../../components/layout/TeacherLayout/TeacherLayout';
import { Card, Button, Badge } from '../../../components/ui';
import styles from './Dashboard.module.css';

const ClassesIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const StudentsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const GradeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const BellIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const AttendanceIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
    <polyline points="9 16 11 18 15 14"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const statCards = [
  { label: 'Số lớp dạy', value: 5, icon: ClassesIcon, color: '#4F46E5' },
  { label: 'Số học sinh', value: 120, icon: StudentsIcon, color: '#059669' },
  { label: 'Bài tập cần chấm', value: 8, icon: GradeIcon, color: '#D97706' },
  { label: 'Thông báo mới', value: 3, icon: BellIcon, color: '#0284C7' },
];

const todaySchedule = [
  { id: 1, time: '07:00 - 07:45', subject: 'Toán học', class: '10A1', room: 'Phòng 201', period: 1 },
  { id: 2, time: '07:50 - 08:35', subject: 'Toán học', class: '10A2', room: 'Phòng 202', period: 2 },
  { id: 3, time: '08:40 - 09:25', subject: 'Toán học', class: '11A1', room: 'Phòng 301', period: 3 },
  { id: 4, time: '09:45 - 10:30', subject: 'Toán học', class: '11A2', room: 'Phòng 302', period: 4 },
  { id: 5, time: '10:35 - 11:20', subject: 'Toán học', class: '12A1', room: 'Phòng 401', period: 5 },
];

const recentActivities = [
  { id: 1, text: 'Chấm điểm bài tập lớp 10A1 - Chương Hàm số', time: '30 phút trước', type: 'grade' },
  { id: 2, text: 'Cập nhật điểm thi giữa kỳ lớp 11A1', time: '2 giờ trước', type: 'grade' },
  { id: 3, text: 'Tải lên tài liệu ôn tập lớp 12A1', time: '5 giờ trước', type: 'document' },
  { id: 4, text: 'Thông báo lịch kiểm tra học kỳ', time: '1 ngày trước', type: 'announcement' },
];

const Dashboard = () => {
  return (
    <TeacherLayout
      title="Dashboard Giáo viên"
      description="Chào mừng trở lại, Nguyễn Văn Minh"
    >
      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {statCards.map((stat) => (
          <div key={stat.label} className={styles.statCard}>
            <Card className={styles.statCardInner}>
              <div className={styles.statIcon} style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                <stat.icon />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Today's Schedule */}
        <Card className={styles.scheduleCard}>
          <Card.Header title="Lịch dạy hôm nay" />
          <Card.Body className={styles.scheduleList}>
            {todaySchedule.map((item, index) => (
              <div key={item.id} className={styles.scheduleItem}>
                <div className={styles.schedulePeriod}>
                  <span className={styles.periodNumber}>{item.period}</span>
                </div>
                <div className={styles.scheduleContent}>
                  <div className={styles.scheduleHeader}>
                    <h4 className={styles.scheduleSubject}>{item.subject}</h4>
                    <Badge variant={index === 0 ? 'primary' : 'secondary'} size="sm">
                      Tiết {item.period}
                    </Badge>
                  </div>
                  <div className={styles.scheduleMeta}>
                    <span className={styles.scheduleClass}>
                      <StudentsIcon /> {item.class}
                    </span>
                    <span className={styles.scheduleRoom}>
                      <MapPinIcon /> {item.room}
                    </span>
                    <span className={styles.scheduleTime}>
                      <ClockIcon /> {item.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </Card.Body>
        </Card>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          {/* Quick Actions */}
          <Card className={styles.quickActionsCard}>
            <Card.Header title="Thao tác nhanh" />
            <Card.Body className={styles.quickActions}>
              <button className={styles.quickAction}>
                <div className={styles.quickActionIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
                  <EditIcon />
                </div>
                <span>Nhập điểm</span>
              </button>
              <button className={styles.quickAction}>
                <div className={styles.quickActionIcon} style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
                  <AttendanceIcon />
                </div>
                <span>Điểm danh</span>
              </button>
              <button className={styles.quickAction}>
                <div className={styles.quickActionIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
                  <DownloadIcon />
                </div>
                <span>Tải tài liệu</span>
              </button>
            </Card.Body>
          </Card>

          {/* Recent Activities */}
          <Card className={styles.activitiesCard}>
            <Card.Header title="Hoạt động gần đây" />
            <Card.Body className={styles.activityList}>
              {recentActivities.map((activity) => (
                <div key={activity.id} className={styles.activityItem}>
                  <div className={styles.activityDot} data-type={activity.type} />
                  <div className={styles.activityContent}>
                    <p className={styles.activityText}>{activity.text}</p>
                    <span className={styles.activityTime}>{activity.time}</span>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </div>
      </div>
    </TeacherLayout>
  );
};

export default Dashboard;
