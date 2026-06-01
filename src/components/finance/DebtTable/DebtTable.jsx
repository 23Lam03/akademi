import { useState, useMemo } from 'react';
import styles from './DebtTable.module.css';

// Icons
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const BellIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const ChevronUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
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

const DebtTable = ({ 
  debts = [], 
  students = [], 
  onView, 
  onSendReminder,
  loading = false 
}) => {
  const [sortField, setSortField] = useState('dueDate');
  const [sortOrder, setSortOrder] = useState('asc');

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.fullName : studentId;
  };

  const getWarningIcon = (level) => {
    const colors = {
      critical: '#DC2626',
      high: '#F59E0B',
      medium: '#3B82F6',
      low: '#10B981',
    };
    return (
      <span 
        className={styles.warningDot} 
        style={{ backgroundColor: colors[level] || colors.low }}
        title={`Mức cảnh báo: ${level}`}
      />
    );
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      overdue: { variant: 'danger', label: 'Quá hạn' },
      due_soon: { variant: 'warning', label: 'Sắp đến hạn' },
      paid: { variant: 'success', label: 'Đã thanh toán' },
    };
    const config = statusConfig[status] || statusConfig.due_soon;
    return <span className={`${styles.badge} ${styles[config.variant]}`}>{config.label}</span>;
  };

  const sortedDebts = useMemo(() => {
    return [...debts].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (sortField === 'remainingAmount') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });
  }, [debts, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <ChevronUpIcon /> : <ChevronDownIcon />;
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          {[...Array(5)].map((_, i) => (
            <div key={i} className={styles.skeletonRow}>
              <div className={styles.skeletonCell} style={{ width: '150px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (debts.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <h3>Không có công nợ nào</h3>
          <p>Danh sách công nợ trống</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: '200px' }}>
                <span>Học sinh</span>
              </th>
              <th style={{ width: '120px' }}>
                <span>Mã hóa đơn</span>
              </th>
              <th onClick={() => handleSort('amount')} style={{ width: '130px' }}>
                <div className={styles.thContent}>
                  <span>Tổng nợ</span>
                  <SortIcon field="amount" />
                </div>
              </th>
              <th style={{ width: '130px' }}>
                <span>Đã trả</span>
              </th>
              <th onClick={() => handleSort('remainingAmount')} style={{ width: '130px' }}>
                <div className={styles.thContent}>
                  <span>Còn nợ</span>
                  <SortIcon field="remainingAmount" />
                </div>
              </th>
              <th onClick={() => handleSort('dueDate')} style={{ width: '110px' }}>
                <div className={styles.thContent}>
                  <span>Ngày đến hạn</span>
                  <SortIcon field="dueDate" />
                </div>
              </th>
              <th style={{ width: '110px' }}>
                <span>Trạng thái</span>
              </th>
              <th style={{ width: '100px' }}>
                <span>Thao tác</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedDebts.map((debt) => (
              <tr key={debt.id}>
                <td>
                  <div className={styles.studentCell}>
                    {getWarningIcon(debt.warningLevel)}
                    <span className={styles.studentName}>{getStudentName(debt.studentId)}</span>
                  </div>
                </td>
                <td>
                  <span className={styles.invoiceId}>{debt.invoiceId}</span>
                </td>
                <td>
                  <span className={styles.amount}>{formatCurrency(debt.amount)}</span>
                </td>
                <td>
                  <span className={styles.paidAmount}>{formatCurrency(debt.paidAmount)}</span>
                </td>
                <td>
                  <span className={styles.remainingAmount}>{formatCurrency(debt.remainingAmount)}</span>
                </td>
                <td>
                  <div className={styles.dateCell}>
                    <span className={styles.date}>{formatDate(debt.dueDate)}</span>
                    {debt.overdueDays > 0 && (
                      <span className={styles.overdueDays}>+{debt.overdueDays} ngày</span>
                    )}
                  </div>
                </td>
                <td>{getStatusBadge(debt.status)}</td>
                <td>
                  <div className={styles.actions}>
                    {onView && (
                      <button className={styles.actionBtn} onClick={() => onView(debt)} title="Xem chi tiết">
                        <EyeIcon />
                      </button>
                    )}
                    {onSendReminder && debt.status !== 'paid' && (
                      <button className={styles.actionBtn} onClick={() => onSendReminder(debt)} title="Gửi nhắc nợ">
                        <BellIcon />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DebtTable;
