import { useMemo } from 'react';
import styles from './TuitionSummary.module.css';

// Icons
const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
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
    year: 'numeric',
  });
};

const TuitionSummary = ({ finance, student }) => {
  const tuitionData = useMemo(() => {
    if (!finance) return null;
    
    const tuitionAmount = finance.tuitionAmount || 0;
    const paidAmount = finance.paidAmount || 0;
    const debtAmount = finance.debtAmount || 0;
    const paymentPercentage = tuitionAmount > 0 ? (paidAmount / tuitionAmount) * 100 : 0;
    
    const dueDate = new Date(finance.dueDate);
    const today = new Date();
    const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    
    return {
      tuitionAmount,
      paidAmount,
      debtAmount,
      paymentPercentage,
      dueDate: finance.dueDate,
      daysUntilDue,
      status: finance.paymentStatus,
      scholarships: finance.scholarships || [],
      discounts: finance.discounts || [],
    };
  }, [finance]);

  if (!tuitionData) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
            <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"/>
          </svg>
          <h3>Không có dữ liệu học phí</h3>
          <p>Thông tin học phí của học sinh không có sẵn</p>
        </div>
      </div>
    );
  }

  const getStatusConfig = (status) => {
    const configs = {
      paid: { color: '#10B981', bgColor: '#ECFDF5', label: 'Đã thanh toán', icon: <CheckCircleIcon /> },
      partial: { color: '#F59E0B', bgColor: '#FFFBEB', label: 'Thanh toán một phần', icon: <ClockIcon /> },
      unpaid: { color: '#EF4444', bgColor: '#FEF2F2', label: 'Chưa thanh toán', icon: <AlertIcon /> },
    };
    return configs[status] || configs.unpaid;
  };

  const statusConfig = getStatusConfig(tuitionData.status);
  const isOverdue = tuitionData.daysUntilDue < 0 && tuitionData.status !== 'paid';
  const isDueSoon = tuitionData.daysUntilDue <= 7 && tuitionData.daysUntilDue >= 0 && tuitionData.status !== 'paid';

  return (
    <div className={styles.container}>
      {student && (
        <div className={styles.studentInfo}>
          <h4 className={styles.studentName}>{student.fullName}</h4>
          <span className={styles.studentClass}>{student.className}</span>
        </div>
      )}

      <div className={styles.statusSection}>
        <div 
          className={styles.statusBadge} 
          style={{ backgroundColor: statusConfig.bgColor, color: statusConfig.color }}
        >
          {statusConfig.icon}
          <span>{statusConfig.label}</span>
        </div>
      </div>

      <div className={styles.amountSection}>
        <div className={styles.amountRow}>
          <span className={styles.amountLabel}>Tổng học phí</span>
          <span className={styles.amountValue}>{formatCurrency(tuitionData.tuitionAmount)}</span>
        </div>
        <div className={styles.amountRow}>
          <span className={styles.amountLabel}>Đã thanh toán</span>
          <span className={`${styles.amountValue} ${styles.paid}`}>
            {formatCurrency(tuitionData.paidAmount)}
          </span>
        </div>
        {tuitionData.debtAmount > 0 && (
          <div className={styles.amountRow}>
            <span className={styles.amountLabel}>Còn nợ</span>
            <span className={`${styles.amountValue} ${styles.debt}`}>
              {formatCurrency(tuitionData.debtAmount)}
            </span>
          </div>
        )}
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressHeader}>
          <span>Tiến độ thanh toán</span>
          <span className={styles.progressPercent}>{tuitionData.paymentPercentage.toFixed(1)}%</span>
        </div>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ 
              width: `${tuitionData.paymentPercentage}%`,
              backgroundColor: statusConfig.color 
            }}
          />
        </div>
      </div>

      {tuitionData.status !== 'paid' && (
        <div className={`${styles.dueDateSection} ${isOverdue ? styles.overdue : ''} ${isDueSoon ? styles.dueSoon : ''}`}>
          <CalendarIcon />
          <div className={styles.dueDateContent}>
            <span className={styles.dueDateLabel}>Ngày đến hạn</span>
            <span className={styles.dueDateValue}>{formatDate(tuitionData.dueDate)}</span>
          </div>
          {tuitionData.daysUntilDue >= 0 && (
            <span className={styles.dueDaysCount}>
              Còn {tuitionData.daysUntilDue} ngày
            </span>
          )}
          {isOverdue && (
            <span className={styles.overdueLabel}>
              Quá hạn {Math.abs(tuitionData.daysUntilDue)} ngày
            </span>
          )}
        </div>
      )}

      {(tuitionData.scholarships.length > 0 || tuitionData.discounts.length > 0) && (
        <div className={styles.benefitsSection}>
          <h5 className={styles.sectionTitle}>Giảm trừ</h5>
          
          {tuitionData.scholarships.map((scholarship, index) => (
            <div key={`scholarship-${index}`} className={styles.benefitItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span className={styles.benefitName}>{scholarship.name}</span>
              <span className={styles.benefitValue}>-{formatCurrency(scholarship.value)}</span>
            </div>
          ))}
          
          {tuitionData.discounts.map((discount, index) => (
            <div key={`discount-${index}`} className={styles.benefitItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                <line x1="7" y1="7" x2="7.01" y2="7"/>
              </svg>
              <span className={styles.benefitName}>{discount.name}</span>
              <span className={styles.benefitValue}>-{formatCurrency(discount.value)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TuitionSummary;
