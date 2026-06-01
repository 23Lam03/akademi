import { useState, useMemo } from 'react';
import styles from './InvoiceTable.module.css';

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

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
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

const InvoiceTable = ({ 
  invoices = [], 
  students = [], 
  onView, 
  onPrint,
  onDelete,
  loading = false 
}) => {
  const [sortField, setSortField] = useState('issueDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedRows, setSelectedRows] = useState([]);

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.fullName : studentId;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      paid: { variant: 'success', label: 'Đã thanh toán' },
      pending: { variant: 'warning', label: 'Đang chờ' },
      overdue: { variant: 'danger', label: 'Quá hạn' },
      cancelled: { variant: 'default', label: 'Đã hủy' },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`${styles.badge} ${styles[config.variant]}`}>{config.label}</span>;
  };

  const sortedInvoices = useMemo(() => {
    return [...invoices].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (sortField === 'grandTotal') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });
  }, [invoices, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleSelectAll = () => {
    if (selectedRows.length === sortedInvoices.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(sortedInvoices.map(inv => inv.id));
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
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '150px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (invoices.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          <h3>Không có hóa đơn nào</h3>
          <p>Danh sách hóa đơn trống</p>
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
                  checked={selectedRows.length === sortedInvoices.length && sortedInvoices.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <th onClick={() => handleSort('invoiceNumber')} style={{ width: '140px' }}>
                <div className={styles.thContent}>
                  <span>Mã hóa đơn</span>
                  <SortIcon field="invoiceNumber" />
                </div>
              </th>
              <th onClick={() => handleSort('studentId')} style={{ width: '180px' }}>
                <div className={styles.thContent}>
                  <span>Học sinh</span>
                  <SortIcon field="studentId" />
                </div>
              </th>
              <th onClick={() => handleSort('issueDate')} style={{ width: '110px' }}>
                <div className={styles.thContent}>
                  <span>Ngày tạo</span>
                  <SortIcon field="issueDate" />
                </div>
              </th>
              <th onClick={() => handleSort('grandTotal')} style={{ width: '130px' }}>
                <div className={styles.thContent}>
                  <span>Tổng tiền</span>
                  <SortIcon field="grandTotal" />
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
            {sortedInvoices.map((invoice) => (
              <tr key={invoice.id} className={selectedRows.includes(invoice.id) ? styles.selectedRow : ''}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(invoice.id)}
                    onChange={() => handleSelectRow(invoice.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td>
                  <span className={styles.invoiceNumber}>{invoice.invoiceNumber}</span>
                </td>
                <td>
                  <span className={styles.studentName}>{getStudentName(invoice.studentId)}</span>
                </td>
                <td>
                  <span className={styles.date}>{formatDate(invoice.issueDate)}</span>
                </td>
                <td>
                  <span className={styles.amount}>{formatCurrency(invoice.grandTotal)}</span>
                </td>
                <td>{getStatusBadge(invoice.status)}</td>
                <td>
                  <div className={styles.actions}>
                    {onView && (
                      <button className={styles.actionBtn} onClick={() => onView(invoice)} title="Xem chi tiết">
                        <EyeIcon />
                      </button>
                    )}
                    {onPrint && (
                      <button className={styles.actionBtn} onClick={() => onPrint(invoice)} title="In hóa đơn">
                        <PrinterIcon />
                      </button>
                    )}
                    {onDelete && (
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(invoice)} title="Xóa">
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

export default InvoiceTable;
