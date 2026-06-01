import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge, Input, Select } from '../../../components/ui';
import Table from '../../../components/common/Table/Table';
import Pagination from '../../../components/common/Pagination/Pagination';
import StatsCard from '../../../components/common/StatsCard/StatsCard';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockClassStatistics } from '../../../data/mock/mockClassStatistics';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import styles from './Classes.module.css';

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

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const BuildingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
    <path d="M9 22v-4h6v4"/>
    <path d="M8 6h.01"/>
    <path d="M16 6h.01"/>
    <path d="M12 6h.01"/>
    <path d="M12 10h.01"/>
    <path d="M12 14h.01"/>
    <path d="M16 10h.01"/>
    <path d="M16 14h.01"/>
    <path d="M8 10h.01"/>
    <path d="M8 14h.01"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const Classes = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState(mockClasses);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    grade: '',
    status: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, classData: null });
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const getClassStatistics = (classId) => {
    return mockClassStatistics.find(stat => stat.classId === classId);
  };

  const filteredClasses = useMemo(() => {
    return classes.filter(cls => {
      const searchLower = debouncedSearch.toLowerCase();
      const matchesSearch = !debouncedSearch ||
        cls.classCode.toLowerCase().includes(searchLower) ||
        cls.className.toLowerCase().includes(searchLower) ||
        cls.homeroomTeacherName.toLowerCase().includes(searchLower) ||
        cls.room.toLowerCase().includes(searchLower);

      const matchesGrade = !filters.grade || cls.grade === parseInt(filters.grade);
      const matchesStatus = !filters.status || cls.status === filters.status;

      return matchesSearch && matchesGrade && matchesStatus;
    });
  }, [classes, debouncedSearch, filters]);

  const totalPages = Math.ceil(filteredClasses.length / pageSize);
  const paginatedClasses = filteredClasses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const statistics = useMemo(() => {
    return {
      totalClasses: classes.length,
      totalStudents: mockClassStatistics.reduce((sum, s) => sum + s.statistics.totalStudents, 0),
      avgScore: (mockClassStatistics.reduce((sum, s) => sum + s.statistics.averageScore, 0) / mockClassStatistics.length).toFixed(1),
      avgAttendance: (mockClassStatistics.reduce((sum, s) => sum + s.statistics.attendanceRate, 0) / mockClassStatistics.length).toFixed(1),
    };
  }, [classes]);

  const gradeOptions = [
    { value: 10, label: 'Khối 10' },
    { value: 11, label: 'Khối 11' },
    { value: 12, label: 'Khối 12' },
  ];

  const statusOptions = [
    { value: 'active', label: 'Đang hoạt động' },
    { value: 'inactive', label: 'Không hoạt động' },
  ];

  const handleDelete = () => {
    if (!deleteModal.classData) return;
    
    setIsDeleting(true);
    setTimeout(() => {
      setClasses(prev => prev.filter(c => c.id !== deleteModal.classData.id));
      setIsDeleting(false);
      setDeleteModal({ isOpen: false, classData: null });
    }, 1000);
  };

  const columns = [
    {
      key: 'classCode',
      title: 'Mã lớp',
      width: '120px',
      render: (cls) => (
        <span className={styles.classCode}>{cls.classCode}</span>
      ),
    },
    {
      key: 'className',
      title: 'Tên lớp',
      width: '150px',
      render: (cls) => (
        <span className={styles.className}>{cls.className}</span>
      ),
    },
    {
      key: 'grade',
      title: 'Khối',
      width: '100px',
      render: (cls) => (
        <Badge variant="primary">Khối {cls.grade}</Badge>
      ),
    },
    {
      key: 'homeroomTeacherName',
      title: 'GVCN',
      width: '180px',
      render: (cls) => (
        <span className={styles.teacherName}>{cls.homeroomTeacherName}</span>
      ),
    },
    {
      key: 'room',
      title: 'Phòng',
      width: '80px',
      render: (cls) => (
        <span className={styles.room}>{cls.room}</span>
      ),
    },
    {
      key: 'students',
      title: 'Sĩ số',
      width: '100px',
      render: (_, cls) => {
        const stats = getClassStatistics(cls.id);
        return (
          <span className={styles.studentCount}>
            {stats?.statistics?.totalStudents || 0} HS
          </span>
        );
      },
    },
    {
      key: 'academicYear',
      title: 'Năm học',
      width: '130px',
      render: (cls) => (
        <span className={styles.year}>{cls.academicYear}</span>
      ),
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '130px',
      render: (cls) => (
        <Badge variant={cls.status === 'active' ? 'success' : 'secondary'}>
          {cls.status === 'active' ? 'Đang hoạt động' : 'Không hoạt động'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      title: 'Thao tác',
      width: '140px',
      render: (cls) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={() => navigate(`/admin/classes/${cls.id}`)}
            title="Xem chi tiết"
          >
            <EyeIcon />
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => navigate(`/admin/classes/${cls.id}/edit`)}
            title="Chỉnh sửa"
          >
            <EditIcon />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            onClick={() => setDeleteModal({ isOpen: true, classData: cls })}
            title="Xóa"
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Quản lý lớp học</h1>
          <span className={styles.subtitle}>
            Danh sách lớp học ({filteredClasses.length} lớp)
          </span>
        </div>
        <Button variant="primary" onClick={() => navigate('/admin/classes/create')}>
          <PlusIcon />
          <span>Thêm lớp học</span>
        </Button>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
            <BuildingIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{statistics.totalClasses}</span>
            <span className={styles.statLabel}>Tổng số lớp</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
            <UsersIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{statistics.totalStudents}</span>
            <span className={styles.statLabel}>Tổng học sinh</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
            <ChartIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{statistics.avgScore}</span>
            <span className={styles.statLabel}>Điểm TB</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#F0FDF4', color: '#16A34A' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{statistics.avgAttendance}%</span>
            <span className={styles.statLabel}>Tỷ lệ chuyên cần</span>
          </div>
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Tìm kiếm lớp học..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <Select
          value={filters.grade}
          onChange={(value) => setFilters(prev => ({ ...prev, grade: value }))}
          options={gradeOptions}
          placeholder="Tất cả khối"
          allowClear
          style={{ minWidth: '150px' }}
        />
        <Select
          value={filters.status}
          onChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
          options={statusOptions}
          placeholder="Tất cả trạng thái"
          allowClear
          style={{ minWidth: '180px' }}
        />
      </div>

      <div className={styles.tableWrapper}>
        <Table columns={columns} data={paginatedClasses} />
      </div>

      {filteredClasses.length > pageSize && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          pageSizeOptions={[10, 20, 50]}
          totalItems={filteredClasses.length}
        />
      )}

      {filteredClasses.length === 0 && (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
            <path d="M9 22v-4h6v4"/>
          </svg>
          <h3>Không tìm thấy lớp học nào</h3>
          <p>Hãy thử điều chỉnh bộ lọc hoặc tạo lớp học mới</p>
          <Button variant="primary" onClick={() => navigate('/admin/classes/create')}>
            <PlusIcon />
            <span>Thêm lớp học</span>
          </Button>
        </div>
      )}

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, classData: null })}
        onConfirm={handleDelete}
        classData={deleteModal.classData}
        loading={isDeleting}
      />
    </div>
  );
};

export default Classes;
