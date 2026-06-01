import { useState } from 'react';
import styles from './NotificationCenter.module.css';

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const CheckAllIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const UrgentIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const AcademicIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const FinancialIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const EventIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const GeneralIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

const NotificationCenter = ({
  notifications = [],
  onMarkRead,
  onMarkAllRead,
  onDelete,
  onViewAll,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'urgent': return <UrgentIcon />;
      case 'academic': return <AcademicIcon />;
      case 'financial': return <FinancialIcon />;
      case 'event': return <EventIcon />;
      default: return <GeneralIcon />;
    }
  };

  const getTypeClass = (type) => {
    switch (type) {
      case 'urgent': return styles.typeUrgent;
      case 'academic': return styles.typeAcademic;
      case 'financial': return styles.typeFinancial;
      case 'event': return styles.typeEvent;
      default: return styles.typeGeneral;
    }
  };

  const isRead = (notification) => {
    return notification.readBy && notification.readBy.length > 0;
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  };

  const unreadCount = notifications.filter(n => !isRead(n)).length;

  const sortedNotifications = [...notifications].sort((a, b) => {
    const aRead = isRead(a);
    const bRead = isRead(b);
    if (aRead !== bRead) return aRead ? 1 : -1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const displayedNotifications = sortedNotifications.slice(0, 10);

  return (
    <div className={styles.container}>
      <button
        className={styles.bellButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Thông báo"
      >
        <BellIcon />
        {unreadCount > 0 && (
          <span className={styles.badge}>{unreadCount > 99 ? '99+' : unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <>
          <div className={styles.overlay} onClick={() => setIsOpen(false)} />
          <div className={styles.panel}>
            <div className={styles.header}>
              <h3 className={styles.title}>Thông báo</h3>
              <div className={styles.headerActions}>
                {unreadCount > 0 && (
                  <button
                    className={styles.markAllBtn}
                    onClick={() => {
                      onMarkAllRead?.();
                      setIsOpen(false);
                    }}
                  >
                    <CheckAllIcon />
                    <span>Đánh dấu tất cả đã đọc</span>
                  </button>
                )}
                <button
                  className={styles.closeBtn}
                  onClick={() => setIsOpen(false)}
                  aria-label="Đóng"
                >
                  <XIcon />
                </button>
              </div>
            </div>

            <div className={styles.notificationList}>
              {displayedNotifications.length === 0 ? (
                <div className={styles.emptyState}>
                  <BellIcon />
                  <p>Không có thông báo nào</p>
                </div>
              ) : (
                displayedNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`${styles.notificationItem} ${!isRead(notification) ? styles.unread : ''}`}
                  >
                    <div className={`${styles.typeIcon} ${getTypeClass(notification.type)}`}>
                      {getTypeIcon(notification.type)}
                    </div>
                    <div className={styles.notificationContent}>
                      <div className={styles.notificationHeader}>
                        <span className={styles.notificationTitle}>{notification.title}</span>
                        {!isRead(notification) && <span className={styles.unreadDot} />}
                      </div>
                      <span className={styles.notificationTime}>
                        {getTimeAgo(notification.createdAt)}
                      </span>
                    </div>
                    <div className={styles.notificationActions}>
                      {!isRead(notification) && (
                        <button
                          className={styles.actionBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            onMarkRead?.(notification);
                          }}
                          title="Đánh dấu đã đọc"
                        >
                          <CheckAllIcon />
                        </button>
                      )}
                      <button
                        className={`${styles.actionBtn} ${styles.deleteBtn}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete?.(notification);
                        }}
                        title="Xóa"
                      >
                        <XIcon />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {notifications.length > 10 && (
              <div className={styles.footer}>
                <button className={styles.viewAllBtn} onClick={() => {
                  setIsOpen(false);
                  onViewAll?.();
                }}>
                  <span>Xem tất cả thông báo</span>
                  <ChevronRightIcon />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationCenter;
