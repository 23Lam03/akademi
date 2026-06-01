import { useState, useEffect, useMemo, useCallback } from 'react';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Input } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import Modal from '../../../../components/common/Modal/Modal';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import EmptyState from '../../../../components/common/EmptyState/EmptyState';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import styles from './CategoryManagement.module.css';

// Icons
const FolderIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const FolderOpenIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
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

// Mock categories data (extracted from books)
const getCategories = () => {
  const categoryMap = new Map();
  mockLibrary.forEach(book => {
    if (!categoryMap.has(book.category)) {
      categoryMap.set(book.category, {
        id: `cat_${book.category.toLowerCase().replace(/\s+/g, '_')}`,
        code: `CAT${String(categoryMap.size + 1).padStart(3, '0')}`,
        name: book.category,
        description: `Danh mục sách ${book.category}`,
        bookCount: 0,
      });
    }
    categoryMap.get(book.category).bookCount++;
  });
  return Array.from(categoryMap.values());
};

// Mock category form component
const CategoryForm = ({ category, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    code: category?.code || '',
    name: category?.name || '',
    description: category?.description || '',
    parentId: category?.parentId || '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.code.trim()) newErrors.code = 'Mã danh mục là bắt buộc';
    if (!formData.name.trim()) newErrors.name = 'Tên danh mục là bắt buộc';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ ...formData, id: category?.id || `cat_${Date.now()}` });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Mã danh mục *</label>
        <Input
          value={formData.code}
          onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value }))}
          placeholder="VD: CAT001"
          error={errors.code}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Tên danh mục *</label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          placeholder="VD: Văn học"
          error={errors.name}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Mô tả</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Nhập mô tả danh mục..."
          style={{
            width: '100%',
            padding: 'var(--spacing-sm) var(--spacing-md)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--text-sm)',
            minHeight: '80px',
            resize: 'vertical',
          }}
        />
      </div>
      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
        <Button variant="secondary" type="button" onClick={onCancel}>Hủy</Button>
        <Button variant="primary" type="submit">{category ? 'Cập nhật' : 'Thêm mới'}</Button>
      </div>
    </form>
  );
};

const CategoryManagement = () => {
  const { toast } = useToast();

  // State
  const [categories, setCategories] = useState(getCategories());
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, category: null });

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
    const totalCategories = categories.length;
    const totalBooks = mockLibrary.length;
    const categoriesWithBooks = categories.filter(c => c.bookCount > 0).length;
    return { totalCategories, totalBooks, categoriesWithBooks };
  }, [categories]);

  // Filter and sort categories
  const filteredCategories = useMemo(() => {
    let result = [...categories];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(c =>
        c.code.toLowerCase().includes(search) ||
        c.name.toLowerCase().includes(search)
      );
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
  }, [categories, debouncedSearch, sortConfig]);

  // Pagination
  const paginatedCategories = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredCategories.slice(start, start + pageSize);
  }, [filteredCategories, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredCategories.length / pageSize);

  // Handle sort
  const handleSort = useCallback((key, direction) => {
    setSortConfig({ key, direction });
  }, []);

  // Reset filters
  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setSortConfig({ key: 'name', direction: 'asc' });
    setCurrentPage(1);
  }, []);

  // Handle create/edit
  const handleOpenModal = useCallback((category = null) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingCategory(null);
  }, []);

  const handleSaveCategory = useCallback((categoryData) => {
    if (editingCategory) {
      setCategories(prev => prev.map(c =>
        c.id === editingCategory.id ? { ...c, ...categoryData } : c
      ));
      toast('Cập nhật danh mục thành công', { variant: 'success' });
    } else {
      setCategories(prev => [...prev, categoryData]);
      toast('Thêm danh mục mới thành công', { variant: 'success' });
    }
    handleCloseModal();
  }, [editingCategory, toast, handleCloseModal]);

  // Handle delete
  const handleDelete = useCallback((category) => {
    setDeleteModal({ isOpen: true, category });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.category) {
      setCategories(prev => prev.filter(c => c.id !== deleteModal.category.id));
      toast(`Đã xóa danh mục "${deleteModal.category.name}"`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, category: null });
  }, [deleteModal.category, toast]);

  // Table columns
  const columns = useMemo(() => [
    {
      key: 'code',
      title: 'Mã danh mục',
      width: '120px',
      sortable: true,
    },
    {
      key: 'name',
      title: 'Tên danh mục',
      sortable: true,
    },
    {
      key: 'description',
      title: 'Mô tả',
    },
    {
      key: 'bookCount',
      title: 'Số sách',
      width: '100px',
      sortable: true,
      render: (val) => <span style={{ fontWeight: 500 }}>{val}</span>,
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '100px',
      sortable: false,
      render: (_, category) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(category);
            }}
            title="Chỉnh sửa"
          >
            <EditIcon />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.danger}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(category);
            }}
            title="Xóa"
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ], [handleOpenModal, handleDelete]);

  return (
    <AdminLayout>
      <div className={styles.page}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý danh mục</h1>
            <p className={styles.subtitle}>Quản lý toàn bộ danh mục sách trong thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="primary"
              icon={PlusIcon}
              onClick={() => handleOpenModal()}
            >
              Thêm danh mục
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng danh mục"
            value={stats.totalCategories}
            icon={FolderIcon}
            color="primary"
          />
          <StatsCard
            title="Tổng sách"
            value={stats.totalBooks}
            icon={BookIcon}
            color="info"
          />
          <StatsCard
            title="Danh mục có sách"
            value={stats.categoriesWithBooks}
            icon={FolderOpenIcon}
            color="success"
          />
        </div>

        {/* Filter Bar */}
        <div className={styles.filterBar}>
          <div className={styles.filterRow}>
            <div className={styles.searchWrapper}>
              <Input
                placeholder="Tìm kiếm theo mã, tên danh mục..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={SearchIcon}
              />
            </div>
            <div className={styles.filterActions}>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetFilters}
              >
                Đặt lại
              </Button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className={styles.tableWrapper}>
          <Table
            columns={columns}
            data={paginatedCategories}
            sortColumn={sortConfig.key}
            sortDirection={sortConfig.direction}
            onSort={handleSort}
            loading={false}
            emptyText="Không có danh mục nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            emptyIcon={FolderIcon}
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
            totalItems={filteredCategories.length}
          />
        </div>

        {/* Category Form Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingCategory ? 'Chỉnh sửa danh mục' : 'Thêm danh mục mới'}
          size="md"
          centered
        >
          <CategoryForm
            category={editingCategory}
            onSubmit={handleSaveCategory}
            onCancel={handleCloseModal}
          />
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, category: null })}
          title="Xác nhận xóa"
          size="sm"
          centered
        >
          <div style={{ padding: 'var(--spacing-md) 0' }}>
            <p>Bạn có chắc chắn muốn xóa danh mục "{deleteModal.category?.name}"?</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              Hành động này không thể hoàn tác.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
            <Button
              variant="secondary"
              onClick={() => setDeleteModal({ isOpen: false, category: null })}
            >
              Hủy
            </Button>
            <Button
              variant="danger"
              onClick={confirmDelete}
            >
              Xóa
            </Button>
          </div>
        </Modal>
      </div>
    </AdminLayout>
  );
};

export default CategoryManagement;
