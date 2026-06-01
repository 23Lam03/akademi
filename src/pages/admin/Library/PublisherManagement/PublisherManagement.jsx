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
import styles from './PublisherManagement.module.css';

// Icons
const BuildingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const GridIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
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

// Get unique publishers from books
const getPublishers = () => {
  const publisherMap = new Map();
  mockLibrary.forEach(book => {
    if (!publisherMap.has(book.publisher)) {
      publisherMap.set(book.publisher, {
        id: `pub_${book.publisher.toLowerCase().replace(/\s+/g, '_')}`,
        name: book.publisher,
        address: `Địa chỉ NXB ${book.publisher}`,
        email: `contact@${book.publisher.toLowerCase().replace(/\s+/g, '')}.com`,
        phone: `0${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}`,
        website: `https://www.${book.publisher.toLowerCase().replace(/\s+/g, '')}.com`,
        bookCount: 0,
      });
    }
    publisherMap.get(book.publisher).bookCount++;
  });
  return Array.from(publisherMap.values());
};

// Publisher form component
const PublisherForm = ({ publisher, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: publisher?.name || '',
    address: publisher?.address || '',
    email: publisher?.email || '',
    phone: publisher?.phone || '',
    website: publisher?.website || '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Tên NXB là bắt buộc';
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ ...formData, id: publisher?.id || `pub_${Date.now()}` });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Tên NXB *</label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          placeholder="VD: Nhà xuất bản Giáo dục"
          error={errors.name}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Địa chỉ</label>
        <Input
          value={formData.address}
          onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
          placeholder="VD: 25B Hàng Bài, Hoàn Kiếm, Hà Nội"
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Email</label>
        <Input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          placeholder="VD: contact@nxb.com"
          error={errors.email}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Điện thoại</label>
        <Input
          value={formData.phone}
          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
          placeholder="VD: 024-123-4567"
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 500 }}>Website</label>
        <Input
          value={formData.website}
          onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
          placeholder="VD: https://www.nxb.com.vn"
        />
      </div>
      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
        <Button variant="secondary" type="button" onClick={onCancel}>Hủy</Button>
        <Button variant="primary" type="submit">{publisher ? 'Cập nhật' : 'Thêm mới'}</Button>
      </div>
    </form>
  );
};

const PublisherManagement = () => {
  const { toast } = useToast();

  // State
  const [publishers, setPublishers] = useState(getPublishers());
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPublisher, setEditingPublisher] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, publisher: null });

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
    const totalPublishers = publishers.length;
    const totalBooks = mockLibrary.length;
    const publishersWithBooks = publishers.filter(p => p.bookCount > 0).length;
    return { totalPublishers, totalBooks, publishersWithBooks };
  }, [publishers]);

  // Filter and sort publishers
  const filteredPublishers = useMemo(() => {
    let result = [...publishers];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(search)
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
  }, [publishers, debouncedSearch, sortConfig]);

  // Pagination
  const paginatedPublishers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPublishers.slice(start, start + pageSize);
  }, [filteredPublishers, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredPublishers.length / pageSize);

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
  const handleOpenModal = useCallback((publisher = null) => {
    setEditingPublisher(publisher);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingPublisher(null);
  }, []);

  const handleSavePublisher = useCallback((publisherData) => {
    if (editingPublisher) {
      setPublishers(prev => prev.map(p =>
        p.id === editingPublisher.id ? { ...p, ...publisherData } : p
      ));
      toast('Cập nhật NXB thành công', { variant: 'success' });
    } else {
      setPublishers(prev => [...prev, publisherData]);
      toast('Thêm NXB mới thành công', { variant: 'success' });
    }
    handleCloseModal();
  }, [editingPublisher, toast, handleCloseModal]);

  // Handle delete
  const handleDelete = useCallback((publisher) => {
    setDeleteModal({ isOpen: true, publisher });
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteModal.publisher) {
      setPublishers(prev => prev.filter(p => p.id !== deleteModal.publisher.id));
      toast(`Đã xóa NXB "${deleteModal.publisher.name}"`, { variant: 'success' });
    }
    setDeleteModal({ isOpen: false, publisher: null });
  }, [deleteModal.publisher, toast]);

  // Table columns
  const columns = useMemo(() => [
    {
      key: 'logo',
      title: '',
      width: '50px',
      sortable: false,
      render: (_, publisher) => (
        <div className={styles.publisherLogo}>
          {publisher.name.charAt(0)}
        </div>
      ),
    },
    {
      key: 'name',
      title: 'Tên NXB',
      sortable: true,
    },
    {
      key: 'phone',
      title: 'Điện thoại',
      width: '140px',
    },
    {
      key: 'email',
      title: 'Email',
      width: '200px',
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
      render: (_, publisher) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(publisher);
            }}
            title="Chỉnh sửa"
          >
            <EditIcon />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.danger}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(publisher);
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
            <h1 className={styles.title}>Quản lý nhà xuất bản</h1>
            <p className={styles.subtitle}>Quản lý toàn bộ nhà xuất bản trong thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="primary"
              icon={PlusIcon}
              onClick={() => handleOpenModal()}
            >
              Thêm NXB
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng NXB"
            value={stats.totalPublishers}
            icon={BuildingIcon}
            color="primary"
          />
          <StatsCard
            title="Tổng sách"
            value={stats.totalBooks}
            icon={BookIcon}
            color="info"
          />
          <StatsCard
            title="NXB có sách"
            value={stats.publishersWithBooks}
            icon={GridIcon}
            color="success"
          />
        </div>

        {/* Filter Bar */}
        <div className={styles.filterBar}>
          <div className={styles.filterRow}>
            <div className={styles.searchWrapper}>
              <Input
                placeholder="Tìm kiếm theo tên NXB..."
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
            data={paginatedPublishers}
            sortColumn={sortConfig.key}
            sortDirection={sortConfig.direction}
            onSort={handleSort}
            loading={false}
            emptyText="Không có NXB nào"
            emptyDescription="Thử thay đổi bộ lọc hoặc tìm kiếm"
            emptyIcon={BuildingIcon}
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
            totalItems={filteredPublishers.length}
          />
        </div>

        {/* Publisher Form Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingPublisher ? 'Chỉnh sửa NXB' : 'Thêm NXB mới'}
          size="md"
          centered
        >
          <PublisherForm
            publisher={editingPublisher}
            onSubmit={handleSavePublisher}
            onCancel={handleCloseModal}
          />
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, publisher: null })}
          title="Xác nhận xóa"
          size="sm"
          centered
        >
          <div style={{ padding: 'var(--spacing-md) 0' }}>
            <p>Bạn có chắc chắn muốn xóa NXB "{deleteModal.publisher?.name}"?</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              Hành động này không thể hoàn tác.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
            <Button
              variant="secondary"
              onClick={() => setDeleteModal({ isOpen: false, publisher: null })}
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

export default PublisherManagement;
