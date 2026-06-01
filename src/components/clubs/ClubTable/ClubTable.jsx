import { useState } from 'react';
import styles from './ClubTable.module.css';

const typeColors = {
  academic: styles.typeAcademic,
  tech: styles.typeTech,
  sports: styles.typeSports,
  arts: styles.typeArts,
};

const typeLabels = {
  academic: 'Học thuật',
  tech: 'Công nghệ',
  sports: 'Thể thao',
  arts: 'Nghệ thuật',
};

const statusColors = {
  active: styles.statusActive,
  inactive: styles.statusInactive,
};

const statusLabels = {
  active: 'Hoạt động',
  inactive: 'Không hoạt động',
};

function ClubTable({ clubs, onView, onEdit, onDelete, onJoin, loading }) {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedClubs = [...(clubs || [])].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1;
    }
    return aVal < bVal ? 1 : -1;
  });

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

  if (!clubs || clubs.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <p>Chưa có câu lạc bộ nào</p>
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
              <th onClick={() => handleSort('name')} className={styles.sortable}>
                <span>Tên CLB</span>
                {getSortIcon('name')}
              </th>
              <th>Loại</th>
              <th>Chủ nhiệm</th>
              <th onClick={() => handleSort('currentMembers')} className={styles.sortable}>
                <span>Số thành viên</span>
                {getSortIcon('currentMembers')}
              </th>
              <th>Lịch họp</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {sortedClubs.map((club) => (
              <tr key={club.id} onClick={() => onView?.(club)} className={styles.row}>
                <td className={styles.nameCell}>
                  <span className={styles.clubName}>{club.name}</span>
                </td>
                <td>
                  <span className={`${styles.badge} ${typeColors[club.type] || ''}`}>
                    {typeLabels[club.type] || club.type}
                  </span>
                </td>
                <td>{club.advisor}</td>
                <td>
                  <div className={styles.memberCell}>
                    <div className={styles.progressBar}>
                      <div
                        className={styles.progressFill}
                        style={{
                          width: `${Math.min((club.currentMembers / club.maxMembers) * 100, 100)}%`
                        }}
                      />
                    </div>
                    <span className={styles.memberCount}>
                      {club.currentMembers}/{club.maxMembers}
                    </span>
                  </div>
                </td>
                <td>
                  <div className={styles.scheduleCell}>
                    <span>{club.meetingSchedule}</span>
                    <span className={styles.meetingTime}>{club.meetingTime}</span>
                  </div>
                </td>
                <td>
                  <span className={`${styles.badge} ${statusColors[club.status] || ''}`}>
                    {statusLabels[club.status] || club.status}
                  </span>
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className={styles.actions}>
                    <button
                      className={styles.actionBtn}
                      onClick={() => onView?.(club)}
                      title="Xem chi tiết"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                    <button
                      className={styles.actionBtn}
                      onClick={() => onEdit?.(club)}
                      title="Chỉnh sửa"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.deleteBtn}`}
                      onClick={() => onDelete?.(club)}
                      title="Xóa"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                    {club.status === 'active' && (
                      <button
                        className={`${styles.actionBtn} ${styles.joinBtn}`}
                        onClick={() => onJoin?.(club)}
                        title="Tham gia"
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

export default ClubTable;
