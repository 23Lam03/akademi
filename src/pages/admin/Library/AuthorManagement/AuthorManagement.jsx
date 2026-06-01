import { useState, useEffect, useMemo, useCallback } from 'react';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import Modal from '../../../../components/common/Modal/Modal';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import EmptyState from '../../../../components/common/EmptyState/EmptyState';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import styles from './AuthorManagement.module.css';

// Icons
const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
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

const GlobeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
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

// Get unique authors from books
const getAuthors = () => {
  const authorMap = new Map();
  mockLibrary.forEach(book => {
    if (!authorMap.has(book.author)) {
      const isVietnamese = /^[A-ZÀ-ỹ]/.test(book.author) && 
        !book.author.includes(' ') || /^[A-Z]/.test(book.author.charAt(0));
      authorMap.set(book.author, {
        id: `author_${book.author.toLowerCase().replace(/\s+/g, '_')}`,
        name: book.author,
        country: isVietnamese ? 'Việt Nam' : 'Quốc tế',
        biography: `Tiểu sử của tác giả ${book.author}`,
        birthYear: Math.floor(Math.random() * (1990 - 1940 + 1) + 1940),
        bookCount: 0,
      });
    }
    authorMap.get(book.author).bookCount++;
  });
  return Array.from(authorMap.values());
};

// Author form component
const AuthorForm = ({ author, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: author?.name || '',
    country: author?.country || 'Việt Nam',
    biography: author?.biography || '',
    birthYear: author?.birthYear || '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Tên tác giả là bắt buộc';
    if (!formData.country) newErrors.country = 'Quốc gia là bắt buộc';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ ...formData, id: author?.id || `author_${Date.now()}` });
    }
  };

  const countries = [
    { value: 'Việt Nam', label: 'Việt Nam' },
    { value: 'Quốc tế', label: 'Quốc tế' },
    { value: 'Hoa Kỳ', label: 'Hoa Kỳ' },
    { value: 'Anh', label: 'Anh' },
    { value: 'Pháp', label: 'Pháp' },
    { value: 'Đức', label: 'Đức' },
    { value: 'Nhật Bản', label: 'Nhật Bản' },
    { value: 'Hàn Quốc', label: 'Hàn Quốc' },
    { value: 'Trung Quốc', label: 'Trung Quốc' },
    { value: 'Nga', label: 'Nga' },
  ];

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Tên tác giả *</label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          placeholder="VD: Nguyễn Du"
          error={errors.name}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Quốc gia *</label>
        <Select
          options={countries}
          value={formData.country}
          onChange={(val) => setFormData(prev => ({ ...prev, country: val }))}
          placeholder="Chọn quốc gia"
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Năm sinh</label>
        <Input
          type="number"
          value={formData.birthYear}
          onChange={(e) => setFormData(prev => ({ ...prev, birthYear: e.target.value }))}
          placeholder="VD: 1965"
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Tiểu sử</label>
        <textarea
          value={formData.biography}
          onChange={(e) => setFormData(prev => ({ ...prev, biography: e.target.value }))}
          placeholder="Nhập tiểu sử tác giả..."
          style={{
            width: '100%',
            padding: 'var(--spacing-sm) var(--spacing-md)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--text-sm)',
            minHeight: '100px',
            resize: 'vertical',
          }}
        />
      </div>
      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
        <Button variant="secondary" type="button" onClick={onCancel}>Hủy</Button>
        <Button variant="primary" type="submit">{author ? 'Cập nhật' : 'Thêm mới'}</Button>
      </div>
    </form>
  );
};

