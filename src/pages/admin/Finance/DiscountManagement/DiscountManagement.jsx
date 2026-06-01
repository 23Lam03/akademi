import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../../components/ui';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { mockDiscounts, discountTypes } from '../../../../data/mock/mockDiscounts';
import { mockStudents } from '../../../../data/mock/mockStudents';
import DiscountFormModal from './DiscountFormModal';
import styles from './DiscountManagement.module.css';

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

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const TagIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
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

const DiscountManagement = () => {
  const navigate = useNavigate();
  const [discounts, setDiscounts] = useState(mockDiscounts);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, discount: null });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const stats = useMemo(() => {
    const total = discounts.length;
    const active = discounts.filter(d => d.status === 'active').length;
    const used = discounts.filter(d => d.status === 'used').length;
    const totalValue = discounts.reduce((sum, d) => sum + d.amount, 0);
    return { total, active, used, totalValue };
  }, [discounts]);

  const filteredDiscounts = useMemo(() => {
    return discounts.filter(d => {
      const searchLower = debouncedSearch.toLowerCase();
      const matchesSearch = !debouncedSearch ||
        d.name.toLowerCase().includes(searchLower) ||
        d.studentName.toLowerCase().includes(searchLower) ||
        d.studentCode.toLowerCase().includes(searchLower);

      const matchesType = !filterType || d.type === filterType;
      const matchesStatus = !filterStatus || d.status === filterStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [discounts, debouncedSearch, filterType, filterStatus]);

  const totalPages = Math.ceil(filteredDiscounts.length / pageSize);
  const paginatedDiscounts = filteredDiscounts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleCreate = () => {
    setEditingDiscount(null);
    setModalOpen(true);
  };

  const handleEdit = (discount) => {
    setEditingDiscount(discount);
    setModalOpen(true);
  };

  const handleSave = (data) => {
    if (editingDiscount) {
      setDiscounts(prev => prev.map(d => d.id === editingDiscount.id ? { ...data, id: d.id } : d));
    } else {
      setDiscounts(prev => [{ ...data, id: `disc${Date.now()}` }, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = (discount) => {
    setDeleteModal({ isOpen: true, discount });
  };

  const confirmDelete = () => {
    if (deleteModal.discount) {
      setDiscounts(prev => prev.filter(d => d.id !== deleteModal.discount.id));
    }
    setDeleteModal({ isOpen: false, discount: null });
  };

  const getTypeConfig = (type) => discountTypes[type] || {};

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <span onClick={() => navigate('/admin')}>Trang chủ</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin')}>Quản trị</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin/finance')}>Tài chính</span>
          <ChevronRightIcon />
          <span>Giảm học phí</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý giảm học phí</h1>
            <span className={styles.subtitle}>
              Quản lý giảm học phí học sinh ({filteredDiscounts.length} bản ghi)
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button variant="primary" onClick={handleCreate}>
              <PlusIcon />
              <span>Thêm giảm học phí</span>
            </Button>
          </div>
        </div>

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
              <span className={styles.statLabel}>Tổng giảm</span>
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
              <span className={styles.statLabel}>Đang áp dụng</span>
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
              <span className={styles.statValue}>{stats.used}</span>
              <span className={styles.statLabel}>Đã sử dụng</span>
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

        <div className={styles.typeCards}>
          <div className={styles.typeCard} onClick={() => setFilterType('sibling')}>
            <div className={styles.typeIcon} style={{ backgroundColor: '#EFF6FF', color: '#3B82F6' }}>
              <UsersIcon />
            </div>
            <div className={styles.typeContent}>
              <span className={styles.typeName}>Giảm anh chị em</span>
              <span className={styles.typeCount}>
                {discounts.filter(d => d.type === 'sibling').length} mục
              </span>
            </div>
          </div>

          <div className={styles.typeCard} onClick={() => setFilterType('early_payment')}>
            <div className={styles.typeIcon} style={{ backgroundColor: '#ECFDF5', color: '#10B981' }}>
              <CalendarIcon />
            </div>
            <div className={styles.typeContent}>
              <span className={styles.typeName}>Giảm đóng sớm</span>
              <span className={styles.typeCount}>
                {discounts.filter(d => d.type === 'early_payment').length} mục
              </span>
            </div>
          </div>

          <div className={styles.typeCard} onClick={() => setFilterType('special')}>
            <div className={styles.typeIcon} style={{ backgroundColor: '#F5F3FF', color: '#8B5CF6' }}>
              <TagIcon />
            </div>
            <div className={styles.typeContent}>
              <span className={styles.typeName}>Ưu đãi đặc biệt</span>
              <span className={styles.typeCount}>
                {discounts.filter(d => d.type === 'special').length} mục
              </span>
            </div>
          </div>
        </div>

        <div className={styles.filtersBar}>
          <div className={styles.searchWrapper}>
            <SearchIcon />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, học sinh..."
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
              <option value="sibling">Giảm anh chị em</option>
              <option value="early_payment">Giảm đóng sớm</option>
              <option value="special">Ưu đãi đặc biệt</option>
            </select>
            <select
              className={styles.filterSelect}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="active">Đang áp dụng</option>
              <option value="used">Đã sử dụng</option>
            </select>
            {(filterType || filterStatus) && (
              <Button variant="ghost" size="sm" onClick={() => { setFilterType(''); setFilterStatus(''); }}>
                Đặt lại
              </Button>
            )}
          </div>
        </div>

        <div className={styles.tableSection}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Tên giảm học phí</th>
                <th>Loại</th>
                <th>Học sinh</th>
                <th>Giá trị</th>
                <th>Thời hạn</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDiscounts.length === 0 ? (
                <tr>
                  <td colSpan="7" className={styles.emptyState}>
                    <div className={styles.emptyContent}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                        <line x1="7" y1="7" x2="7.01" y2="7" />
                      </svg>
                      <span>Không có giảm học phí nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedDiscounts.map((discount) => {
                  const typeConfig = getTypeConfig(discount.type);
                  return (
                    <tr key={discount.id}>
                      <td>
                        <div className={styles.discountName}>{discount.name}</div>
                        <div className={styles.discountReason}>{discount.reason}</div>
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
                          <span className={styles.studentName}>{discount.studentName}</span>
                          <span className={styles.studentCode}>{discount.studentCode} - {discount.className}</span>
                        </div>
                      </td>
                      <td>
                        <div className={styles.discountValue}>
                          <span className={styles.percentage}>{discount.value}%</span>
                          <span className={styles.amount}>({formatCurrency(discount.amount)})</span>
                        </div>
                      </td>
                      <td>
                        <span className={styles.validUntil}>
                          {new Date(discount.validUntil).toLocaleDateString('vi-VN')}
                        </span>
                      </td>
                      <td>
                        <Badge variant={discount.status === 'active' ? 'success' : 'default'}>
                          {discount.status === 'active' ? 'Đang áp dụng' : 'Đã sử dụng'}
                        </Badge>
                      </td>
                      <td>
                        <div className={styles.actions}>
                          <button className={styles.actionBtn} onClick={() => handleEdit(discount)} title="Sửa">
                            <EditIcon />
                          </button>
                          <button
                            className={`${styles.actionBtn} ${styles.danger}`}
                            onClick={() => handleDelete(discount)}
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

        {filteredDiscounts.length > pageSize && (
          <div className={styles.pagination}>
            <span className={styles.paginationInfo}>
              Hiển thị {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredDiscounts.length)} của {filteredDiscounts.length}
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
                if (totalPages <= 5) pageNum = i + 1;
                else if (currentPage <= 3) pageNum = i + 1;
                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                else pageNum = currentPage - 2 + i;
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

        <DiscountFormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          discount={editingDiscount}
          students={mockStudents}
        />

        {deleteModal.isOpen && (
          <div className={styles.modalOverlay} onClick={() => setDeleteModal({ isOpen: false, discount: null })}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3>Xác nhận xóa</h3>
              </div>
              <div className={styles.modalBody}>
                <p>Bạn có chắc chắn muốn xóa giảm học phí "{deleteModal.discount?.name}"?</p>
              </div>
              <div className={styles.modalFooter}>
                <Button variant="secondary" onClick={() => setDeleteModal({ isOpen: false, discount: null })}>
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

export default DiscountManagement;
