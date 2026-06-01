import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button, Badge, Input, Select } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Pagination from '../../../../components/common/Pagination/Pagination';
import Modal from '../../../../components/common/Modal/Modal';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import EmptyState from '../../../../components/common/EmptyState/EmptyState';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import BookForm from '../../../../components/library/BookForm/BookForm';
import styles from './BookManagement.module.css';

// Icons
const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const BooksIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    <line x1="8" y1="6" x2="14" y2="6" />
    <line x1="8" y1="10" x2="12" y2="10" />
  </svg>
);

const AvailableIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const BorrowedIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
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

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const BookManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // State
  const [books, setBooks] = useState(mockLibrary);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    author: '',
    publisher: '',
    status: '',
  });
  const [sortConfig, setSortConfig] = useState({ key: 'title', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, book: null });
  const [loading, setLoading] = useState(false);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Get unique categories, authors, publishers
  const categories = useMemo(() => {
    const unique = [...new Set(books.map(b => b.category))].sort();
    return unique.map(c => ({ value: c, label: c }));
  }, [books]);

  const authors = useMemo(() => {
    const unique = [...new Set(books.map(b => b.author))].sort();
    return unique.map(a => ({ value: a, label: a }));
  }, [books]);

  const publishers = useMemo(() => {
    const unique = [...new Set(books.map(b => b.publisher))].sort();
    return unique.map(p => ({ value: p, label: p }));
  }, [books]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalBooks = books.length;
    const totalCopies = books.reduce((sum, b) => sum + b.quantity, 0);
    const totalAvailable = books.reduce((sum, b) => sum + b.available, 0);
    const borrowed = totalCopies - totalAvailable;
    return { totalBooks, totalCopies, totalAvailable, borrowed };
  }, [books]);

  // Filter and sort books
  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Search filter
    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(b =>
        b.bookCode?.toLowerCase().includes(search) ||
        b.title.toLowerCase().includes(search) ||
        b.author.toLowerCase().includes(search) ||
        b.id.toLowerCase().includes(search)
      );
    }

    // Category filter
    if (filters.category) {
      result = result.filter(b => b.category === filters.category);
    }

    // Author filter
    if (filters.author) {
      result = result.filter(b => b.author === filters.author);
    }

    // Publisher filter
    if (filters.publisher) {
      result = result.filter(b => b.publisher === filters.publisher);
    }

    // Status filter
    if (filters.status) {
      result = result.filter(b => b.status === filters.status);
    }

    // Sort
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
  }, [books, debouncedSearch, filters, sortConfig]);

  // Pagination
  const paginatedBooks = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredBooks.slice(start, start + pageSize);
  }, [filteredBooks, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredBooks.length / pageSize);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, debouncedSearch]);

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
    setFilters({
      category: '',
      author: '',
      publisher: '',
      status: '',
    });
    setSortConfig({ key: 'title', direction: 'asc' });
    setCurrentPage(1);
  }, []);

  // Handle create/edit
  const handleOpenModal = useCallback((book = null) => {
    setEditingBook(book);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingBook(null);
  }, []);

  const handleSaveBook = useCallback((bookData) => {
    if (editingBook) {
      // Update existing book
      setBooks(prev => prev.map(b => 
        b.id === editingBook.id ? { ...b, ...bookData } : b
      ));
      toast('Cập nhật sách thành công', { variant: 'success' });
    } else {
      // Create new book
      const newBook = {
        ...bookData,
        id: `book${String(books.length + 1).padStart(3, '0')}`,
        bookCode: `BK${String(books.length + 1).padStart(3, '0')}`,
      };
      setBooks(prev => [newBook, ...prev]);
      toast('Thêm sách mới thành công', { variant: 'success' });
    }
    handleCloseModal();
  }, [editingBook, books.length, toast, handleCloseModal]);

  // Handle delete
  const handleDelete = useCallback((book) => {
    setDeleteModal({ isOpen: true, book });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.book) {
      setBooks(prev => prev.filter(b => b.id !== deleteModal.book.id));
      toast(`Đã xóa sách "${deleteModal.book.title}"`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, book: null });
  }, [deleteModal.book, toast]);

  // Table columns
  const columns = useMemo(() => [
    {
      key: 'bookCode',
      title: 'Mã sách',
      width: '100px',
      sortable: true,
    },
    {
      key: 'title',
      title: 'Tên sách',
      sortable: true,
      render: (val, book) => (
        <div className={styles.bookTitle}>
          <span className={styles.titleText}>{val}</span>
        </div>
      ),
    },
    {
      key: 'author',
      title: 'Tác giả',
      width: '180px',
      sortable: true,
    },
    {
      key: 'category',
      title: 'Danh mục',
      width: '120px',
      sortable: true,
    },
    {
      key: 'publisher',
      title: 'NXB',
      width: '160px',
      sortable: true,
    },
    {
      key: 'quantity',
      title: 'Tổng số',
      width: '100px',
      sortable: true,
      render: (val) => <span className={styles.quantity}>{val}</span>,
    },
    {
      key: 'available',
      title: 'Còn lại',
      width: '100px',
      sortable: true,
      render: (val, book) => (
        <span className={val > 0 ? styles.available : styles.unavailable}>
          {val}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '120px',
      sortable: true,
      render: (val) => {
        const statusConfig = {
          available: { label: 'Có sẵn', className: styles.statusAvailable },
          borrowed: { label: 'Đang mượn', className: styles.statusBorrowed },
          damaged: { label: 'Hỏng', className: styles.statusDamaged },
          lost: { label: 'Mất', className: styles.statusLost },
        };
        const config = statusConfig[val] || statusConfig.available;
        return (
          <span className={`${styles.statusBadge} ${config.className}`}>
            {config.label}
          </span>
        );
      },
    },
    {
      key: 'actions',
      title: 'Hành động',
      width: '120px',
      sortable: false,
      render: (_, book) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/admin/library/books/${book.id}`);
            }}
            title="Xem chi tiết"
          >
            <EyeIcon />
          </button>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(book);
            }}
            title="Chỉnh sửa"
          >
            <EditIcon />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.danger}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(book);
            }}
            title="Xóa"
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ], [navigate, handleOpenModal, handleDelete]);

  return (
    <AdminLayout>
      <div className={styles.page}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý sách</h1>
            <p className={styles.subtitle}>Quản lý toàn bộ sách trong thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="primary"
              icon={PlusIcon}
              onClick={() => handleOpenModal()}
            >
              Thêm sách
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng sách"
            value={stats.totalBooks}
            icon={BooksIcon}
            color="primary"
          />
          <StatsCard
            title="Tổng bản sao"
            value={stats.totalCopies}
            icon={BookIcon}
            color="info"
          />
          <StatsCard
            title="Có sẵn"
            value={stats.totalAvailable}
            icon={AvailableIcon}
            color="success"
          />
          <StatsCard
            title="Đang mượn"
            value={stats.borrowed}
            icon={BorrowedIcon}
            color="warning"
          />
        </div>

        {/* Filter Bar */}
        <div className={styles.filterBar}>
          <div className={styles.filterRow}>
            <div className={styles.searchWrapper}>
              <Input
                placeholder="Tìm kiếm theo ISBN, tên sách, tác giả..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={SearchIcon}
              />
            </div>
            <div className={styles.filterGroup}>
              <Select
                placeholder="Danh mục"
                options={[{ value: '', label: 'Tất cả danh mục' }, ...categories]}
                value={filters.category}
                onChange={(val) => handleFilterChange('category', val)}
              />
              <Select
                placeholder="Tác giả"
                options={[{ value: '', label: 'Tất cả tác giả' }, ...authors]}
                value={filters.author}
                onChange={(val) => handleFilterChange('author', val)}
              />
              <Select
                placeholder="Nhà xuất bản"
                options={[{ value: '', label: 'Tất cả NXB' }, ...publishers]}
                value={filters.publisher}
                onChange={(val) => handleFilterChange('publisher', val)}
              />
              <Select
                placeholder="Trạng thái"
                options={[
                  { value: '', label: 'Tất cả' },
                  { value: 'available', label: 'Có sẵn' },
                  { value: 'borrowed', label: 'Đang mượn' },
                ]}
                value={filters.status}
                onChange={(val) => handleFilterChange('status', val)}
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
            data={paginatedBooks}
            sortColumn={sortConfig.key}
            sortDirection={sortConfig.direction}
            onSort={handleSort}
            onRowClick={(book) => navigate(`/admin/library/books/${book.id}`)}
            loading={loading}
            emptyText="Không có sách nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            emptyIcon={BookIcon}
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
            totalItems={filteredBooks.length}
          />
        </div>

        {/* Book Form Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingBook ? 'Chỉnh sửa sách' : 'Thêm sách mới'}
          size="lg"
          centered
        >
          <BookForm
            book={editingBook}
            onSubmit={handleSaveBook}
            onCancel={handleCloseModal}
          />
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, book: null })}
          title="Xác nhận xóa"
          size="sm"
          centered
        >
          <div style={{ padding: 'var(--spacing-md) 0' }}>
            <p>Bạn có chắc chắn muốn xóa sách "{deleteModal.book?.title}"?</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              Hành động này không thể hoàn tác.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
            <Button
              variant="secondary"
              onClick={() => setDeleteModal({ isOpen: false, book: null })}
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

export default BookManagement;
