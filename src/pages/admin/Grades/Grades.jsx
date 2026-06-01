import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui';
import AdminLayout from '../../../components/layout/AdminLayout/AdminLayout';
import GradeTable from '../../../components/grades/GradeTable';
import GradeFilters from '../../../components/grades/GradeFilters';
import GradeImport from '../../../components/grades/GradeImport';
import GradeExport from '../../../components/grades/GradeExport';
import GradeStatistics from '../../../components/grades/GradeStatistics';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import { mockAcademicRecords } from '../../../data/mock/mockAcademicRecords';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockSubjects } from '../../../data/mock/mockSubjects';
import styles from './Grades.module.css';

// Icons
const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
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

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const Grades = () => {
  const navigate = useNavigate();
  const [grades, setGrades] = useState(mockAcademicRecords);
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, grade: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const [importModal, setImportModal] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [showStatCharts, setShowStatCharts] = useState(true);

  // Animation state
  const [animatedStats, setAnimatedStats] = useState({
    totalStudents: 0,
    avgScore: 0,
    passRate: 0,
    excellentRate: 0,
  });

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Animate stats on mount
  useEffect(() => {
    const targetStats = calculateStats();
    const duration = 1000;
    const steps = 30;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats({
        totalStudents: Math.round(targetStats.totalStudents * easeOut),
        avgScore: Math.round(targetStats.avgScore * easeOut * 10) / 10,
        passRate: Math.round(targetStats.passRate * easeOut * 10) / 10,
        excellentRate: Math.round(targetStats.excellentRate * easeOut * 10) / 10,
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [grades]);

  // Calculate stats
  const calculateStats = () => {
    const totalStudents = mockStudents.length;
    const avgScore = grades.length > 0
      ? grades.reduce((sum, g) => sum + (g.averageScore || 0), 0) / grades.length
      : 0;
    const passCount = grades.filter(g => (g.averageScore || 0) >= 5).length;
    const passRate = grades.length > 0 ? (passCount / grades.length) * 100 : 0;
    const excellentCount = grades.filter(g => (g.averageScore || 0) >= 8.5).length;
    const excellentRate = grades.length > 0 ? (excellentCount / grades.length) * 100 : 0;

    return { totalStudents, avgScore, passRate, excellentRate };
  };

  // Filter grades
  const filteredGrades = useMemo(() => {
    return grades.filter(grade => {
      const searchLower = debouncedSearch.toLowerCase();
      const matchesSearch = !debouncedSearch ||
        grade.studentName?.toLowerCase().includes(searchLower) ||
        grade.studentCode?.toLowerCase().includes(searchLower) ||
        grade.studentId?.toLowerCase().includes(searchLower);

      const matchesClass = !filters.classId || grade.classId === filters.classId;
      const matchesSubject = !filters.subjectId || grade.subjectId === filters.subjectId;
      const matchesSemester = !filters.semester || grade.semester === filters.semester;
      const matchesYear = !filters.academicYear || grade.academicYear === filters.academicYear;
      const matchesGrade = !filters.letterGrade || grade.letterGrade === filters.letterGrade;

      return matchesSearch && matchesClass && matchesSubject && matchesSemester && matchesYear && matchesGrade;
    });
  }, [grades, debouncedSearch, filters]);

  const totalPages = Math.ceil(filteredGrades.length / pageSize);
  const paginatedGrades = filteredGrades.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Handle filter change
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  // Handle reset filters
  const handleResetFilters = () => {
    setFilters({});
    setSearchTerm('');
  };

  // Handle delete
  const handleDelete = () => {
    if (!deleteModal.grade) return;

    setIsDeleting(true);
    setTimeout(() => {
      setGrades(prev => prev.filter(g => g.id !== deleteModal.grade.id));
      setIsDeleting(false);
      setDeleteModal({ isOpen: false, grade: null });
    }, 1000);
  };

  // Handle import
  const handleImport = (data) => {
    setIsImporting(true);
    setTimeout(() => {
      setGrades(prev => [...data, ...prev]);
      setIsImporting(false);
      setImportModal(false);
    }, 2000);
  };

  // Handle view
  const handleView = (grade) => {
    navigate(`/admin/grades/${grade.id}`);
  };

  // Handle edit
  const handleEdit = (grade) => {
    navigate(`/admin/grades/${grade.id}/edit`);
  };

  const stats = calculateStats();

  return (
    <AdminLayout>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <span onClick={() => navigate('/admin')}>Trang chủ</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin')}>Quản trị</span>
          <ChevronRightIcon />
          <span>Quản lý điểm</span>
        </div>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý điểm số</h1>
            <span className={styles.subtitle}>
              Quản lý điểm học sinh ({filteredGrades.length} bản ghi)
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button
              variant="outline"
              onClick={() => setImportModal(true)}
            >
              <UploadIcon />
              <span>Nhập điểm</span>
            </Button>
            <GradeExport
              grades={filteredGrades}
              students={mockStudents}
              subjects={mockSubjects}
            />
            <Button
              variant="primary"
              onClick={() => navigate('/admin/grades/create')}
            >
              <PlusIcon />
              <span>Thêm điểm</span>
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{animatedStats.totalStudents}</span>
              <span className={styles.statLabel}>Tổng học sinh</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{animatedStats.avgScore.toFixed(1)}</span>
              <span className={styles.statLabel}>Điểm TB toàn trường</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{animatedStats.passRate.toFixed(1)}%</span>
              <span className={styles.statLabel}>Tỷ lệ đạt</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{animatedStats.excellentRate.toFixed(1)}%</span>
              <span className={styles.statLabel}>Tỷ lệ xuất sắc</span>
            </div>
          </div>
        </div>

        {/* Statistics Charts */}
        {showStatCharts && (
          <div className={styles.chartsSection}>
            <GradeStatistics grades={grades} students={mockStudents} />
          </div>
        )}

        {/* Filters */}
        <div className={styles.filtersSection}>
          <GradeFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            classes={mockClasses}
            subjects={mockSubjects}
          />
        </div>

        {/* Table */}
        <div className={styles.tableSection}>
          <GradeTable
            grades={paginatedGrades}
            students={mockStudents}
            classes={mockClasses}
            subjects={mockSubjects}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={(grade) => setDeleteModal({ isOpen: true, grade })}
            pagination={{
              total: filteredGrades.length,
              page: currentPage,
              pageSize,
            }}
          />
        </div>

        {/* Pagination */}
        {filteredGrades.length > pageSize && (
          <div className={styles.pagination}>
            <span className={styles.paginationInfo}>
              Hiển thị {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredGrades.length)} của {filteredGrades.length}
            </span>
            <div className={styles.paginationControls}>
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Trước
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    className={`${styles.pageBtn} ${currentPage === pageNum ? styles.activePage : ''}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                className={styles.pageBtn}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Sau
              </button>
            </div>
            <select
              className={styles.pageSizeSelect}
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={10}>10 / trang</option>
              <option value={20}>20 / trang</option>
              <option value={50}>50 / trang</option>
              <option value={100}>100 / trang</option>
            </select>
          </div>
        )}

        {/* Import Modal */}
        <GradeImport
          isOpen={importModal}
          onClose={() => setImportModal(false)}
          onImport={handleImport}
          isLoading={isImporting}
        />

        {/* Delete Confirmation Modal */}
        <DeleteConfirmationModal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, grade: null })}
          onConfirm={handleDelete}
          grade={deleteModal.grade}
          loading={isDeleting}
        />
      </div>
    </AdminLayout>
  );
};

export default Grades;
