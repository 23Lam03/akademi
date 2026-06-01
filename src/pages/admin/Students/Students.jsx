import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge, Input, Select } from '../../../components/ui';
import Table from '../../../components/common/Table/Table';
import Pagination from '../../../components/common/Pagination/Pagination';
import Modal from '../../../components/common/Modal/Modal';
import StatsCard from '../../../components/common/StatsCard/StatsCard';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockTuition } from '../../../data/mock/mockTuition';
import { exportStudentsExcel, exportStudentsCSV, exportStudentsPDF } from '../../../utils/studentExport';
import { importStudentsExcel, validateStudentData } from '../../../utils/studentImport';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import styles from './Students.module.css';

// Icon components
const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const MaleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="10" cy="14" r="5"/>
    <path d="M19 5l-5.4 5.4"/>
    <path d="M15 5h4v4"/>
  </svg>
);

const FemaleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="5"/>
    <path d="M12 13v8"/>
    <path d="M9 18h6"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const WarningIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="10" y1="15" x2="10" y2="9"/>
    <line x1="14" y1="15" x2="14" y2="9"/>
  </svg>
);

const GraduationIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const UploadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const FileTextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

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

const SortAscIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 5v14M5 12l7-7 7 7"/>
  </svg>
);

const SortDescIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 19V5M5 12l7 7 7-7"/>
  </svg>
);

const Icons = {
  total: UsersIcon,
  male: MaleIcon,
  female: FemaleIcon,
  active: CheckCircleIcon,
  suspended: WarningIcon,
  graduated: GraduationIcon,
};

