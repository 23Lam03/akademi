import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Badge, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockInvoices } from '../../../../data/mock/mockInvoices';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockClasses } from '../../../../data/mock/mockClasses';
import InvoiceFormModal from './InvoiceFormModal';
import styles from './InvoiceManagement.module.css';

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
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  paid: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  pending: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  overdue: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
};

const InvoiceManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [invoices, setInvoices] = useState(mockInvoices);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    semester: '',
  });
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = invoices.length;
    const paid = invoices.filter(i => i.status === 'paid').length;
    const pending = invoices.filter(i => i.status === 'pending' || i.status === 'partial').length;
    const overdue = invoices.filter(i => i.status === 'overdue').length;
    return { total, paid, pending, overdue };
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    let result = [...invoices];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(i =>
        i.invoiceNumber.toLowerCase().includes(search) ||
        i.studentName.toLowerCase().includes(search) ||
        i.studentCode.toLowerCase().includes(search)
      );
    }

    if (filters.status) {
      if (filters.status === 'partial') {
        result = result.filter(i => i.status === 'partial');
      } else {
        result = result.filter(i => i.status === filters.status);
      }
    }

    if (filters.semester) {
      result = result.filter(i => i.semester === filters.semester);
    }

    if (dateRange.from) {
      result = result.filter(i => i.issueDate >= dateRange.from);
    }

    if (dateRange.to) {
      result = result.filter(i => i.issueDate <= dateRange.to);
    }

    return result;
  }, [invoices, debouncedSearch, filters, dateRange]);

  const paginatedInvoices = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredInvoices.slice(start, start + pageSize);
  }, [filteredInvoices, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredInvoices.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ status: '', semester: '' });
    setDateRange({ from: '', to: '' });
    setCurrentPage(1);
  }, []);

  const handleCreateInvoice = useCallback((invoiceData) => {
    const newInvoice = {
      id: `inv${String(invoices.length + 1).padStart(3, '0')}`,
      invoiceNumber: `HD-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(4, '0')}`,
      ...invoiceData,
      status: 'pending',
      issueDate: new Date().toISOString().split('T')[0],
    };
    setInvoices(prev => [newInvoice, ...prev]);
    toast('Hóa đơn đã được tạo thành công', { variant: 'success' });
    setIsFormModalOpen(false);
  }, [invoices.length, toast]);

  const handleViewInvoice = useCallback((invoice) => {
    navigate(`/admin/finance/invoices/${invoice.id}`);
  }, [navigate]);

  const columns = useMemo(() => [
    {
      key: 'invoiceNumber',
      title: 'Số hóa đơn',
      width: '140px',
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
      key: 'semester',
      title: 'Học kỳ',
      width: '140px',
      sortable: true,
    },
    {
      key: 'total',
      title: 'Tổng tiền',
      width: '130px',
      sortable: true,
      render: (val) => (
        <span className={styles.amount}>{val.toLocaleString()}đ</span>
      ),
    },
    {
      key: 'dueDate',
      title: 'Hạn thanh toán',
      width: '130px',
      sortable: true,
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '120px',
      sortable: true,
      render: (val) => {
        const statusConfig = {
          paid: { variant: 'success', label: 'Đã thanh toán' },
          pending: { variant: 'warning', label: 'Đang chờ' },
          partial: { variant: 'info', label: 'Một phần' },
          overdue: { variant: 'danger', label: 'Quá hạn' },
        };
        const config = statusConfig[val] || { variant: 'default', label: val };
        return <Badge variant={config.variant} size="sm">{config.label}</Badge>;
      },
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '80px',
      sortable: false,
      render: (_, invoice) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleViewInvoice(invoice);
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
  ], [handleViewInvoice]);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý hóa đơn</h1>
            <p className={styles.subtitle}>Theo dõi và quản lý các hóa đơn học phí</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="primary"
              icon={PlusIcon}
              onClick={() => setIsFormModalOpen(true)}
            >
              Tạo hóa đơn
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard title="Tổng hóa đơn" value={stats.total} icon={Icons.total} color="primary" />
          <StatsCard title="Đã thanh toán" value={stats.paid} icon={Icons.paid} color="success" />
          <StatsCard title="Đang chờ" value={stats.pending} icon={Icons.pending} color="warning" />
          <StatsCard title="Quá hạn" value={stats.overdue} icon={Icons.overdue} color="danger" />
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Input
              placeholder="Tìm kiếm theo số hóa đơn, tên, mã HS..."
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
                { value: 'paid', label: 'Đã thanh toán' },
                { value: 'pending', label: 'Đang chờ' },
                { value: 'partial', label: 'Một phần' },
                { value: 'overdue', label: 'Quá hạn' },
              ]}
              value={filters.status}
              onChange={(val) => handleFilterChange('status', val)}
            />
            <Select
              placeholder="Học kỳ"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'HK1 2025-2026', label: 'HK1 2025-2026' },
                { value: 'HK2 2024-2025', label: 'HK2 2024-2025' },
              ]}
              value={filters.semester}
              onChange={(val) => handleFilterChange('semester', val)}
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
            data={paginatedInvoices}
            loading={loading}
            emptyText="Không có hóa đơn nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            onRowClick={handleViewInvoice}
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
            totalItems={filteredInvoices.length}
          />
        </div>

        <InvoiceFormModal
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          onSubmit={handleCreateInvoice}
          students={mockStudents}
        />
      </div>
    </AdminLayout>
  );
};

export default InvoiceManagement;
