import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge } from '../../../components/ui';
import { mockNotifications } from '../../../data/mock/mockNotifications';
import styles from './TeacherNotifications.module.css';

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 7C16 5.4087 15.3679 3.88258 14.2426 2.75736C13.1174 1.63214 11.5913 1 10 1C8.4087 1 6.88258 1.63214 5.75736 2.75736C4.63214 3.88258 4 5.4087 4 7C4 13 1 15 1 15H19C19 15 16 13 16 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.73 17C12.5542 17.3031 12.3019 17.5547 11.9982 17.7295C11.6946 17.9044 11.3504 17.9965 11 17.9965C10.6496 17.9965 10.3054 17.9044 10.0018 17.7295C9.69816 17.5547 9.44583 17.3031 9.27 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TeacherNotifications = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const teacherNotifications = mockNotifications.filter(n => 
        n.targetRole === 'teacher' || n.targetRole === 'all'
      );
      setNotifications(teacherNotifications);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleToggleRead = (id) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, isRead: !n.isRead } : n
    ));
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
        <h1 className={styles.title}>Thông báo</h1>
        <p className={styles.subtitle}>
          {unreadCount > 0 ? `Bạn có ${unreadCount} thông báo chưa đọc` : 'Tất cả thông báo đã được đọc'}
        </p>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/teacher/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Thông báo</span>
      </div>

      <div className={styles.notificationList}>
        {notifications.length > 0 ? (
          notifications.map(notification => (
            <div 
              key={notification.id}
              className={`${styles.notificationCard} ${notification.isRead ? '' : styles.unread}`}
            >
              <div className={styles.notificationIcon}>
                <BellIcon />
              </div>
              <div className={styles.notificationContent}>
                <div className={styles.notificationHeader}>
                  <h3 className={styles.notificationTitle}>{notification.title}</h3>
                  <Badge color={notification.isRead ? 'gray' : 'blue'}>
                    {notification.isRead ? 'Đã đọc' : 'Mới'}
                  </Badge>
                </div>
                <p className={styles.notificationMessage}>{notification.message}</p>
                <span className={styles.notificationTime}>{notification.createdAt}</span>
              </div>
              <button 
                className={styles.markReadBtn}
                onClick={() => handleToggleRead(notification.id)}
              >
                {notification.isRead ? 'Đánh dấu chưa đọc' : 'Đánh dấu đã đọc'}
              </button>
            </div>
          ))
        ) : (
          <div className={styles.emptyState}>
            <BellIcon />
            <span>Không có thông báo nào</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherNotifications;
