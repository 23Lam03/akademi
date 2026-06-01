import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui';
import StatsCard from '../../../components/common/StatsCard/StatsCard';
import SubjectTable from '../../../components/subject/SubjectTable';
import SubjectFilters from '../../../components/subject/SubjectFilters';
import SubjectSearch from '../../../components/subject/SubjectSearch';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { mockSubjects } from '../../../data/mock/mockSubjects';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import styles from './Subjects.module.css';

// Icons
const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const ActiveIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const RequiredIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="9" y1="9" x2="15" y2="15"/>
    <line x1="15" y1="9" x2="9" y2="15"/>
  </svg>
);

const OptionalIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 12l2 2 4-4"/>
  </svg>
);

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

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const Subjects = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [subjects, setSubjects] = useState(mockSubjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    grade: '',
    status: '',
    type: '',
  });
  const [sortConfig, setSortConfig] = useState({ key: 'subjectCode', direction: 'asc' });
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, subject: null });
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = subjects.length;
    const active = subjects.filter(s => s.status === 'active').length;
    const required = subjects.filter(s => s.type === 'required').length;
    const optional = subjects.filter(s => s.type === 'optional').length;
    return { total, active, required, optional };
  }, [subjects]);

  const filteredSubjects = useMemo(() => {
    let result = [...subjects];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(s =>
        s.subjectCode.toLowerCase().includes(search) ||
        s.subjectName.toLowerCase().includes(search) ||
        (s.description && s.description.toLowerCase().includes(search))
      );
    }

    if (filters.grade) {
      result = result.filter(s => {
        if (filters.grade === 'all') return true;
        return s.grade === parseInt(filters.grade);
      });
    }

    if (filters.status) {
      result = result.filter(s => s.status === filters.status);
    }

    if (filters.type) {
      result = result.filter(s => s.type === filters.type);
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
  }, [subjects, debouncedSearch, filters, sortConfig]);

  const paginatedSubjects = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredSubjects.slice(start, start + pageSize);
  }, [filteredSubjects, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredSubjects.length / pageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, debouncedSearch]);

  const handleSort = useCallback((key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ grade: '', status: '', type: '' });
    setSortConfig({ key: 'subjectCode', direction: 'asc' });
    setCurrentPage(1);
  }, []);

  const handleDelete = useCallback((subject) => {
    setDeleteModal({ isOpen: true, subject });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.subject) {
      setSubjects(prev => prev.filter(s => s.id !== deleteModal.subject.id));
      setSelectedIds(prev => prev.filter(id => id !== deleteModal.subject.id));
      toast(`Đã xóa môn học ${deleteModal.subject.subjectName}`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, subject: null });
  }, [deleteModal.subject, toast]);

  const handleBulkDelete = useCallback(async () => {
    if (selectedIds.length === 0) return;
    setBulkDeleteLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setSubjects(prev => prev.filter(s => !selectedIds.includes(s.id)));
    toast(`Đã xóa ${selectedIds.length} môn học`, { variant: 'success' });
    setSelectedIds([]);
    setBulkDeleteLoading(false);
  }, [selectedIds, toast]);

  const handleExportCSV = useCallback(() => {
    const dataToExport = selectedIds.length > 0
      ? subjects.filter(s => selectedIds.includes(s.id))
      : filteredSubjects;
    
    const headers = ['Mã môn', 'Tên môn', 'Số tín chỉ', 'Mô tả', 'Loại', 'Trạng thái'];
    const csvContent = [
      headers.join(','),
      ...dataToExport.map(s => [
        s.subjectCode,
        s.subjectName,
        s.credits,
        `"${s.description || ''}"`,
        s.type === 'required' ? 'Bắt buộc' : 'Tự chọn',
        s.status === 'active' ? 'Hoạt động' : 'Không hoạt động'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `danh_sach_mon_hoc_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    toast('Đã xuất file CSV', { variant: 'success' });
  }, [selectedIds, subjects, filteredSubjects, toast]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Quản lý môn học</h1>
          <p className={styles.subtitle}>Quản lý toàn bộ môn học trong hệ thống</p>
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
            variant="primary"
            icon={PlusIcon}
            onClick={() => navigate('/admin/subjects/create')}
          >
            Thêm môn học
          </Button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <StatsCard
          title="Tổng môn học"
          value={stats.total}
          icon={BookIcon}
          color="primary"
        />
        <StatsCard
          title="Đang giảng dạy"
          value={stats.active}
          icon={ActiveIcon}
          color="success"
        />
        <StatsCard
          title="Môn bắt buộc"
          value={stats.required}
          icon={RequiredIcon}
          color="info"
        />
        <StatsCard
          title="Môn tự chọn"
          value={stats.optional}
          icon={OptionalIcon}
          color="warning"
        />
      </div>

      {selectedIds.length > 0 && (
        <div className={styles.bulkActions}>
          <div className={styles.bulkInfo}>
            <span>Đã chọn <strong>{selectedIds.length}</strong> môn học</span>
          </div>
          <div className={styles.bulkButtons}>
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
              onClick={() => setSelectedIds([])}
            >
              Bỏ chọn
            </Button>
          </div>
        </div>
      )}

      <div className={styles.filterBar}>
        <SubjectSearch
          value={searchTerm}
          onChange={setSearchTerm}
        />
        <SubjectFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />
      </div>

      <SubjectTable
        subjects={paginatedSubjects}
        onDelete={handleDelete}
        selectedIds={selectedIds}
        onSelect={setSelectedIds}
        isLoading={loading}
        sortConfig={sortConfig}
        onSort={handleSort}
      />

      <div className={styles.paginationWrapper}>
        <div className={styles.paginationInfo}>
          <span>Hiển thị {paginatedSubjects.length} / {filteredSubjects.length} môn học</span>
        </div>
        <div className={styles.paginationControls}>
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
          </select>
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

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, subject: null })}
        onConfirm={confirmDelete}
        subjectName={deleteModal.subject?.subjectName}
      />
    </div>
  );
};

export default Subjects;
