import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Badge, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import Modal from '../../../../components/common/Modal/Modal';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockPayments } from '../../../../data/mock/mockPayments';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockClasses } from '../../../../data/mock/mockClasses';
import PaymentFormModal from './PaymentFormModal';
import styles from './PaymentManagement.module.css';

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
  completed: () => (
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
  failed: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  ),
};

const PaymentManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [payments, setPayments] = useState(mockPayments);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    grade: '',
    classId: '',
    paymentMethod: '',
    status: '',
  });
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const grades = useMemo(() => {
    const uniqueGrades = [...new Set(mockClasses.map(c => c.grade))].sort((a, b) => a - b);
    return uniqueGrades.map(g => ({ value: g, label: `Khối ${g}` }));
  }, []);

  const filteredClasses = useMemo(() => {
    if (!filters.grade) return mockClasses;
    return mockClasses.filter(c => c.grade === parseInt(filters.grade));
  }, [filters.grade]);

  const stats = useMemo(() => {
    const total = payments.length;
    const completed = payments.filter(p => p.status === 'completed').length;
    const pending = payments.filter(p => p.status === 'pending').length;
    const failed = payments.filter(p => p.status === 'failed').length;
    return { total, completed, pending, failed };
  }, [payments]);

  const filteredPayments = useMemo(() => {
    let result = [...payments];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(p =>
        p.studentName.toLowerCase().includes(search) ||
        p.studentCode.toLowerCase().includes(search) ||
        p.reference.toLowerCase().includes(search)
      );
    }

    if (filters.grade) {
      const gradeClasses = mockClasses.filter(c => c.grade === parseInt(filters.grade));
      const classNames = gradeClasses.map(c => c.className);
      result = result.filter(p => classNames.includes(p.className));
    }

    if (filters.classId) {
      const selectedClass = mockClasses.find(c => c.id === filters.classId);
      if (selectedClass) {
        result = result.filter(p => p.className === selectedClass.className);
      }
    }

    if (filters.paymentMethod) {
      result = result.filter(p => p.paymentMethod === filters.paymentMethod);
    }

    if (filters.status) {
      result = result.filter(p => p.status === filters.status);
    }

    if (dateRange.from) {
      result = result.filter(p => p.paymentDate >= dateRange.from);
    }

    if (dateRange.to) {
      result = result.filter(p => p.paymentDate <= dateRange.to);
    }

    return result;
  }, [payments, debouncedSearch, filters, dateRange]);

  const paginatedPayments = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPayments.slice(start, start + pageSize);
  }, [filteredPayments, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredPayments.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      ...(key === 'grade' ? { classId: '' } : {}),
    }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ grade: '', classId: '', paymentMethod: '', status: '' });
    setDateRange({ from: '', to: '' });
    setCurrentPage(1);
  }, []);

  const handleCreatePayment = useCallback((paymentData) => {
    const newPayment = {
      id: `pay${String(payments.length + 1).padStart(3, '0')}`,
      ...paymentData,
      status: paymentData.paymentDate ? 'completed' : 'pending',
    };
    setPayments(prev => [newPayment, ...prev]);
    toast('Thanh toán đã được tạo thành công', { variant: 'success' });
    setIsFormModalOpen(false);
  }, [payments.length, toast]);

  const handleViewPayment = useCallback((payment) => {
    navigate(`/admin/finance/payments/${payment.id}`);
  }, [navigate]);

  const columns = useMemo(() => [
    {
      key: 'reference',
      title: 'Mã thanh toán',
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
      key: 'amount',
      title: 'Số tiền',
      width: '140px',
      sortable: true,
      render: (val) => (
        <span className={styles.amount}>
          {val.toLocaleString()}đ
        </span>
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
        return <span>{methodLabels[val] || val || '-'}</span>;
      },
    },
    {
      key: 'paymentDate',
      title: 'Ngày thanh toán',
      width: '130px',
      sortable: true,
      render: (val) => val || '-',
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '110px',
      sortable: true,
      render: (val) => {
        const statusConfig = {
          completed: { variant: 'success', label: 'Hoàn thành' },
          pending: { variant: 'warning', label: 'Đang chờ' },
          failed: { variant: 'danger', label: 'Thất bại' },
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
      render: (_, payment) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleViewPayment(payment);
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
  ], [handleViewPayment]);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý thanh toán</h1>
            <p className={styles.subtitle}>Theo dõi và quản lý các giao dịch thanh toán</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="primary"
              icon={PlusIcon}
              onClick={() => setIsFormModalOpen(true)}
            >
              Tạo thanh toán
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard title="Tổng thanh toán" value={stats.total} icon={Icons.total} color="primary" />
          <StatsCard title="Đã xử lý" value={stats.completed} icon={Icons.completed} color="success" />
          <StatsCard title="Đang chờ" value={stats.pending} icon={Icons.pending} color="warning" />
          <StatsCard title="Thất bại" value={stats.failed} icon={Icons.failed} color="danger" />
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Input
              placeholder="Tìm kiếm theo tên, mã HS, mã thanh toán..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={SearchIcon}
            />
          </div>
          <div className={styles.filters}>
            <Select
              placeholder="Khối"
              options={[{ value: '', label: 'Tất cả khối' }, ...grades]}
              value={filters.grade}
              onChange={(val) => handleFilterChange('grade', val)}
            />
            <Select
              placeholder="Lớp"
              options={[
                { value: '', label: 'Tất cả lớp' },
                ...filteredClasses.map(c => ({ value: c.id, label: c.className })),
              ]}
              value={filters.classId}
              onChange={(val) => handleFilterChange('classId', val)}
              disabled={!filters.grade}
            />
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
            <Select
              placeholder="Trạng thái"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'completed', label: 'Hoàn thành' },
                { value: 'pending', label: 'Đang chờ' },
                { value: 'failed', label: 'Thất bại' },
              ]}
              value={filters.status}
              onChange={(val) => handleFilterChange('status', val)}
            />
            <Input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
              wrapperClassName={styles.dateInput}
            />
            <Input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
              wrapperClassName={styles.dateInput}
            />
            <Button variant="secondary" onClick={handleResetFilters}>
              Đặt lại
            </Button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <Table
            columns={columns}
            data={paginatedPayments}
            loading={loading}
            emptyText="Không có thanh toán nào"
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
            totalItems={filteredPayments.length}
          />
        </div>

        <PaymentFormModal
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          onSubmit={handleCreatePayment}
          students={mockStudents}
        />
      </div>
    </AdminLayout>
  );
};

export default PaymentManagement;
