import { useMemo } from 'react';
import Badge from '../../ui/Badge';
import { formatCurrency, formatDate } from '../../../utils/helpers';
import styles from './TuitionCard.module.css';

const TuitionCard = ({ tuition = [], student }) => {
  const tuitionStats = useMemo(() => {
    if (!tuition.length) {
      return {
        totalAmount: 0,
        paidAmount: 0,
        unpaidAmount: 0,
        paidPercent: 0,
        payments: [],
      };
    }

    const totalAmount = tuition.reduce((sum, t) => sum + t.amount, 0);
    const paidAmount = tuition
      .filter((t) => t.status === 'paid')
      .reduce((sum, t) => sum + t.amount, 0);
    const unpaidAmount = totalAmount - paidAmount;
    const paidPercent = totalAmount > 0 ? ((paidAmount / totalAmount) * 100).toFixed(0) : 0;

    const payments = tuition
      .filter((t) => t.status === 'paid' && t.paymentDate)
      .map((t) => ({
        id: t.id,
        date: t.paymentDate,
        amount: t.amount,
        method: t.paymentMethod,
        month: t.month,
        status: t.status,
      }))
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    return {
      totalAmount,
      paidAmount,
      unpaidAmount,
      paidPercent,
      payments,
    };
  }, [tuition]);

  const getOverallStatus = () => {
    const unpaid = tuitionStats.unpaidAmount;
    if (unpaid === 0) return { label: 'Da thanh toan', variant: 'success' };
    if (tuitionStats.paidPercent > 50) return { label: 'Mot phan', variant: 'warning' };
    return { label: 'Chua thanh toan', variant: 'danger' };
  };

  const status = getOverallStatus();

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconWrapper}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
          </div>
          <h3 className={styles.title}>Hoc phi</h3>
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <div className={styles.content}>
        <div className={styles.summaryGrid}>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Tong hoc phi</span>
            <span className={styles.summaryValue}>{formatCurrency(tuitionStats.totalAmount)}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Da thanh toan</span>
            <span className={`${styles.summaryValue} ${styles.paid}`}>
              {formatCurrency(tuitionStats.paidAmount)}
            </span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Con no</span>
            <span className={`${styles.summaryValue} ${styles.unpaid}`}>
              {formatCurrency(tuitionStats.unpaidAmount)}
            </span>
          </div>
        </div>

        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>Tien do thanh toan</span>
            <span className={styles.progressPercent}>{tuitionStats.paidPercent}%</span>
          </div>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${tuitionStats.paidPercent}%` }}
            />
          </div>
          <div className={styles.progressLegend}>
            <div className={styles.legendItem}>
              <div className={`${styles.legendDot} ${styles.paidDot}`} />
              <span>Da thanh toan ({tuitionStats.paidPercent}%)</span>
            </div>
            <div className={styles.legendItem}>
              <div className={`${styles.legendDot} ${styles.unpaidDot}`} />
              <span>Con no ({100 - tuitionStats.paidPercent}%)</span>
            </div>
          </div>
        </div>

        {tuitionStats.payments.length > 0 && (
          <div className={styles.historySection}>
            <h4 className={styles.sectionTitle}>Lich su thanh toan</h4>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Ngay</th>
                    <th>So tien</th>
                    <th>Phuong thuc</th>
                    <th>Trang thai</th>
                  </tr>
                </thead>
                <tbody>
                  {tuitionStats.payments.map((payment) => (
                    <tr key={payment.id}>
                      <td className={styles.dateCell}>
                        {formatDate(payment.date)}
                        <span className={styles.monthLabel}>{payment.month}</span>
                      </td>
                      <td className={styles.amountCell}>
                        {formatCurrency(payment.amount)}
                      </td>
                      <td>{payment.method || '-'}</td>
                      <td>
                        <Badge variant="success" size="sm">Da dong</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tuitionStats.payments.length === 0 && (
          <div className={styles.emptyHistory}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
            <p>Chua co lich su thanh toan</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TuitionCard;
