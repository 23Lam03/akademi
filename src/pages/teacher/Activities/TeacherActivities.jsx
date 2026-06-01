import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../components/ui';
import { mockActivities } from '../../../data/mock/mockActivities';
import styles from './TeacherActivities.module.css';

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const TeacherActivities = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActivities(mockActivities);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const upcomingActivities = activities.filter(a => a.status === 'upcoming');
  const activeActivities = activities.filter(a => a.status === 'active');

  const getStatusBadge = (status) => {
    const badges = {
      upcoming: { label: 'Sắp tới', color: 'blue' },
      active: { label: 'Đang diễn ra', color: 'green' },
      completed: { label: 'Đã kết thúc', color: 'gray' }
    };
    return badges[status] || badges.upcoming;
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Hoạt động ngoại khóa</h1>
          <p className={styles.subtitle}>Theo dõi và tham gia các hoạt động</p>
        </div>
        <Button variant="primary">Tạo hoạt động</Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/teacher/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Hoạt động</span>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <CalendarIcon />
          <div>
            <span className={styles.statValue}>{activities.length}</span>
            <span className={styles.statLabel}>Tổng hoạt động</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{upcomingActivities.length}</span>
          <span className={styles.statLabel}>Sắp tới</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{activeActivities.length}</span>
          <span className={styles.statLabel}>Đang diễn ra</span>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Hoạt động sắp tới</h2>
        <div className={styles.activityGrid}>
          {upcomingActivities.slice(0, 6).map(activity => {
            const statusBadge = getStatusBadge(activity.status);
            return (
              <div key={activity.id} className={styles.activityCard}>
                <div className={styles.activityHeader}>
                  <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
                </div>
                <h3 className={styles.activityTitle}>{activity.title}</h3>
                <p className={styles.activityDescription}>{activity.description}</p>
                <div className={styles.activityMeta}>
                  <span>{activity.startDate}</span>
                  <span>{activity.location}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TeacherActivities;
