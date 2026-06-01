import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import { mockReturns } from '../../../../data/mock/mockReturns';
import { mockBorrowings } from '../../../../data/mock/mockBorrowings';
import ReturnFormModal from './ReturnFormModal';
import styles from './ReturnManagement.module.css';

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
  today: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  onTime: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  late: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
};

const ReturnManagement = () => {
  const navigate = useNavigate();
  const [returns, setReturns] = useState(mockReturns);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    condition: '',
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

  const today = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const total = returns.length;
    const todayReturns = returns.filter(r => r.returnDate === today).length;
    const onTime = returns.filter(r => !r.isLate).length;
    const late = returns.filter(r => r.isLate).length;
    return { total, today: todayReturns, onTime, late };
  }, [returns, today]);

  const filteredReturns = useMemo(() => {
    let result = [...returns];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(r =>
        r.returnCode.toLowerCase().includes(search) ||
        r.studentName.toLowerCase().includes(search) ||
        r.bookTitle.toLowerCase().includes(search)
      );
    }

    if (filters.condition) {
      result = result.filter(r => r.condition === filters.condition);
    }

    return result;
  }, [returns, debouncedSearch, filters]);

  const paginatedReturns = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredReturns.slice(start, start + pageSize);
  }, [filteredReturns, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredReturns.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ condition: '' });
    setCurrentPage(1);
  }, []);

  const handleCreateReturn = useCallback((data) => {
    const newReturn = {
      id: `return${String(returns.length + 1).padStart(3, '0')}`,
      returnCode: `PT${String(returns.length + 1).padStart(4, '0')}`,
      ...data,
      createdAt: new Date().toISOString(),
    };
    setReturns(prev => [newReturn, ...prev]);
    setIsModalOpen(false);
  }, [returns.length]);

  const getConditionBadge = (condition) => {
    const config = {
      good: { label: 'Tốt', className: styles.statusGood },
      damaged: { label: 'Hỏng', className: styles.statusDamaged },
    };
    const c = config[condition] || config.good;
    return <span className={`${styles.statusBadge} ${c.className}`}>{c.label}</span>;
  };

  const getLateBadge = (isLate) => {
    if (!isLate) return null;
    return <span className={`${styles.statusBadge} ${styles.statusLate}`}>Trễ</span>;
  };

  const columns = useMemo(() => [
    {
      key: 'returnCode',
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
      key: 'returnDate',
      title: 'Ngày trả',
      width: '110px',
      sortable: true,
    },
    {
      key: 'condition',
      title: 'Tình trạng',
      width: '100px',
      render: (condition) => getConditionBadge(condition),
    },
    {
      key: 'isLate',
      title: 'Trễ hạn',
      width: '100px',
      render: (isLate) => getLateBadge(isLate),
    },
    {
      key: 'fineAmount',
      title: 'Tiền phạt',
      width: '120px',
      sortable: true,
      render: (val) => val > 0 ? (
        <span className={styles.fineAmount}>{val.toLocaleString()}đ</span>
      ) : (
        <span className={styles.noFine}>-</span>
      ),
    },
  ], []);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý trả sách</h1>
            <p className={styles.subtitle}>Theo dõi và quản lý phiếu trả sách thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button variant="primary" icon={PlusIcon} onClick={() => setIsModalOpen(true)}>
              Tạo phiếu trả
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard title="Tổng phiếu trả" value={stats.total} icon={Icons.total} color="primary" />
          <StatsCard title="Hôm nay" value={stats.today} icon={Icons.today} color="info" />
          <StatsCard title="Trả đúng hạn" value={stats.onTime} icon={Icons.onTime} color="success" />
          <StatsCard title="Trả trễ" value={stats.late} icon={Icons.late} color="warning" />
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
              placeholder="Tình trạng"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'good', label: 'Tốt' },
                { value: 'damaged', label: 'Hỏng' },
              ]}
              value={filters.condition}
              onChange={(val) => handleFilterChange('condition', val)}
            />
            <Button variant="secondary" onClick={handleResetFilters}>
              Đặt lại
            </Button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <Table
            columns={columns}
            data={paginatedReturns}
            emptyText="Không có phiếu trả nào"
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
            totalItems={filteredReturns.length}
          />
        </div>
      </div>

      <ReturnFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateReturn}
      />
    </AdminLayout>
  );
};

export default ReturnManagement;
