import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import { mockReceipts } from '../../../../data/mock/mockReceipts';
import styles from './ReceiptManagement.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const PrintIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const Icons = {
  total: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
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
  amount: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
};

const ReceiptManagement = () => {
  const navigate = useNavigate();

  const [receipts] = useState(mockReceipts);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    paymentMethod: '',
  });
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const today = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const total = receipts.length;
    const todayReceipts = receipts.filter(r => r.paymentDate === today);
    const todayCount = todayReceipts.length;
    const totalAmount = receipts.reduce((sum, r) => sum + r.amount, 0);
    return { total, todayCount, totalAmount };
  }, [receipts, today]);

  const filteredReceipts = useMemo(() => {
    let result = [...receipts];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(r =>
        r.receiptNumber.toLowerCase().includes(search) ||
        r.studentName.toLowerCase().includes(search) ||
        r.studentCode.toLowerCase().includes(search)
      );
    }

    if (filters.paymentMethod) {
      result = result.filter(r => r.paymentMethod === filters.paymentMethod);
    }

    if (dateRange.from) {
      result = result.filter(r => r.paymentDate >= dateRange.from);
    }

    if (dateRange.to) {
      result = result.filter(r => r.paymentDate <= dateRange.to);
    }

    return result;
  }, [receipts, debouncedSearch, filters, dateRange]);

  const paginatedReceipts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredReceipts.slice(start, start + pageSize);
  }, [filteredReceipts, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredReceipts.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ paymentMethod: '' });
    setDateRange({ from: '', to: '' });
    setCurrentPage(1);
  }, []);

  const handleViewReceipt = useCallback((receipt) => {
    navigate(`/admin/finance/receipts/${receipt.id}`);
  }, [navigate]);

  const handlePrintReceipt = useCallback((receipt, e) => {
    e.stopPropagation();
    navigate(`/admin/finance/receipts/${receipt.id}`);
  }, [navigate]);

  const handleExport = useCallback(() => {
    alert('Đang xuất danh sách biên lai...');
  }, []);

  const columns = useMemo(() => [
    {
      key: 'receiptNumber',
      title: 'Số biên lai',
      width: '140px',
      sortable: true,
    },
    {
      key: 'paymentDate',
      title: 'Ngày',
      width: '110px',
      sortable: true,
    },
    {
      key: 'studentCode',
      title: 'Mã HS',
      width: '90px',
      sortable: true,
    },
    {
      key: 'studentName',
      title: 'Họ tên',
      sortable: true,
    },
    {
      key: 'className',
      title: 'Lớp',
      width: '80px',
      sortable: true,
    },
    {
      key: 'amount',
      title: 'Số tiền',
      width: '140px',
      sortable: true,
      render: (val) => (
        <span className={styles.amount}>{val.toLocaleString()}đ</span>
      ),
    },
    {
      key: 'paymentMethod',
      title: 'Phương thức',
      width: '130px',
      render: (val) => {
        const methodLabels = {
          'Tiền mặt': 'Tiền mặt',
          'Chuyển khoản': 'Chuyển khoản',
          'Thẻ': 'Thẻ',
          'Ví điện tử': 'Ví điện tử',
        };
        return <span>{methodLabels[val] || val}</span>;
      },
    },
    {
      key: 'purpose',
      title: 'Nội dung',
      sortable: false,
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '80px',
      sortable: false,
      render: (_, receipt) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => handlePrintReceipt(receipt, e)}
            title="In biên lai"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
          </button>
        </div>
      ),
    },
  ], [handlePrintReceipt]);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý biên lai</h1>
            <p className={styles.subtitle}>Theo dõi và in các biên lai thu tiền</p>
          </div>
          <div className={styles.headerRight}>
            <Button variant="secondary" icon={DownloadIcon} onClick={handleExport}>
              Xuất danh sách
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard title="Tổng biên lai" value={stats.total} icon={Icons.total} color="primary" />
          <StatsCard title="Hôm nay" value={stats.todayCount} icon={Icons.today} color="success" />
          <StatsCard
            title="Tổng số tiền"
            value={stats.totalAmount.toLocaleString() + 'đ'}
            icon={Icons.amount}
            color="info"
          />
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Input
              placeholder="Tìm kiếm theo số biên lai, tên, mã HS..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={SearchIcon}
            />
          </div>
          <div className={styles.filters}>
            <Select
              placeholder="Phương thức"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'Tiền mặt', label: 'Tiền mặt' },
                { value: 'Chuyển khoản', label: 'Chuyển khoản' },
                { value: 'Thẻ', label: 'Thẻ' },
                { value: 'Ví điện tử', label: 'Ví điện tử' },
              ]}
              value={filters.paymentMethod}
              onChange={(val) => handleFilterChange('paymentMethod', val)}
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
            data={paginatedReceipts}
            emptyText="Không có biên lai nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            onRowClick={handleViewReceipt}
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
            totalItems={filteredReceipts.length}
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default ReceiptManagement;