const AuthorManagement = () => {
  const { toast } = useToast();

  // State
  const [authors, setAuthors] = useState(getAuthors());
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    country: '',
  });
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, author: null });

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
    const totalAuthors = authors.length;
    const totalBooks = mockLibrary.length;
    const foreignAuthors = authors.filter(a => a.country !== 'Việt Nam').length;
    return { totalAuthors, totalBooks, foreignAuthors };
  }, [authors]);

  // Filter and sort authors
  const filteredAuthors = useMemo(() => {
    let result = [...authors];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(a =>
        a.name.toLowerCase().includes(search)
      );
    }

    if (filters.country) {
      result = result.filter(a => a.country === filters.country);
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
  }, [authors, debouncedSearch, filters, sortConfig]);

  // Pagination
  const paginatedAuthors = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAuthors.slice(start, start + pageSize);
  }, [filteredAuthors, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredAuthors.length / pageSize);

  // Handle sort
  const handleSort = useCallback((key, direction) => {
    setSortConfig({ key, direction });
  }, []);

  // Handle filter change
  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  // Reset filters
  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({ country: '' });
    setSortConfig({ key: 'name', direction: 'asc' });
    setCurrentPage(1);
  }, []);

  // Handle create/edit
  const handleOpenModal = useCallback((author = null) => {
    setEditingAuthor(author);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingAuthor(null);
  }, []);

  const handleSaveAuthor = useCallback((authorData) => {
    if (editingAuthor) {
      setAuthors(prev => prev.map(a =>
        a.id === editingAuthor.id ? { ...a, ...authorData } : a
      ));
      toast('Cập nhật tác giả thành công', { variant: 'success' });
    } else {
      setAuthors(prev => [...prev, authorData]);
      toast('Thêm tác giả mới thành công', { variant: 'success' });
    }
    handleCloseModal();
  }, [editingAuthor, toast, handleCloseModal]);

  // Handle delete
  const handleDelete = useCallback((author) => {
    setDeleteModal({ isOpen: true, author });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.author) {
      setAuthors(prev => prev.filter(a => a.id !== deleteModal.author.id));
      toast(`Đã xóa tác giả "${deleteModal.author.name}"`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, author: null });
  }, [deleteModal.author, toast]);

  // Table columns
  const columns = useMemo(() => [
    {
      key: 'avatar',
      title: '',
      width: '50px',
      sortable: false,
      render: (_, author) => (
        <div className={styles.authorAvatar}>
          {author.name.charAt(0)}
        </div>
      ),
    },
    {
      key: 'name',
      title: 'Tên tác giả',
      sortable: true,
    },
    {
      key: 'country',
      title: 'Quốc gia',
      width: '120px',
      sortable: true,
    },
    {
      key: 'birthYear',
      title: 'Năm sinh',
      width: '100px',
      sortable: true,
      render: (val) => val || '-',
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
      render: (_, author) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(author);
            }}
            title="Chỉnh sửa"
          >
            <EditIcon />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.danger}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(author);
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
            <h1 className={styles.title}>Quản lý tác giả</h1>
            <p className={styles.subtitle}>Quản lý toàn bộ tác giả trong thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="primary"
              icon={PlusIcon}
              onClick={() => handleOpenModal()}
            >
              Thêm tác giả
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng tác giả"
            value={stats.totalAuthors}
            icon={UsersIcon}
            color="primary"
          />
          <StatsCard
            title="Tổng sách"
            value={stats.totalBooks}
            icon={BookIcon}
            color="info"
          />
          <StatsCard
            title="Tác giả nước ngoài"
            value={stats.foreignAuthors}
            icon={GlobeIcon}
            color="success"
          />
        </div>

        {/* Filter Bar */}
        <div className={styles.filterBar}>
          <div className={styles.filterRow}>
            <div className={styles.searchWrapper}>
              <Input
                placeholder="Tìm kiếm theo tên tác giả..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={SearchIcon}
              />
            </div>
            <div className={styles.filterGroup}>
              <Select
                placeholder="Quốc gia"
                options={[
                  { value: '', label: 'Tất cả' },
                  { value: 'Việt Nam', label: 'Việt Nam' },
                  { value: 'Quốc tế', label: 'Quốc tế' },
                ]}
                value={filters.country}
                onChange={(val) => handleFilterChange('country', val)}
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
            data={paginatedAuthors}
            sortColumn={sortConfig.key}
            sortDirection={sortConfig.direction}
            onSort={handleSort}
            loading={false}
            emptyText="Không có tác giả nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            emptyIcon={UserIcon}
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
            totalItems={filteredAuthors.length}
          />
        </div>

        {/* Author Form Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingAuthor ? 'Chỉnh sửa tác giả' : 'Thêm tác giả mới'}
          size="md"
          centered
        >
          <AuthorForm
            author={editingAuthor}
            onSubmit={handleSaveAuthor}
            onCancel={handleCloseModal}
          />
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, author: null })}
          title="Xác nhận xóa"
          size="sm"
          centered
        >
          <div style={{ padding: 'var(--spacing-md) 0' }}>
            <p>Bạn có chắc chắn muốn xóa tác giả "{deleteModal.author?.name}"?</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              Hành động này không thể hoàn tác.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
            <Button
              variant="secondary"
              onClick={() => setDeleteModal({ isOpen: false, author: null })}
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

export default AuthorManagement;
