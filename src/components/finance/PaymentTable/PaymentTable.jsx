import { useState, useMemo } from 'react';
import styles from './PaymentTable.module.css';

// Icons
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const CashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1" y="4" width="22" height="16" rx="2"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const BankIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 21h18"/>
    <path d="M3 10h18"/>
    <path d="M5 6l7-3 7 3"/>
    <path d="M4 10v11"/>
    <path d="M20 10v11"/>
    <path d="M8 14v3"/>
    <path d="M12 14v3"/>
    <path d="M16 14v3"/>
  </svg>
);

const CardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
    <line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);

const WalletIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
    <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"/>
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

const PaymentTable = ({ 
  payments = [], 
  students = [], 
  onView, 
  onEdit, 
  onDelete,
  loading = false 
}) => {
  const [sortField, setSortField] = useState('paymentDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedRows, setSelectedRows] = useState([]);

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.fullName : studentId;
  };

  const getMethodIcon = (method) => {
    switch (method) {
      case 'cash':
        return <CashIcon />;
      case 'bank_transfer':
        return <BankIcon />;
      case 'card':
        return <CardIcon />;
      case 'e_wallet':
        return <WalletIcon />;
      default:
        return null;
    }
  };

  const getMethodLabel = (method) => {
    const labels = {
      cash: 'Tiền mặt',
      bank_transfer: 'Chuyển khoản',
      card: 'Thẻ',
      e_wallet: 'Ví điện tử',
    };
    return labels[method] || method;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { variant: 'success', label: 'Hoàn thành' },
      pending: { variant: 'warning', label: 'Đang chờ' },
      failed: { variant: 'danger', label: 'Thất bại' },
      refunded: { variant: 'default', label: 'Đã hoàn tiền' },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`${styles.badge} ${styles[config.variant]}`}>{config.label}</span>;
  };

  const sortedPayments = useMemo(() => {
    return [...payments].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (sortField === 'amount') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });
  }, [payments, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleSelectAll = () => {
    if (selectedRows.length === sortedPayments.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(sortedPayments.map(p => p.id));
    }
  };

  const handleSelectRow = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(rowId => rowId !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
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
              <div className={styles.skeletonCell} style={{ width: '40px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '150px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (payments.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
            <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"/>
          </svg>
          <h3>Không có thanh toán nào</h3>
          <p>Danh sách thanh toán trống</p>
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
              <th style={{ width: '40px' }}>
                <input
                  type="checkbox"
                  checked={selectedRows.length === sortedPayments.length && sortedPayments.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <th onClick={() => handleSort('id')} style={{ width: '120px' }}>
                <div className={styles.thContent}>
                  <span>Mã thanh toán</span>
                  <SortIcon field="id" />
                </div>
              </th>
              <th onClick={() => handleSort('studentId')} style={{ width: '180px' }}>
                <div className={styles.thContent}>
                  <span>Học sinh</span>
                  <SortIcon field="studentId" />
                </div>
              </th>
              <th onClick={() => handleSort('amount')} style={{ width: '130px' }}>
                <div className={styles.thContent}>
                  <span>Số tiền</span>
                  <SortIcon field="amount" />
                </div>
              </th>
              <th onClick={() => handleSort('paymentDate')} style={{ width: '110px' }}>
                <div className={styles.thContent}>
                  <span>Ngày</span>
                  <SortIcon field="paymentDate" />
                </div>
              </th>
              <th style={{ width: '130px' }}>
                <span>Phương thức</span>
              </th>
              <th style={{ width: '100px' }}>
                <span>Trạng thái</span>
              </th>
              <th style={{ width: '100px' }}>
                <span>Thao tác</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedPayments.map((payment) => (
              <tr key={payment.id} className={selectedRows.includes(payment.id) ? styles.selectedRow : ''}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(payment.id)}
                    onChange={() => handleSelectRow(payment.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td>
                  <span className={styles.paymentId}>{payment.id}</span>
                </td>
                <td>
                  <span className={styles.studentName}>{getStudentName(payment.studentId)}</span>
                </td>
                <td>
                  <span className={styles.amount}>{formatCurrency(payment.amount)}</span>
                </td>
                <td>
                  <span className={styles.date}>{formatDate(payment.paymentDate)}</span>
                </td>
                <td>
                  <div className={styles.methodCell}>
                    {getMethodIcon(payment.paymentMethod)}
                    <span>{getMethodLabel(payment.paymentMethod)}</span>
                  </div>
                </td>
                <td>{getStatusBadge(payment.status)}</td>
                <td>
                  <div className={styles.actions}>
                    {onView && (
                      <button className={styles.actionBtn} onClick={() => onView(payment)} title="Xem chi tiết">
                        <EyeIcon />
                      </button>
                    )}
                    {onEdit && (
                      <button className={styles.actionBtn} onClick={() => onEdit(payment)} title="Chỉnh sửa">
                        <EditIcon />
                      </button>
                    )}
                    {onDelete && (
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(payment)} title="Xóa">
                        <TrashIcon />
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

export default PaymentTable;
