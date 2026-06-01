import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Badge } from '../../../components/ui';
import { mockNotifications } from '../../../data/mock/mockNotifications';
import styles from './NotificationDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.25 2.25L15.75 3.75L6 13.5L3 14.25L3.75 11.25L13.5 1.5L14.25 2.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 5H15M6 5V3C6 2.44772 6.44772 2 7 2H11C11.5523 2 12 2.44772 12 3V5M14 5V15C14 15.5523 13.5523 16 13 16H5C4.44772 16 4 15.5523 4 15V5H14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 6C15 4.4087 14.3679 2.88258 13.2426 1.75736C12.1174 0.632142 10.5913 0 9 0C7.4087 0 5.88258 0.632142 4.75736 1.75736C3.63214 2.88258 3 4.4087 3 6C3 12 0 14 0 14H18C18 14 15 12 15 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const NotificationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockNotifications.find(n => n.id === id);
      setNotification(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const handleToggleRead = () => {
    if (notification) {
      setNotification({ ...notification, isRead: !notification.isRead });
    }
  };

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa thông báo này?')) {
      navigate('/admin/notifications');
    }
  };

  const getTargetBadge = (target) => {
    const badges = {
      all: { label: 'Tất cả', color: 'blue' },
      admin: { label: 'Admin', color: 'purple' },
      teacher: { label: 'Giáo viên', color: 'green' },
      student: { label: 'Học sinh', color: 'orange' }
    };
    return badges[target] || badges.all;
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (!notification) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Không tìm thấy thông báo</h2>
          <Button onClick={() => navigate('/admin/notifications')}>
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  const badge = getTargetBadge(notification.targetRole);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button 
          variant="ghost"
          onClick={() => navigate('/admin/notifications')}
          icon={<ArrowLeftIcon />}
        >
          Quay lại
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/notifications')}>Thông báo</span>
        <span className={styles.separator}>/</span>
        <span>Chi tiết</span>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.titleRow}>
                <h1 className={styles.title}>{notification.title}</h1>
                {!notification.isRead && <span className={styles.unreadBadge}>Mới</span>}
              </div>
              <Badge color={badge.color}>{badge.label}</Badge>
            </div>

            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Ngày tạo:</span>
                <span className={styles.metaValue}>{notification.createdAt}</span>
              </div>
            </div>

            <div className={styles.message}>
              <h3 className={styles.messageTitle}>Nội dung thông báo</h3>
              <p className={styles.messageContent}>{notification.message}</p>
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.actionsCard}>
            <h3 className={styles.actionsTitle}>Thao tác</h3>
            <div className={styles.actionsList}>
              <Button 
                variant="secondary"
                fullWidth
                onClick={handleToggleRead}
                icon={<BellIcon />}
              >
                {notification.isRead ? 'Đánh dấu chưa đọc' : 'Đánh dấu đã đọc'}
              </Button>
              <Button 
                variant="secondary"
                fullWidth
                icon={<EditIcon />}
              >
                Chỉnh sửa
              </Button>
              <Button 
                variant="danger"
                fullWidth
                onClick={handleDelete}
                icon={<TrashIcon />}
              >
                Xóa thông báo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationDetail;
