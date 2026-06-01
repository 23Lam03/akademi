import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../../components/ui';
import StatsCard from '../../../components/common/StatsCard/StatsCard';
import Pagination from '../../../components/common/Pagination/Pagination';
import CurriculumTable from '../../../components/curriculum/CurriculumTable/CurriculumTable';
import CurriculumFilters from '../../../components/curriculum/CurriculumFilters/CurriculumFilters';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import { mockCurriculum } from '../../../data/mock/mockCurriculum';
import { useToast } from '../../../components/common/Toast/ToastContext';
import styles from './Curriculum.module.css';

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

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const EditIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const FileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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

const Curriculum = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [curriculums, setCurriculums] = useState(mockCurriculum);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    grade: '',
    academicYear: '',
    status: ''
  });
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, curriculum: null });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = curriculums.length;
    const active = curriculums.filter(c => c.status === 'active').length;
    const draft = curriculums.filter(c => c.status === 'draft').length;
    const archived = curriculums.filter(c => c.status === 'archived').length;
    return { total, active, draft, archived };
  }, [curriculums]);

  const filteredCurriculums = useMemo(() => {
    let result = [...curriculums];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(c =>
        c.name.toLowerCase().includes(search) ||
        c.code.toLowerCase().includes(search) ||
        c.description?.toLowerCase().includes(search)
      );
    }

    if (filters.grade) {
      result = result.filter(c => c.grade === parseInt(filters.grade));
    }

    if (filters.academicYear) {
      result = result.filter(c => c.academicYear === filters.academicYear);
    }

    if (filters.status) {
      result = result.filter(c => c.status === filters.status);
    }

    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [curriculums, debouncedSearch, filters, sortConfig]);

  const paginatedCurriculums = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredCurriculums.slice(start, start + pageSize);
  }, [filteredCurriculums, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredCurriculums.length / pageSize);

  const handleSort = useCallback((key, direction) => {
    setSortConfig({ key, direction });
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({
      grade: '',
      academicYear: '',
      status: ''
    });
    setSortConfig({ key: 'name', direction: 'asc' });
    setCurrentPage(1);
  }, []);

  const handleView = useCallback((curriculum) => {
    navigate(`/admin/curriculum/${curriculum.id}`);
  }, [navigate]);

  const handleEdit = useCallback((curriculum) => {
    navigate(`/admin/curriculum/${curriculum.id}/edit`);
  }, [navigate]);

  const handleDelete = useCallback((curriculum) => {
    setDeleteModal({ isOpen: true, curriculum });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.curriculum) {
      setCurriculums(prev => prev.filter(c => c.id !== deleteModal.curriculum.id));
      toast(`Đã xóa chương trình "${deleteModal.curriculum.name}"`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, curriculum: null });
  }, [deleteModal.curriculum, toast]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Quản lý chương trình giảng dạy</h1>
          <p className={styles.subtitle}>Quản lý toàn bộ chương trình giảng dạy trong hệ thống</p>
        </div>
        <div className={styles.headerRight}>
          <Button
            variant="primary"
            icon={PlusIcon}
            onClick={() => navigate('/admin/curriculum/create')}
          >
            Tạo chương trình
          </Button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <StatsCard
          title="Tổng chương trình"
          value={stats.total}
          icon={BookIcon}
          color="primary"
        />
        <StatsCard
          title="Đang áp dụng"
          value={stats.active}
          icon={CheckCircleIcon}
          color="success"
        />
        <StatsCard
          title="Bản nháp"
          value={stats.draft}
          icon={EditIcon}
          color="warning"
        />
        <StatsCard
          title="Đã lưu trữ"
          value={stats.archived}
          icon={FileIcon}
          color="secondary"
        />
      </div>

      <div className={styles.filterBar}>
        <div className={styles.searchWrapper}>
          <Input
            placeholder="Tìm kiếm theo tên, mã chương trình..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={SearchIcon}
          />
        </div>
        <CurriculumFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />
      </div>

      <div className={styles.tableWrapper}>
        <CurriculumTable
          curriculums={paginatedCurriculums}
          loading={loading}
          sortConfig={sortConfig}
          onSort={handleSort}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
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
          totalItems={filteredCurriculums.length}
        />
      </div>

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, curriculum: null })}
        onConfirm={confirmDelete}
        curriculumName={deleteModal.curriculum?.name}
      />
    </div>
  );
};

export default Curriculum;
