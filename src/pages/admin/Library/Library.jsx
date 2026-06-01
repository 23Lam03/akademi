import { useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Pie, Line, Bar, Doughnut } from 'react-chartjs-2';
import AdminLayout from '../../../components/layout/AdminLayout/AdminLayout';
import { LibraryDashboard } from '../../../components/library';
import { mockBooks } from '../../../data/mock/mockBooks';
import { mockCategories } from '../../../data/mock/mockCategories';
import { mockAuthors } from '../../../data/mock/mockAuthors';
import { mockPublishers } from '../../../data/mock/mockPublishers';
import { mockBorrowings } from '../../../data/mock/mockBorrowings';
import { mockReturns } from '../../../data/mock/mockReturns';
import { mockFines } from '../../../data/mock/mockFines';
import { mockDigitalLibrary } from '../../../data/mock/mockDigitalLibrary';
import styles from './Library.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
};

const MonitorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const DollarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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

const TrendingUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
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
  });
};

const chartColors = [
  'rgba(79, 70, 229, 0.8)',
  'rgba(16, 185, 129, 0.8)',
  'rgba(245, 158, 11, 0.8)',
  'rgba(239, 68, 68, 0.8)',
  'rgba(139, 92, 246, 0.8)',
  'rgba(14, 165, 233, 0.8)',
  'rgba(236, 72, 153, 0.8)',
  'rgba(34, 197, 94, 0.8)',
];

const Library = () => {
  const stats = useMemo(() => {
    const totalBooks = mockBooks.length;
    const totalEbooks = mockDigitalLibrary.length;
    const borrowedBooks = mockBorrowings.filter(b => b.status === 'borrowed').length;
    const overdueBooks = mockBorrowings.filter(b => b.status === 'overdue').length;
    const pendingFines = mockFines.filter(f => f.status === 'pending');
    const totalFines = pendingFines.reduce((sum, f) => sum + f.amount, 0);

    const newBooks = [...mockBooks]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const popularBooks = [...mockBooks]
      .sort((a, b) => b.borrowCount - a.borrowCount)
      .slice(0, 5);

    const lowStockBooks = mockBooks.filter(b => b.availableCopies < 3).slice(0, 5);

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
  }, []);

  const quickActions = [
    { id: 'add-book', label: 'Thêm sách', icon: <PlusIcon /> },
    { id: 'create-borrow', label: 'Tạo phiếu mượn', icon: <FileTextIcon /> },
    { id: 'create-return', label: 'Tạo phiếu trả', icon: <RotateIcon /> },
    { id: 'add-ebook', label: 'Thêm ebook', icon: <UploadIcon /> },
  ];

  const categoryChartData = useMemo(() => {
    const categoryCount = mockBooks.reduce((acc, book) => {
      const catName = mockCategories.find(c => c.id === book.categoryId)?.name || 'Khác';
      acc[catName] = (acc[catName] || 0) + 1;
      return acc;
    }, {});

    const labels = Object.keys(categoryCount);
    const data = Object.values(categoryCount);

    return {
      labels,
      datasets: [{
        data,
        backgroundColor: chartColors.slice(0, labels.length),
        borderWidth: 2,
      }],
    };
  }, []);

  const borrowByMonthData = useMemo(() => {
    const months = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'];
    const currentYear = new Date().getFullYear();
    
    const monthlyData = months.map((_, idx) => {
      return mockBorrowings.filter(b => {
        const date = new Date(b.borrowDate);
        return date.getMonth() === idx && date.getFullYear() === currentYear;
      }).length;
    });

    return {
      labels: months,
      datasets: [{
        label: 'Lượt mượn',
        data: monthlyData,
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4,
      }],
    };
  }, []);

  const popularBooksData = useMemo(() => {
    const topBooks = [...mockBooks]
      .sort((a, b) => b.borrowCount - a.borrowCount)
      .slice(0, 8);

    return {
      labels: topBooks.map(b => b.title.length > 25 ? b.title.substring(0, 25) + '...' : b.title),
      datasets: [{
        label: 'Số lượt mượn',
        data: topBooks.map(b => b.borrowCount),
        backgroundColor: chartColors,
        borderWidth: 2,
      }],
    };
  }, []);

  const bookStatusData = useMemo(() => {
    const available = mockBooks.filter(b => b.status === 'available').length;
    const borrowed = mockBooks.filter(b => b.borrowedCopies > 0).length;
    const damaged = mockBooks.filter(b => b.damagedCopies > 0).length;
    const lost = mockBooks.filter(b => b.lostCopies > 0).length;

    return {
      labels: ['Có sẵn', 'Đang mượn', 'Hỏng', 'Mất'],
      datasets: [{
        data: [available, borrowed, damaged, lost],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderWidth: 2,
      }],
    };
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý thư viện</h1>
            <span className={styles.breadcrumb}>
              Trang chủ / Quản trị / Thư viện
            </span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
              <BookIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Tổng sách</span>
              <span className={styles.kpiValue}>{stats.totalBooks}</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#F0FDF4', color: '#16A34A' }}>
              <MonitorIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Tổng ebook</span>
              <span className={styles.kpiValue}>{stats.totalEbooks}</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
              <ClockIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Sách đang mượn</span>
              <span className={styles.kpiValue}>{stats.borrowedBooks}</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
              <AlertIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Sách quá hạn</span>
              <span className={styles.kpiValue}>{stats.overdueBooks}</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
              <DollarIcon />
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Tổng tiền phạt</span>
              <span className={styles.kpiValue}>{formatCurrency(stats.totalFines)}</span>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Sách theo danh mục</h3>
            <div className={styles.chartWrapper}>
              <Pie data={categoryChartData} options={chartOptions} />
            </div>
          </div>

          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Lượt mượn theo tháng</h3>
            <div className={styles.chartWrapper}>
              <Line data={borrowByMonthData} options={chartOptions} />
            </div>
          </div>

          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Top sách được mượn</h3>
            <div className={styles.chartWrapperBar}>
              <Bar data={popularBooksData} options={{
                ...chartOptions,
                indexAxis: 'y',
              }} />
            </div>
          </div>

          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Tình trạng sách</h3>
            <div className={styles.chartWrapper}>
              <Doughnut data={bookStatusData} options={chartOptions} />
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
              <h4>Phạt nhiều nhất</h4>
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
    </AdminLayout>
  );
};

export default Library;
