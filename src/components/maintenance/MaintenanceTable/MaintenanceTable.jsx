import { useState, useMemo } from 'react';
import styles from './MaintenanceTable.module.css';

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const ChevronUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const formatCurrency = (amount) => {
  if (!amount) return '-';
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const MaintenanceTable = ({ maintenance, onView, onComplete, onDelete, loading }) => {
  const [sortField, setSortField] = useState('requestDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const sortedMaintenance = useMemo(() => {
    if (!maintenance) return [];
    return [...maintenance].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [maintenance, sortField, sortOrder]);

  const paginatedMaintenance = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedMaintenance.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedMaintenance, currentPage]);

  const totalPages = Math.ceil((maintenance?.length || 0) / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const getTypeBadge = (type) => {
    const typeMap = {
      preventive: { label: 'Định kỳ', class: styles.typePreventive },
      emergency: { label: 'Khẩn cấp', class: styles.typeEmergency },
      repair: { label: 'Sửa chữa', class: styles.typeRepair },
      replacement: { label: 'Thay thế', class: styles.typeReplacement },
    };
    const info = typeMap[type] || { label: type, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      requested: { label: 'Yêu cầu', class: styles.statusRequested },
      scheduled: { label: 'Đã lên lịch', class: styles.statusScheduled },
      in_progress: { label: 'Đang xử lý', class: styles.statusInProgress },
      completed: { label: 'Hoàn thành', class: styles.statusCompleted },
      cancelled: { label: 'Hủy', class: styles.statusCancelled },
    };
    const info = statusMap[status] || { label: status, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getPriorityBadge = (priority) => {
    const priorityMap = {
      low: { label: 'Thấp', class: styles.priorityLow },
      medium: { label: 'Trung bình', class: styles.priorityMedium },
      high: { label: 'Cao', class: styles.priorityHigh },
      urgent: { label: 'Khẩn cấp', class: styles.priorityUrgent },
    };
    const info = priorityMap[priority] || { label: priority, class: '' };
    return <span className={`${styles.badgeSmall} ${info.class}`}>{info.label}</span>;
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <ChevronUpIcon /> : <ChevronDownIcon />;
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          {[...Array(5)].map((_, i) => (
            <div key={i} className={styles.skeletonRow} />
          ))}
        </div>
      </div>
    );
  }

  if (!maintenance || maintenance.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
          <p>Không có yêu cầu bảo trì nào</p>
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
              <th className={styles.sortable} onClick={() => handleSort('maintenanceCode')}>
                Mã <SortIcon field="maintenanceCode" />
              </th>
              <th>Tài sản</th>
              <th className={styles.sortable} onClick={() => handleSort('type')}>
                Loại <SortIcon field="type" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('requestDate')}>
                Ngày yêu cầu <SortIcon field="requestDate" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('cost')}>
                Chi phí <SortIcon field="cost" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('status')}>
                Trạng thái <SortIcon field="status" />
              </th>
              <th>Ưu tiên</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedMaintenance.map((item) => (
              <tr key={item.id}>
                <td className={styles.code}>{item.maintenanceCode}</td>
                <td className={styles.name}>{item.assetName}</td>
                <td>{getTypeBadge(item.type)}</td>
                <td>{formatDate(item.requestDate)}</td>
                <td className={styles.cost}>{formatCurrency(item.cost)}</td>
                <td>{getStatusBadge(item.status)}</td>
                <td>{getPriorityBadge(item.priority)}</td>
                <td className={styles.actions}>
                  <button className={styles.actionBtn} onClick={() => onView?.(item)} title="Xem chi tiết">
                    <EyeIcon />
                  </button>
                  {item.status !== 'completed' && item.status !== 'cancelled' && (
                    <button className={styles.actionBtn} onClick={() => onComplete?.(item)} title="Hoàn thành">
                      <CheckCircleIcon />
                    </button>
                  )}
                  <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete?.(item)} title="Xóa">
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, maintenance.length)} của {maintenance.length}
          </span>
          <div className={styles.pageButtons}>
            <button className={styles.pageBtn} disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>Đầu</button>
            <button className={styles.pageBtn} disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Trước</button>
            {[...Array(totalPages)].map((_, i) => (
              <button key={i + 1} className={`${styles.pageBtn} ${currentPage === i + 1 ? styles.activePage : ''}`} onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
            ))}
            <button className={styles.pageBtn} disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Sau</button>
            <button className={styles.pageBtn} disabled={currentPage === totalPages} onClick={() => setCurrentPage(totalPages)}>Cuối</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaintenanceTable;
