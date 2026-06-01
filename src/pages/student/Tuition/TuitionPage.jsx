import { useState, useMemo } from 'react';
import { StudentLayout } from '../../../components/layout';
import { Card, Badge, Button } from '../../../components/ui';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockInvoices } from '../../../data/mock/mockInvoices';
import { mockPayments } from '../../../data/mock/mockPayments';
import { formatCurrency } from '../../../utils/formatCurrency';
import styles from './TuitionPage.module.css';

const DEMO_STUDENT_ID = 'hs001';

const TuitionPage = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  const student = mockStudents.find(s => s.id === DEMO_STUDENT_ID);
  
  const studentInvoices = useMemo(() => {
    return mockInvoices.filter(inv => inv.studentId === DEMO_STUDENT_ID);
  }, []);
  
  const studentPayments = useMemo(() => {
    return mockPayments.filter(pay => pay.studentId === DEMO_STUDENT_ID);
  }, []);
  
  const tuitionStats = useMemo(() => {
    const total = studentInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
    const paid = studentInvoices.reduce((sum, inv) => sum + inv.paidAmount, 0);
    const remaining = total - paid;
    const paidInvoices = studentInvoices.filter(inv => inv.status === 'paid');
    const nearestDue = studentInvoices
      .filter(inv => inv.status !== 'paid')
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];
    
    return { total, paid, remaining, paidCount: paidInvoices.length, nearestDue };
  }, [studentInvoices]);
  
  const scholarships = useMemo(() => {
    return [
      { id: 'sch001', name: 'Học bổng khuyến khích học tập', amount: 500000, type: 'Học bổng' },
    ];
  }, []);
  
  const getStatusBadge = (status) => {
    const variants = {
      paid: 'success',
      pending: 'warning',
      partial: 'warning',
      overdue: 'danger',
    };
    const labels = {
      paid: 'Đã thanh toán',
      pending: 'Chờ thanh toán',
      partial: 'Thanh toán một phần',
      overdue: 'Quá hạn',
    };
    return <Badge variant={variants[status] || 'default'}>{labels[status] || status}</Badge>;
  };
  
  const getProgressPercentage = (paid, total) => {
    if (!total) return 0;
    return Math.round((paid / total) * 100);
  };
  
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('vi-VN');
  };
  
  const handlePayment = () => {
    setShowPaymentModal(true);
  };
  
  const isOverdue = tuitionStats.nearestDue && new Date(tuitionStats.nearestDue.dueDate) < new Date();
  const isDueSoon = tuitionStats.nearestDue && !isOverdue && 
    (new Date(tuitionStats.nearestDue.dueDate) - new Date()) < 7 * 24 * 60 * 60 * 1000;

  return (
    <StudentLayout title="Học phí">
      <div className={styles.tuitionPage}>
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
          <span className={styles.active}>Học phí</span>
        </div>
        
        {/* Page Title */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Học phí của tôi</h1>
        </div>
        
        {/* Alerts */}
        {tuitionStats.remaining > 0 && (
          <div className={styles.alerts}>
            {isOverdue && (
              <div className={`${styles.alert} ${styles.alertDanger}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>Có hóa đơn đã quá hạn thanh toán. Vui lòng thanh toán sớm nhất có thể.</span>
              </div>
            )}
            {isDueSoon && (
              <div className={`${styles.alert} ${styles.alertWarning}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
                <span>Hạn thanh toán gần đến. Ngày: {formatDate(tuitionStats.nearestDue?.dueDate)}</span>
              </div>
            )}
          </div>
        )}
        
        {/* KPI Cards */}
        <div className={styles.kpiGrid}>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: 'var(--color-primary-light)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{formatCurrency(tuitionStats.total)}</span>
                <span className={styles.kpiLabel}>Tổng học phí</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: 'var(--color-success-light)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22,4 12,14.01 9,11.01" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{formatCurrency(tuitionStats.paid)}</span>
                <span className={styles.kpiLabel}>Đã đóng</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: tuitionStats.remaining > 0 ? 'var(--color-danger-light)' : 'var(--color-success-light)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={tuitionStats.remaining > 0 ? 'var(--color-danger)' : 'var(--color-success)'} strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={`${styles.kpiValue} ${tuitionStats.remaining > 0 ? styles.debt : ''}`}>
                  {formatCurrency(tuitionStats.remaining)}
                </span>
                <span className={styles.kpiLabel}>Còn nợ</span>
              </div>
            </Card.Body>
          </Card>
          
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: 'var(--color-warning-light)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={`${styles.kpiValue} ${isOverdue ? styles.overdue : ''}`}>
                  {tuitionStats.nearestDue ? formatDate(tuitionStats.nearestDue.dueDate) : '-'}
                </span>
                <span className={styles.kpiLabel}>Hạn đóng</span>
              </div>
            </Card.Body>
          </Card>
        </div>
        
        {/* Tuition Summary */}
        <Card className={styles.summaryCard}>
          <Card.Header title="Tổng quan học phí" />
          <Card.Body>
            <div className={styles.summaryContent}>
              <div className={styles.summaryProgress}>
                <div className={styles.progressHeader}>
                  <span>Tiến độ thanh toán</span>
                  <span className={styles.progressPercent}>{getProgressPercentage(tuitionStats.paid, tuitionStats.total)}%</span>
                </div>
                <div className={styles.progressBar}>
                  <div 
                    className={styles.progressFill} 
                    style={{ width: `${getProgressPercentage(tuitionStats.paid, tuitionStats.total)}%` }}
                  />
                </div>
                <div className={styles.progressLabels}>
                  <span>Đã thanh toán: {formatCurrency(tuitionStats.paid)}</span>
                  <span>Còn nợ: {formatCurrency(tuitionStats.remaining)}</span>
                </div>
              </div>
              
              <div className={styles.summaryStats}>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>{studentInvoices.length}</span>
                  <span className={styles.statLabel}>Tổng hóa đơn</span>
                </div>
                <div className={styles.statItem}>
                  <span className={`${styles.statValue} ${styles.success}`}>{tuitionStats.paidCount}</span>
                  <span className={styles.statLabel}>Đã thanh toán</span>
                </div>
                <div className={styles.statItem}>
                  <span className={`${styles.statValue} ${tuitionStats.remaining > 0 ? styles.warning : styles.success}`}>
                    {studentInvoices.length - tuitionStats.paidCount}
                  </span>
                  <span className={styles.statLabel}>Chưa thanh toán</span>
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
        
        {/* Semester Breakdown */}
        <Card className={styles.tableCard}>
          <Card.Header title="Chi tiết theo học kỳ" />
          <Card.Body>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Học kỳ</th>
                    <th>Tổng phí</th>
                    <th>Đã thanh toán</th>
                    <th>Còn nợ</th>
                    <th>Trạng thái</th>
                    <th>Tiến độ</th>
                  </tr>
                </thead>
                <tbody>
                  {studentInvoices.map((invoice) => {
                    const remaining = invoice.totalAmount - invoice.paidAmount;
                    const progress = getProgressPercentage(invoice.paidAmount, invoice.totalAmount);
                    
                    return (
                      <tr key={invoice.id} className={styles.tableRow}>
                        <td className={styles.semesterCell}>
                          <span className={styles.semesterName}>{invoice.description}</span>
                          <span className={styles.invoiceCode}>HD: {invoice.invoiceNumber}</span>
                        </td>
                        <td className={styles.amountCell}>{formatCurrency(invoice.totalAmount)}</td>
                        <td className={styles.amountCell}>{formatCurrency(invoice.paidAmount)}</td>
                        <td className={`${styles.amountCell} ${remaining > 0 ? styles.debtAmount : ''}`}>
                          {formatCurrency(remaining)}
                        </td>
                        <td>{getStatusBadge(invoice.status)}</td>
                        <td className={styles.progressCell}>
                          <div className={styles.miniProgress}>
                            <div className={styles.miniProgressBar}>
                              <div 
                                className={styles.miniProgressFill} 
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            <span>{progress}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card.Body>
        </Card>
        
        {/* Scholarships & Discounts */}
        {scholarships.length > 0 && (
          <Card className={styles.scholarshipCard}>
            <Card.Header title="Học bổng và giảm trừ đã áp dụng" />
            <Card.Body>
              <div className={styles.scholarshipList}>
                {scholarships.map((scholarship) => (
                  <div key={scholarship.id} className={styles.scholarshipItem}>
                    <div className={styles.scholarshipIcon}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="8" r="7" />
                        <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88" />
                      </svg>
                    </div>
                    <div className={styles.scholarshipInfo}>
                      <span className={styles.scholarshipName}>{scholarship.name}</span>
                      <span className={styles.scholarshipType}>{scholarship.type}</span>
                    </div>
                    <span className={styles.scholarshipAmount}>-{formatCurrency(scholarship.amount)}</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        )}
        
        {/* Payment Button */}
        {tuitionStats.remaining > 0 && (
          <Card className={styles.paymentCard}>
            <Card.Body>
              <div className={styles.paymentActions}>
                <div className={styles.paymentInfo}>
                  <span className={styles.paymentLabel}>Số tiền cần thanh toán</span>
                  <span className={styles.paymentAmount}>{formatCurrency(tuitionStats.remaining)}</span>
                </div>
                <Button onClick={handlePayment} className={styles.paymentButton}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                  Thanh toán ngay
                </Button>
              </div>
            </Card.Body>
          </Card>
        )}
        
        {/* Payment Instructions */}
        <Card className={styles.instructionsCard}>
          <Card.Header title="Hướng dẫn thanh toán" />
          <Card.Body>
            <div className={styles.instructionsGrid}>
              <div className={styles.instructionItem}>
                <div className={styles.instructionIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                </div>
                <h4>Chuyển khoản ngân hàng</h4>
                <div className={styles.instructionContent}>
                  <p><strong>Tên tài khoản:</strong> TRƯỜNG THPT AKADEMI</p>
                  <p><strong>Số tài khoản:</strong> 1234567890</p>
                  <p><strong>Ngân hàng:</strong> Vietcombank - Chi nhánh TP.HCM</p>
                  <p><strong>Nội dung:</strong> HP [Mã học sinh] [Tháng năm]</p>
                  <p className={styles.example}>Ví dụ: HP SV001 092025</p>
                </div>
              </div>
              
              <div className={styles.instructionItem}>
                <div className={styles.instructionIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="9" y1="21" x2="9" y2="9" />
                  </svg>
                </div>
                <h4>Thanh toán tiền mặt</h4>
                <div className={styles.instructionContent}>
                  <p>Đến phòng kế toán của trường để thanh toán trực tiếp.</p>
                  <p><strong>Địa chỉ:</strong> 123 Đường ABC, Quận 1, TP.HCM</p>
                  <p><strong>Thời gian:</strong> Thứ 2 - Thứ 6 (7h30 - 16h30)</p>
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
        
        {/* Payment Confirmation Modal */}
        {showPaymentModal && (
          <div className={styles.modalOverlay} onClick={() => setShowPaymentModal(false)}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3>Xác nhận thanh toán</h3>
                <button className={styles.closeBtn} onClick={() => setShowPaymentModal(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div className={styles.modalBody}>
                <div className={styles.paymentSummary}>
                  <div className={styles.summaryRow}>
                    <span>Học sinh</span>
                    <span>{student?.fullName}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Lớp</span>
                    <span>{student?.className}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Số tiền cần thanh toán</span>
                    <span className={styles.amount}>{formatCurrency(tuitionStats.remaining)}</span>
                  </div>
                </div>
                
                <div className={styles.paymentMethods}>
                  <h4>Chọn phương thức thanh toán</h4>
                  <div className={styles.methodOptions}>
                    <label className={styles.methodOption}>
                      <input type="radio" name="paymentMethod" value="bank" defaultChecked />
                      <span className={styles.methodCard}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                          <line x1="1" y1="10" x2="23" y2="10" />
                        </svg>
                        Chuyển khoản
                      </span>
                    </label>
                    <label className={styles.methodOption}>
                      <input type="radio" name="paymentMethod" value="cash" />
                      <span className={styles.methodCard}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="12" y1="1" x2="12" y2="23" />
                          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                        Tiền mặt
                      </span>
                    </label>
                  </div>
                </div>
              </div>
              <div className={styles.modalFooter}>
                <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
                  Hủy
                </Button>
                <Button onClick={() => {
                  alert('Đang chuyển hướng đến trang thanh toán...');
                  setShowPaymentModal(false);
                }}>
                  Tiếp tục thanh toán
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default TuitionPage;
