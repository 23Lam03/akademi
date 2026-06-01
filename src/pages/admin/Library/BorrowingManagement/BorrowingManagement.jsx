import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import { mockBorrowings } from '../../../../data/mock/mockBorrowings';
import BorrowingFormModal from './BorrowingFormModal';
import styles from './BorrowingManagement.module.css';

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
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  borrowed: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  returned: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  overdue: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
};

const BorrowingManagement = () => {
  const navigate = useNavigate();
  const [borrowings, setBorrowings] = useState(mockBorrowings);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    status: '',
  });
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBorrowing, setSelectedBorrowing] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const today = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const total = borrowings.length;
    const borrowed = borrowings.filter(b => b.status === 'borrowed').length;
    const returned = borrowings.filter(b => b.status === 'returned').length;
    const overdue = borrowings.filter(b => b.status === 'overdue').length;
    return { total, borrowed, returned, overdue };
  }, [borrowings]);

  const filteredBorrowings = useMemo(() => {
    let result = [...borrowings];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(b =>
        b.borrowCode.toLowerCase().includes(search) ||
        b.studentName.toLowerCase().includes(search) ||
        b.bookTitle.toLowerCase().includes(search)
      );
    }

    if (filters.status) {
      result = result.filter(b => b.status === filters.status);
    }

    if (dateRange.from) {
      result = result.filter(b => b.borrowDate >= dateRange.from);
    }

    if (dateRange.to) {
      result = result.filter(b => b.borrowDate <= dateRange.to);
    }

    return result;
  }, [borrowings, debouncedSearch, filters, dateRange]);

  const paginatedBorrowings = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredBorrowings.slice(start, start + pageSize);
  }, [filteredBorrowings, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredBorrowings.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ status: '' });
    setDateRange({ from: '', to: '' });
    setCurrentPage(1);
  }, []);

  const handleViewBorrowing = useCallback((borrowing) => {
    navigate(`/admin/library/borrowings/${borrowing.id}`);
  }, [navigate]);

  const handleCreateBorrowing = useCallback((data) => {
    const newBorrowing = {
      id: `borrow${String(borrowings.length + 1).padStart(3, '0')}`,
      borrowCode: `PM${String(borrowings.length + 1).padStart(4, '0')}`,
      ...data,
      status: 'borrowed',
      returnDate: null,
      createdAt: new Date().toISOString(),
    };
    setBorrowings(prev => [newBorrowing, ...prev]);
    setIsModalOpen(false);
  }, [borrowings.length]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      borrowed: { label: 'Đang mượn', className: styles.statusBorrowed },
      returned: { label: 'Đã trả', className: styles.statusReturned },
      overdue: { label: 'Quá hạn', className: styles.statusOverdue },
    };
    const config = statusConfig[status] || statusConfig.borrowed;
    return <span className={`${styles.statusBadge} ${config.className}`}>{config.label}</span>;
  };

  const columns = useMemo(() => [
    {
      key: 'borrowCode',
      title: 'Mã phiếu',
      width: '110px',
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
      key: 'bookTitle',
      title: 'Sách',
      sortable: true,
      render: (val, row) => (
        <div className={styles.bookCell}>
          <span className={styles.bookTitle}>{val}</span>
          <span className={styles.bookCode}>{row.bookCode}</span>
        </div>
      ),
    },
    {
      key: 'borrowDate',
      title: 'Ngày mượn',
      width: '110px',
      sortable: true,
    },
    {
      key: 'dueDate',
      title: 'Hạn trả',
      width: '110px',
      sortable: true,
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '120px',
      render: (status) => getStatusBadge(status),
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '100px',
      sortable: false,
      render: (_, borrowing) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleViewBorrowing(borrowing);
            }}
            title="Xem chi tiết"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      ),
    },
  ], [handleViewBorrowing]);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý mượn sách</h1>
            <p className={styles.subtitle}>Theo dõi và quản lý phiếu mượn sách thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button variant="primary" icon={PlusIcon} onClick={() => setIsModalOpen(true)}>
              Tạo phiếu mượn
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard title="Tổng phiếu mượn" value={stats.total} icon={Icons.total} color="primary" />
          <StatsCard title="Đang mượn" value={stats.borrowed} icon={Icons.borrowed} color="warning" />
          <StatsCard title="Đã trả" value={stats.returned} icon={Icons.returned} color="success" />
          <StatsCard title="Quá hạn" value={stats.overdue} icon={Icons.overdue} color="danger" />
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Input
              placeholder="Tìm kiếm theo mã phiếu, tên HS, tên sách..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={SearchIcon}
            />
          </div>
          <div className={styles.filters}>
            <Select
              placeholder="Trạng thái"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'borrowed', label: 'Đang mượn' },
                { value: 'returned', label: 'Đã trả' },
                { value: 'overdue', label: 'Quá hạn' },
              ]}
              value={filters.status}
              onChange={(val) => handleFilterChange('status', val)}
            />
            <Input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
              placeholder="Từ ngày"
            />
            <Input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
              placeholder="Đến ngày"
            />
            <Button variant="secondary" onClick={handleResetFilters}>
              Đặt lại
            </Button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <Table
            columns={columns}
            data={paginatedBorrowings}
            emptyText="Không có phiếu mượn nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            onRowClick={handleViewBorrowing}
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
            totalItems={filteredBorrowings.length}
          />
        </div>
      </div>

      <BorrowingFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateBorrowing}
      />
    </AdminLayout>
  );
};

export default BorrowingManagement;
