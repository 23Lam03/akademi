import { useState } from 'react';
import StudentLayout from '../../../../components/layout/StudentLayout/StudentLayout';
import Card from '../../../../components/ui/Card';
import Badge from '../../../../components/ui/Badge';
import Pagination from '../../../../components/common/Pagination/Pagination';
import { mockBorrowings } from '../../../../data/mock/mockBorrowings';
import { mockStudents } from '../../../../data/mock/mockStudents';
import styles from './BorrowHistory.module.css';

// Demo student ID (first student)
const DEMO_STUDENT_ID = mockStudents[0]?.id || 'hs001';

const BorrowHistory = () => {
  // Get all borrowings (including returned) for demo student
  const allHistory = mockBorrowings.filter(
    (b) => b.studentId === DEMO_STUDENT_ID
  );
  
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Filter history
  const filteredHistory = allHistory.filter((b) => {
    if (filter === 'all') return true;
    if (filter === 'returned') return b.status === 'returned';
    if (filter === 'overdue') return b.status === 'overdue';
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredHistory.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedHistory = filteredHistory.slice(startIndex, endIndex);

  // Stats
  const totalBorrowed = allHistory.length;
  const totalReturned = allHistory.filter((b) => b.status === 'returned').length;
  const totalOverdue = allHistory.filter((b) => b.status === 'overdue').length;
  const totalFinesPaid = allHistory
    .filter((b) => b.status === 'returned')
    .reduce((sum, b) => sum + (b.fineAmount || 0), 0);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'returned':
        return <Badge variant="success" size="sm">Đã trả</Badge>;
      case 'overdue':
        return <Badge variant="danger" size="sm">Quá hạn</Badge>;
      case 'borrowed':
        return <Badge variant="primary" size="sm">Đang mượn</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const getConditionBadge = (condition) => {
    switch (condition) {
      case 'good':
        return <Badge variant="success" size="sm">Tốt</Badge>;
      case 'damaged':
        return <Badge variant="warning" size="sm">Hư hỏng nhẹ</Badge>;
      case 'lost':
        return <Badge variant="danger" size="sm">Mất</Badge>;
      default:
        return <Badge variant="default" size="sm">{condition || '-'}</Badge>;
    }
  };

  const filterTabs = [
    { id: 'all', label: 'Tất cả', count: totalBorrowed },
    { id: 'returned', label: 'Đã trả', count: totalReturned },
    { id: 'overdue', label: 'Quá hạn', count: totalOverdue },
  ];

  return (
    <StudentLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Lịch sử mượn trả</h1>
          <p className={styles.subtitle}>
            Xem lại lịch sử mượn và trả sách của bạn
          </p>
        </div>

        {/* Summary Stats */}
        <div className={styles.summaryStats}>
          <div className={styles.summaryItem}>
            <div className={styles.summaryIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className={styles.summaryContent}>
              <span className={styles.summaryValue}>{totalBorrowed}</span>
              <span className={styles.summaryLabel}>Tổng sách đã mượn</span>
            </div>
          </div>
          <div className={styles.summaryDivider} />
          <div className={styles.summaryItem}>
            <div className={styles.summaryIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div className={styles.summaryContent}>
              <span className={styles.summaryValue}>{totalReturned}</span>
              <span className={styles.summaryLabel}>Sách đã trả</span>
            </div>
          </div>
          <div className={styles.summaryDivider} />
          <div className={styles.summaryItem}>
            <div className={styles.summaryIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className={styles.summaryContent}>
              <span className={styles.summaryValue}>{totalFinesPaid.toLocaleString()}đ</span>
              <span className={styles.summaryLabel}>Tiền phạt đã nộp</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className={styles.filterTabs}>
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.filterTab} ${filter === tab.id ? styles.active : ''}`}
              onClick={() => {
                setFilter(tab.id);
                setCurrentPage(1);
              }}
            >
              {tab.label}
              <span className={styles.filterCount}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Table */}
        <Card className={styles.tableCard}>
          <Card.Body>
            {filteredHistory.length === 0 ? (
              <div className={styles.emptyState}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <h3>Không có lịch sử</h3>
                <p>Chưa có sách nào được mượn trong danh mục này</p>
              </div>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Sách</th>
                      <th>Ngày mượn</th>
                      <th>Ngày trả</th>
                      <th>Tình trạng sách</th>
                      <th>Tiền phạt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedHistory.map((borrowing) => (
                      <tr key={borrowing.id}>
                        <td>
                          <div className={styles.bookCell}>
                            <span className={styles.bookTitle}>{borrowing.bookTitle}</span>
                            <span className={styles.borrowId}>
                              Mã: {borrowing.id} | {getStatusBadge(borrowing.status)}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className={styles.dateValue}>{formatDate(borrowing.borrowDate)}</span>
                        </td>
                        <td>
                          <span className={styles.dateValue}>{formatDate(borrowing.returnDate)}</span>
                        </td>
                        <td>
                          {getConditionBadge(borrowing.condition)}
                        </td>
                        <td>
                          {borrowing.fineAmount > 0 ? (
                            <div className={styles.fineCell}>
                              <span className={styles.fineAmount}>
                                {borrowing.fineAmount.toLocaleString()}đ
                              </span>
                              <Badge
                                variant={borrowing.finePaid ? 'success' : 'danger'}
                                size="sm"
                              >
                                {borrowing.finePaid ? 'Đã nộp' : 'Chưa nộp'}
                              </Badge>
                            </div>
                          ) : (
                            <span className={styles.noFine}>-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Pagination */}
        {filteredHistory.length > 0 && (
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
              totalItems={filteredHistory.length}
            />
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default BorrowHistory;
