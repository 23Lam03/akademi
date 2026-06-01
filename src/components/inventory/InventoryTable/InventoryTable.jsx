import { useState, useMemo } from 'react';
import styles from './InventoryTable.module.css';

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    <line x1="10" y1="11" x2="10" y2="17"/>
    <line x1="14" y1="11" x2="14" y2="17"/>
  </svg>
);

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

const ClipboardIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
  </svg>
);

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const getResultBadge = (result) => {
  const config = {
    enough: { label: 'Đủ', className: styles.resultEnough },
    missing: { label: 'Thiếu', className: styles.resultMissing },
    extra: { label: 'Dư', className: styles.resultExtra },
    damaged: { label: 'Hỏng', className: styles.resultDamaged },
  };
  const item = config[result] || config.enough;
  return <span className={`${styles.resultBadge} ${item.className}`}>{item.label}</span>;
};

const getStatusBadge = (status) => {
  const config = {
    pending: { label: 'Chờ duyệt', className: styles.statusPending },
    completed: { label: 'Hoàn thành', className: styles.statusCompleted },
  };
  const item = config[status] || config.pending;
  return <span className={`${styles.statusBadge} ${item.className}`}>{item.label}</span>;
};

const InventoryTable = ({
  inventory = [],
  onView,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const [sortField, setSortField] = useState('inventoryDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const sortedInventory = useMemo(() => {
    const sorted = [...inventory].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'inventoryDate') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [inventory, sortField, sortDirection]);

  const paginatedInventory = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedInventory.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedInventory, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(inventory.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const SortHeader = ({ field, label }) => (
    <th onClick={() => handleSort(field)} className={styles.sortableHeader}>
      <span>{label}</span>
      {sortField === field ? (
        sortDirection === 'asc' ? <ChevronUpIcon /> : <ChevronDownIcon />
      ) : (
        <ChevronDownIcon />
      )}
    </th>
  );

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Mã kiểm kê</th>
                <th>Ngày</th>
                <th>Địa điểm</th>
                <th>Người thực hiện</th>
                <th>Tổng tài sản</th>
                <th>Đủ</th>
                <th>Thiếu</th>
                <th>Dư</th>
                <th>Hỏng</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i}>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonBadge} /></td>
                  <td><div className={styles.skeletonBadge} /></td>
                  <td><div className={styles.skeletonBadge} /></td>
                  <td><div className={styles.skeletonBadge} /></td>
                  <td><div className={styles.skeletonBadge} /></td>
                  <td><div className={styles.skeletonActions} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (inventory.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <ClipboardIcon />
          <h3>Không có phiếu kiểm kê nào</h3>
          <p>Tạo phiếu kiểm kê mới để bắt đầu quản lý tài sản</p>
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
              <SortHeader field="inventoryCode" label="Mã kiểm kê" />
              <SortHeader field="inventoryDate" label="Ngày" />
              <SortHeader field="location" label="Địa điểm" />
              <SortHeader field="inspector" label="Người thực hiện" />
              <SortHeader field="totalAssets" label="Tổng tài sản" />
              <th>Đủ</th>
              <th>Thiếu</th>
              <th>Dư</th>
              <th>Hỏng</th>
              <th>Trạng thái</th>
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedInventory.map((item) => (
              <tr
                key={item.id}
                onClick={() => onView?.(item)}
                className={styles.clickableRow}
              >
                <td className={styles.codeCell}>{item.inventoryCode}</td>
                <td>{formatDate(item.inventoryDate)}</td>
                <td>{item.location}</td>
                <td>{item.inspector}</td>
                <td className={styles.numberCell}>{item.totalAssets || 0}</td>
                <td className={styles.resultCell}>
                  {getResultBadge('enough')}
                  <span className={styles.resultCount}>{item.enoughCount || 0}</span>
                </td>
                <td className={styles.resultCell}>
                  {getResultBadge('missing')}
                  <span className={styles.resultCount}>{item.missingCount || 0}</span>
                </td>
                <td className={styles.resultCell}>
                  {getResultBadge('extra')}
                  <span className={styles.resultCount}>{item.extraCount || 0}</span>
                </td>
                <td className={styles.resultCell}>
                  {getResultBadge('damaged')}
                  <span className={styles.resultCount}>{item.damagedCount || 0}</span>
                </td>
                <td>{getStatusBadge(item.status)}</td>
                <td className={styles.actionsCell} onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => onView?.(item)}
                    className={styles.actionBtn}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    onClick={() => onEdit?.(item)}
                    className={styles.actionBtn}
                    title="Chỉnh sửa"
                  >
                    <EditIcon />
                  </button>
                  <button
                    onClick={() => onDelete?.(item)}
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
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

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, inventory.length)} của {inventory.length} phiếu kiểm kê
          </span>
          <div className={styles.paginationButtons}>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={styles.pageBtn}
            >
              Trước
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`${styles.pageBtn} ${currentPage === pageNum ? styles.activePage : ''}`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={styles.pageBtn}
            >
              Sau
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryTable;
