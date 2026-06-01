import { useState, useMemo } from 'react';
import { StudentLayout } from '../../../components/layout';
import { Card, Badge, Button } from '../../../components/ui';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockPayments } from '../../../data/mock/mockPayments';
import { formatCurrency } from '../../../utils/formatCurrency';
import { exportReceiptPDF } from '../../../utils/financeExport';
import styles from './PaymentsPage.module.css';

const DEMO_STUDENT_ID = 'hs001';

const PaymentsPage = () => {
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState(null);
  
  const student = mockStudents.find(s => s.id === DEMO_STUDENT_ID);
  
  const studentPayments = useMemo(() => {
    return mockPayments.filter(pay => pay.studentId === DEMO_STUDENT_ID);
  }, []);
  
  const filteredPayments = useMemo(() => {
    const now = new Date();
    let filtered = [...studentPayments];
    
    switch (filter) {
      case 'thisMonth':
        filtered = studentPayments.filter(p => {
          const paymentDate = new Date(p.paymentDate);
          return paymentDate.getMonth() === now.getMonth() && 
                 paymentDate.getFullYear() === now.getFullYear();
        });
        break;
      case 'thisSemester':
        const semesterStart = new Date(now.getFullYear(), now.getMonth() < 6 ? 0 : 6, 1);
        filtered = studentPayments.filter(p => {
          const paymentDate = new Date(p.paymentDate);
          return paymentDate >= semesterStart;
        });
        break;
      case 'thisYear':
        filtered = studentPayments.filter(p => {
          const paymentDate = new Date(p.paymentDate);
          return paymentDate.getFullYear() === now.getFullYear();
        });
        break;
      default:
        filtered = studentPayments;
    }
    
    return filtered.sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate));
  }, [studentPayments, filter]);
  
  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.ceil(filteredPayments.length / ITEMS_PER_PAGE);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const summaryStats = useMemo(() => {
    const completedPayments = studentPayments.filter(p => p.status === 'completed');
    const totalAmount = completedPayments.reduce((sum, p) => sum + p.amount, 0);
    return {
      totalPayments: completedPayments.length,
      totalAmount
    };
  }, [studentPayments]);
  
  const getStatusBadge = (status) => {
    const variants = {
      completed: 'success',
      pending: 'warning',
      failed: 'danger',
    };
    const labels = {
      completed: 'Hoàn thành',
      pending: 'Đang xử lý',
      failed: 'Thất bại',
    };
    return <Badge variant={variants[status] || 'default'}>{labels[status] || status}</Badge>;
  };
  
  const getPaymentMethodIcon = (method) => {
    if (method === 'Chuyển khoản') {
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      );
    }
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  };
  
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('vi-VN');
  };
  
  const handleDownloadReceipt = (payment) => {
    exportReceiptPDF({ ...payment, receiptNumber: payment.receiptId }, student);
  };
  
  return (
    <StudentLayout title="Lịch sử thanh toán">
      <div className={styles.paymentsPage}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <span>Trang chủ</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9,18 15,12 9,6" />
          </svg>
          <span>Học sinh</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9,18 15,12 9,6" />
          </svg>
          <span className={styles.active}>Lịch sử thanh toán</span>
        </div>
        
        {/* Page Title */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Lịch sử thanh toán</h1>
        </div>
        
        {/* Summary Cards */}
        <div className={styles.summaryGrid}>
          <Card className={styles.summaryCard}>
            <Card.Body>
              <div className={styles.summaryIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22,4 12,14.01 9,11.01" />
                </svg>
              </div>
              <div className={styles.summaryContent}>
                <span className={styles.summaryValue}>{summaryStats.totalPayments}</span>
                <span className={styles.summaryLabel}>Tổng số thanh toán</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.summaryCard}>
            <Card.Body>
              <div className={styles.summaryIcon} style={{ backgroundColor: 'var(--color-success-light)', color: 'var(--color-success)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className={styles.summaryContent}>
                <span className={styles.summaryValue}>{formatCurrency(summaryStats.totalAmount)}</span>
                <span className={styles.summaryLabel}>Tổng tiền đã đóng</span>
              </div>
            </Card.Body>
          </Card>
        </div>
        
        {/* Payment History Table */}
        <Card className={styles.tableCard}>
          <Card.Header 
            title="Danh sách thanh toán"
            actions={
              <div className={styles.filterButtons}>
                <button 
                  className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
                  onClick={() => { setFilter('all'); setCurrentPage(1); }}
                >
                  Tất cả
                </button>
                <button 
                  className={`${styles.filterBtn} ${filter === 'thisMonth' ? styles.active : ''}`}
                  onClick={() => { setFilter('thisMonth'); setCurrentPage(1); }}
                >
                  Tháng này
                </button>
                <button 
                  className={`${styles.filterBtn} ${filter === 'thisSemester' ? styles.active : ''}`}
                  onClick={() => { setFilter('thisSemester'); setCurrentPage(1); }}
                >
                  Học kỳ này
                </button>
                <button 
                  className={`${styles.filterBtn} ${filter === 'thisYear' ? styles.active : ''}`}
                  onClick={() => { setFilter('thisYear'); setCurrentPage(1); }}
                >
                  Năm nay
                </button>
              </div>
            }
          />
          <Card.Body>
            {paginatedPayments.length > 0 ? (
              <>
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Ngày</th>
                        <th>Mã thanh toán</th>
                        <th>Số tiền</th>
                        <th>Phương thức</th>
                        <th>Trạng thái</th>
                        <th>Biên lai</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedPayments.map((payment) => (
                        <tr key={payment.id} className={styles.tableRow}>
                          <td className={styles.dateCell}>
                            <span className={styles.dateMain}>{formatDate(payment.paymentDate)}</span>
                          </td>
                          <td className={styles.codeCell}>
                            <span className={styles.code}>{payment.transactionCode || payment.id}</span>
                          </td>
                          <td className={styles.amountCell}>{formatCurrency(payment.amount)}</td>
                          <td>
                            <div className={styles.methodCell}>
                              {getPaymentMethodIcon(payment.paymentMethod)}
                              <span>{payment.paymentMethod || 'Chưa thanh toán'}</span>
                            </div>
                          </td>
                          <td>{getStatusBadge(payment.status)}</td>
                          <td>
                            {payment.status === 'completed' && payment.receiptId ? (
                              <button 
                                className={styles.downloadBtn}
                                onClick={() => handleDownloadReceipt(payment)}
                                title="Tải biên lai"
                              >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                  <polyline points="7,10 12,15 17,10" />
                                  <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                              </button>
                            ) : (
                              <span className={styles.noReceipt}>-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className={styles.pagination}>
                    <span className={styles.pageInfo}>
                      Trang {currentPage} / {totalPages}
                    </span>
                    <div className={styles.pageButtons}>
                      <button 
                        className={styles.pageBtn}
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(1)}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="11,17 6,12 11,7" />
                          <polyline points="18,17 13,12 18,7" />
                        </svg>
                      </button>
                      <button 
                        className={styles.pageBtn}
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="15,18 9,12 15,6" />
                        </svg>
                      </button>
                      {[...Array(totalPages)].map((_, idx) => {
                        const page = idx + 1;
                        if (
                          page === 1 || 
                          page === totalPages || 
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                          return (
                            <button
                              key={page}
                              className={`${styles.pageBtn} ${currentPage === page ? styles.active : ''}`}
                              onClick={() => setCurrentPage(page)}
                            >
                              {page}
                            </button>
                          );
                        } else if (page === currentPage - 2 || page === currentPage + 2) {
                          return <span key={page} className={styles.ellipsis}>...</span>;
                        }
                        return null;
                      })}
                      <button 
                        className={styles.pageBtn}
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9,18 15,12 9,6" />
                        </svg>
                      </button>
                      <button 
                        className={styles.pageBtn}
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(totalPages)}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="13,17 18,12 13,7" />
                          <polyline points="6,17 11,12 6,7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className={styles.emptyState}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22,4 12,14.01 9,11.01" />
                </svg>
                <p>Không có thanh toán nào</p>
              </div>
            )}
          </Card.Body>
        </Card>
      </div>
    </StudentLayout>
  );
};

export default PaymentsPage;