const Students = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef(null);

  // State
  const [students, setStudents] = useState(mockStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    grade: '',
    classId: '',
    gender: '',
    status: '',
    tuitionStatus: '',
  });
  const [sortConfig, setSortConfig] = useState({ key: 'fullName', direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importFile, setImportFile] = useState(null);
  const [importPreview, setImportPreview] = useState([]);
  const [importValidating, setImportValidating] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, student: null });
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Get unique grades from classes
  const grades = useMemo(() => {
    const uniqueGrades = [...new Set(mockClasses.map(c => c.grade))].sort((a, b) => a - b);
    return uniqueGrades.map(g => ({ value: g, label: `Khối ${g}` }));
  }, []);

  // Get filtered classes based on selected grade
  const filteredClasses = useMemo(() => {
    if (!filters.grade) return mockClasses;
    return mockClasses.filter(c => c.grade === parseInt(filters.grade));
  }, [filters.grade]);

  // Get class name by classId
  const getClassName = useCallback((classId) => {
    const classObj = mockClasses.find(c => c.id === classId);
    return classObj ? classObj.className : classId;
  }, []);

  // Get tuition status for a student
  const getTuitionStatus = useCallback((studentId) => {
    const studentTuitions = mockTuition.filter(t => t.studentId === studentId);
    if (studentTuitions.length === 0) return 'unpaid';
    const hasPartial = studentTuitions.some(t => t.status === 'partial');
    const hasUnpaid = studentTuitions.some(t => t.status === 'unpaid');
    if (hasPartial || hasUnpaid) return 'partial';
    return 'paid';
  }, []);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = students.length;
    const male = students.filter(s => s.gender === 'Nam').length;
    const female = students.filter(s => s.gender === 'Nữ').length;
    const active = students.filter(s => s.status === 'active').length;
    const suspended = students.filter(s => s.status === 'suspended').length;
    const graduated = students.filter(s => s.status === 'graduated').length;
    return { total, male, female, active, suspended, graduated };
  }, [students]);

  // Filter and sort students
  const filteredStudents = useMemo(() => {
    let result = [...students];

    // Search filter
    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(s =>
        s.fullName.toLowerCase().includes(search) ||
        s.studentCode.toLowerCase().includes(search) ||
        s.email.toLowerCase().includes(search) ||
        s.phone.includes(search)
      );
    }

    // Grade filter
    if (filters.grade) {
      const gradeClasses = mockClasses.filter(c => c.grade === parseInt(filters.grade));
      const classIds = gradeClasses.map(c => c.id);
      result = result.filter(s => classIds.includes(s.classId));
    }

    // Class filter
    if (filters.classId) {
      result = result.filter(s => s.classId === filters.classId);
    }

    // Gender filter
    if (filters.gender) {
      result = result.filter(s => s.gender === filters.gender);
    }

    // Status filter
    if (filters.status) {
      result = result.filter(s => s.status === filters.status);
    }

    // Tuition status filter
    if (filters.tuitionStatus) {
      result = result.filter(s => {
        const tuitionStatus = getTuitionStatus(s.id);
        return tuitionStatus === filters.tuitionStatus;
      });
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === 'dateOfBirth' || sortConfig.key === 'enrollmentDate') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [students, debouncedSearch, filters, sortConfig, getTuitionStatus]);

  // Pagination
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredStudents.slice(start, start + pageSize);
  }, [filteredStudents, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredStudents.length / pageSize);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, debouncedSearch]);

  // Handle sort
  const handleSort = useCallback((key, direction) => {
    setSortConfig({ key, direction });
  }, []);

  // Handle row selection
  const handleSelectAll = useCallback((checked) => {
    if (checked) {
      setSelectedRows(paginatedStudents.map(s => s.id));
    } else {
      setSelectedRows([]);
    }
  }, [paginatedStudents]);

  const handleSelectRow = useCallback((studentId, checked) => {
    setSelectedRows(prev =>
      checked
        ? [...prev, studentId]
        : prev.filter(id => id !== studentId)
    );
  }, []);

  // Handle filter change
  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      ...(key === 'grade' ? { classId: '' } : {})
    }));
  }, []);

  // Reset filters
  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({
      grade: '',
      classId: '',
      gender: '',
      status: '',
      tuitionStatus: '',
    });
    setSortConfig({ key: 'fullName', direction: 'asc' });
    setCurrentPage(1);
  }, []);

  // Handle delete
  const handleDelete = useCallback((student) => {
    setDeleteModal({ isOpen: true, student });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.student) {
      setStudents(prev => prev.filter(s => s.id !== deleteModal.student.id));
      setSelectedRows(prev => prev.filter(id => id !== deleteModal.student.id));
      toast(`Đã xóa học sinh ${deleteModal.student.fullName}`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, student: null });
  }, [deleteModal.student, toast]);

  // Handle bulk delete
  const handleBulkDelete = useCallback(async () => {
    if (selectedRows.length === 0) return;
    setBulkDeleteLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setStudents(prev => prev.filter(s => !selectedRows.includes(s.id)));
    toast(`Đã xóa ${selectedRows.length} học sinh`, { variant: 'success' });
    setSelectedRows([]);
    setBulkDeleteLoading(false);
  }, [selectedRows, toast]);

  // Handle export
  const handleExportExcel = useCallback(() => {
    const dataToExport = selectedRows.length > 0
      ? students.filter(s => selectedRows.includes(s.id))
      : filteredStudents;
    exportStudentsExcel(dataToExport, toast);
  }, [selectedRows, students, filteredStudents, toast]);

  const handleExportCSV = useCallback(() => {
    const dataToExport = selectedRows.length > 0
      ? students.filter(s => selectedRows.includes(s.id))
      : filteredStudents;
    exportStudentsCSV(dataToExport, toast);
  }, [selectedRows, students, filteredStudents, toast]);

  const handleExportPDF = useCallback(() => {
    const dataToExport = selectedRows.length > 0
      ? students.filter(s => selectedRows.includes(s.id))
      : filteredStudents;
    exportStudentsPDF(dataToExport, toast);
  }, [selectedRows, students, filteredStudents, toast]);

  // Handle import
  const handleFileChange = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.match(/\.(xlsx|xls)$/i)) {
      toast('Vui lòng chọn file Excel (.xlsx, .xls)', { variant: 'warning' });
      return;
    }

    setImportFile(file);
    setImportValidating(true);

    try {
      const data = await importStudentsExcel(file);
      const validation = validateStudentData(data);
      setImportPreview({
        students: data.slice(0, 10),
        valid: validation.valid,
        invalid: validation.invalid,
        errors: validation.errors,
        total: data.length
      });
      toast(`Đã đọc ${data.length} bản ghi từ file`, { variant: 'info' });
    } catch (error) {
      toast(error.message, { variant: 'danger' });
      setImportFile(null);
    } finally {
      setImportValidating(false);
    }
  }, [toast]);

  const handleConfirmImport = useCallback(() => {
    if (importPreview.valid.length > 0) {
      setStudents(prev => [...importPreview.valid, ...prev]);
      toast(`Đã import thành công ${importPreview.valid.length} học sinh`, { variant: 'success' });
    }
    if (importPreview.invalid.length > 0) {
      toast(`Có ${importPreview.invalid.length} bản ghi không hợp lệ và bị bỏ qua`, { variant: 'warning' });
    }
    handleCloseImportModal();
  }, [importPreview, toast]);

  const handleCloseImportModal = useCallback(() => {
    setIsImportModalOpen(false);
    setImportFile(null);
    setImportPreview([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  // Table columns
  const columns = useMemo(() => [
    {
      key: 'checkbox',
      title: '',
      width: '40px',
      sortable: false,
      render: (_, student) => (
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={selectedRows.includes(student.id)}
          onChange={(e) => handleSelectRow(student.id, e.target.checked)}
          onClick={(e) => e.stopPropagation()}
        />
      )
    },
    {
      key: 'avatar',
      title: '',
      width: '48px',
      sortable: false,
      render: (_, student) => {
        const initial = student.fullName.charAt(0);
        const isMale = student.gender === 'Nam';
        return (
          <div className={`${styles.avatar} ${isMale ? styles.male : styles.female}`}>
            {initial}
          </div>
        );
      }
    },
    {
      key: 'studentCode',
      title: 'Mã HS',
      width: '90px',
      sortable: true,
    },
    {
      key: 'fullName',
      title: 'Họ tên',
      sortable: true,
      render: (val, student) => (
        <a
          href={`/admin/students/${student.id}`}
          className={styles.studentLink}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/admin/students/${student.id}`);
          }}
        >
          {val}
        </a>
      )
    },
    {
      key: 'classId',
      title: 'Lớp',
      width: '80px',
      sortable: true,
      render: (_, student) => getClassName(student.classId)
    },
    {
      key: 'gender',
      title: 'Giới tính',
      width: '80px',
      sortable: true,
    },
    {
      key: 'email',
      title: 'Email',
      sortable: false,
    },
    {
      key: 'phone',
      title: 'SĐT',
      width: '120px',
      sortable: false,
    },
    {
      key: 'averageScore',
      title: 'Điểm TB',
      width: '90px',
      sortable: true,
      render: (val) => {
        let colorClass = styles.scoreLow;
        if (val >= 8) colorClass = styles.scoreHigh;
        else if (val >= 7) colorClass = styles.scoreMedium;
        else if (val >= 5) colorClass = styles.scoreAverage;
        return <span className={`${styles.score} ${colorClass}`}>{val?.toFixed(1) || '-'}</span>;
      }
    },
    {
      key: 'tuition',
      title: 'Học phí',
      width: '110px',
      sortable: false,
      render: (_, student) => {
        const status = getTuitionStatus(student.id);
        const variants = {
          paid: 'success',
          partial: 'warning',
          unpaid: 'danger'
        };
        const labels = {
          paid: 'Đã đóng',
          partial: 'Một phần',
          unpaid: 'Chưa đóng'
        };
        return <Badge variant={variants[status]} size="sm">{labels[status]}</Badge>;
      }
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '100px',
      sortable: true,
      render: (val) => {
        const variants = {
          active: 'success',
          suspended: 'warning',
          graduated: 'info'
        };
        const labels = {
          active: 'Đang học',
          suspended: 'Tạm nghỉ',
          graduated: 'Tốt nghiệp'
        };
        return <Badge variant={variants[val]} size="sm">{labels[val]}</Badge>;
      }
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '100px',
      sortable: false,
      render: (_, student) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/admin/students/${student.id}`);
            }}
            title="Xem chi tiết"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </button>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/admin/students/${student.id}/edit`);
            }}
            title="Sửa"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button
            className={`${styles.actionBtn} ${styles.danger}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(student);
            }}
            title="Xóa"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      )
    }
  ], [selectedRows, handleSelectRow, getClassName, getTuitionStatus, navigate, handleDelete]);

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Quản lý học sinh</h1>
          <p className={styles.subtitle}>Quản lý toàn bộ học sinh trong hệ thống</p>
        </div>
        <div className={styles.headerRight}>
          <Button
            variant="secondary"
            icon={UploadIcon}
            onClick={() => setIsImportModalOpen(true)}
          >
            Import Excel
          </Button>
          <Button
            variant="secondary"
            icon={DownloadIcon}
            onClick={handleExportCSV}
          >
            Xuất CSV
          </Button>
          <Button
            variant="secondary"
            icon={FileTextIcon}
            onClick={handleExportPDF}
          >
            Xuất PDF
          </Button>
          <Button
            variant="secondary"
            icon={DownloadIcon}
            onClick={handleExportExcel}
          >
            Xuất Excel
          </Button>
          <Button
            variant="primary"
            icon={PlusIcon}
            onClick={() => navigate('/admin/students/create')}
          >
            Thêm học sinh
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <StatsCard
          title="Tổng học sinh"
          value={stats.total}
          icon={Icons.total}
          color="primary"
        />
        <StatsCard
          title="Nam"
          value={stats.male}
          icon={Icons.male}
          color="info"
        />
        <StatsCard
          title="Nữ"
          value={stats.female}
          icon={Icons.female}
          color="danger"
        />
        <StatsCard
          title="Đang học"
          value={stats.active}
          icon={Icons.active}
          color="success"
        />
        <StatsCard
          title="Tạm nghỉ"
          value={stats.suspended}
          icon={Icons.suspended}
          color="warning"
        />
        <StatsCard
          title="Đã tốt nghiệp"
          value={stats.graduated}
          icon={Icons.graduated}
          color="secondary"
        />
      </div>

      {/* Bulk Actions Bar */}
      {selectedRows.length > 0 && (
        <div className={styles.bulkActions}>
          <div className={styles.bulkInfo}>
            <span>Đã chọn <strong>{selectedRows.length}</strong> học sinh</span>
          </div>
          <div className={styles.bulkButtons}>
            <Button
              variant="secondary"
              size="sm"
              icon={DownloadIcon}
              onClick={handleExportExcel}
            >
              Xuất Excel
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={DownloadIcon}
              onClick={handleExportCSV}
            >
              Xuất CSV
            </Button>
            <Button
              variant="danger"
              size="sm"
              icon={TrashIcon}
              onClick={handleBulkDelete}
              loading={bulkDeleteLoading}
            >
              Xóa hàng loạt
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedRows([])}
            >
              Bỏ chọn
            </Button>
          </div>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className={styles.filterBar}>
        <div className={styles.searchWrapper}>
          <Input
            placeholder="Tìm kiếm theo tên, mã HS, email, SĐT..."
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
              ...filteredClasses.map(c => ({ value: c.id, label: c.className }))
            ]}
            value={filters.classId}
            onChange={(val) => handleFilterChange('classId', val)}
            disabled={!filters.grade}
          />
          <Select
            placeholder="Giới tính"
            options={[
              { value: '', label: 'Tất cả' },
              { value: 'Nam', label: 'Nam' },
              { value: 'Nữ', label: 'Nữ' }
            ]}
            value={filters.gender}
            onChange={(val) => handleFilterChange('gender', val)}
          />
          <Select
            placeholder="Trạng thái"
            options={[
              { value: '', label: 'Tất cả' },
              { value: 'active', label: 'Đang học' },
              { value: 'suspended', label: 'Tạm nghỉ' },
              { value: 'graduated', label: 'Tốt nghiệp' }
            ]}
            value={filters.status}
            onChange={(val) => handleFilterChange('status', val)}
          />
          <Select
            placeholder="Học phí"
            options={[
              { value: '', label: 'Tất cả' },
              { value: 'paid', label: 'Đã đóng' },
              { value: 'partial', label: 'Một phần' },
              { value: 'unpaid', label: 'Chưa đóng' }
            ]}
            value={filters.tuitionStatus}
            onChange={(val) => handleFilterChange('tuitionStatus', val)}
          />
          <Select
            placeholder="Sắp xếp"
            options={[
              { value: 'fullName', label: 'Tên' },
              { value: 'dateOfBirth', label: 'Ngày sinh' },
              { value: 'enrollmentDate', label: 'Ngày nhập học' },
              { value: 'averageScore', label: 'Điểm TB' }
            ]}
            value={sortConfig.key}
            onChange={(val) => handleSort(val, sortConfig.direction)}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSort(sortConfig.key, sortConfig.direction === 'asc' ? 'desc' : 'asc')}
            title={sortConfig.direction === 'asc' ? 'Tăng dần' : 'Giảm dần'}
          >
            {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleResetFilters}
          >
            Đặt lại
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <Table
          columns={columns}
          data={paginatedStudents}
          sortColumn={sortConfig.key}
          sortDirection={sortConfig.direction}
          onSort={handleSort}
          onRowClick={(student) => navigate(`/admin/students/${student.id}`)}
          loading={loading}
          emptyText="Không có học sinh nào"
          emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
        />
      </div>

      {/* Pagination */}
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
          totalItems={filteredStudents.length}
        />
      </div>

      {/* Import Modal */}
      <Modal
        isOpen={isImportModalOpen}
        onClose={handleCloseImportModal}
        title="Import học sinh từ Excel"
        size="lg"
        centered
      >
        <div className={styles.importContent}>
          <div
            className={styles.dropzone}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className={styles.fileInput}
            />
            <div className={styles.dropzoneIcon}>
              <FileTextIcon />
            </div>
            <p className={styles.dropzoneText}>
              {importFile ? importFile.name : 'Nhấn hoặc kéo file vào đây để upload'}
            </p>
            <p className={styles.dropzoneHint}>
              Hỗ trợ định dạng .xlsx, .xls
            </p>
          </div>

          {importPreview.total > 0 && (
            <div className={styles.importPreview}>
              <div className={styles.importStats}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Tổng số bản ghi</span>
                  <span className={styles.statValue}>{importPreview.total}</span>
                </div>
                <div className={`${styles.statItem} ${styles.valid}`}>
                  <span className={styles.statLabel}>Hợp lệ</span>
                  <span className={styles.statValue}>{importPreview.valid.length}</span>
                </div>
                <div className={`${styles.statItem} ${styles.invalid}`}>
                  <span className={styles.statLabel}>Không hợp lệ</span>
                  <span className={styles.statValue}>{importPreview.invalid.length}</span>
                </div>
              </div>

              <h4 className={styles.previewTitle}>Xem trước (10 bản ghi đầu tiên)</h4>
              <div className={styles.previewTable}>
                <table>
                  <thead>
                    <tr>
                      <th>STT</th>
                      <th>Mã HS</th>
                      <th>Họ tên</th>
                      <th>Giới tính</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importPreview.students.map((student, idx) => (
                      <tr key={idx}>
                        <td>{idx + 1}</td>
                        <td>{student.studentCode}</td>
                        <td>{student.fullName}</td>
                        <td>{student.gender}</td>
                        <td>{student.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
        <div className={styles.importFooter}>
          <Button variant="secondary" onClick={handleCloseImportModal}>
            Hủy
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirmImport}
            disabled={!importFile || importPreview.valid?.length === 0}
            loading={importValidating}
          >
            Import {importPreview.valid?.length || 0} học sinh
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, student: null })}
        onConfirm={confirmDelete}
        studentName={deleteModal.student?.fullName}
      />
    </div>
  );
};

export default Students;
