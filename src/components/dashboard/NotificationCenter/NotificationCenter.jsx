import { useState, useMemo } from 'react';
import { mockNotifications } from '../../../data/mock/mockNotifications';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './NotificationCenter.module.css';

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 11 12 14 22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);

const BellEmptyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr.replace(' ', 'T'));
  const now = new Date();
  const diffTime = now - date;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Hôm nay';
  if (diffDays === 1) return 'Hôm qua';
  if (diffDays < 7) return `${diffDays} ngày trước`;
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
};

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState(() => 
    mockNotifications.slice(0, 10).map(n => ({ ...n }))
  );
  const [loading] = useState(false);

  const unreadCount = useMemo(() => 
    notifications.filter(n => !n.isRead).length
  , [notifications]);

  const handleMarkAsRead = (id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Thông báo</h3>
        </div>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={styles.skeletonItem}>
              <div className={styles.skeletonDot} />
              <div className={styles.skeletonContent}>
                <div className={styles.skeletonLine} style={{ width: '80%' }} />
                <div className={styles.skeletonLine} style={{ width: '60%' }} />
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
        <div className={styles.titleWrapper}>
          <h3 className={styles.title}>Thông báo</h3>
          {unreadCount > 0 && (
            <span className={styles.badge}>{unreadCount}</span>
          )}
        </div>
        {unreadCount > 0 && (
          <button 
            className={styles.markAllBtn}
            onClick={handleMarkAllAsRead}
          >
            <CheckIcon />
            <span>Đánh dấu tất cả đã đọc</span>
          </button>
        )}
      </div>

      <div className={styles.list}>
        {notifications.length === 0 ? (
          <EmptyState
            icon={BellEmptyIcon}
            title="Không có thông báo"
            description="Hiện tại không có thông báo nào"
            variant="compact"
          />
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`${styles.item} ${!notification.isRead ? styles.unread : ''}`}
              onClick={() => handleMarkAsRead(notification.id)}
            >
              <div className={styles.iconWrapper}>
                <BellIcon />
                {!notification.isRead && <span className={styles.unreadDot} />}
              </div>
              <div className={styles.content}>
                <h4 className={styles.itemTitle}>{notification.title}</h4>
                <p className={styles.message}>{notification.message}</p>
                <span className={styles.date}>{formatDate(notification.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;
