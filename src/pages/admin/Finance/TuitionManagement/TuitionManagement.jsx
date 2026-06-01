import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Badge, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockTuition } from '../../../../data/mock/mockTuition';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockClasses } from '../../../../data/mock/mockClasses';
import TuitionFormModal from './TuitionFormModal';
import styles from './TuitionManagement.module.css';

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
  paid: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  debt: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  rate: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
};

const TuitionManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [tuitions, setTuitions] = useState(mockTuition);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    grade: '',
    classId: '',
    semester: '',
    status: '',
  });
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

  const grades = useMemo(() => {
    const uniqueGrades = [...new Set(mockClasses.map(c => c.grade))].sort((a, b) => a - b);
    return uniqueGrades.map(g => ({ value: g, label: `Khối ${g}` }));
  }, []);

  const filteredClasses = useMemo(() => {
    if (!filters.grade) return mockClasses;
    return mockClasses.filter(c => c.grade === parseInt(filters.grade));
  }, [filters.grade]);

  const studentTuitionData = useMemo(() => {
    const data = {};
    mockStudents.forEach(student => {
      const studentTuitions = mockTuition.filter(t => t.studentId === student.id);
      let totalAmount = 0;
      let paidAmount = 0;
      let hasPartial = false;
      let hasUnpaid = false;

      studentTuitions.forEach(t => {
        totalAmount += t.amount;
        if (t.status === 'paid') {
          paidAmount += t.amount;
        } else if (t.status === 'partial') {
          hasPartial = true;
        } else if (t.status === 'unpaid') {
          hasUnpaid = true;
        }
      });

      let status = 'paid';
      if (hasPartial || hasUnpaid) status = 'partial';
      if (hasUnpaid) status = 'unpaid';

      data[student.id] = {
        totalAmount,
        paidAmount,
        remainingAmount: totalAmount - paidAmount,
        status,
      };
    });
    return data;
  }, []);

  const tuitionList = useMemo(() => {
    return mockStudents.map(student => {
      const tuitionData = studentTuitionData[student.id] || {
        totalAmount: 0,
        paidAmount: 0,
        remainingAmount: 0,
        status: 'unpaid',
      };
      return {
        id: `tuition-${student.id}`,
        studentId: student.id,
        studentName: student.fullName,
        studentCode: student.studentCode,
        className: student.className,
        semester: 'HK1 2025-2026',
        totalAmount: tuitionData.totalAmount,
        paidAmount: tuitionData.paidAmount,
        remainingAmount: tuitionData.remainingAmount,
        status: tuitionData.status,
      };
    });
  }, [studentTuitionData]);

  const stats = useMemo(() => {
    const total = tuitionList.reduce((sum, t) => sum + t.totalAmount, 0);
    const paid = tuitionList.reduce((sum, t) => sum + t.paidAmount, 0);
    const debt = total - paid;
    const rate = total > 0 ? Math.round((paid / total) * 100) : 0;
    return { total, paid, debt, rate };
  }, [tuitionList]);

  const filteredTuitions = useMemo(() => {
    let result = [...tuitionList];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(t =>
        t.studentName.toLowerCase().includes(search) ||
        t.studentCode.toLowerCase().includes(search)
      );
    }

    if (filters.grade) {
      const gradeClasses = mockClasses.filter(c => c.grade === parseInt(filters.grade));
      const classNames = gradeClasses.map(c => c.className);
      result = result.filter(t => classNames.includes(t.className));
    }

    if (filters.classId) {
      const selectedClass = mockClasses.find(c => c.id === filters.classId);
      if (selectedClass) {
        result = result.filter(t => t.className === selectedClass.className);
      }
    }

    if (filters.semester) {
      result = result.filter(t => t.semester === filters.semester);
    }

    if (filters.status) {
      result = result.filter(t => t.status === filters.status);
    }

    return result;
  }, [tuitionList, debouncedSearch, filters]);

  const paginatedTuitions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTuitions.slice(start, start + pageSize);
  }, [filteredTuitions, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredTuitions.length / pageSize);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      ...(key === 'grade' ? { classId: '' } : {}),
    }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ grade: '', classId: '', semester: '', status: '' });
    setCurrentPage(1);
  }, []);

  const handleCreateTuition = useCallback((tuitionData) => {
    toast('Học phí đã được tạo thành công', { variant: 'success' });
    setIsFormModalOpen(false);
  }, [toast]);

  const handleViewTuition = useCallback((tuition) => {
    navigate(`/admin/finance/tuition/${tuition.studentId}`);
  }, [navigate]);

  const columns = useMemo(() => [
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
      key: 'totalAmount',
      title: 'Tổng tiền',
      width: '130px',
      sortable: true,
      render: (val) => (
        <span className={styles.amount}>{val.toLocaleString()}đ</span>
      ),
    },
    {
      key: 'paidAmount',
      title: 'Đã đóng',
      width: '120px',
      sortable: true,
      render: (val) => (
        <span className={styles.paid}>{val.toLocaleString()}đ</span>
      ),
    },
    {
      key: 'remainingAmount',
      title: 'Còn nợ',
      width: '180px',
      sortable: true,
      render: (val, tuition) => {
        const percentage = tuition.totalAmount > 0
          ? Math.round((tuition.paidAmount / tuition.totalAmount) * 100)
          : 0;
        return (
          <div className={styles.debtCell}>
            <span className={styles.debtAmount}>{val.toLocaleString()}đ</span>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      },
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '110px',
      sortable: true,
      render: (val) => {
        const statusConfig = {
          paid: { variant: 'success', label: 'Đã đóng' },
          partial: { variant: 'warning', label: 'Một phần' },
          unpaid: { variant: 'danger', label: 'Chưa đóng' },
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
      render: (_, tuition) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleViewTuition(tuition);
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
  ], [handleViewTuition]);

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý học phí</h1>
            <p className={styles.subtitle}>Theo dõi và quản lý học phí học sinh</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="primary"
              icon={PlusIcon}
              onClick={() => setIsFormModalOpen(true)}
            >
              Tạo học phí
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng học phí"
            value={stats.total.toLocaleString() + 'đ'}
            icon={Icons.total}
            color="primary"
          />
          <StatsCard
            title="Đã thu"
            value={stats.paid.toLocaleString() + 'đ'}
            icon={Icons.paid}
            color="success"
          />
          <StatsCard
            title="Còn nợ"
            value={stats.debt.toLocaleString() + 'đ'}
            icon={Icons.debt}
            color="danger"
          />
          <StatsCard
            title="Tỷ lệ thu"
            value={`${stats.rate}%`}
            icon={Icons.rate}
            color="info"
          />
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <Input
              placeholder="Tìm kiếm theo tên, mã HS..."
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
              placeholder="Học kỳ"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'HK1 2025-2026', label: 'HK1 2025-2026' },
                { value: 'HK2 2024-2025', label: 'HK2 2024-2025' },
              ]}
              value={filters.semester}
              onChange={(val) => handleFilterChange('semester', val)}
            />
            <Select
              placeholder="Trạng thái"
              options={[
                { value: '', label: 'Tất cả' },
                { value: 'paid', label: 'Đã đóng' },
                { value: 'partial', label: 'Một phần' },
                { value: 'unpaid', label: 'Chưa đóng' },
              ]}
              value={filters.status}
              onChange={(val) => handleFilterChange('status', val)}
            />
            <Button variant="secondary" onClick={handleResetFilters}>
              Đặt lại
            </Button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <Table
            columns={columns}
            data={paginatedTuitions}
            loading={loading}
            emptyText="Không có dữ liệu học phí"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            onRowClick={handleViewTuition}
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
            totalItems={filteredTuitions.length}
          />
        </div>

        <TuitionFormModal
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          onSubmit={handleCreateTuition}
          students={mockStudents}
        />
      </div>
    </AdminLayout>
  );
};

export default TuitionManagement;
