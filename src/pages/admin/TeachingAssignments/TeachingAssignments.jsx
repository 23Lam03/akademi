import { useState, useEffect, useMemo, useCallback } from 'react';
import { Button, Input, Badge } from '../../../components/ui';
import Table from '../../../components/common/Table/Table';
import Pagination from '../../../components/common/Pagination/Pagination';
import StatsCard from '../../../components/common/StatsCard/StatsCard';
import AssignmentFormModal from './AssignmentFormModal';
import { mockTeacherAssignments } from '../../../data/mock/mockTeacherAssignments';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import { mockSubjects } from '../../../data/mock/mockSubjects';
import { mockClasses } from '../../../data/mock/mockClasses';
import { useToast } from '../../../components/common/Toast/ToastContext';
import styles from './TeachingAssignments.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const ClipboardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const TaskIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const TeachingAssignments = () => {
  const { toast } = useToast();
  const [assignments, setAssignments] = useState(mockTeacherAssignments);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    academicYear: '',
    semester: '',
    status: '',
    teacherId: '',
    classId: '',
    subjectId: ''
  });
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = assignments.length;
    const active = assignments.filter(a => a.status === 'active').length;
    const pending = assignments.filter(a => a.status === 'pending').length;
    const completed = assignments.filter(a => a.status === 'completed').length;
    return { total, active, pending, completed };
  }, [assignments]);

  const getTeacherName = useCallback((teacherId) => {
    const teacher = mockTeachers.find(t => t.id === teacherId);
    return teacher ? teacher.fullName : teacherId;
  }, []);

  const getSubjectName = useCallback((subjectId) => {
    const subject = mockSubjects.find(s => s.id === subjectId);
    return subject ? subject.subjectName : subjectId;
  }, []);

  const getClassName = useCallback((classId) => {
    const cls = mockClasses.find(c => c.id === classId);
    return cls ? cls.className : classId;
  }, []);

  const filteredAssignments = useMemo(() => {
    let result = [...assignments];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(a => {
        const teacherName = getTeacherName(a.teacherId).toLowerCase();
        const subjectName = getSubjectName(a.subjectId).toLowerCase();
        const className = getClassName(a.classId).toLowerCase();
        return teacherName.includes(search) || subjectName.includes(search) || className.includes(search);
      });
    }

    if (filters.academicYear) {
      result = result.filter(a => a.academicYear === filters.academicYear);
    }

    if (filters.semester) {
      result = result.filter(a => a.semester === parseInt(filters.semester));
    }

    if (filters.status) {
      result = result.filter(a => a.status === filters.status);
    }

    if (filters.teacherId) {
      result = result.filter(a => a.teacherId === filters.teacherId);
    }

    if (filters.classId) {
      result = result.filter(a => a.classId === filters.classId);
    }

    if (filters.subjectId) {
      result = result.filter(a => a.subjectId === filters.subjectId);
    }

    return result;
  }, [assignments, debouncedSearch, filters, getTeacherName, getSubjectName, getClassName]);

  const paginatedAssignments = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAssignments.slice(start, start + pageSize);
  }, [filteredAssignments, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredAssignments.length / pageSize);

  const columns = useMemo(() => [
    {
      key: 'checkbox',
      title: '',
      width: '40px',
      sortable: false,
      render: (_, assignment) => (
        <input
          type="checkbox"
          checked={selectedRows.includes(assignment.id)}
          onChange={(e) => {
            setSelectedRows(prev =>
              e.target.checked
                ? [...prev, assignment.id]
                : prev.filter(id => id !== assignment.id)
            );
          }}
        />
      )
    },
    {
      key: 'teacherId',
      title: 'Giáo viên',
      sortable: true,
      render: (val) => (
        <div className={styles.teacherCell}>
          <span className={styles.teacherName}>{getTeacherName(val)}</span>
        </div>
      )
    },
    {
      key: 'subjectId',
      title: 'Môn học',
      sortable: true,
      render: (val) => (
        <span className={styles.subjectName}>{getSubjectName(val)}</span>
      )
    },
    {
      key: 'classId',
      title: 'Lớp học',
      width: '100px',
      sortable: true,
      render: (val) => getClassName(val)
    },
    {
      key: 'periodsPerWeek',
      title: 'Số tiết',
      width: '80px',
      sortable: true,
      render: (val) => (
        <span className={styles.periods}>{val}</span>
      )
    },
    {
      key: 'academicYear',
      title: 'Năm học',
      width: '120px',
      sortable: true,
    },
    {
      key: 'semester',
      title: 'Học kỳ',
      width: '80px',
      sortable: true,
      render: (val) => `HK${val}`
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '110px',
      sortable: true,
      render: (val) => {
        const variants = {
          active: 'success',
          pending: 'warning',
          completed: 'secondary'
        };
        const labels = {
          active: 'Đang giảng dạy',
          pending: 'Chờ duyệt',
          completed: 'Hoàn thành'
        };
        return <Badge variant={variants[val]} size="sm">{labels[val]}</Badge>;
      }
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '80px',
      sortable: false,
      render: (_, assignment) => (
        <button
          className={styles.deleteBtn}
          onClick={(e) => {
            e.stopPropagation();
            handleDeleteAssignment(assignment);
          }}
          title="Xóa"
        >
          <TrashIcon />
        </button>
      )
    }
  ], [selectedRows, getTeacherName, getSubjectName, getClassName]);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({
      academicYear: '',
      semester: '',
      status: '',
      teacherId: '',
      classId: '',
      subjectId: ''
    });
    setCurrentPage(1);
  }, []);

  const handleCreateAssignment = (formData) => {
    setIsLoading(true);
    setTimeout(() => {
      const newAssignment = {
        id: `ta${Date.now()}`,
        ...formData,
        status: 'active'
      };
      setAssignments(prev => [newAssignment, ...prev]);
      setIsLoading(false);
      toast(`Đã tạo phân công giảng dạy`, { variant: 'success' });
    }, 500);
  };

  const handleDeleteAssignment = useCallback((assignment) => {
    if (window.confirm(`Xóa phân công của ${getTeacherName(assignment.teacherId)} - ${getSubjectName(assignment.subjectId)} - ${getClassName(assignment.classId)}?`)) {
      setAssignments(prev => prev.filter(a => a.id !== assignment.id));
      setSelectedRows(prev => prev.filter(id => id !== assignment.id));
      toast(`Đã xóa phân công giảng dạy`, { variant: 'success' });
    }
  }, [getTeacherName, getSubjectName, getClassName, toast]);

  const handleBulkDelete = useCallback(() => {
    if (selectedRows.length === 0) return;
    if (window.confirm(`Xóa ${selectedRows.length} phân công đã chọn?`)) {
      setAssignments(prev => prev.filter(a => !selectedRows.includes(a.id)));
      toast(`Đã xóa ${selectedRows.length} phân công giảng dạy`, { variant: 'success' });
      setSelectedRows([]);
    }
  }, [selectedRows, toast]);

  const academicYearOptions = [
    { value: '', label: 'Tất cả năm học' },
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
    { value: '2023-2024', label: '2023-2024' },
  ];

  const semesterOptions = [
    { value: '', label: 'Tất cả học kỳ' },
    { value: 1, label: 'Học kỳ 1' },
    { value: 2, label: 'Học kỳ 2' },
  ];

  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: 'active', label: 'Đang giảng dạy' },
    { value: 'pending', label: 'Chờ duyệt' },
    { value: 'completed', label: 'Hoàn thành' },
  ];

  const teacherOptions = [
    { value: '', label: 'Tất cả giáo viên' },
    ...mockTeachers.map(t => ({ value: t.id, label: t.fullName }))
  ];

  const classOptions = [
    { value: '', label: 'Tất cả lớp' },
    ...mockClasses.map(c => ({ value: c.id, label: c.className }))
  ];

  const subjectOptions = [
    { value: '', label: 'Tất cả môn' },
    ...mockSubjects.map(s => ({ value: s.id, label: s.subjectName }))
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Phân công giảng dạy</h1>
          <p className={styles.subtitle}>Quản lý phân công giảng dạy cho giáo viên</p>
        </div>
        <div className={styles.headerRight}>
          <Button
            variant="primary"
            icon={PlusIcon}
            onClick={() => setIsModalOpen(true)}
          >
            Tạo phân công
          </Button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <StatsCard
          title="Tổng phân công"
          value={stats.total}
          icon={ClipboardIcon}
          color="primary"
        />
        <StatsCard
          title="Đang giảng dạy"
          value={stats.active}
          icon={CheckCircleIcon}
          color="success"
        />
        <StatsCard
          title="Chờ duyệt"
          value={stats.pending}
          icon={ClockIcon}
          color="warning"
        />
        <StatsCard
          title="Hoàn thành"
          value={stats.completed}
          icon={TaskIcon}
          color="secondary"
        />
      </div>

      {selectedRows.length > 0 && (
        <div className={styles.bulkActions}>
          <div className={styles.bulkInfo}>
            <span>Đã chọn <strong>{selectedRows.length}</strong> phân công</span>
          </div>
          <div className={styles.bulkButtons}>
            <Button
              variant="danger"
              size="sm"
              icon={TrashIcon}
              onClick={handleBulkDelete}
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

      <div className={styles.filterBar}>
        <div className={styles.searchWrapper}>
          <Input
            placeholder="Tìm kiếm theo giáo viên, môn học, lớp..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={SearchIcon}
          />
        </div>
        <div className={styles.filtersRow}>
          <div className={styles.filtersLeft}>
            <select
              className="select"
              value={filters.academicYear}
              onChange={(e) => handleFilterChange('academicYear', e.target.value)}
            >
              {academicYearOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <select
              className="select"
              value={filters.semester}
              onChange={(e) => handleFilterChange('semester', e.target.value)}
            >
              {semesterOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <select
              className="select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              {statusOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <select
              className="select"
              value={filters.teacherId}
              onChange={(e) => handleFilterChange('teacherId', e.target.value)}
            >
              {teacherOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <select
              className="select"
              value={filters.classId}
              onChange={(e) => handleFilterChange('classId', e.target.value)}
            >
              {classOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <select
              className="select"
              value={filters.subjectId}
              onChange={(e) => handleFilterChange('subjectId', e.target.value)}
            >
              {subjectOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className={styles.filtersRight}>
            <Button variant="secondary" size="sm" onClick={handleResetFilters}>
              Đặt lại
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <Table
          columns={columns}
          data={paginatedAssignments}
          loading={isLoading}
          emptyText="Không có phân công giảng dạy nào"
          emptyDescription="Thử thay đổi bộ lọc hoặc tạo mới phân công"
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
          totalItems={filteredAssignments.length}
        />
      </div>

      <AssignmentFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateAssignment}
        teachers={mockTeachers}
        subjects={mockSubjects}
        classes={mockClasses}
        isLoading={isLoading}
      />
    </div>
  );
};

export default TeachingAssignments;
