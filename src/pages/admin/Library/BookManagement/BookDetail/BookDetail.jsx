import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import Modal from '../../../../components/common/Modal/Modal';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import styles from './BookDetail.module.css';

// Icons
const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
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

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const StarIcon = ({ filled }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2"
    className={filled ? styles.star : styles.starEmpty}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const BookOpenIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const LayersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const HistoryIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const SearchIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// Mock borrow history data
const mockBorrowHistory = [
  { id: 'BR001', studentName: 'Nguyễn Văn A', studentCode: 'HS001', borrowDate: '2024-01-15', dueDate: '2024-01-29', returnDate: '2024-01-28', status: 'returned' },
  { id: 'BR002', studentName: 'Trần Thị B', studentCode: 'HS002', borrowDate: '2024-01-20', dueDate: '2024-02-03', returnDate: null, status: 'borrowed' },
  { id: 'BR003', studentName: 'Lê Văn C', studentCode: 'HS003', borrowDate: '2024-01-10', dueDate: '2024-01-24', returnDate: '2024-01-30', status: 'overdue' },
  { id: 'BR004', studentName: 'Phạm Thị D', studentCode: 'HS004', borrowDate: '2024-02-01', dueDate: '2024-02-15', returnDate: '2024-02-14', status: 'returned' },
  { id: 'BR005', studentName: 'Hoàng Văn E', studentCode: 'HS005', borrowDate: '2024-02-05', dueDate: '2024-02-19', returnDate: null, status: 'borrowed' },
];

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, book: null });

  useEffect(() => {
    // Simulate loading
    setLoading(true);
    setTimeout(() => {
      const foundBook = mockLibrary.find(b => b.id === id);
      setBook(foundBook);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleEdit = () => {
    navigate(`/admin/library/books/${id}/edit`);
  };

  const handleDelete = () => {
    setDeleteModal({ isOpen: true, book });
  };

  const confirmDelete = () => {
    toast(`Đã xóa sách "${book.title}"`, { variant: 'success' });
    navigate('/admin/library/books');
  };

  // Calculate inventory stats
  const inventory = useMemo(() => {
    if (!book) return { total: 0, available: 0, borrowed: 0, damaged: 0, lost: 0 };
    const total = book.quantity;
    const available = book.available;
    const borrowed = total - available;
    // Mock damaged and lost
    const damaged = Math.floor(Math.random() * 2);
    const lost = Math.floor(Math.random() * 1);
    return { total, available, borrowed, damaged, lost };
  }, [book]);

  // Borrow history columns
  const historyColumns = useMemo(() => [
    {
      key: 'studentCode',
      title: 'Mã HS',
      width: '80px',
    },
    {
      key: 'studentName',
      title: 'Họ tên',
    },
    {
      key: 'borrowDate',
      title: 'Ngày mượn',
      width: '100px',
    },
    {
      key: 'dueDate',
      title: 'Ngày hết hạn',
      width: '100px',
    },
    {
      key: 'returnDate',
      title: 'Ngày trả',
      width: '100px',
      render: (val) => val || '-',
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '100px',
      render: (val) => {
        const statusConfig = {
          returned: { label: 'Đã trả', className: styles.statusReturned },
          borrowed: { label: 'Đang mượn', className: styles.statusBorrowed },
          overdue: { label: 'Quá hạn', className: styles.statusOverdue },
        };
        const config = statusConfig[val] || statusConfig.borrowed;
        return <span className={`${styles.statusBadge} ${config.className}`}>{config.label}</span>;
      },
    },
  ], []);

  if (loading) {
    return (
      <AdminLayout>
        <div className={styles.page}>
          <div className={styles.loading}>
            <div className="spinner" />
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!book) {
    return (
      <AdminLayout>
        <div className={styles.page}>
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>
              <SearchIcon />
            </div>
            <h2 className={styles.notFoundTitle}>Không tìm thấy sách</h2>
            <p className={styles.notFoundText}>
              Sách bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
            </p>
            <Button
              variant="primary"
              icon={ArrowLeftIcon}
              onClick={() => navigate('/admin/library/books')}
            >
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.page}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <Button
              variant="ghost"
              icon={ArrowLeftIcon}
              onClick={() => navigate('/admin/library/books')}
            >
              Quay lại
            </Button>
            <h1 className={styles.title}>{book.title}</h1>
            <p className={styles.subtitle}>{book.bookCode} - {book.author}</p>
          </div>
          <div className={styles.headerRight}>
            <Button
              variant="secondary"
              icon={EditIcon}
              onClick={handleEdit}
            >
              Chỉnh sửa
            </Button>
            <Button
              variant="danger"
              icon={TrashIcon}
              onClick={handleDelete}
            >
              Xóa
            </Button>
          </div>
        </div>

        {/* Book Detail Layout */}
        <div className={styles.bookDetailLayout}>
          {/* Book Cover & Quick Info */}
          <div className={styles.bookCover}>
            <div className={styles.coverImage}>
              {book.coverImage ? (
                <img src={book.coverImage} alt={book.title} />
              ) : (
                <div className={styles.coverPlaceholder}>
                  <BookIcon />
                  <span>No Cover</span>
                </div>
              )}
            </div>
            <span className={styles.bookCode}>{book.bookCode}</span>
            <div className={styles.rating}>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon key={star} filled={star <= 4} />
                ))}
              </div>
              <span className={styles.ratingText}>4.0 (128 đánh giá)</span>
            </div>
          </div>

          {/* Book Info */}
          <div className={styles.bookInfo}>
            {/* Basic Info */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                <BookOpenIcon />
                Thông tin sách
              </h3>
              <p className={styles.description}>
                {book.title} là một cuốn sách thuộc danh mục {book.category}, 
                được viết bởi {book.author}. Cuốn sách được xuất bản bởi {book.publisher} 
                vào năm {book.publishYear}.
              </p>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Danh mục</span>
                  <span className={styles.infoValue}>{book.category}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Tác giả</span>
                  <span className={styles.infoValue}>{book.author}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Nhà xuất bản</span>
                  <span className={styles.infoValue}>{book.publisher}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Năm xuất bản</span>
                  <span className={styles.infoValue}>{book.publishYear}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>ISBN</span>
                  <span className={styles.infoValue}>{book.bookCode}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Ngôn ngữ</span>
                  <span className={styles.infoValue}>Tiếng Việt</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Số trang</span>
                  <span className={styles.infoValue}>256</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Giá bìa</span>
                  <span className={styles.infoValue}>75.000đ</span>
                </div>
              </div>
            </div>

            {/* Inventory */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                <LayersIcon />
                Tồn kho
              </h3>
              <div className={styles.inventoryGrid}>
                <div className={`${styles.inventoryCard} ${styles.total}`}>
                  <span className={styles.inventoryValue}>{inventory.total}</span>
                  <span className={styles.inventoryLabel}>Tổng số</span>
                </div>
                <div className={`${styles.inventoryCard} ${styles.available}`}>
                  <span className={styles.inventoryValue}>{inventory.available}</span>
                  <span className={styles.inventoryLabel}>Có sẵn</span>
                </div>
                <div className={`${styles.inventoryCard} ${styles.borrowed}`}>
                  <span className={styles.inventoryValue}>{inventory.borrowed}</span>
                  <span className={styles.inventoryLabel}>Đang mượn</span>
                </div>
                <div className={`${styles.inventoryCard} ${styles.damaged}`}>
                  <span className={styles.inventoryValue}>{inventory.damaged}</span>
                  <span className={styles.inventoryLabel}>Hỏng</span>
                </div>
                <div className={`${styles.inventoryCard} ${styles.lost}`}>
                  <span className={styles.inventoryValue}>{inventory.lost}</span>
                  <span className={styles.inventoryLabel}>Mất</span>
                </div>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${(inventory.available / inventory.total) * 100}%`,
                    backgroundColor: 'var(--color-success)'
                  }}
                />
              </div>
            </div>

            {/* Borrow History */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                <HistoryIcon />
                Lịch sử mượn gần đây
              </h3>
              <Table
                columns={historyColumns}
                data={mockBorrowHistory}
                emptyText="Chưa có lịch sử mượn"
              />
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, book: null })}
          title="Xác nhận xóa"
          size="sm"
          centered
        >
          <div style={{ padding: 'var(--spacing-md) 0' }}>
            <p>Bạn có chắc chắn muốn xóa sách "{book?.title}"?</p>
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

export default BookDetail;
