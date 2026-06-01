import { useState, useMemo } from 'react';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import { mockNotifications } from '../../../data/mock/mockNotifications';
import { mockActivities } from '../../../data/mock/mockActivities';
import styles from './RecentActivities.module.css';

const StudentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const TeacherIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diffTime = now - date;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Hôm nay';
  if (diffDays === 1) return 'Hôm qua';
  if (diffDays < 7) return `${diffDays} ngày trước`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const getActivityType = (item) => {
  if (item.fullName && (item.averageScore !== undefined || item.className)) {
    return { type: 'student', icon: StudentIcon, color: styles.studentColor };
  }
  if (item.fullName && item.subjectName) {
    return { type: 'teacher', icon: TeacherIcon, color: styles.teacherColor };
  }
  if (item.title && item.message && item.createdAt) {
    return { type: 'notification', icon: BellIcon, color: styles.notificationColor };
  }
  return { type: 'activity', icon: CalendarIcon, color: styles.activityColor };
};

const RecentActivities = () => {
  const [loading] = useState(false);

  const activities = useMemo(() => {
    const items = [];

    const recentStudents = mockStudents
      .slice(0, 3)
      .map(s => ({
        id: `student-${s.id}`,
        title: `Học sinh mới: ${s.fullName}`,
        description: `Lớp ${s.className} - Điểm TB: ${s.averageScore}`,
        date: s.enrollmentDate,
        type: 'student',
      }));

    const recentTeachers = mockTeachers
      .slice(0, 2)
      .map(t => ({
        id: `teacher-${t.id}`,
        title: `Giáo viên mới: ${t.fullName}`,
        description: `Môn: ${t.subjectName} - ${t.experienceYears} năm kinh nghiệm`,
        date: t.joinDate,
        type: 'teacher',
      }));

    const recentNotifications = mockNotifications
      .slice(0, 3)
      .map(n => ({
        id: `notification-${n.id}`,
        title: n.title,
        description: n.message,
        date: n.createdAt.split(' ')[0],
        type: 'notification',
      }));

    const recentActivities = mockActivities
      .slice(0, 2)
      .map(a => ({
        id: `activity-${a.id}`,
        title: a.title,
        description: a.description,
        date: a.startDate,
        type: 'activity',
      }));

    items.push(...recentStudents, ...recentTeachers, ...recentNotifications, ...recentActivities);

    return items
      .filter(item => item.date)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10);
  }, []);

  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Hoạt động gần đây</h3>
        </div>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={styles.skeletonItem}>
              <div className={styles.skeletonIcon} />
              <div className={styles.skeletonContent}>
                <div className={styles.skeletonLine} style={{ width: '70%' }} />
                <div className={styles.skeletonLine} style={{ width: '50%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Hoạt động gần đây</h3>
      </div>
      <div className={styles.timeline}>
        {activities.length === 0 ? (
          <div className={styles.empty}>Không có hoạt động nào</div>
        ) : (
          activities.map((item, index) => {
            const { icon: Icon, color } = getActivityType(item);
            return (
              <div key={item.id} className={styles.item}>
                <div className={styles.lineWrapper}>
                  <div className={`${styles.dot} ${color}`}>
                    <Icon />
                  </div>
                  {index < activities.length - 1 && <div className={styles.line} />}
                </div>
                <div className={styles.content}>
                  <h4 className={styles.itemTitle}>{item.title}</h4>
                  <p className={styles.itemDescription}>{item.description}</p>
                  <span className={styles.timestamp}>{formatDate(item.date)}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentActivities;
