import { useState } from 'react';
import styles from './ActivityTable.module.css';

const typeColors = {
  sports: styles.typeSports,
  art: styles.typeArt,
  academic: styles.typeAcademic,
  volunteer: styles.typeVolunteer,
  soft_skills: styles.typeSoftSkills,
};

const typeLabels = {
  sports: 'Thể thao',
  art: 'Nghệ thuật',
  academic: 'Học thuật',
  volunteer: 'Tình nguyện',
  soft_skills: 'Kỹ năng mềm',
};

const statusColors = {
  upcoming: styles.statusUpcoming,
  ongoing: styles.statusOngoing,
  completed: styles.statusCompleted,
  cancelled: styles.statusCancelled,
  active: styles.statusOngoing,
};

const statusLabels = {
  upcoming: 'Sắp diễn ra',
  ongoing: 'Đang diễn ra',
  completed: 'Đã kết thúc',
  cancelled: 'Đã hủy',
  active: 'Đang diễn ra',
};

function ActivityTable({ activities, onView, onEdit, onDelete, onRegister, loading }) {
  const [sortField, setSortField] = useState('startDate');
  const [sortDirection, setSortDirection] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedActivities = [...(activities || [])].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (sortField === 'startDate') {
      aVal = new Date(a.startDate);
      bVal = new Date(b.startDate);
    }
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1;
    }
    return aVal < bVal ? 1 : -1;
  });

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const getSortIcon = (field) => {
    if (sortField !== field) {
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 15l5 5 5-5M7 9l5-5 5 5" />
        </svg>
      );
    }
    return sortDirection === 'asc' ? (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 15l5 5 5-5" />
      </svg>
    ) : (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 9l5-5 5 5" />
      </svg>
    );
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={styles.skeletonRow}>
              <div className={styles.skeletonCell}></div>
              <div className={styles.skeletonCell}></div>
              <div className={styles.skeletonCell}></div>
              <div className={styles.skeletonCell}></div>
              <div className={styles.skeletonCell}></div>
              <div className={styles.skeletonCell}></div>
              <div className={styles.skeletonCell}></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <p>Chưa có hoạt động nào</p>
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
              <th onClick={() => handleSort('title')} className={styles.sortable}>
                <span>Tên hoạt động</span>
                {getSortIcon('title')}
              </th>
              <th>Loại</th>
              <th onClick={() => handleSort('startDate')} className={styles.sortable}>
                <span>Ngày</span>
                {getSortIcon('startDate')}
              </th>
              <th>Địa điểm</th>
              <th>Người tham gia</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {sortedActivities.map((activity) => (
              <tr key={activity.id} onClick={() => onView?.(activity)} className={styles.row}>
                <td className={styles.titleCell}>
                  <span className={styles.title}>{activity.title}</span>
                </td>
                <td>
                  <span className={`${styles.badge} ${typeColors[activity.type] || ''}`}>
                    {typeLabels[activity.type] || activity.type}
                  </span>
                </td>
                <td>
                  <div className={styles.dateCell}>
                    <span>{formatDate(activity.startDate)}</span>
                    {activity.startDate !== activity.endDate && (
                      <span className={styles.dateRange}> - {formatDate(activity.endDate)}</span>
                    )}
                  </div>
                </td>
                <td>{activity.location}</td>
                <td>
                  <div className={styles.progressCell}>
                    <div className={styles.progressBar}>
                      <div
                        className={styles.progressFill}
                        style={{
                          width: `${Math.min((activity.registeredParticipants || 0) / (activity.maxParticipants || 100) * 100, 100)}%`
                        }}
                      />
                    </div>
                    <span className={styles.progressText}>
                      {activity.registeredParticipants || 0}/{activity.maxParticipants || '∞'}
                    </span>
                  </div>
                </td>
                <td>
                  <span className={`${styles.badge} ${statusColors[activity.status] || ''}`}>
                    {statusLabels[activity.status] || activity.status}
                  </span>
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className={styles.actions}>
                    <button
                      className={styles.actionBtn}
                      onClick={() => onView?.(activity)}
                      title="Xem chi tiết"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                    <button
                      className={styles.actionBtn}
                      onClick={() => onEdit?.(activity)}
                      title="Chỉnh sửa"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.deleteBtn}`}
                      onClick={() => onDelete?.(activity)}
                      title="Xóa"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                    {activity.status === 'upcoming' && (
                      <button
                        className={`${styles.actionBtn} ${styles.registerBtn}`}
                        onClick={() => onRegister?.(activity)}
                        title="Đăng ký"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="8.5" cy="7" r="4" />
                          <line x1="20" y1="8" x2="20" y2="14" />
                          <line x1="23" y1="11" x2="17" y2="11" />
                        </svg>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ActivityTable;
