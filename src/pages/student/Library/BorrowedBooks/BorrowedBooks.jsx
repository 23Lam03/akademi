import { useState } from 'react';
import StudentLayout from '../../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge, Button } from '../../../../components/ui';
import { Modal, Pagination, StatsCard } from '../../../../components/common';
import { mockBorrowings } from '../../../../data/mock/mockBorrowings';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockBooks } from '../../../../data/mock/mockBooks';
import styles from './BorrowedBooks.module.css';

// Demo student ID (first student)
const DEMO_STUDENT_ID = mockStudents[0]?.id || 'hs001';

const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
};

const BorrowedBooks = () => {
  // Get current borrowings for demo student
  const allBorrowings = mockBorrowings.filter(
    (b) => b.studentId === DEMO_STUDENT_ID && b.status !== 'returned'
  );
  
  const borrowed = allBorrowings.filter((b) => b.status === 'borrowed');
  const overdue = allBorrowings.filter((b) => b.status === 'overdue');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [renewModal, setRenewModal] = useState({ isOpen: false, borrowing: null });
  const [returnModal, setReturnModal] = useState({ isOpen: false, borrowing: null });

  // Pagination
  const totalPages = Math.ceil(allBorrowings.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedBorrowings = allBorrowings.slice(startIndex, endIndex);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN');
  };

  const handleRenew = (borrowing) => {
    setRenewModal({ isOpen: true, borrowing });
  };

  const handleReturn = (borrowing) => {
    setReturnModal({ isOpen: true, borrowing });
  };

  const confirmRenew = () => {
    alert(`Yêu cầu gia hạn cho "${renewModal.borrowing?.bookTitle}" đã được gửi!`);
    setRenewModal({ isOpen: false, borrowing: null });
  };

  const confirmReturn = () => {
    alert(`Yêu cầu trả sách "${returnModal.borrowing?.bookTitle}" đã được gửi!`);
    setReturnModal({ isOpen: false, borrowing: null });
  };

  const getStatusBadge = (borrowing) => {
    if (borrowing.status === 'overdue') {
      return <Badge variant="danger" size="sm">Quá hạn</Badge>;
    }
    const daysLeft = getDaysUntilDue(borrowing.dueDate);
    if (daysLeft <= 3) {
      return <Badge variant="warning" size="sm">Sắp hết hạn</Badge>;
    }
    return <Badge variant="success" size="sm">Đang mượn</Badge>;
  };

  const getProgressBarColor = (borrowing) => {
    if (borrowing.status === 'overdue') return 'var(--color-danger)';
    const daysLeft = getDaysUntilDue(borrowing.dueDate);
    if (daysLeft <= 3) return 'var(--color-warning)';
    return 'var(--color-success)';
  };

  return (
    <StudentLayout>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Sách đang mượn</h1>
          <p className={styles.subtitle}>
            Quản lý sách bạn đang mượn từ thư viện
          </p>
        </div>

        {/* KPI Row */}
        <div className={styles.statsGrid}>
          <StatsCard
            title="Đang mượn"
            value={borrowed.length}
            color="primary"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            )}
          />
          <StatsCard
            title="Sắp hết hạn"
            value={borrowed.filter((b) => getDaysUntilDue(b.dueDate) <= 3 && getDaysUntilDue(b.dueDate) >= 0).length}
            color="warning"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            )}
          />
          <StatsCard
            title="Quá hạn"
            value={overdue.length}
            color="danger"
            icon={() => (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            )}
          />
        </div>

        {/* Table */}
        <Card className={styles.tableCard}>
          <Card.Body>
            {allBorrowings.length === 0 ? (
              <div className={styles.emptyState}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                <h3>Chưa có sách đang mượn</h3>
                <p>Ghé thăm danh mục sách để mượn sách mới</p>
                <Button variant="primary" onClick={() => window.location.href = '/student/library/books'}>
                  Duyệt sách
                </Button>
              </div>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Sách</th>
                      <th>Ngày mượn</th>
                      <th>Hạn trả</th>
                      <th>Trạng thái</th>
                      <th>Ngày còn lại</th>
                      <th>Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedBorrowings.map((borrowing) => {
                      const daysLeft = getDaysUntilDue(borrowing.dueDate);
                      const totalDays = 14;
                      const progressPercent = Math.max(0, Math.min(100, ((totalDays - daysLeft) / totalDays) * 100));
                      const isOverdue = daysLeft < 0;
                      const maxDays = 14;

                      return (
                        <tr key={borrowing.id} className={isOverdue ? styles.overdueRow : ''}>
                          <td>
                            <div className={styles.bookCell}>
                              <span className={styles.bookTitle}>{borrowing.bookTitle}</span>
                              <span className={styles.borrowId}>Mã mượn: {borrowing.id}</span>
                            </div>
                          </td>
                          <td>
                            <span className={styles.dateValue}>{formatDate(borrowing.borrowDate)}</span>
                          </td>
                          <td>
                            <span className={styles.dateValue}>{formatDate(borrowing.dueDate)}</span>
                          </td>
                          <td>
                            <div className={styles.statusCell}>
                              {getStatusBadge(borrowing)}
                              <div className={styles.progressWrapper}>
                                <div className={styles.progressBar}>
                                  <div
                                    className={styles.progressFill}
                                    style={{
                                      width: `${progressPercent}%`,
                                      backgroundColor: getProgressBarColor(borrowing),
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={`${styles.daysLeft} ${isOverdue ? styles.overdueDays : ''}`}>
                              {isOverdue ? (
                                <>
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                  </svg>
                                  {Math.abs(daysLeft)} ngày
                                </>
                              ) : daysLeft === 0 ? (
                                'Hôm nay'
                              ) : (
                                `${daysLeft} ngày`
                              )}
                            </span>
                          </td>
                          <td>
                            <div className={styles.actions}>
                              {borrowing.renewed < borrowing.maxRenewals && (
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  onClick={() => handleRenew(borrowing)}
                                  disabled={daysLeft < 0}
                                >
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px' }}>
                                    <polyline points="23 4 23 10 17 10" />
                                    <polyline points="1 20 1 14 7 14" />
                                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                                  </svg>
                                  Gia hạn
                                </Button>
                              )}
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => handleReturn(borrowing)}
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px' }}>
                                  <polyline points="1 4 1 10 7 10" />
                                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                                </svg>
                                Yêu cầu trả
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Pagination */}
        {allBorrowings.length > 0 && (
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
              totalItems={allBorrowings.length}
            />
          </div>
        )}
      </div>

      {/* Renew Modal */}
      <Modal
        isOpen={renewModal.isOpen}
        onClose={() => setRenewModal({ isOpen: false, borrowing: null })}
        title="Gia hạn sách"
        size="md"
        footer={
          <div className={styles.modalFooter}>
            <Button variant="secondary" onClick={() => setRenewModal({ isOpen: false, borrowing: null })}>
              Hủy bỏ
            </Button>
            <Button variant="primary" onClick={confirmRenew}>
              Xác nhận gia hạn
            </Button>
          </div>
        }
      >
        {renewModal.borrowing && (
          <div className={styles.modalContent}>
            <div className={styles.bookInfoCard}>
              <h4>{renewModal.borrowing.bookTitle}</h4>
              <p>Mã mượn: {renewModal.borrowing.id}</p>
              <p>Hạn trả hiện tại: {formatDate(renewModal.borrowing.dueDate)}</p>
            </div>
            <div className={styles.renewInfo}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Gia hạn thêm:</span>
                <span className={styles.infoValue}>7 ngày</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Hạn trả mới:</span>
                <span className={styles.infoValue}>
                  {new Date(new Date(renewModal.borrowing.dueDate).getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('vi-VN')}
                </span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Số lần đã gia hạn:</span>
                <span className={styles.infoValue}>
                  {renewModal.borrowing.renewed}/{renewModal.borrowing.maxRenewals}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Return Modal */}
      <Modal
        isOpen={returnModal.isOpen}
        onClose={() => setReturnModal({ isOpen: false, borrowing: null })}
        title="Yêu cầu trả sách"
        size="md"
        footer={
          <div className={styles.modalFooter}>
            <Button variant="secondary" onClick={() => setReturnModal({ isOpen: false, borrowing: null })}>
              Hủy bỏ
            </Button>
            <Button variant="primary" onClick={confirmReturn}>
              Xác nhận trả sách
            </Button>
          </div>
        }
      >
        {returnModal.borrowing && (
          <div className={styles.modalContent}>
            <div className={styles.bookInfoCard}>
              <h4>{returnModal.borrowing.bookTitle}</h4>
              <p>Mã mượn: {returnModal.borrowing.id}</p>
              <p>Ngày mượn: {formatDate(returnModal.borrowing.borrowDate)}</p>
              <p>Hạn trả: {formatDate(returnModal.borrowing.dueDate)}</p>
            </div>
            <div className={styles.returnInfo}>
              <p className={styles.returnNote}>
                Vui lòng mang sách đến thư viện và giao cho nhân viên để hoàn tất thủ tục trả sách.
              </p>
              {getDaysUntilDue(returnModal.borrowing.dueDate) < 0 && (
                <div className={styles.fineWarning}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <div>
                    <strong>Sách đang quá hạn!</strong>
                    <p>Bạn sẽ phải nộp phạt {returnModal.borrowing.fineAmount?.toLocaleString() || 0}đ</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </StudentLayout>
  );
};

export default BorrowedBooks;
