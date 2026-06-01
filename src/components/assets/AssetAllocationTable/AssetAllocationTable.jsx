import { useState, useMemo } from 'react';
import styles from './AssetAllocationTable.module.css';

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const RotateCcwIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="1 4 1 10 7 10"/>
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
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

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const AssetAllocationTable = ({ allocations, assets, onView, onReturn, loading }) => {
  const [sortField, setSortField] = useState('allocationDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const sortedAllocations = useMemo(() => {
    if (!allocations) return [];
    return [...allocations].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [allocations, sortField, sortOrder]);

  const paginatedAllocations = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedAllocations.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedAllocations, currentPage]);

  const totalPages = Math.ceil((allocations?.length || 0) / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      active: { label: 'Đang sử dụng', class: styles.statusActive },
      returned: { label: 'Đã trả', class: styles.statusReturned },
      expired: { label: 'Hết hạn', class: styles.statusExpired },
    };
    const info = statusMap[status] || { label: status, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getTypeBadge = (type) => {
    const typeMap = {
      teacher: { label: 'Giáo viên', class: styles.typeTeacher },
      class: { label: 'Lớp học', class: styles.typeClass },
      room: { label: 'Phòng', class: styles.typeRoom },
    };
    const info = typeMap[type] || { label: type, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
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

  if (!allocations || allocations.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <p>Không có phân bổ nào</p>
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
              <th className={styles.sortable} onClick={() => handleSort('assetCode')}>
                Mã tài sản <SortIcon field="assetCode" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('assetName')}>
                Tên tài sản <SortIcon field="assetName" />
              </th>
              <th>Người nhận</th>
              <th>Loại</th>
              <th className={styles.sortable} onClick={() => handleSort('allocationDate')}>
                Ngày cấp <SortIcon field="allocationDate" />
              </th>
              <th>Ngày trả</th>
              <th className={styles.sortable} onClick={() => handleSort('status')}>
                Trạng thái <SortIcon field="status" />
              </th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedAllocations.map((allocation) => (
              <tr key={allocation.id}>
                <td className={styles.code}>{allocation.assetCode}</td>
                <td className={styles.name}>{allocation.assetName}</td>
                <td>{allocation.allocatedTo}</td>
                <td>{getTypeBadge(allocation.allocatedType)}</td>
                <td>{formatDate(allocation.allocationDate)}</td>
                <td>{formatDate(allocation.returnDate)}</td>
                <td>{getStatusBadge(allocation.status)}</td>
                <td className={styles.actions}>
                  <button 
                    className={styles.actionBtn} 
                    onClick={() => onView?.(allocation)}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  {allocation.status === 'active' && (
                    <button 
                      className={styles.actionBtn} 
                      onClick={() => onReturn?.(allocation)}
                      title="Trả tài sản"
                    >
                      <RotateCcwIcon />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, allocations.length)} của {allocations.length}
          </span>
          <div className={styles.pageButtons}>
            <button 
              className={styles.pageBtn}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
            >
              Đầu
            </button>
            <button 
              className={styles.pageBtn}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
            >
              Trước
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                className={`${styles.pageBtn} ${currentPage === i + 1 ? styles.activePage : ''}`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button 
              className={styles.pageBtn}
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              Sau
            </button>
            <button 
              className={styles.pageBtn}
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(totalPages)}
            >
              Cuối
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssetAllocationTable;
