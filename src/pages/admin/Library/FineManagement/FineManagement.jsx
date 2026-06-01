import { useState, useEffect, useMemo, useCallback } from 'react';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Input } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import { mockFines } from '../../../../data/mock/mockFines';
import FineFormModal from './FineFormModal';
import styles from './FineManagement.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const Icons = {
  total: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  unpaid: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  paid: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  waived: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
};

const FineManagement = () => {
  const [fines, setFines] = useState(mockFines);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    reason: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = fines.reduce((sum, f) => sum + f.amount, 0);
    const unpaid = fines.filter(f => f.status === 'unpaid').reduce((sum, f) => sum + f.amount, 0);
    const paid = fines.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
    const waived = fines.filter(f => f.status === 'waived').reduce((sum, f) => sum + f.amount, 0);
    return { total, unpaid, paid, waived };
  }, [fines]);

  const fineTypeStats = useMemo(() => {
    const late = fines.filter(f => f.reason === 'late');
    const damaged = fines.filter(f => f.reason === 'damaged');
    const lost = fines.filter(f => f.reason === 'lost');
    return {
      late: { count: late.length, amount: late.reduce((sum, f) => sum + f.amount, 0) },
      damaged: { count: damaged.length, amount: damaged.reduce((sum, f) => sum + f.amount, 0) },
      lost: { count: lost.length, amount: lost.reduce((sum, f) => sum + f.amount, 0) },
    };
  }, [fines]);

  const filteredFines = useMemo(() => {
    let result = [...fines];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(f =>
        f.fineCode.toLowerCase().includes(search) ||
        f.studentName.toLowerCase().includes(search)
      );
    }

    if (filters.status) {
      result = result.filter(f => f.status === filters.status);
    }

    if (filters.reason) {
      result = result.filter(f => f.reason === filters.reason);
    }

    return result;
  }, [fines, debouncedSearch, filters]);

  const paginatedFines = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredFines.slice(start, start + pageSize);
  }, [filteredFines, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredFines.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ status: '', reason: '' });
    setCurrentPage(1);
  }, []);

  const handleCreateFine = useCallback((data) => {
    const newFine = {
      id: `fine${String(fines.length + 1).padStart(3, '0')}`,
      fineCode: `TP${String(fines.length + 1).padStart(4, '0')}`,
      ...data,
      createdAt: new Date().toISOString(),
    };
    setFines(prev => [newFine, ...prev]);
    setIsModalOpen(false);
  }, [fines.length]);

  const getStatusBadge = (status) => {
    const config = {
      unpaid: { label: 'Chưa thanh toán', className: styles.statusUnpaid },
      paid: { label: 'Đã thanh toán', className: styles.statusPaid },
      waived: { label: 'Đã miễn', className: styles.statusWaived },
    };
    const c = config[status] || config.unpaid;
    return <span className={`${styles.statusBadge} ${c.className}`}>{c.label}</span>;
  };

  const columns = useMemo(() => [
    {
      key: 'fineCode',
      title: 'Mã phạt',
      width: '100px',
      sortable: true,
    },
    {
      key: 'studentName',
      title: 'Học sinh',
      sortable: true,
      render: (_, row) => (
        <div className={styles.studentCell}>
          <span className={styles.studentName}>{row.studentName}</span>
          <span className={styles.studentCode}>{row.studentCode}</span>
        </div>
      ),
    },
    {
      key: 'reason',
      title: 'Lý do',
      width: '120px',
      render: (reason) => {
        const labels = { late: 'Trả trễ', damaged: 'Làm hỏng', lost: 'Làm mất' };
        return <span>{labels[reason] || reason}</span>;
      },
    },
    {
      key: 'amount',
      title: 'Số tiền',
      width: '130px',
      sortable: true,
      render: (val) => (
        <span className={styles.amount}>{val.toLocaleString()}đ</span>
      ),
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '140px',
      render: (status) => getStatusBadge(status),
    },
    {
      key: 'createdAt',
      title: 'Ngày tạo',
      width: '110px',
      sortable: true,
      render: (val) => new Date(val).toLocaleDateString('vi-VN'),
    },
  ], []);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý tiền phạt</h1>
            <p className={styles.subtitle}>Theo dõi và quản lý các khoản phạt thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button variant="primary" icon={PlusIcon} onClick={() => setIsModalOpen(true)}>
              Tạo phạt mới
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard title="Tổng tiền phạt" value={stats.total.toLocaleString() + 'đ'} icon={Icons.total} color="primary" />
          <StatsCard title="Chưa thanh toán" value={stats.unpaid.toLocaleString() + 'đ'} icon={Icons.unpaid} color="danger" />
          <StatsCard title="Đã thanh toán" value={stats.paid.toLocaleString() + 'đ'} icon={Icons.paid} color="success" />
          <StatsCard title="Đã miễn" value={stats.waived.toLocaleString() + 'đ'} icon={Icons.waived} color="info" />
        </div>

        <div className={styles.fineTypesGrid}>
          <div className={styles.fineTypeCard}>
            <div className={styles.fineTypeIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className={styles.fineTypeInfo}>
              <span className={styles.fineTypeLabel}>Trả trễ</span>
              <span className={styles.fineTypeCount}>{fineTypeStats.late.count} phiếu</span>
              <span className={styles.fineTypeAmount}>{fineTypeStats.late.amount.toLocaleString()}đ</span>
            </div>
          </div>
          <div className={styles.fineTypeCard}>
            <div className={`${styles.fineTypeIcon} ${styles.damaged}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div className={styles.fineTypeInfo}>
              <span className={styles.fineTypeLabel}>Làm hỏng</span>
              <span className={styles.fineTypeCount}>{fineTypeStats.damaged.count} phiếu</span>
              <span className={styles.fineTypeAmount}>{fineTypeStats.damaged.amount.toLocaleString()}đ</span>
            </div>
          </div>
          <div className={styles.fineTypeCard}>
            <div className={`${styles.fineTypeIcon} ${styles.lost}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className={styles.fineTypeInfo}>
              <span className={styles.fineTypeLabel}>Làm mất</span>
              <span className={styles.fineTypeCount}>{fineTypeStats.lost.count} phiếu</span>
              <span className={styles.fineTypeAmount}>{fineTypeStats.lost.amount.toLocaleString()}đ</span>
            </div>
          </div>
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Input
              placeholder="Tìm kiếm theo mã phạt, tên HS..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={SearchIcon}
            />
          </div>
          <div className={styles.filters}>
            <select
              className={styles.select}
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">Trạng thái</option>
              <option value="unpaid">Chưa thanh toán</option>
              <option value="paid">Đã thanh toán</option>
              <option value="waived">Đã miễn</option>
            </select>
            <select
              className={styles.select}
              value={filters.reason}
              onChange={(e) => handleFilterChange('reason', e.target.value)}
            >
              <option value="">Lý do</option>
              <option value="late">Trả trễ</option>
              <option value="damaged">Làm hỏng</option>
              <option value="lost">Làm mất</option>
            </select>
            <Button variant="secondary" onClick={handleResetFilters}>
              Đặt lại
            </Button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <Table
            columns={columns}
            data={paginatedFines}
            emptyText="Không có khoản phạt nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
          />
        </div>

        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            totalItems={filteredFines.length}
          />
        </div>
      </div>

      <FineFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateFine}
      />
    </AdminLayout>
  );
};

export default FineManagement;
