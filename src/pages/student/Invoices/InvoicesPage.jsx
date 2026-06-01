import { useState, useMemo } from 'react';
import { StudentLayout } from '../../../components/layout';
import { Card, Badge, Button } from '../../../components/ui';
import { Modal } from '../../../components/common';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockInvoices } from '../../../data/mock/mockInvoices';
import { formatCurrency } from '../../../utils/formatCurrency';
import { exportInvoicePDF } from '../../../utils/financeExport';
import styles from './InvoicesPage.module.css';

const DEMO_STUDENT_ID = 'hs001';

const InvoicesPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  const student = mockStudents.find(s => s.id === DEMO_STUDENT_ID);
  
  const studentInvoices = useMemo(() => {
    return mockInvoices.filter(inv => inv.studentId === DEMO_STUDENT_ID);
  }, []);
  
  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.ceil(studentInvoices.length / ITEMS_PER_PAGE);
  const paginatedInvoices = studentInvoices.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const invoiceStats = useMemo(() => {
    const totalInvoices = studentInvoices.length;
    const paidInvoices = studentInvoices.filter(inv => inv.status === 'paid');
    const pendingInvoices = studentInvoices.filter(inv => inv.status === 'pending');
    const totalAmount = studentInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
    return { totalInvoices, paidCount: paidInvoices.length, pendingCount: pendingInvoices.length, totalAmount };
  }, [studentInvoices]);
  
  const getStatusBadge = (status) => {
    const variants = {
      paid: 'success',
      pending: 'info',
      overdue: 'danger',
    };
    const labels = {
      paid: 'Đã thanh toán',
      pending: 'Đang chờ',
      overdue: 'Quá hạn',
    };
    return <Badge variant={variants[status] || 'default'}>{labels[status] || status}</Badge>;
  };
  
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('vi-VN');
  };
  
  const handleViewDetail = (invoice) => {
    setSelectedInvoice(invoice);
    setShowDetailModal(true);
  };
  
  const handlePrintInvoice = () => {
    if (selectedInvoice) {
      exportInvoicePDF(selectedInvoice, student);
    }
  };
  
  const handlePrintPage = () => {
    window.print();
  };

  return (
    <StudentLayout title="Hóa đơn">
      <div className={styles.invoicesPage}>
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
          <span className={styles.active}>Hóa đơn</span>
        </div>
        
        {/* Page Title */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Hóa đơn của tôi</h1>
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
                <span className={styles.kpiValue}>{invoiceStats.totalInvoices}</span>
                <span className={styles.kpiLabel}>Tổng hóa đơn</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: 'var(--color-success-light)', color: 'var(--color-success)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22,4 12,14.01 9,11.01" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={`${styles.kpiValue} ${styles.success}`}>{invoiceStats.paidCount}</span>
                <span className={styles.kpiLabel}>Đã thanh toán</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: 'var(--color-info-light)', color: 'var(--color-info)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={`${styles.kpiValue} ${styles.info}`}>{invoiceStats.pendingCount}</span>
                <span className={styles.kpiLabel}>Đang chờ</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: 'var(--color-warning-light)', color: 'var(--color-warning)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{formatCurrency(invoiceStats.totalAmount)}</span>
                <span className={styles.kpiLabel}>Tổng tiền</span>
              </div>
            </Card.Body>
          </Card>
        </div>
        
        {/* Invoice Table */}
        <Card className={styles.tableCard}>
          <Card.Header title="Danh sách hóa đơn" />
          <Card.Body>
            {paginatedInvoices.length > 0 ? (
              <>
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Mã hóa đơn</th>
                        <th>Ngày tạo</th>
                        <th>Hạn thanh toán</th>
                        <th>Tổng tiền</th>
                        <th>Trạng thái</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedInvoices.map((invoice) => (
                        <tr key={invoice.id} className={styles.tableRow}>
                          <td className={styles.codeCell}>
                            <span className={styles.code}>{invoice.invoiceNumber}</span>
                          </td>
                          <td>{formatDate(invoice.createdDate)}</td>
                          <td className={invoice.status === 'overdue' ? styles.overdue : ''}>
                            {formatDate(invoice.dueDate)}
                          </td>
                          <td className={styles.amountCell}>{formatCurrency(invoice.totalAmount)}</td>
                          <td>{getStatusBadge(invoice.status)}</td>
                          <td>
                            <div className={styles.actions}>
                              <button 
                                className={styles.actionBtn}
                                onClick={() => handleViewDetail(invoice)}
                                title="Xem chi tiết"
                              >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                              </button>
                              <button 
                                className={styles.actionBtn}
                                onClick={() => { handleViewDetail(invoice); setTimeout(handlePrintInvoice, 100); }}
                                title="In hóa đơn"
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
                <p>Không có hóa đơn nào</p>
              </div>
            )}
          </Card.Body>
        </Card>
        
        {/* Invoice Detail Modal */}
        <Modal
          isOpen={showDetailModal}
          onClose={() => setShowDetailModal(false)}
          title="Chi tiết hóa đơn"
          size="lg"
          footer={
            <div className={styles.modalFooter}>
              <Button variant="secondary" onClick={() => setShowDetailModal(false)}>
                Đóng
              </Button>
              <Button onClick={handlePrintInvoice}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6,9 6,2 18,2 18,9" />
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                  <rect x="6" y="14" width="12" height="8" />
                </svg>
                In hóa đơn
              </Button>
            </div>
          }
        >
          {selectedInvoice && (
            <div className={styles.invoicePreview}>
              {/* Invoice Header */}
              <div className={styles.invoiceHeader}>
                <div className={styles.schoolInfo}>
                  <h2>TRƯỜNG THPT AKADEMI</h2>
                  <p>123 Đường ABC, Quận 1, TP.HCM</p>
                  <p>Điện thoại: (028) 1234 5678</p>
                </div>
                <div className={styles.invoiceInfo}>
                  <h3>HÓA ĐƠN</h3>
                  <p><strong>Mã hóa đơn:</strong> {selectedInvoice.invoiceNumber}</p>
                  <p><strong>Ngày tạo:</strong> {formatDate(selectedInvoice.createdDate)}</p>
                  <p><strong>Hạn thanh toán:</strong> {formatDate(selectedInvoice.dueDate)}</p>
                </div>
              </div>
              
              {/* Invoice Info */}
              <div className={styles.invoiceStudent}>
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
              
              {/* Invoice Items */}
              <div className={styles.invoiceItems}>
                <table className={styles.itemsTable}>
                  <thead>
                    <tr>
                      <th>STT</th>
                      <th>Mô tả</th>
                      <th>Số lượng</th>
                      <th>Đơn giá</th>
                      <th>Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items?.map((item, idx) => (
                      <tr key={idx}>
                        <td>{idx + 1}</td>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>{formatCurrency(item.unitPrice)}</td>
                        <td>{formatCurrency(item.quantity * item.unitPrice)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Invoice Summary */}
              <div className={styles.invoiceSummary}>
                <div className={styles.summaryRow}>
                  <span>Tổng tiền:</span>
                  <span>{formatCurrency(selectedInvoice.totalAmount)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Đã thanh toán:</span>
                  <span className={styles.paid}>{formatCurrency(selectedInvoice.paidAmount)}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.remaining}`}>
                  <span>Còn nợ:</span>
                  <span>{formatCurrency(selectedInvoice.totalAmount - selectedInvoice.paidAmount)}</span>
                </div>
              </div>
              
              {/* Invoice Status */}
              <div className={styles.invoiceStatus}>
                <span>Trạng thái: </span>
                {getStatusBadge(selectedInvoice.status)}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </StudentLayout>
  );
};

export default InvoicesPage;
