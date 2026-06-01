import { useState, useMemo } from 'react';
import styles from './FineTable.module.css';

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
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

const FineTable = ({
  fines = [],
  students = [],
  onView,
  onPay,
  onWaive,
  isLoading = false,
}) => {
  const [selectedFines, setSelectedFines] = useState([]);
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const studentMap = useMemo(() => {
    return students.reduce((acc, student) => {
      acc[student.id] = student.fullName;
      return acc;
    }, {});
  }, [students]);

  const sortedFines = useMemo(() => {
    const sorted = [...fines].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [fines, sortField, sortDirection]);

  const paginatedFines = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedFines.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedFines, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(fines.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedFines(paginatedFines.map(fine => fine.id));
    } else {
      setSelectedFines([]);
    }
  };

  const handleSelectFine = (fineId) => {
    setSelectedFines(prev =>
      prev.includes(fineId)
        ? prev.filter(id => id !== fineId)
        : [...prev, fineId]
    );
  };

  const getReasonBadge = (reason) => {
    const reasonConfig = {
      late: { label: 'Trễ', className: styles.reasonLate },
      damaged: { label: 'Hỏng', className: styles.reasonDamaged },
      lost: { label: 'Mất', className: styles.reasonLost },
    };
    const config = reasonConfig[reason] || reasonConfig.late;
    return <span className={`${styles.badge} ${config.className}`}>{config.label}</span>;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: 'Chưa đóng', className: styles.statusPending },
      paid: { label: 'Đã đóng', className: styles.statusPaid },
      waived: { label: 'Miễn phạt', className: styles.statusWaived },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`${styles.badge} ${config.className}`}>{config.label}</span>;
  };

  const SortHeader = ({ field, label }) => (
    <th onClick={() => handleSort(field)} className={styles.sortableHeader}>
      <span>{label}</span>
      {sortField === field ? (
        sortDirection === 'asc' ? <ChevronUpIcon /> : <ChevronDownIcon />
      ) : (
        <ChevronDownIcon />
      )}
    </th>
  );

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th></th>
                <th>Học sinh</th>
                <th>Lý do</th>
                <th>Số tiền</th>
                <th>Trạng thái</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i}>
                  <td><div className={styles.skeletonCheckbox} /></td>
                  <td><div className={styles.skeletonTextLarge} /></td>
                  <td><div className={styles.skeletonBadge} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonBadge} /></td>
                  <td><div className={styles.skeletonActions} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (fines.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <line x1="12" y1="1" x2="12" y2="23"/>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          <h3>Không có khoản phạt nào</h3>
          <p>Chưa có khoản phạt nào được ghi nhận</p>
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
              <th className={styles.checkboxCell}>
                <input
                  type="checkbox"
                  checked={selectedFines.length === paginatedFines.length && paginatedFines.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <SortHeader field="studentId" label="Học sinh" />
              <SortHeader field="reason" label="Lý do" />
              <SortHeader field="amount" label="Số tiền" />
              <SortHeader field="status" label="Trạng thái" />
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedFines.map((fine) => (
              <tr key={fine.id} className={selectedFines.includes(fine.id) ? styles.selectedRow : ''}>
                <td className={styles.checkboxCell}>
                  <input
                    type="checkbox"
                    checked={selectedFines.includes(fine.id)}
                    onChange={() => handleSelectFine(fine.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.studentCell}>
                  <span className={styles.studentName}>{studentMap[fine.studentId] || fine.studentId}</span>
                  <span className={styles.studentNote}>{formatDate(fine.dueDate)}</span>
                </td>
                <td>{getReasonBadge(fine.reason)}</td>
                <td className={styles.amountCell}>{formatCurrency(fine.amount)}</td>
                <td>{getStatusBadge(fine.status)}</td>
                <td className={styles.actionsCell}>
                  <button onClick={() => onView?.(fine)} className={styles.actionBtn} title="Xem chi tiết">
                    <EyeIcon />
                  </button>
                  {fine.status === 'pending' && (
                    <>
                      <button onClick={() => onPay?.(fine)} className={`${styles.actionBtn} ${styles.payBtn}`} title="Đóng phạt">
                        <CheckIcon />
                      </button>
                      <button onClick={() => onWaive?.(fine)} className={`${styles.actionBtn} ${styles.waiveBtn}`} title="Miễn phạt">
                        <XIcon />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, fines.length)} của {fines.length} khoản phạt
          </span>
          <div className={styles.paginationButtons}>
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className={styles.pageBtn}>
              Trước
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`${styles.pageBtn} ${currentPage === page ? styles.activePage : ''}`}
              >
                {page}
              </button>
            ))}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className={styles.pageBtn}>
              Sau
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FineTable;
