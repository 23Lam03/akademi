import { useState, useMemo } from 'react';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Button } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import { mockBorrowings } from '../../../../data/mock/mockBorrowings';
import { mockReturns } from '../../../../data/mock/mockReturns';
import { mockFines } from '../../../../data/mock/mockFines';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import styles from './Reports.module.css';

const FileTextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const PrinterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const tabs = [
  { id: 'borrowings', label: 'Lượt mượn' },
  { id: 'returns', label: 'Lượt trả' },
  { id: 'popular', label: 'Sách phổ biến' },
  { id: 'fines', label: 'Tiền phạt' },
];

const dateRanges = [
  { id: 'today', label: 'Hôm nay' },
  { id: 'week', label: 'Tuần' },
  { id: 'month', label: 'Tháng' },
  { id: 'quarter', label: 'Quý' },
  { id: 'year', label: 'Năm' },
  { id: 'custom', label: 'Tùy chỉnh' },
];

const Reports = () => {
  const [activeTab, setActiveTab] = useState('borrowings');
  const [dateRange, setDateRange] = useState('month');
  const [customDateRange, setCustomDateRange] = useState({ from: '', to: '' });

  const today = new Date();
  const getDateFilter = () => {
    const now = new Date();
    switch (dateRange) {
      case 'today':
        return { from: new Date(now.setHours(0, 0, 0, 0)), to: new Date() };
      case 'week':
        return { from: new Date(now.setDate(now.getDate() - 7)), to: new Date() };
      case 'month':
        return { from: new Date(now.setMonth(now.getMonth() - 1)), to: new Date() };
      case 'quarter':
        return { from: new Date(now.setMonth(now.getMonth() - 3)), to: new Date() };
      case 'year':
        return { from: new Date(now.setFullYear(now.getFullYear() - 1)), to: new Date() };
      case 'custom':
        return { from: customDateRange.from ? new Date(customDateRange.from) : null, to: customDateRange.to ? new Date(customDateRange.to) : new Date() };
      default:
        return { from: null, to: null };
    }
  };

  const borrowingStats = useMemo(() => {
    const { from, to } = getDateFilter();
    const filtered = mockBorrowings.filter(b => {
      const date = new Date(b.borrowDate);
      return (!from || date >= from) && (!to || date <= to);
    });
    return {
      total: filtered.length,
      returned: filtered.filter(b => b.status === 'returned').length,
      borrowed: filtered.filter(b => b.status === 'borrowed').length,
      overdue: filtered.filter(b => b.status === 'overdue').length,
    };
  }, [dateRange, customDateRange]);

  const returnStats = useMemo(() => {
    const { from, to } = getDateFilter();
    const filtered = mockReturns.filter(r => {
      const date = new Date(r.returnDate);
      return (!from || date >= from) && (!to || date <= to);
    });
    return {
      total: filtered.length,
      onTime: filtered.filter(r => !r.isLate).length,
      late: filtered.filter(r => r.isLate).length,
      fineCollected: filtered.reduce((sum, r) => sum + r.fineAmount, 0),
    };
  }, [dateRange, customDateRange]);

  const popularBooks = useMemo(() => {
    const bookCounts = {};
    mockBorrowings.forEach(b => {
      if (!bookCounts[b.bookId]) {
        bookCounts[b.bookId] = { bookId: b.bookId, title: b.bookTitle, bookCode: b.bookCode, author: b.author, count: 0 };
      }
      bookCounts[b.bookId].count++;
    });
    return Object.values(bookCounts).sort((a, b) => b.count - a.count).slice(0, 10);
  }, []);

  const fineStats = useMemo(() => {
    const { from, to } = getDateFilter();
    const filtered = mockFines.filter(f => {
      const date = new Date(f.createdAt);
      return (!from || date >= from) && (!to || date <= to);
    });
    return {
      total: filtered.length,
      totalAmount: filtered.reduce((sum, f) => sum + f.amount, 0),
      paid: filtered.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0),
      unpaid: filtered.filter(f => f.status === 'unpaid').reduce((sum, f) => sum + f.amount, 0),
    };
  }, [dateRange, customDateRange]);

  const topBorrowers = useMemo(() => {
    const borrowerCounts = {};
    mockBorrowings.forEach(b => {
      if (!borrowerCounts[b.studentId]) {
        borrowerCounts[b.studentId] = { studentId: b.studentId, studentName: b.studentName, studentCode: b.studentCode, className: b.className, count: 0 };
      }
      borrowerCounts[b.studentId].count++;
    });
    return Object.values(borrowerCounts).sort((a, b) => b.count - a.count).slice(0, 10);
  }, []);

  const debtors = useMemo(() => {
    const unpaidFines = mockFines.filter(f => f.status === 'unpaid');
    const debtorMap = {};
    unpaidFines.forEach(f => {
      if (!debtorMap[f.studentId]) {
        debtorMap[f.studentId] = { studentId: f.studentId, studentName: f.studentName, studentCode: f.studentCode, className: f.className, totalDebt: 0, fineCount: 0 };
      }
      debtorMap[f.studentId].totalDebt += f.amount;
      debtorMap[f.studentId].fineCount++;
    });
    return Object.values(debtorMap).sort((a, b) => b.totalDebt - a.totalDebt);
  }, []);

  const borrowingColumns = [
    { key: 'borrowCode', title: 'Mã phiếu', width: '110px' },
    { key: 'studentName', title: 'Học sinh' },
    { key: 'bookTitle', title: 'Sách' },
    { key: 'borrowDate', title: 'Ngày mượn', width: '110px' },
    { key: 'status', title: 'Trạng thái', width: '120px', render: (val) => {
      const config = { borrowed: 'Đang mượn', returned: 'Đã trả', overdue: 'Quá hạn' };
      return <span>{config[val] || val}</span>;
    }},
  ];

  const returnColumns = [
    { key: 'returnCode', title: 'Mã phiếu', width: '110px' },
    { key: 'studentName', title: 'Học sinh' },
    { key: 'bookTitle', title: 'Sách' },
    { key: 'returnDate', title: 'Ngày trả', width: '110px' },
    { key: 'isLate', title: 'Trễ hạn', width: '100px', render: (val) => val ? <span className={styles.lateTag}>Trễ</span> : <span className={styles.onTimeTag}>Đúng</span> },
  ];

  const popularColumns = [
    { key: 'bookCode', title: 'Mã sách', width: '100px' },
    { key: 'title', title: 'Tên sách' },
    { key: 'author', title: 'Tác giả', width: '150px' },
    { key: 'count', title: 'Lượt mượn', width: '100px', sortable: true },
  ];

  const fineColumns = [
    { key: 'fineCode', title: 'Mã phạt', width: '100px' },
    { key: 'studentName', title: 'Học sinh' },
    { key: 'reason', title: 'Lý do', width: '120px', render: (val) => {
      const labels = { late: 'Trả trễ', damaged: 'Làm hỏng', lost: 'Làm mất' };
      return <span>{labels[val] || val}</span>;
    }},
    { key: 'amount', title: 'Số tiền', width: '130px', sortable: true, render: (val) => <span className={styles.amount}>{val.toLocaleString()}đ</span> },
    { key: 'status', title: 'Trạng thái', width: '140px', render: (val) => {
      const config = { unpaid: 'Chưa TT', paid: 'Đã TT', waived: 'Đã miễn' };
      return <span>{config[val] || val}</span>;
    }},
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'borrowings':
        return (
          <div className={styles.tabContent}>
            <div className={styles.statsRow}>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{borrowingStats.total}</span>
                <span className={styles.statLabel}>Tổng lượt mượn</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{borrowingStats.borrowed}</span>
                <span className={styles.statLabel}>Đang mượn</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{borrowingStats.returned}</span>
                <span className={styles.statLabel}>Đã trả</span>
              </div>
              <div className={`${styles.statBox} ${styles.statDanger}`}>
                <span className={styles.statValue}>{borrowingStats.overdue}</span>
                <span className={styles.statLabel}>Quá hạn</span>
              </div>
            </div>
            <Table columns={borrowingColumns} data={mockBorrowings.slice(0, 10)} />
          </div>
        );
      case 'returns':
        return (
          <div className={styles.tabContent}>
            <div className={styles.statsRow}>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{returnStats.total}</span>
                <span className={styles.statLabel}>Tổng lượt trả</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{returnStats.onTime}</span>
                <span className={styles.statLabel}>Đúng hạn</span>
              </div>
              <div className={`${styles.statBox} ${styles.statWarning}`}>
                <span className={styles.statValue}>{returnStats.late}</span>
                <span className={styles.statLabel}>Trễ hạn</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{returnStats.fineCollected.toLocaleString()}đ</span>
                <span className={styles.statLabel}>Tiền phạt thu</span>
              </div>
            </div>
            <Table columns={returnColumns} data={mockReturns.slice(0, 10)} />
          </div>
        );
      case 'popular':
        return (
          <div className={styles.tabContent}>
            <Table columns={popularColumns} data={popularBooks} />
          </div>
        );
      case 'fines':
        return (
          <div className={styles.tabContent}>
            <div className={styles.statsRow}>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{fineStats.total}</span>
                <span className={styles.statLabel}>Tổng khoản phạt</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{fineStats.totalAmount.toLocaleString()}đ</span>
                <span className={styles.statLabel}>Tổng tiền</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statValue}>{fineStats.paid.toLocaleString()}đ</span>
                <span className={styles.statLabel}>Đã thu</span>
              </div>
              <div className={`${styles.statBox} ${styles.statDanger}`}>
                <span className={styles.statValue}>{fineStats.unpaid.toLocaleString()}đ</span>
                <span className={styles.statLabel}>Chưa thu</span>
              </div>
            </div>
            <Table columns={fineColumns} data={mockFines.slice(0, 10)} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Báo cáo thư viện</h1>
            <p className={styles.subtitle}>Thống kê và báo cáo hoạt động thư viện</p>
          </div>
          <div className={styles.headerRight}>
            <Button variant="secondary" icon={DownloadIcon}>Excel</Button>
            <Button variant="secondary" icon={DownloadIcon}>CSV</Button>
            <Button variant="secondary" icon={DownloadIcon}>PDF</Button>
            <Button variant="primary" icon={PrinterIcon}>In báo cáo</Button>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.tabs}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className={styles.dateSelectors}>
            {dateRanges.map(range => (
              <button
                key={range.id}
                className={`${styles.dateBtn} ${dateRange === range.id ? styles.dateBtnActive : ''}`}
                onClick={() => setDateRange(range.id)}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.content}>
          {renderContent()}
        </div>

        <div className={styles.additionalStats}>
          <div className={styles.statSection}>
            <h3 className={styles.sectionTitle}>
              <FileTextIcon />
              Top 10 sách được mượn nhiều nhất
            </h3>
            <Table
              columns={[
                { key: 'rank', title: '#', width: '50px', render: (_, __, idx) => idx + 1 },
                { key: 'bookCode', title: 'Mã', width: '80px' },
                { key: 'title', title: 'Tên sách' },
                { key: 'count', title: 'Lượt mượn', width: '100px', sortable: true },
              ]}
              data={popularBooks}
            />
          </div>

          <div className={styles.statSection}>
            <h3 className={styles.sectionTitle}>
              <FileTextIcon />
              Danh sách học sinh nợ phạt
            </h3>
            {debtors.length > 0 ? (
              <Table
                columns={[
                  { key: 'studentCode', title: 'Mã HS', width: '90px' },
                  { key: 'studentName', title: 'Họ tên' },
                  { key: 'className', title: 'Lớp', width: '80px' },
                  { key: 'fineCount', title: 'Số lần phạt', width: '100px' },
                  { key: 'totalDebt', title: 'Tổng nợ', width: '130px', render: (val) => <span className={styles.amount}>{val.toLocaleString()}đ</span> },
                ]}
                data={debtors}
              />
            ) : (
              <div className={styles.emptyState}>Không có học sinh nợ phạt</div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Reports;
