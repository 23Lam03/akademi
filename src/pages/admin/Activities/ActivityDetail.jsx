import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Badge } from '../../../components/ui';
import { mockActivities } from '../../../data/mock/mockActivities';
import styles from './ActivityDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 1.5C6.45564 1.5 4.42949 3.52615 4.42949 6.0705C4.42949 9.4295 9 15.75 9 15.75C9 15.75 13.5705 9.4295 13.5705 6.0705C13.5705 3.52615 11.5444 1.5 9 1.5ZM9 8.0705C8.38193 8.0705 7.78777 7.82876 7.35019 7.39947C6.9126 6.97017 6.66602 6.38444 6.66602 5.77575C6.66602 5.16705 6.9126 4.58133 7.35019 4.15203C7.78777 3.72273 8.38193 3.481 9 3.481C9.61807 3.481 10.2122 3.72273 10.6498 4.15203C11.0874 4.58133 11.334 5.16705 11.334 5.77575C11.334 6.38444 11.0874 6.97017 10.6498 7.39947C10.2122 7.82876 9.61807 8.0705 9 8.0705Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M12 1.5V4.5M6 1.5V4.5M2 7.5H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M1 14.5C1 12.567 3.13401 11 6 11C8.86599 11 11 12.567 11 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="13" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M12.5 11C14.16 11 15.5 12.015 15.5 13.25V14.5H10.5V13.25C10.5 12.015 11.84 11 13.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ActivityDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockActivities.find(a => a.id === id);
      setActivity(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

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

  if (!activity) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Không tìm thấy hoạt động</h2>
          <Button onClick={() => navigate('/admin/activities')}>
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  const statusBadge = getStatusBadge(activity.status);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button 
          variant="ghost"
          onClick={() => navigate('/admin/activities')}
          icon={<ArrowLeftIcon />}
        >
          Quay lại
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/activities')}>Hoạt động</span>
        <span className={styles.separator}>/</span>
        <span>Chi tiết</span>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.titleRow}>
                <h1 className={styles.title}>{activity.title}</h1>
                <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
              </div>
            </div>

            <p className={styles.description}>{activity.description}</p>

            <div className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <CalendarIcon />
                <div>
                  <span className={styles.metaLabel}>Thời gian</span>
                  <span className={styles.metaValue}>
                    {activity.startDate} - {activity.endDate}
                  </span>
                </div>
              </div>

              <div className={styles.metaItem}>
                <MapPinIcon />
                <div>
                  <span className={styles.metaLabel}>Địa điểm</span>
                  <span className={styles.metaValue}>{activity.location}</span>
                </div>
              </div>

              <div className={styles.metaItem}>
                <UsersIcon />
                <div>
                  <span className={styles.metaLabel}>Đối tượng</span>
                  <span className={styles.metaValue}>{activity.participants}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Thông tin</h3>
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Người tổ chức</span>
                <span className={styles.infoValue}>Ban Giám hiệu</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Trạng thái</span>
                <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityDetail;
