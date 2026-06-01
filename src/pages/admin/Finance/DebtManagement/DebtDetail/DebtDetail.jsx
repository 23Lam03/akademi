import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Badge } from '../../../../../components/ui';
import AdminLayout from '../../../../../components/layout/AdminLayout/AdminLayout';
import { mockDebts } from '../../../../../data/mock/mockDebts';
import styles from './DebtDetail.module.css';

// Icons
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const FileTextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const DollarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const NoteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const DebtDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');

  const debt = useMemo(() => {
    return mockDebts.find(d => d.id === id);
  }, [id]);

  if (!debt) {
    return (
      <AdminLayout>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <p>Không tìm thấy công nợ</p>
            <Button variant="primary" onClick={() => navigate('/admin/finance/debts')}>
              Quay lại
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const statusConfig = debtStatus[debt.status] || {};

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const handleSendReminder = () => {
    alert(`Đã gửi nhắc nợ cho học sinh ${debt.studentName}`);
  };

  const handleRecordPayment = () => {
    alert(`Đã ghi nhận thanh toán ${formatCurrency(Number(paymentAmount))} cho học sinh ${debt.studentName}`);
    setShowPaymentModal(false);
    setPaymentAmount('');
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <span onClick={() => navigate('/admin')}>Trang chủ</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin')}>Quản trị</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin/finance')}>Tài chính</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin/finance/debts')}>Công nợ</span>
          <ChevronRightIcon />
          <span>{debt.studentName}</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <Button variant="ghost" onClick={() => navigate('/admin/finance/debts')}>
              <ArrowLeftIcon />
              Quay lại
            </Button>
          </div>
          <div className={styles.headerRight}>
            <Button variant="outline" onClick={handleSendReminder}>
              <BellIcon />
              Gửi nhắc nợ
            </Button>
            <Button variant="primary" onClick={() => setShowPaymentModal(true)}>
              <CheckCircleIcon />
              Ghi nhận thanh toán
            </Button>
          </div>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.leftColumn}>
            {/* Student Info Card */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <UserIcon />
                <h3>Thông tin học sinh</h3>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Họ tên</span>
                  <span className={styles.infoValue}>{debt.studentName}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Mã học sinh</span>
                  <span className={styles.infoValue}>{debt.studentCode}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Lớp</span>
                  <span className={styles.infoValue}>{debt.className}</span>
                </div>
              </div>
            </div>

            {/* Invoice Info Card */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <FileTextIcon />
                <h3>Thông tin hóa đơn</h3>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Số hóa đơn</span>
                  <span className={styles.infoValue}>{debt.invoiceNumber}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Kỳ học</span>
                  <span className={styles.infoValue}>{debt.month}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Ngày đến hạn</span>
                  <span className={styles.infoValue}>
                    {new Date(debt.dueDate).toLocaleDateString('vi-VN')}
                  </span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Trạng thái</span>
                  <Badge
                    variant={
                      debt.status === 'overdue' ? 'danger' :
                      debt.status === 'partial' ? 'warning' : 'info'
                    }
                    style={{ backgroundColor: statusConfig.bgColor, color: statusConfig.color }}
                  >
                    {statusConfig.label}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Debt Breakdown Card */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <DollarIcon />
                <h3>Chi tiết công nợ</h3>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.amountRow}>
                  <span className={styles.amountLabel}>Số tiền gốc</span>
                  <span className={styles.amountValue}>{formatCurrency(debt.originalAmount)}</span>
                </div>
                <div className={styles.amountRow}>
                  <span className={styles.amountLabel}>Đã thanh toán</span>
                  <span className={styles.amountValueSuccess}>{formatCurrency(debt.paidAmount)}</span>
                </div>
                <div className={styles.divider}></div>
                <div className={styles.amountRow}>
                  <span className={styles.amountLabel}>Còn nợ</span>
                  <span className={styles.amountValueDanger}>{formatCurrency(debt.remainingAmount)}</span>
                </div>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{
                      width: `${(debt.paidAmount / debt.originalAmount) * 100}%`
                    }}
                  ></div>
                </div>
                <div className={styles.progressLabel}>
                  Đã thanh toán: {Math.round((debt.paidAmount / debt.originalAmount) * 100)}%
                </div>
              </div>
            </div>
          </div>

          <div className={styles.rightColumn}>
            {/* Timeline Card */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <ClockIcon />
                <h3>Lịch sử</h3>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.timeline}>
                  <div className={styles.timelineItem}>
                    <div className={styles.timelineDot}></div>
                    <div className={styles.timelineContent}>
                      <span className={styles.timelineDate}>
                        {new Date(debt.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                      <span className={styles.timelineTitle}>Tạo công nợ</span>
                      <span className={styles.timelineDesc}>
                        Hóa đơn {debt.invoiceNumber} được tạo
                      </span>
                    </div>
                  </div>

                  {debt.payments.map((payment, index) => (
                    <div key={payment.id} className={styles.timelineItem}>
                      <div className={`${styles.timelineDot} ${styles.success}`}></div>
                      <div className={styles.timelineContent}>
                        <span className={styles.timelineDate}>
                          {new Date(payment.date).toLocaleDateString('vi-VN')}
                        </span>
                        <span className={styles.timelineTitle}>Thanh toán</span>
                        <span className={styles.timelineDesc}>
                          {formatCurrency(payment.amount)} - {payment.method}
                          {payment.note && `: ${payment.note}`}
                        </span>
                      </div>
                    </div>
                  ))}

                  {debt.reminderCount > 0 && (
                    <div className={styles.timelineItem}>
                      <div className={`${styles.timelineDot} ${styles.warning}`}></div>
                      <div className={styles.timelineContent}>
                        <span className={styles.timelineDate}>
                          {debt.lastReminderDate && new Date(debt.lastReminderDate).toLocaleDateString('vi-VN')}
                        </span>
                        <span className={styles.timelineTitle}>Nhắc nợ</span>
                        <span className={styles.timelineDesc}>
                          Đã gửi {debt.reminderCount} lần nhắc nợ
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Notes Card */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <NoteIcon />
                <h3>Ghi chú</h3>
              </div>
              <div className={styles.cardBody}>
                <textarea
                  className={styles.textarea}
                  placeholder="Thêm ghi chú..."
                  rows={4}
                ></textarea>
                <Button variant="secondary" size="sm" className={styles.saveNoteBtn}>
                  Lưu ghi chú
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className={styles.modalOverlay} onClick={() => setShowPaymentModal(false)}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3>Ghi nhận thanh toán</h3>
              </div>
              <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Số tiền thanh toán (VNĐ)</label>
                  <input
                    type="number"
                    className={styles.input}
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    placeholder="Nhập số tiền"
                    max={debt.remainingAmount}
                  />
                  <span className={styles.hint}>
                    Số tiền tối đa: {formatCurrency(debt.remainingAmount)}
                  </span>
                </div>
              </div>
              <div className={styles.modalFooter}>
                <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
                  Hủy
                </Button>
                <Button variant="primary" onClick={handleRecordPayment}>
                  Xác nhận
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default DebtDetail;
