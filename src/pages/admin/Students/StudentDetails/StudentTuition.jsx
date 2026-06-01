import { useState, useMemo } from 'react';
import { Card, Badge, Button } from '../../../../components/ui';
import { mockTuition } from '../../../../data/mock/mockTuition';
import styles from './StudentTuition.module.css';

const MoneyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const PrinterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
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

const StudentTuition = ({ studentId, studentName }) => {
  const [filterStatus, setFilterStatus] = useState('all');

  const studentTuition = useMemo(() => {
    return mockTuition.filter(t => t.studentId === studentId);
  }, [studentId]);

  const filteredTuition = useMemo(() => {
    if (filterStatus === 'all') return studentTuition;
    return studentTuition.filter(t => t.status === filterStatus);
  }, [studentTuition, filterStatus]);

  const totals = useMemo(() => {
    const total = studentTuition.reduce((sum, t) => sum + t.amount, 0);
    const paid = studentTuition.filter(t => t.status === 'paid').reduce((sum, t) => sum + t.amount, 0);
    const partial = studentTuition.filter(t => t.status === 'partial').reduce((sum, t) => sum + (t.amount / 2), 0);
    const unpaid = total - paid - partial;
    return { total, paid, partial, unpaid };
  }, [studentTuition]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'paid':
        return <Badge variant="success">Đã đóng</Badge>;
      case 'partial':
        return <Badge variant="warning">Còn nợ</Badge>;
      case 'unpaid':
        return <Badge variant="danger">Chưa đóng</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch (method) {
      case 'Chuyển khoản':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
        );
      case 'Tiền mặt':
        return (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        );
      default:
        return null;
    }
  };

  const handlePrintReceipt = (payment) => {
    alert(`In biên nhận cho khoản thu tháng ${payment.month}`);
  };

  const handleDownloadReceipt = (payment) => {
    alert(`Tải biên nhận cho khoản thu tháng ${payment.month}`);
  };

  return (
    <div className={styles.tuitionContainer}>
      <div className={styles.kpiRow}>
        <Card className={styles.kpiCard}>
          <Card.Body className={styles.kpiBody}>
            <div className={styles.kpiIcon} style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
              <MoneyIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiLabel}>Tổng học phí</span>
              <span className={styles.kpiValue}>{formatCurrency(totals.total)}</span>
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.kpiCard}>
          <Card.Body className={styles.kpiBody}>
            <div className={styles.kpiIcon} style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
              <CheckCircleIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiLabel}>Đã đóng</span>
              <span className={styles.kpiValue} style={{ color: '#22c55e' }}>{formatCurrency(totals.paid)}</span>
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.kpiCard}>
          <Card.Body className={styles.kpiBody}>
            <div className={styles.kpiIcon} style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
              <AlertCircleIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiLabel}>Còn nợ</span>
              <span className={styles.kpiValue} style={{ color: '#f59e0b' }}>{formatCurrency(totals.unpaid)}</span>
            </div>
          </Card.Body>
        </Card>
      </div>

      <Card className={styles.tableCard}>
        <Card.Header className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Lịch sử thanh toán học phí</h3>
          <div className={styles.tableControls}>
            <div className={styles.filterButtons}>
              <button
                className={`${styles.filterBtn} ${filterStatus === 'all' ? styles.active : ''}`}
                onClick={() => setFilterStatus('all')}
              >
                Tất cả
              </button>
              <button
                className={`${styles.filterBtn} ${filterStatus === 'paid' ? styles.active : ''}`}
                onClick={() => setFilterStatus('paid')}
              >
                Đã đóng
              </button>
              <button
                className={`${styles.filterBtn} ${filterStatus === 'partial' ? styles.active : ''}`}
                onClick={() => setFilterStatus('partial')}
              >
                Còn nợ
              </button>
              <button
                className={`${styles.filterBtn} ${filterStatus === 'unpaid' ? styles.active : ''}`}
                onClick={() => setFilterStatus('unpaid')}
              >
                Chưa đóng
              </button>
            </div>
          </div>
        </Card.Header>
        <Card.Body className={styles.tableBody}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Tháng</th>
                  <th>Số tiền</th>
                  <th>Ngày thanh toán</th>
                  <th>Phương thức</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredTuition.length > 0 ? (
                  filteredTuition.map((payment) => (
                    <tr key={payment.id}>
                      <td className={styles.monthCell}>
                        <span className={styles.monthLabel}>
                          Tháng {parseInt(payment.month.split('-')[1])}/{payment.month.split('-')[0]}
                        </span>
                      </td>
                      <td className={styles.amountCell}>
                        {formatCurrency(payment.amount)}
                      </td>
                      <td className={styles.dateCell}>
                        {formatDate(payment.paymentDate)}
                      </td>
                      <td>
                        <div className={styles.methodCell}>
                          {getPaymentMethodIcon(payment.paymentMethod)}
                          <span>{payment.paymentMethod || '-'}</span>
                        </div>
                      </td>
                      <td>{getStatusBadge(payment.status)}</td>
                      <td>
                        <div className={styles.actions}>
                          {payment.status === 'paid' && (
                            <>
                              <button
                                className={styles.actionBtn}
                                onClick={() => handlePrintReceipt(payment)}
                                title="In biên nhận"
                              >
                                <PrinterIcon />
                              </button>
                              <button
                                className={styles.actionBtn}
                                onClick={() => handleDownloadReceipt(payment)}
                                title="Tải biên nhận"
                              >
                                <DownloadIcon />
                              </button>
                            </>
                          )}
                          {payment.status !== 'paid' && (
                            <Button variant="primary" size="sm">
                              Thu tiền
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className={styles.emptyCell}>
                      Không có dữ liệu thanh toán
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>

      <Card className={styles.summaryCard}>
        <Card.Header className={styles.summaryHeader}>
          <h3 className={styles.summaryTitle}>Tóm tắt tình trạng học phí</h3>
        </Card.Header>
        <Card.Body className={styles.summaryBody}>
          <div className={styles.summaryContent}>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Tổng số tháng phải đóng:</span>
              <span className={styles.summaryValue}>{studentTuition.length} tháng</span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Số tháng đã đóng đủ:</span>
              <span className={styles.summaryValue}>
                {studentTuition.filter(t => t.status === 'paid').length} tháng
              </span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Số tháng còn nợ:</span>
              <span className={styles.summaryValue}>
                {studentTuition.filter(t => t.status !== 'paid').length} tháng
              </span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Tỷ lệ thanh toán:</span>
              <span className={styles.summaryValue}>
                {totals.total > 0 
                  ? ((totals.paid / totals.total) * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default StudentTuition;
