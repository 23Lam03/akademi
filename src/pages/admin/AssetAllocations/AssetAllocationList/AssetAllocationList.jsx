import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Badge, Button } from '../../../../components/ui';
import { mockAssetAllocations, allocationStatuses, allocationTypes } from '../../../../data/mock/mockAssetAllocations';
import AllocationFormModal from './AllocationFormModal';
import styles from './AssetAllocationList.module.css';

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const PackageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const RotateCcwIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const AssetAllocationList = () => {
  const navigate = useNavigate();
  const [allocations, setAllocations] = useState(mockAssetAllocations);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'allocationDate', direction: 'desc' });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = allocations.length;
    const active = allocations.filter(a => a.status === 'active').length;
    const returned = allocations.filter(a => a.status === 'returned').length;
    const expired = allocations.filter(a => a.status === 'expired').length;
    return { total, active, returned, expired };
  }, [allocations]);

  const filteredAllocations = useMemo(() => {
    let result = [...allocations];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(a =>
        a.assetName.toLowerCase().includes(search) ||
        a.assetCode.toLowerCase().includes(search) ||
        a.allocatedToName.toLowerCase().includes(search)
      );
    }

    if (filterStatus) {
      result = result.filter(a => a.status === filterStatus);
    }

    if (filterType !== 'all') {
      result = result.filter(a => a.allocatedType === filterType);
    }

    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (sortConfig.direction === 'desc') {
        return aVal < bVal ? 1 : -1;
      }
      return aVal > bVal ? 1 : -1;
    });

    return result;
  }, [allocations, debouncedSearch, filterStatus, filterType, sortConfig]);

  const totalPages = Math.ceil(filteredAllocations.length / pageSize);
  const paginatedAllocations = filteredAllocations.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <span onClick={() => navigate('/admin')}>Trang chủ</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin')}>Quản trị</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin/assets')}>Tài sản</span>
          <ChevronRightIcon />
          <span>Cấp phát</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý cấp phát tài sản</h1>
            <span className={styles.subtitle}>
              Quản lý cấp phát tài sản ({filteredAllocations.length} bản ghi)
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button variant="primary" onClick={() => setModalOpen(true)}>
              <PlusIcon />
              <span>Cấp phát tài sản</span>
            </Button>
          </div>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}>
              <PackageIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.total}</span>
              <span className={styles.statLabel}>Tổng cấp phát</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#ecfdf5', color: '#059669' }}>
              <CheckCircleIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.active}</span>
              <span className={styles.statLabel}>Đang sử dụng</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}>
              <RotateCcwIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.returned}</span>
              <span className={styles.statLabel}>Đã trả lại</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#fef2f2', color: '#dc2626' }}>
              <AlertCircleIcon />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.expired}</span>
              <span className={styles.statLabel}>Hết hạn</span>
            </div>
          </div>
        </div>

        <div className={styles.filterTabs}>
          <button
            className={`${styles.filterTab} ${filterType === 'all' ? styles.active : ''}`}
            onClick={() => setFilterType('all')}
          >
            Tất cả
          </button>
          <button
            className={`${styles.filterTab} ${filterType === 'teacher' ? styles.active : ''}`}
            onClick={() => setFilterType('teacher')}
          >
            Giáo viên
          </button>
          <button
            className={`${styles.filterTab} ${filterType === 'class' ? styles.active : ''}`}
            onClick={() => setFilterType('class')}
          >
            Lớp học
          </button>
          <button
            className={`${styles.filterTab} ${filterType === 'room' ? styles.active : ''}`}
            onClick={() => setFilterType('room')}
          >
            Phòng học
          </button>
        </div>

        <div className={styles.filtersBar}>
          <div className={styles.searchWrapper}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Tìm kiếm tài sản, người nhận..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filters}>
            <select
              className={styles.filterSelect}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              {Object.entries(allocationStatuses).map(([key, config]) => (
                <option key={key} value={key}>{config.label}</option>
              ))}
            </select>
            {filterStatus && (
              <Button variant="ghost" size="sm" onClick={() => setFilterStatus('')}>
                Đặt lại
              </Button>
            )}
          </div>
        </div>

        <div className={styles.tableSection}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Tài sản</th>
                <th>Người/Nơi nhận</th>
                <th>Loại</th>
                <th onClick={() => handleSort('allocationDate')} className={styles.sortable}>
                  Ngày cấp phát {sortConfig.key === 'allocationDate' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th>Ngày hết hạn</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {paginatedAllocations.length === 0 ? (
                <tr>
                  <td colSpan="6" className={styles.emptyState}>
                    <div className={styles.emptyContent}>
                      <PackageIcon />
                      <span>Không có bản ghi cấp phát nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedAllocations.map((item) => {
                  const statusConfig = allocationStatuses[item.status];
                  const typeConfig = allocationTypes[item.allocatedType];
                  return (
                    <tr key={item.id}>
                      <td>
                        <div className={styles.assetName}>{item.assetName}</div>
                        <div className={styles.assetCode}>{item.assetCode}</div>
                      </td>
                      <td>
                        <div className={styles.assetName}>{item.allocatedToName}</div>
                      </td>
                      <td>
                        <Badge style={{ backgroundColor: typeConfig?.bgColor, color: typeConfig?.color }}>
                          {typeConfig?.label}
                        </Badge>
                      </td>
                      <td>{new Date(item.allocationDate).toLocaleDateString('vi-VN')}</td>
                      <td>
                        {item.expectedReturnDate
                          ? new Date(item.expectedReturnDate).toLocaleDateString('vi-VN')
                          : '-'}
                      </td>
                      <td>
                        <Badge style={{ backgroundColor: statusConfig?.bgColor, color: statusConfig?.color }}>
                          {statusConfig?.label}
                        </Badge>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {filteredAllocations.length > pageSize && (
          <div className={styles.pagination}>
            <span className={styles.paginationInfo}>
              Hiển thị {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredAllocations.length)} của {filteredAllocations.length}
            </span>
            <div className={styles.paginationControls}>
              <button className={styles.pageBtn} onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                Trước
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) pageNum = i + 1;
                else if (currentPage <= 3) pageNum = i + 1;
                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                else pageNum = currentPage - 2 + i;
                return (
                  <button key={pageNum} className={`${styles.pageBtn} ${currentPage === pageNum ? styles.activePage : ''}`} onClick={() => setCurrentPage(pageNum)}>
                    {pageNum}
                  </button>
                );
              })}
              <button className={styles.pageBtn} onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                Sau
              </button>
            </div>
            <select className={styles.pageSizeSelect} value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}>
              <option value={10}>10 / trang</option>
              <option value={20}>20 / trang</option>
              <option value={50}>50 / trang</option>
            </select>
          </div>
        )}

        <AllocationFormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={(data) => {
            console.log('New allocation:', data);
            setModalOpen(false);
          }}
        />
      </div>
    </AdminLayout>
  );
};

export default AssetAllocationList;
