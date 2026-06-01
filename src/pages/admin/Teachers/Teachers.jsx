import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge, Input, Select } from '../../../components/ui';
import Modal from '../../../components/common/Modal/Modal';
import StatsCard from '../../../components/common/StatsCard/StatsCard';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import { mockSubjects } from '../../../data/mock/mockSubjects';
import { mockTeacherPerformance } from '../../../data/mock/mockTeacherPerformance';
import { exportTeachersExcel, exportTeachersCSV, exportTeachersPDF } from '../../../utils/teacherExport';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import styles from './Teachers.module.css';

// Icon components
const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ActiveIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const SuspendedIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
  </svg>
);

const HomeroomIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const SubjectIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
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
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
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

const ProfileIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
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

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const MoreVerticalIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="1"/>
    <circle cx="12" cy="5" r="1"/>
    <circle cx="12" cy="19" r="1"/>
  </svg>
);

const Teachers = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef(null);

  // State
  const [teachers, setTeachers] = useState(mockTeachers);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    subject: '',
    experience: '',
    status: '',
    gender: '',
    qualification: '',
  });
  const [sortConfig, setSortConfig] = useState({ key: 'fullName', direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, teacher: null });
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [loading, setLoading] = useState(false);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Get unique subjects from mockSubjects
  const subjectOptions = useMemo(() => {
    return mockSubjects.map(s => ({ value: s.id, label: s.subjectName }));
  }, []);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = teachers.length;
    const active = teachers.filter(t => t.status === 'active').length;
    const suspended = teachers.filter(t => t.status === 'suspended').length;
    
    // Calculate homeroom teachers (simplified - in real app would check assignments)
    const activeAssignments = mockTeacherPerformance.filter(p => p.averageScore >= 9).map(p => p.teacherId);
    const excellent = new Set(activeAssignments).size;
    
    // Subject teachers
    const subjectTeacherCount = teachers.filter(t => t.subjectId).length;
    
    return { total, active, suspended, excellent, subjectTeacherCount };
  }, [teachers]);

  // Get teacher performance rating
  const getTeacherRating = useCallback((teacherId) => {
    const performances = mockTeacherPerformance.filter(p => p.teacherId === teacherId);
    if (performances.length === 0) return null;
    const latest = performances[performances.length - 1];
    return latest.averageScore;
  }, []);

  // Get experience level badge color
  const getExperienceBadge = useCallback((years) => {
    if (years >= 10) return { color: 'success', label: `${years} năm` };
    if (years >= 5) return { color: 'info', label: `${years} năm` };
    if (years >= 2) return { color: 'warning', label: `${years} năm` };
    return { color: 'secondary', label: `${years} năm` };
  }, []);

  // Filter and sort teachers
  const filteredTeachers = useMemo(() => {
    let result = [...teachers];

    // Search filter
    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(t =>
        t.fullName.toLowerCase().includes(search) ||
        t.teacherCode.toLowerCase().includes(search) ||
        t.email.toLowerCase().includes(search) ||
        t.phone.includes(search) ||
        t.subjectName.toLowerCase().includes(search)
      );
    }

    // Subject filter
    if (filters.subject) {
      result = result.filter(t => t.subjectId === filters.subject);
    }

    // Experience filter
    if (filters.experience) {
      result = result.filter(t => {
        switch (filters.experience) {
          case '0-2': return t.experienceYears >= 0 && t.experienceYears <= 2;
          case '3-5': return t.experienceYears >= 3 && t.experienceYears <= 5;
          case '6-10': return t.experienceYears >= 6 && t.experienceYears <= 10;
          case '10+': return t.experienceYears > 10;
          default: return true;
        }
      });
    }

    // Status filter
    if (filters.status) {
      result = result.filter(t => t.status === filters.status);
    }

    // Gender filter
    if (filters.gender) {
      result = result.filter(t => t.gender === filters.gender);
    }

    // Qualification filter
    if (filters.qualification) {
      result = result.filter(t => t.qualification === filters.qualification);
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === 'joinDate') {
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
  }, [teachers, debouncedSearch, filters, sortConfig]);

  // Pagination
  const paginatedTeachers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTeachers.slice(start, start + pageSize);
  }, [filteredTeachers, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredTeachers.length / pageSize);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, debouncedSearch]);

  // Handle sort
  const handleSort = useCallback((key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  }, []);

  // Handle row selection
  const handleSelectAll = useCallback((checked) => {
    if (checked) {
      setSelectedRows(paginatedTeachers.map(t => t.id));
    } else {
      setSelectedRows([]);
    }
  }, [paginatedTeachers]);

  const handleSelectRow = useCallback((teacherId, checked) => {
    setSelectedRows(prev =>
      checked
        ? [...prev, teacherId]
        : prev.filter(id => id !== teacherId)
    );
  }, []);

  // Handle filter change
  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  // Reset filters
  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({
      subject: '',
      experience: '',
      status: '',
      gender: '',
      qualification: '',
    });
    setSortConfig({ key: 'fullName', direction: 'asc' });
    setCurrentPage(1);
  }, []);

  // Handle delete
  const handleDelete = useCallback((teacher) => {
    setDeleteModal({ isOpen: true, teacher });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.teacher) {
      setTeachers(prev => prev.filter(t => t.id !== deleteModal.teacher.id));
      setSelectedRows(prev => prev.filter(id => id !== deleteModal.teacher.id));
      toast(`Đã xóa giáo viên ${deleteModal.teacher.fullName}`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, teacher: null });
  }, [deleteModal.teacher, toast]);

  // Handle bulk delete
  const handleBulkDelete = useCallback(async () => {
    if (selectedRows.length === 0) return;
    setBulkDeleteLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setTeachers(prev => prev.filter(t => !selectedRows.includes(t.id)));
    toast(`Đã xóa ${selectedRows.length} giáo viên`, { variant: 'success' });
    setSelectedRows([]);
    setBulkDeleteLoading(false);
  }, [selectedRows, toast]);

  // Handle export
  const handleExportExcel = useCallback(() => {
    const dataToExport = selectedRows.length > 0
      ? teachers.filter(t => selectedRows.includes(t.id))
      : filteredTeachers;
    exportTeachersExcel(dataToExport, toast);
  }, [selectedRows, teachers, filteredTeachers, toast]);

  const handleExportCSV = useCallback(() => {
    const dataToExport = selectedRows.length > 0
      ? teachers.filter(t => selectedRows.includes(t.id))
      : filteredTeachers;
    exportTeachersCSV(dataToExport, toast);
  }, [selectedRows, teachers, filteredTeachers, toast]);

  const handleExportPDF = useCallback(() => {
    const dataToExport = selectedRows.length > 0
      ? teachers.filter(t => selectedRows.includes(t.id))
      : filteredTeachers;
    exportTeachersPDF(dataToExport, toast);
  }, [selectedRows, teachers, filteredTeachers, toast]);

  // Handle dropdown
  const handleDropdownClick = useCallback((teacherId, e) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === teacherId ? null : teacherId);
  }, [activeDropdown]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    if (activeDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [activeDropdown]);

  // Format salary
  const formatSalary = (salary) => {
    return new Intl.NumberFormat('vi-VN').format(salary) + ' đ';
  };

  // Table columns
  const columns = useMemo(() => [
    {
      key: 'checkbox',
      title: '',
      width: '40px',
      sortable: false,
      render: (_, teacher) => (
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={selectedRows.includes(teacher.id)}
          onChange={(e) => handleSelectRow(teacher.id, e.target.checked)}
          onClick={(e) => e.stopPropagation()}
        />
      )
    },
    {
      key: 'avatar',
      title: '',
      width: '48px',
      sortable: false,
      render: (_, teacher) => {
        const initial = teacher.fullName.charAt(0);
        const isMale = teacher.gender === 'Nam';
        return (
          <div className={`${styles.avatar} ${isMale ? styles.male : styles.female}`}>
            {initial}
          </div>
        );
      }
    },
    {
      key: 'teacherCode',
      title: 'Mã GV',
      width: '90px',
      sortable: true,
    },
    {
      key: 'fullName',
      title: 'Họ tên',
      sortable: true,
      render: (val, teacher) => (
        <a
          href={`/admin/teachers/${teacher.id}`}
          className={styles.teacherLink}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/admin/teachers/${teacher.id}`);
          }}
        >
          {val}
        </a>
      )
    },
    {
      key: 'subjectName',
      title: 'Môn học',
      width: '120px',
      sortable: true,
      render: (val) => <Badge variant="primary" size="sm">{val}</Badge>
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
      key: 'experienceYears',
      title: 'Kinh nghiệm',
      width: '100px',
      sortable: true,
      render: (val) => {
        const badge = getExperienceBadge(val);
        return <Badge variant={badge.color} size="sm">{badge.label}</Badge>;
      }
    },
    {
      key: 'salary',
      title: 'Lương CB',
      width: '140px',
      sortable: true,
      render: (val) => <span className={styles.salary}>{formatSalary(val)}</span>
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
        };
        const labels = {
          active: 'Đang dạy',
          suspended: 'Tạm nghỉ',
        };
        return <Badge variant={variants[val]} size="sm">{labels[val]}</Badge>;
      }
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '60px',
      sortable: false,
      render: (_, teacher) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => handleDropdownClick(teacher.id, e)}
            title="Thêm tùy chọn"
          >
            <MoreVerticalIcon />
          </button>
          {activeDropdown === teacher.id && (
            <div className={styles.dropdown}>
              <button
                className={styles.dropdownItem}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/admin/teachers/${teacher.id}`);
                  setActiveDropdown(null);
                }}
              >
                <EyeIcon />
                Xem chi tiết
              </button>
              <button
                className={styles.dropdownItem}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/admin/teachers/${teacher.id}/edit`);
                  setActiveDropdown(null);
                }}
              >
                <EditIcon />
                Sửa thông tin
              </button>
              <button
                className={styles.dropdownItem}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/admin/teachers/${teacher.id}/profile`);
                  setActiveDropdown(null);
                }}
              >
                <ProfileIcon />
                Hồ sơ
              </button>
              <button
                className={`${styles.dropdownItem} ${styles.danger}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(teacher);
                  setActiveDropdown(null);
                }}
              >
                <TrashIcon />
                Xóa
              </button>
            </div>
          )}
        </div>
      )
    }
  ], [selectedRows, handleSelectRow, getExperienceBadge, navigate, handleDelete, activeDropdown, handleDropdownClick]);

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Quản lý giáo viên</h1>
          <p className={styles.subtitle}>Quản lý toàn bộ giáo viên trong hệ thống</p>
        </div>
        <div className={styles.headerRight}>
          <Button
            variant="secondary"
            icon={UploadIcon}
            onClick={() => toast('Tính năng đang được phát triển', { variant: 'info' })}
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
            onClick={() => navigate('/admin/teachers/create')}
          >
            Thêm giáo viên
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <StatsCard
          title="Tổng giáo viên"
          value={stats.total}
          icon={UsersIcon}
          color="primary"
        />
        <StatsCard
          title="Đang giảng dạy"
          value={stats.active}
          icon={ActiveIcon}
          color="success"
        />
        <StatsCard
          title="Tạm nghỉ"
          value={stats.suspended}
          icon={SuspendedIcon}
          color="warning"
        />
        <StatsCard
          title="Giáo viên chủ nhiệm"
          value={Math.floor(stats.total * 0.4)}
          icon={HomeroomIcon}
          color="info"
        />
        <StatsCard
          title="Giáo viên bộ môn"
          value={stats.subjectTeacherCount}
          icon={SubjectIcon}
          color="secondary"
        />
        <StatsCard
          title="Giáo viên xuất sắc"
          value={stats.excellent}
          icon={StarIcon}
          color="warning"
        />
      </div>

      {/* Bulk Actions Bar */}
      {selectedRows.length > 0 && (
        <div className={styles.bulkActions}>
          <div className={styles.bulkInfo}>
            <span>Đã chọn <strong>{selectedRows.length}</strong> giáo viên</span>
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
            placeholder="Tìm kiếm theo tên, mã GV, email, SĐT, môn học..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={SearchIcon}
          />
        </div>
        <div className={styles.filters}>
          <Select
            placeholder="Môn học"
            options={[
              { value: '', label: 'Tất cả môn' },
              ...subjectOptions
            ]}
            value={filters.subject}
            onChange={(val) => handleFilterChange('subject', val)}
          />
          <Select
            placeholder="Kinh nghiệm"
            options={[
              { value: '', label: 'Tất cả' },
              { value: '0-2', label: '0-2 năm' },
              { value: '3-5', label: '3-5 năm' },
              { value: '6-10', label: '6-10 năm' },
              { value: '10+', label: '10+ năm' },
            ]}
            value={filters.experience}
            onChange={(val) => handleFilterChange('experience', val)}
          />
          <Select
            placeholder="Trạng thái"
            options={[
              { value: '', label: 'Tất cả' },
              { value: 'active', label: 'Đang dạy' },
              { value: 'suspended', label: 'Tạm nghỉ' },
            ]}
            value={filters.status}
            onChange={(val) => handleFilterChange('status', val)}
          />
          <Select
            placeholder="Giới tính"
            options={[
              { value: '', label: 'Tất cả' },
              { value: 'Nam', label: 'Nam' },
              { value: 'Nữ', label: 'Nữ' },
            ]}
            value={filters.gender}
            onChange={(val) => handleFilterChange('gender', val)}
          />
          <Select
            placeholder="Trình độ"
            options={[
              { value: '', label: 'Tất cả' },
              { value: 'Cử nhân', label: 'Cử nhân' },
              { value: 'Thạc sĩ', label: 'Thạc sĩ' },
              { value: 'Tiến sĩ', label: 'Tiến sĩ' },
              { value: 'Giáo viên', label: 'Giáo viên' },
              { value: 'Giáo viên chính', label: 'Giáo viên chính' },
            ]}
            value={filters.qualification}
            onChange={(val) => handleFilterChange('qualification', val)}
          />
          <Select
            placeholder="Sắp xếp"
            options={[
              { value: 'fullName', label: 'Họ tên' },
              { value: 'joinDate', label: 'Ngày tham gia' },
              { value: 'experienceYears', label: 'Kinh nghiệm' },
              { value: 'salary', label: 'Mức lương' },
            ]}
            value={sortConfig.key}
            onChange={(val) => handleSort(val)}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSort(sortConfig.key)}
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
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkboxCell}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={paginatedTeachers.length > 0 && paginatedTeachers.every(t => selectedRows.includes(t.id))}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
              <th></th>
              <th onClick={() => handleSort('teacherCode')} className={styles.sortable}>
                Mã GV
                {sortConfig.key === 'teacherCode' && (
                  <span className={styles.sortIcon}>
                    {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('fullName')} className={styles.sortable}>
                Họ tên
                {sortConfig.key === 'fullName' && (
                  <span className={styles.sortIcon}>
                    {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('subjectName')} className={styles.sortable}>
                Môn học
                {sortConfig.key === 'subjectName' && (
                  <span className={styles.sortIcon}>
                    {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                  </span>
                )}
              </th>
              <th>Email</th>
              <th>SĐT</th>
              <th onClick={() => handleSort('experienceYears')} className={styles.sortable}>
                Kinh nghiệm
                {sortConfig.key === 'experienceYears' && (
                  <span className={styles.sortIcon}>
                    {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('salary')} className={styles.sortable}>
                Lương CB
                {sortConfig.key === 'salary' && (
                  <span className={styles.sortIcon}>
                    {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('status')} className={styles.sortable}>
                Trạng thái
                {sortConfig.key === 'status' && (
                  <span className={styles.sortIcon}>
                    {sortConfig.direction === 'asc' ? <SortAscIcon /> : <SortDescIcon />}
                  </span>
                )}
              </th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTeachers.map((teacher) => {
              const rating = getTeacherRating(teacher.id);
              const expBadge = getExperienceBadge(teacher.experienceYears);
              return (
                <tr
                  key={teacher.id}
                  className={`${styles.row} ${selectedRows.includes(teacher.id) ? styles.selected : ''}`}
                  onClick={() => navigate(`/admin/teachers/${teacher.id}`)}
                >
                  <td className={styles.checkboxCell}>
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      checked={selectedRows.includes(teacher.id)}
                      onChange={(e) => handleSelectRow(teacher.id, e.target.checked)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td>
                    <div className={`${styles.avatar} ${teacher.gender === 'Nam' ? styles.male : styles.female}`}>
                      {teacher.fullName.charAt(0)}
                    </div>
                  </td>
                  <td className={styles.code}>{teacher.teacherCode}</td>
                  <td>
                    <span className={styles.teacherLink}>{teacher.fullName}</span>
                    {rating && rating >= 9 && (
                      <span className={styles.excellentBadge} title="Giáo viên xuất sắc">
                        <StarIcon />
                      </span>
                    )}
                  </td>
                  <td><Badge variant="primary" size="sm">{teacher.subjectName}</Badge></td>
                  <td className={styles.email}>{teacher.email}</td>
                  <td>{teacher.phone}</td>
                  <td><Badge variant={expBadge.color} size="sm">{expBadge.label}</Badge></td>
                  <td className={styles.salary}>{formatSalary(teacher.salary)}</td>
                  <td>
                    <Badge variant={teacher.status === 'active' ? 'success' : 'warning'} size="sm">
                      {teacher.status === 'active' ? 'Đang dạy' : 'Tạm nghỉ'}
                    </Badge>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button
                        className={styles.actionBtn}
                        onClick={(e) => handleDropdownClick(teacher.id, e)}
                        title="Thêm tùy chọn"
                      >
                        <MoreVerticalIcon />
                      </button>
                      {activeDropdown === teacher.id && (
                        <div className={styles.dropdown}>
                          <button
                            className={styles.dropdownItem}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/admin/teachers/${teacher.id}`);
                              setActiveDropdown(null);
                            }}
                          >
                            <EyeIcon />
                            Xem chi tiết
                          </button>
                          <button
                            className={styles.dropdownItem}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/admin/teachers/${teacher.id}/edit`);
                              setActiveDropdown(null);
                            }}
                          >
                            <EditIcon />
                            Sửa thông tin
                          </button>
                          <button
                            className={styles.dropdownItem}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/admin/teachers/${teacher.id}/profile`);
                              setActiveDropdown(null);
                            }}
                          >
                            <ProfileIcon />
                            Hồ sơ
                          </button>
                          <button
                            className={`${styles.dropdownItem} ${styles.danger}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(teacher);
                              setActiveDropdown(null);
                            }}
                          >
                            <TrashIcon />
                            Xóa
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredTeachers.length === 0 && (
          <div className={styles.emptyState}>
            <UsersIcon />
            <h3>Không có giáo viên nào</h3>
            <p>Thử thay đổi bộ lọc hoặc tìm kiếm</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className={styles.paginationWrapper}>
        <div className={styles.paginationInfo}>
          <span>Hiển thị {paginatedTeachers.length} / {filteredTeachers.length} giáo viên</span>
        </div>
        <div className={styles.paginationControls}>
          <Select
            options={[
              { value: 10, label: '10 / trang' },
              { value: 20, label: '20 / trang' },
              { value: 50, label: '50 / trang' },
              { value: 100, label: '100 / trang' },
            ]}
            value={pageSize}
            onChange={(val) => {
              setPageSize(val);
              setCurrentPage(1);
            }}
          />
          <div className={styles.paginationButtons}>
            <button
              className={styles.pageBtn}
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="11 17 6 12 11 7"/>
                <polyline points="18 17 13 12 18 7"/>
              </svg>
            </button>
            <button
              className={styles.pageBtn}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <span className={styles.pageInfo}>
              Trang {currentPage} / {totalPages}
            </span>
            <button
              className={styles.pageBtn}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
            <button
              className={styles.pageBtn}
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="13 17 18 12 13 7"/>
                <polyline points="6 17 11 12 6 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, teacher: null })}
        onConfirm={confirmDelete}
        teacherName={deleteModal.teacher?.fullName}
      />
    </div>
  );
};

export default Teachers;
