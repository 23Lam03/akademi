import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './NotificationDropdown.module.css';

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    title: 'Thông báo nghỉ lễ',
    message: 'Trường sẽ nghỉ Tết Dương lịch từ ngày 01/01',
    time: '2 giờ trước',
    read: false,
    icon: 'bell',
  },
  {
    id: 2,
    title: 'Kết quả học tập',
    message: 'Kết quả kiểm tra tháng đã được cập nhật',
    time: '5 giờ trước',
    read: false,
    icon: 'clipboard',
  },
  {
    id: 3,
    title: 'Sự kiện sắp tới',
    message: 'Lễ tổng kết năm học 2025-2026 vào ngày 25/05',
    time: '1 ngày trước',
    read: true,
    icon: 'calendar',
  },
  {
    id: 4,
    title: 'Nhắc nhở học phí',
    message: 'Hạn đóng học phí tháng 6: 15/06',
    time: '2 ngày trước',
    read: true,
    icon: 'money',
  },
  {
    id: 5,
    title: 'Tin nhắn mới',
    message: 'Cô giáo Lan gửi tin nhắn về buổi học ngày mai',
    time: '3 ngày trước',
    read: true,
    icon: 'mail',
  },
];

const getNotificationIcon = (icon) => {
  switch (icon) {
    case 'bell':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'money':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case 'mail':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
  }
};

const NotificationDropdown = ({ triggerRef, onClose }) => {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose, triggerRef]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleNotificationClick = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div ref={dropdownRef} className={styles.dropdown}>
      {/* Header */}
      <div className={styles.header}>
        <h3 className={styles.title}>Thông báo</h3>
        {unreadCount > 0 && (
          <button className={styles.markReadBtn} onClick={handleMarkAllRead}>
            Đánh dấu đã đọc
          </button>
        )}
      </div>

      {/* Notification List */}
      <div className={styles.notificationList}>
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`${styles.notificationItem} ${!notification.read ? styles.unread : ''}`}
            onClick={() => handleNotificationClick(notification.id)}
          >
            <div className={styles.notificationIcon}>
              {getNotificationIcon(notification.icon)}
            </div>
            <div className={styles.notificationContent}>
              <div className={styles.notificationHeader}>
                <span className={styles.notificationTitle}>{notification.title}</span>
                {!notification.read && <span className={styles.unreadDot} />}
              </div>
              <p className={styles.notificationMessage}>{notification.message}</p>
              <span className={styles.notificationTime}>{notification.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <Link to="/notifications" className={styles.viewAllLink} onClick={onClose}>
          Xem tất cả thông báo
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;
