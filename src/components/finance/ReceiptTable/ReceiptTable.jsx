import { useState, useMemo } from 'react';
import styles from './ReceiptTable.module.css';

// Icons
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const PrinterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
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
  </svg>
);

const CardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1" y="4" width="22" height="16" rx="2"/>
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

const ReceiptTable = ({ 
  receipts = [], 
  students = [], 
  onView, 
  onPrint,
  loading = false 
}) => {
  const [sortField, setSortField] = useState('paymentDate');
  const [sortOrder, setSortOrder] = useState('desc');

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

  const sortedReceipts = useMemo(() => {
    return [...receipts].sort((a, b) => {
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
  }, [receipts, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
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
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '150px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (receipts.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"/>
            <path d="M8 10h8"/>
            <path d="M8 14h4"/>
          </svg>
          <h3>Không có biên lai nào</h3>
          <p>Danh sách biên lai trống</p>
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
              <th onClick={() => handleSort('receiptNumber')} style={{ width: '140px' }}>
                <div className={styles.thContent}>
                  <span>Mã biên lai</span>
                  <SortIcon field="receiptNumber" />
                </div>
              </th>
              <th onClick={() => handleSort('studentId')} style={{ width: '180px' }}>
                <div className={styles.thContent}>
                  <span>Học sinh</span>
                  <SortIcon field="studentId" />
                </div>
              </th>
              <th onClick={() => handleSort('paymentDate')} style={{ width: '110px' }}>
                <div className={styles.thContent}>
                  <span>Ngày</span>
                  <SortIcon field="paymentDate" />
                </div>
              </th>
              <th onClick={() => handleSort('amount')} style={{ width: '130px' }}>
                <div className={styles.thContent}>
                  <span>Số tiền</span>
                  <SortIcon field="amount" />
                </div>
              </th>
              <th style={{ width: '130px' }}>
                <span>Phương thức</span>
              </th>
              <th style={{ width: '100px' }}>
                <span>Thao tác</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedReceipts.map((receipt) => (
              <tr key={receipt.id}>
                <td>
                  <span className={styles.receiptNumber}>{receipt.receiptNumber}</span>
                </td>
                <td>
                  <span className={styles.studentName}>{getStudentName(receipt.studentId)}</span>
                </td>
                <td>
                  <span className={styles.date}>{formatDate(receipt.paymentDate)}</span>
                </td>
                <td>
                  <span className={styles.amount}>{formatCurrency(receipt.amount)}</span>
                </td>
                <td>
                  <div className={styles.methodCell}>
                    {getMethodIcon(receipt.paymentMethod)}
                    <span>{getMethodLabel(receipt.paymentMethod)}</span>
                  </div>
                </td>
                <td>
                  <div className={styles.actions}>
                    {onView && (
                      <button className={styles.actionBtn} onClick={() => onView(receipt)} title="Xem chi tiết">
                        <EyeIcon />
                      </button>
                    )}
                    {onPrint && (
                      <button className={styles.actionBtn} onClick={() => onPrint(receipt)} title="In biên lai">
                        <PrinterIcon />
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

export default ReceiptTable;
