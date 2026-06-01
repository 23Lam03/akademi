import { useState, useMemo } from 'react';
import styles from './NotificationTable.module.css';

// Icons
const ChevronUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const BellIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const NotificationTable = ({
  notifications = [],
  onView,
  onMarkRead,
  onDelete,
  loading = false,
}) => {
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortedNotifications = useMemo(() => {
    if (!sortConfig.key) return notifications;

    return [...notifications].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      if (sortConfig.key === 'createdAt') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [notifications, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleSelectAll = () => {
    if (selectedNotifications.length === sortedNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(sortedNotifications.map(n => n.id));
    }
  };

  const handleSelectRow = (id) => {
    setSelectedNotifications(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? <ChevronUpIcon /> : <ChevronDownIcon />;
  };

  const getTypeBadgeClass = (type) => {
    switch (type) {
      case 'urgent': return styles.typeUrgent;
      case 'academic': return styles.typeAcademic;
      case 'financial': return styles.typeFinancial;
      case 'event': return styles.typeEvent;
      default: return styles.typeGeneral;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'urgent': return 'Khẩn';
      case 'academic': return 'Học thuật';
      case 'financial': return 'Tài chính';
      case 'event': return 'Sự kiện';
      default: return 'Chung';
    }
  };

  const isRead = (notification) => {
    return notification.readBy && notification.readBy.length > 0;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={styles.skeletonRow}>
              <div className={styles.skeletonCell} style={{ width: '40px' }} />
              <div className={styles.skeletonCell} style={{ width: '300px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (!loading && notifications.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <BellIcon />
          <h3>Không có thông báo</h3>
          <p>Hiện tại không có thông báo nào</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkboxCell}>
                <input
                  type="checkbox"
                  checked={selectedNotifications.length === sortedNotifications.length && sortedNotifications.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('title')}>
                Tiêu đề {renderSortIcon('title')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('type')}>
                Loại {renderSortIcon('type')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('senderName')}>
                Người gửi {renderSortIcon('senderName')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('createdAt')}>
                Ngày {renderSortIcon('createdAt')}
              </th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {sortedNotifications.map((notification) => (
              <tr
                key={notification.id}
                className={`${selectedNotifications.includes(notification.id) ? styles.selectedRow : ''} ${isRead(notification) ? '' : styles.unreadRow}`}
                onClick={() => onView?.(notification)}
              >
                <td className={styles.checkboxCell} onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedNotifications.includes(notification.id)}
                    onChange={() => handleSelectRow(notification.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.titleCell}>
                  <div className={styles.titleContent}>
                    <span className={styles.title}>{notification.title}</span>
                    {notification.attachments && notification.attachments.length > 0 && (
                      <span className={styles.attachmentBadge}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
                        </svg>
                      </span>
                    )}
                  </div>
                </td>
                <td>
                  <span className={`${styles.typeBadge} ${getTypeBadgeClass(notification.type)}`}>
                    {getTypeLabel(notification.type)}
                  </span>
                </td>
                <td className={styles.senderCell}>
                  <div className={styles.senderInfo}>
                    <span className={styles.senderName}>{notification.senderName}</span>
                    <span className={styles.senderRole}>{notification.senderRole}</span>
                  </div>
                </td>
                <td className={styles.dateCell}>{formatDate(notification.createdAt)}</td>
                <td>
                  <span className={`${styles.statusBadge} ${isRead(notification) ? styles.statusRead : styles.statusUnread}`}>
                    {isRead(notification) ? 'Đã đọc' : 'Chưa đọc'}
                  </span>
                </td>
                <td className={styles.actionsCell} onClick={(e) => e.stopPropagation()}>
                  {!isRead(notification) && (
                    <button
                      className={styles.actionBtn}
                      onClick={() => onMarkRead?.(notification)}
                      title="Đánh dấu đã đọc"
                    >
                      <CheckIcon />
                    </button>
                  )}
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(notification)}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(notification)}
                    title="Xóa"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <span className={styles.paginationInfo}>
          Hiển thị {sortedNotifications.length} / {notifications.length} thông báo
        </span>
      </div>
    </div>
  );
};

export default NotificationTable;
