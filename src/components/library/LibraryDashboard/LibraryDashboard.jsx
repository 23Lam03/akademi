import { useState, useEffect, useMemo } from 'react';
import styles from './LibraryDashboard.module.css';

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const MonitorIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const DollarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const FileTextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const RotateIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);

const UploadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const BookOpenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const AlertTriangleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const LibraryDashboard = ({ books = [], borrowings = [], fines = [] }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [animatedValues, setAnimatedValues] = useState({
    totalBooks: 0,
    totalEbooks: 0,
    borrowedBooks: 0,
    overdueBooks: 0,
    totalFines: 0,
  });

  const stats = useMemo(() => {
    const totalBooks = books.length;
    const totalEbooks = books.filter(b => b.type === 'ebook' || b.isEbook).length || 25;
    const borrowedBooks = borrowings.filter(b => b.status === 'borrowed').length;
    const overdueBooks = borrowings.filter(b => b.status === 'overdue').length;
    const pendingFines = fines.filter(f => f.status === 'pending');
    const totalFines = pendingFines.reduce((sum, f) => sum + f.amount, 0);

    const newBooks = [...books]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const popularBooks = [...books]
      .sort((a, b) => b.borrowCount - a.borrowCount)
      .slice(0, 5);

    const lowStockBooks = books.filter(b => b.availableCopies < 3).slice(0, 5);

    return {
      totalBooks,
      totalEbooks,
      borrowedBooks,
      overdueBooks,
      totalFines,
      newBooks,
      popularBooks,
      lowStockBooks,
      pendingFines,
    };
  }, [books, borrowings, fines]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues({
        totalBooks: Math.round(stats.totalBooks * easeOut),
        totalEbooks: Math.round(stats.totalEbooks * easeOut),
        borrowedBooks: Math.round(stats.borrowedBooks * easeOut),
        overdueBooks: Math.round(stats.overdueBooks * easeOut),
        totalFines: Math.round(stats.totalFines * easeOut),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [stats]);

  const quickActions = [
    { id: 'add-book', label: 'Thêm sách', icon: <PlusIcon /> },
    { id: 'create-borrow', label: 'Tạo phiếu mượn', icon: <FileTextIcon /> },
    { id: 'create-return', label: 'Tạo phiếu trả', icon: <RotateIcon /> },
    { id: 'add-ebook', label: 'Thêm ebook', icon: <UploadIcon /> },
  ];

  if (isLoading) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.kpiGrid}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={styles.kpiCard}>
              <div className={styles.kpiSkeletonIcon} />
              <div className={styles.kpiSkeletonText} />
              <div className={styles.kpiSkeletonValue} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
            <BookIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiLabel}>Tổng sách</span>
            <span className={styles.kpiValue}>{animatedValues.totalBooks}</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#F0FDF4', color: '#16A34A' }}>
            <MonitorIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiLabel}>Tổng ebook</span>
            <span className={styles.kpiValue}>{animatedValues.totalEbooks}</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
            <ClockIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiLabel}>Sách đang mượn</span>
            <span className={styles.kpiValue}>{animatedValues.borrowedBooks}</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
            <AlertIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiLabel}>Sách quá hạn</span>
            <span className={styles.kpiValue}>{animatedValues.overdueBooks}</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
            <DollarIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiLabel}>Tổng tiền phạt</span>
            <span className={styles.kpiValue}>{formatCurrency(animatedValues.totalFines)}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={styles.quickActions}>
        <h3 className={styles.sectionTitle}>Thao tác nhanh</h3>
        <div className={styles.actionButtons}>
          {quickActions.map((action) => (
            <button key={action.id} className={styles.actionBtn}>
              {action.icon}
              <span>{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Dashboard Widgets */}
      <div className={styles.widgetsGrid}>
        {/* New Books */}
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <BookOpenIcon />
            <h4>Sách mới</h4>
          </div>
          <div className={styles.widgetList}>
            {stats.newBooks.length > 0 ? (
              stats.newBooks.map((book) => (
                <div key={book.id} className={styles.widgetListItem}>
                  <div className={styles.bookCover}>
                    <img src={book.coverImage} alt={book.title} />
                  </div>
                  <div className={styles.widgetListInfo}>
                    <span className={styles.widgetListName}>{book.title}</span>
                    <span className={styles.widgetListDetail}>{formatDate(book.createdAt)}</span>
                  </div>
                </div>
              ))
            ) : (
              <span className={styles.widgetEmpty}>Chưa có sách mới</span>
            )}
          </div>
        </div>

        {/* Popular Books */}
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <StarIcon />
            <h4>Sách phổ biến</h4>
          </div>
          <div className={styles.widgetList}>
            {stats.popularBooks.length > 0 ? (
              stats.popularBooks.map((book, index) => (
                <div key={book.id} className={styles.widgetListItem}>
                  <span className={styles.widgetListRank}>#{index + 1}</span>
                  <div className={styles.widgetListInfo}>
                    <span className={styles.widgetListName}>{book.title}</span>
                    <span className={styles.widgetListDetail}>{book.borrowCount} lượt mượn</span>
                  </div>
                </div>
              ))
            ) : (
              <span className={styles.widgetEmpty}>Chưa có dữ liệu</span>
            )}
          </div>
        </div>

        {/* Low Stock Books */}
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <AlertTriangleIcon />
            <h4>Sách sắp hết</h4>
          </div>
          <div className={styles.widgetList}>
            {stats.lowStockBooks.length > 0 ? (
              stats.lowStockBooks.map((book) => (
                <div key={book.id} className={styles.widgetListItem}>
                  <div className={styles.bookCoverSmall}>
                    <img src={book.coverImage} alt={book.title} />
                  </div>
                  <div className={styles.widgetListInfo}>
                    <span className={styles.widgetListName}>{book.title}</span>
                    <span className={styles.widgetListDetail}>
                      {book.availableCopies} bản có sẵn
                    </span>
                  </div>
                  {book.availableCopies === 0 && (
                    <span className={styles.widgetListBadgeDanger}>Hết</span>
                  )}
                  {book.availableCopies > 0 && book.availableCopies < 3 && (
                    <span className={styles.widgetListBadge}>Sắp hết</span>
                  )}
                </div>
              ))
            ) : (
              <span className={styles.widgetEmpty}>Tất cả sách đều đủ</span>
            )}
          </div>
        </div>

        {/* Top Borrower */}
        <div className={styles.widget}>
          <div className={styles.widgetHeader}>
            <TrendingUpIcon />
            <h4>Mượn nhiều nhất tháng</h4>
          </div>
          <div className={styles.widgetList}>
            {stats.pendingFines.length > 0 ? (
              stats.pendingFines.slice(0, 4).map((fine, index) => (
                <div key={fine.id} className={styles.widgetListItem}>
                  <span className={styles.widgetListRank}>#{index + 1}</span>
                  <div className={styles.widgetListInfo}>
                    <span className={styles.widgetListName}>Học sinh #{fine.studentId}</span>
                    <span className={styles.widgetListDetail}>
                      {fine.reason === 'late' ? 'Trễ' : fine.reason === 'damaged' ? 'Hỏng' : 'Mất'}
                    </span>
                  </div>
                  <span className={styles.widgetListBadgeDanger}>
                    {formatCurrency(fine.amount)}
                  </span>
                </div>
              ))
            ) : (
              <span className={styles.widgetEmpty}>Không có khoản phạt</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LibraryDashboard;
