import { useState, useMemo } from 'react';
import { StudentLayout } from '../../../components/layout';
import { Card, Badge, Button } from '../../../components/ui';
import { Modal } from '../../../components/common';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockReceipts } from '../../../data/mock/mockReceipts';
import { formatCurrency } from '../../../utils/formatCurrency';
import { exportReceiptPDF } from '../../../utils/financeExport';
import styles from './ReceiptsPage.module.css';

const DEMO_STUDENT_ID = 'hs001';

const ReceiptsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  const student = mockStudents.find(s => s.id === DEMO_STUDENT_ID);
  
  const studentReceipts = useMemo(() => {
    return mockReceipts.filter(receipt => receipt.studentId === DEMO_STUDENT_ID);
  }, []);
  
  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.ceil(studentReceipts.length / ITEMS_PER_PAGE);
  const paginatedReceipts = studentReceipts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const receiptStats = useMemo(() => {
    const totalReceipts = studentReceipts.length;
    const totalAmount = studentReceipts.reduce((sum, r) => sum + r.amount, 0);
    return { totalReceipts, totalAmount };
  }, [studentReceipts]);
  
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
  
  const handleViewDetail = (receipt) => {
    setSelectedReceipt(receipt);
    setShowDetailModal(true);
  };
  
  const handlePrintReceipt = () => {
    if (selectedReceipt) {
      exportReceiptPDF(selectedReceipt, student);
    }
  };

  return (
    <StudentLayout title="Biên lai">
      <div className={styles.receiptsPage}>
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
          <span className={styles.active}>Biên lai</span>
        </div>
        
        {/* Page Title */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Biên lai của tôi</h1>
        </div>
        
        {/* KPI Row */}
        <div className={styles.kpiGrid}>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14,2 14,8 20,8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10,9 9,9 8,9" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{receiptStats.totalReceipts}</span>
                <span className={styles.kpiLabel}>Tổng biên lai</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: 'var(--color-success-light)', color: 'var(--color-success)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={`${styles.kpiValue} ${styles.success}`}>{formatCurrency(receiptStats.totalAmount)}</span>
                <span className={styles.kpiLabel}>Tổng số tiền</span>
              </div>
            </Card.Body>
          </Card>
        </div>
        
        {/* Receipt Table */}
        <Card className={styles.tableCard}>
          <Card.Header title="Danh sách biên lai" />
          <Card.Body>
            {paginatedReceipts.length > 0 ? (
              <>
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Mã biên lai</th>
                        <th>Ngày</th>
                        <th>Số tiền</th>
                        <th>Phương thức</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedReceipts.map((receipt) => (
                        <tr key={receipt.id} className={styles.tableRow}>
                          <td className={styles.codeCell}>
                            <span className={styles.code}>{receipt.receiptNumber}</span>
                          </td>
                          <td>{formatDate(receipt.receiptDate)}</td>
                          <td className={styles.amountCell}>{formatCurrency(receipt.amount)}</td>
                          <td>
                            <div className={styles.methodCell}>
                              {getPaymentMethodIcon(receipt.paymentMethod)}
                              <span>{receipt.paymentMethod}</span>
                            </div>
                          </td>
                          <td>
                            <div className={styles.actions}>
                              <button 
                                className={styles.actionBtn}
                                onClick={() => handleViewDetail(receipt)}
                                title="Xem chi tiết"
                              >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </button>
                              <button 
                                className={styles.actionBtn}
                                onClick={() => { handleViewDetail(receipt); setTimeout(handlePrintReceipt, 100); }}
                                title="In biên lai"
                              >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <polyline points="6,9 6,2 18,2 18,9" />
                                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                                  <rect x="6" y="14" width="12" height="8" />
                                </svg>
                              </button>
                            </div>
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
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14,2 14,8 20,8" />
                </svg>
                <p>Không có biên lai nào</p>
              </div>
            )}
          </Card.Body>
        </Card>
        
        {/* Receipt Detail Modal */}
        <Modal
          isOpen={showDetailModal}
          onClose={() => setShowDetailModal(false)}
          title="Chi tiết biên lai"
          size="lg"
          footer={
            <div className={styles.modalFooter}>
              <Button variant="secondary" onClick={() => setShowDetailModal(false)}>
                Đóng
              </Button>
              <Button onClick={handlePrintReceipt}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6,9 6,2 18,2 18,9" />
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                  <rect x="6" y="14" width="12" height="8" />
                </svg>
                In biên lai
              </Button>
            </div>
          }
        >
          {selectedReceipt && (
            <div className={styles.receiptPreview}>
              {/* Receipt Header */}
              <div className={styles.receiptHeader}>
                <div className={styles.schoolInfo}>
                  <h2>TRƯỜNG THPT AKADEMI</h2>
                  <p>123 Đường ABC, Quận 1, TP.HCM</p>
                  <p>Điện thoại: (028) 1234 5678</p>
                </div>
                <div className={styles.receiptInfo}>
                  <h3>BIÊN LAI THU TIỀN</h3>
                  <p><strong>Mã biên lai:</strong> {selectedReceipt.receiptNumber}</p>
                  <p><strong>Ngày thu:</strong> {formatDate(selectedReceipt.receiptDate)}</p>
                </div>
              </div>
              
              {/* Receipt Info */}
              <div className={styles.receiptStudent}>
                <h4>Thông tin học sinh</h4>
                <div className={styles.studentDetails}>
                  <div className={styles.detailRow}>
                    <span>Họ tên:</span>
                    <span>{student?.fullName}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span>Mã học sinh:</span>
                    <span>{student?.studentCode}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span>Lớp:</span>
                    <span>{student?.className}</span>
                  </div>
                </div>
              </div>
              
              {/* Receipt Details */}
              <div className={styles.receiptDetails}>
                <div className={styles.detailSection}>
                  <div className={styles.sectionItem}>
                    <span className={styles.sectionLabel}>Số tiền</span>
                    <span className={styles.sectionValue}>{formatCurrency(selectedReceipt.amount)}</span>
                  </div>
                  <div className={styles.sectionItem}>
                    <span className={styles.sectionLabel}>Số tiền bằng chữ</span>
                    <span className={styles.sectionValue}>{convertToWords(selectedReceipt.amount)}</span>
                  </div>
                </div>
                
                <div className={styles.detailSection}>
                  <div className={styles.sectionItem}>
                    <span className={styles.sectionLabel}>Phương thức thanh toán</span>
                    <span className={styles.sectionValue}>{selectedReceipt.paymentMethod}</span>
                  </div>
                  <div className={styles.sectionItem}>
                    <span className={styles.sectionLabel}>Mã giao dịch</span>
                    <span className={styles.sectionValue}>{selectedReceipt.transactionCode || '-'}</span>
                  </div>
                </div>
                
                <div className={styles.detailSection}>
                  <div className={styles.sectionItem}>
                    <span className={styles.sectionLabel}>Nội dung thu</span>
                    <span className={styles.sectionValue}>{selectedReceipt.description}</span>
                  </div>
                </div>
                
                <div className={styles.detailSection}>
                  <div className={styles.sectionItem}>
                    <span className={styles.sectionLabel}>Người thu</span>
                    <span className={styles.sectionValue}>{selectedReceipt.collectedBy}</span>
                  </div>
                  <div className={styles.sectionItem}>
                    <span className={styles.sectionLabel}>Ngày lập</span>
                    <span className={styles.sectionValue}>{formatDate(selectedReceipt.receiptDate)}</span>
                  </div>
                </div>
              </div>
              
              {/* Signature Section */}
              <div className={styles.signatureSection}>
                <div className={styles.signatureBox}>
                  <span>Người nộp tiền</span>
                  <div className={styles.signatureLine}>(Ký và ghi rõ họ tên)</div>
                </div>
                <div className={styles.signatureBox}>
                  <span>Kế toán</span>
                  <div className={styles.signatureLine}>(Ký và đóng dấu)</div>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </StudentLayout>
  );
};

// Helper function to convert number to Vietnamese words
const convertToWords = (num) => {
  if (!num) return '-';
  
  const units = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const places = ['', 'nghìn', 'triệu', 'tỷ'];
  
  if (num === 0) return 'Không đồng';
  
  const str = num.toString();
  const len = str.length;
  let result = '';
  let chunkCount = 0;
  
  for (let i = len - 1; i >= 0; i -= 3) {
    let chunk = '';
    const chunkLen = Math.min(3, len - i);
    const start = i - chunkLen + 1;
    
    for (let j = start; j <= i; j++) {
      const digit = parseInt(str[j]);
      const pos = i - j;
      
      if (digit !== 0) {
        if (pos === 1 && digit === 1) {
          chunk = 'mười ' + chunk;
        } else if (pos === 1 && digit === 5) {
          chunk = 'lăm ' + chunk;
        } else if (pos === 0 && digit === 5) {
          chunk = 'năm ' + chunk;
        } else if (pos === 0 && digit === 1 && chunkLen === 1) {
          chunk = 'một ';
        } else {
          chunk = units[digit] + ' ' + chunk;
        }
        
        if (pos === 2) chunk = 'trăm ' + chunk;
        if (pos === 1 && digit !== 1) chunk = units[digit] + ' mươi ' + chunk;
      }
    }
    
    if (chunk.trim()) {
      result = chunk.trim() + ' ' + places[chunkCount] + ' ' + result;
    }
    
    chunkCount++;
  }
  
  return result.trim() + ' đồng';
};

export default ReceiptsPage;
