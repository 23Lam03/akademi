import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../../components/ui';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { mockScholarships, scholarshipTypes } from '../../../../data/mock/mockScholarships';
import { mockStudents } from '../../../../data/mock/mockStudents';
import ScholarshipFormModal from './ScholarshipFormModal';
import styles from './ScholarshipManagement.module.css';

// Icons
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const AwardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const HeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const ScholarshipManagement = () => {
  const navigate = useNavigate();
  const [scholarships, setScholarships] = useState(mockScholarships);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingScholarship, setEditingScholarship] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, scholarship: null });

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = scholarships.length;
    const active = scholarships.filter(s => s.status === 'active').length;
    const expired = scholarships.filter(s => s.status === 'expired').length;
    const totalValue = scholarships.reduce((sum, s) => sum + s.value, 0);
    return { total, active, expired, totalValue };
  }, [scholarships]);

  // Filter scholarships
  const filteredScholarships = useMemo(() => {
    return scholarships.filter(s => {
      const searchLower = debouncedSearch.toLowerCase();
      const matchesSearch = !debouncedSearch ||
        s.name.toLowerCase().includes(searchLower) ||
        s.studentName.toLowerCase().includes(searchLower) ||
        s.studentCode.toLowerCase().includes(searchLower);

      const matchesType = !filterType || s.type === filterType;
      const matchesStatus = !filterStatus || s.status === filterStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [scholarships, debouncedSearch, filterType, filterStatus]);

  const totalPages = Math.ceil(filteredScholarships.length / pageSize);
  const paginatedScholarships = filteredScholarships.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Handle CRUD
  const handleCreate = () => {
    setEditingScholarship(null);
    setModalOpen(true);
  };

  const handleEdit = (scholarship) => {
    setEditingScholarship(scholarship);
    setModalOpen(true);
  };

  const handleSave = (data) => {
    if (editingScholarship) {
      setScholarships(prev => prev.map(s => s.id === editingScholarship.id ? { ...data, id: s.id } : s));
    } else {
      setScholarships(prev => [{ ...data, id: `sch${Date.now()}` }, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = (scholarship) => {
    setDeleteModal({ isOpen: true, scholarship });
  };

  const confirmDelete = () => {
    if (deleteModal.scholarship) {
      setScholarships(prev => prev.filter(s => s.id !== deleteModal.scholarship.id));
    }
    setDeleteModal({ isOpen: false, scholarship: null });
  };

  // Get type config
  const getTypeConfig = (type) => scholarshipTypes[type] || {};

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <span onClick={() => navigate('/admin')}>Trang chủ</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin')}>Quản trị</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin/finance')}>Tài chính</span>
          <ChevronRightIcon />
          <span>Học bổng</span>
        </div>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý học bổng</h1>
            <span className={styles.subtitle}>
              Quản lý học bổng học sinh ({filteredScholarships.length} bản ghi)
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button variant="primary" onClick={handleCreate}>
              <PlusIcon />
              <span>Thêm học bổng</span>
            </Button>
          </div>
        </div>

        {/* KPI Row */}
        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.total}</span>
              <span className={styles.statLabel}>Tổng học bổng</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.active}</span>
              <span className={styles.statLabel}>Đang hoạt động</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{stats.expired}</span>
              <span className={styles.statLabel}>Đã hết hạn</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className={styles.statContent}>
              <span className={styles.statValue}>{formatCurrency(stats.totalValue)}</span>
              <span className={styles.statLabel}>Tổng giá trị</span>
            </div>
          </div>
        </div>

        {/* Scholarship Type Cards */}
        <div className={styles.typeCards}>
          <div className={styles.typeCard} onClick={() => setFilterType('excellence')}>
            <div className={styles.typeIcon} style={{ backgroundColor: '#FEF3C7', color: '#F59E0B' }}>
              <StarIcon />
            </div>
            <div className={styles.typeContent}>
              <span className={styles.typeName}>Học bổng xuất sắc</span>
              <span className={styles.typeCount}>
                {scholarships.filter(s => s.type === 'excellence').length} học bổng
              </span>
            </div>
          </div>

          <div className={styles.typeCard} onClick={() => setFilterType('talent')}>
            <div className={styles.typeIcon} style={{ backgroundColor: '#F5F3FF', color: '#8B5CF6' }}>
              <AwardIcon />
            </div>
            <div className={styles.typeContent}>
              <span className={styles.typeName}>Học bổng tài năng</span>
              <span className={styles.typeCount}>
                {scholarships.filter(s => s.type === 'talent').length} học bổng
              </span>
            </div>
          </div>

          <div className={styles.typeCard} onClick={() => setFilterType('need')}>
            <div className={styles.typeIcon} style={{ backgroundColor: '#FEF2F2', color: '#EF4444' }}>
              <HeartIcon />
            </div>
            <div className={styles.typeContent}>
              <span className={styles.typeName}>Học bổng hoàn cảnh</span>
              <span className={styles.typeCount}>
                {scholarships.filter(s => s.type === 'need').length} học bổng
              </span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filtersBar}>
          <div className={styles.searchWrapper}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên học bổng, học sinh..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filters}>
            <select
              className={styles.filterSelect}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="">Tất cả loại</option>
              <option value="excellence">Học bổng xuất sắc</option>
              <option value="talent">Học bổng tài năng</option>
              <option value="need">Học bổng hoàn cảnh</option>
            </select>
            <select
              className={styles.filterSelect}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="active">Đang hoạt động</option>
              <option value="expired">Đã hết hạn</option>
            </select>
            {(filterType || filterStatus) && (
              <Button variant="ghost" size="sm" onClick={() => { setFilterType(''); setFilterStatus(''); }}>
                Đặt lại
              </Button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className={styles.tableSection}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Tên học bổng</th>
                <th>Loại</th>
                <th>Học sinh</th>
                <th>Giá trị</th>
                <th>Thời hạn</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {paginatedScholarships.length === 0 ? (
                <tr>
                  <td colSpan="7" className={styles.emptyState}>
                    <div className={styles.emptyContent}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                      </svg>
                      <span>Không có học bổng nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedScholarships.map((scholarship) => {
                  const typeConfig = getTypeConfig(scholarship.type);
                  return (
                    <tr key={scholarship.id}>
                      <td>
                        <div className={styles.scholarshipName}>{scholarship.name}</div>
                        <div className={styles.scholarshipCriteria}>{scholarship.criteria}</div>
                      </td>
                      <td>
                        <Badge
                          variant="default"
                          style={{ backgroundColor: typeConfig.color + '20', color: typeConfig.color }}
                        >
                          {typeConfig.label}
                        </Badge>
                      </td>
                      <td>
                        <div className={styles.studentInfo}>
                          <span className={styles.studentName}>{scholarship.studentName}</span>
                          <span className={styles.studentCode}>{scholarship.studentCode} - {scholarship.className}</span>
                        </div>
                      </td>
                      <td>
                        <span className={styles.amount}>{formatCurrency(scholarship.value)}</span>
                      </td>
                      <td>
                        <div className={styles.dateRange}>
                          <span>{new Date(scholarship.startDate).toLocaleDateString('vi-VN')}</span>
                          <span className={styles.dateSeparator}>-</span>
                          <span>{new Date(scholarship.endDate).toLocaleDateString('vi-VN')}</span>
                        </div>
                      </td>
                      <td>
                        <Badge variant={scholarship.status === 'active' ? 'success' : 'warning'}>
                          {scholarship.status === 'active' ? 'Đang hoạt động' : 'Đã hết hạn'}
                        </Badge>
                      </td>
                      <td>
                        <div className={styles.actions}>
                          <button className={styles.actionBtn} onClick={() => handleEdit(scholarship)} title="Sửa">
                            <EditIcon />
                          </button>
                          <button
                            className={`${styles.actionBtn} ${styles.danger}`}
                            onClick={() => handleDelete(scholarship)}
                            title="Xóa"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredScholarships.length > pageSize && (
          <div className={styles.pagination}>
            <span className={styles.paginationInfo}>
              Hiển thị {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredScholarships.length)} của {filteredScholarships.length}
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
              onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
            >
              <option value={10}>10 / trang</option>
              <option value={20}>20 / trang</option>
              <option value={50}>50 / trang</option>
            </select>
          </div>
        )}

        {/* Modal */}
        <ScholarshipFormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          scholarship={editingScholarship}
          students={mockStudents}
        />

        {/* Delete Confirmation */}
        {deleteModal.isOpen && (
          <div className={styles.modalOverlay} onClick={() => setDeleteModal({ isOpen: false, scholarship: null })}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3>Xác nhận xóa</h3>
              </div>
              <div className={styles.modalBody}>
                <p>Bạn có chắc chắn muốn xóa học bổng "{deleteModal.scholarship?.name}"?</p>
              </div>
              <div className={styles.modalFooter}>
                <Button variant="secondary" onClick={() => setDeleteModal({ isOpen: false, scholarship: null })}>
                  Hủy
                </Button>
                <Button variant="danger" onClick={confirmDelete}>
                  Xóa
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ScholarshipManagement;
