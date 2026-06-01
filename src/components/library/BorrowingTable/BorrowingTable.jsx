import { useState, useMemo } from 'react';
import styles from './BorrowingTable.module.css';

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const RotateIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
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

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const getDaysOverdue = (dueDate) => {
  if (!dueDate) return 0;
  const today = new Date();
  const due = new Date(dueDate);
  const diff = Math.floor((today - due) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
};

const BorrowingTable = ({
  borrowings = [],
  students = [],
  books = [],
  onView,
  onReturn,
  onDelete,
  isLoading = false,
}) => {
  const [selectedBorrowings, setSelectedBorrowings] = useState([]);
  const [sortField, setSortField] = useState('borrowDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const studentMap = useMemo(() => {
    return students.reduce((acc, student) => {
      acc[student.id] = student.fullName;
      return acc;
    }, {});
  }, [students]);

  const bookMap = useMemo(() => {
    return books.reduce((acc, book) => {
      acc[book.id] = book.title;
      return acc;
    }, {});
  }, [books]);

  const sortedBorrowings = useMemo(() => {
    const sorted = [...borrowings].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string' && sortField !== 'borrowDate' && sortField !== 'dueDate') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [borrowings, sortField, sortDirection]);

  const paginatedBorrowings = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedBorrowings.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedBorrowings, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(borrowings.length / itemsPerPage);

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
      setSelectedBorrowings(paginatedBorrowings.map(b => b.id));
    } else {
      setSelectedBorrowings([]);
    }
  };

  const handleSelectBorrowing = (id) => {
    setSelectedBorrowings(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const getStatusBadge = (status, dueDate) => {
    const statusConfig = {
      borrowed: { label: 'Đang mượn', className: styles.statusBorrowed },
      returned: { label: 'Đã trả', className: styles.statusReturned },
      overdue: { label: 'Quá hạn', className: styles.statusOverdue },
      lost: { label: 'Mất', className: styles.statusLost },
    };
    const config = statusConfig[status] || statusConfig.borrowed;
    const daysOverdue = status === 'overdue' ? getDaysOverdue(dueDate) : 0;
    return (
      <span className={`${styles.statusBadge} ${config.className}`}>
        {config.label}
        {daysOverdue > 0 && <span className={styles.overdueCount}>({daysOverdue} ngày)</span>}
      </span>
    );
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
                <th>Mã phiếu</th>
                <th>Học sinh</th>
                <th>Sách</th>
                <th>Ngày mượn</th>
                <th>Hạn trả</th>
                <th>Trạng thái</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i}>
                  <td><div className={styles.skeletonCheckbox} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonTextLarge} /></td>
                  <td><div className={styles.skeletonTextLarge} /></td>
                  <td><div className={styles.skeletonText} /></td>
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

  if (borrowings.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          <h3>Không có phiếu mượn nào</h3>
          <p>Tạo phiếu mượn mới để bắt đầu quản lý</p>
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
                  checked={selectedBorrowings.length === paginatedBorrowings.length && paginatedBorrowings.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <SortHeader field="borrowId" label="Mã phiếu" />
              <SortHeader field="studentId" label="Học sinh" />
              <SortHeader field="bookId" label="Sách" />
              <SortHeader field="borrowDate" label="Ngày mượn" />
              <SortHeader field="dueDate" label="Hạn trả" />
              <SortHeader field="status" label="Trạng thái" />
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBorrowings.map((borrowing) => (
              <tr key={borrowing.id} className={selectedBorrowings.includes(borrowing.id) ? styles.selectedRow : ''}>
                <td className={styles.checkboxCell}>
                  <input
                    type="checkbox"
                    checked={selectedBorrowings.includes(borrowing.id)}
                    onChange={() => handleSelectBorrowing(borrowing.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.borrowIdCell}>{borrowing.borrowId}</td>
                <td className={styles.studentCell}>
                  <span className={styles.studentName}>{studentMap[borrowing.studentId] || borrowing.studentId}</span>
                </td>
                <td className={styles.bookCell}>
                  <span className={styles.bookTitle}>{bookMap[borrowing.bookId] || borrowing.bookId}</span>
                </td>
                <td className={styles.dateCell}>{formatDate(borrowing.borrowDate)}</td>
                <td className={`${styles.dateCell} ${borrowing.status === 'overdue' ? styles.overdueDate : ''}`}>
                  {formatDate(borrowing.dueDate)}
                </td>
                <td>{getStatusBadge(borrowing.status, borrowing.dueDate)}</td>
                <td className={styles.actionsCell}>
                  <button onClick={() => onView?.(borrowing)} className={styles.actionBtn} title="Xem chi tiết">
                    <EyeIcon />
                  </button>
                  {borrowing.status === 'borrowed' || borrowing.status === 'overdue' ? (
                    <button onClick={() => onReturn?.(borrowing)} className={`${styles.actionBtn} ${styles.returnBtn}`} title="Trả sách">
                      <RotateIcon />
                    </button>
                  ) : null}
                  <button onClick={() => onDelete?.(borrowing)} className={`${styles.actionBtn} ${styles.deleteBtn}`} title="Xóa">
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, borrowings.length)} của {borrowings.length} phiếu mượn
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

export default BorrowingTable;
