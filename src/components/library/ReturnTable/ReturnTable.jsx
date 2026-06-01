import { useState, useMemo } from 'react';
import styles from './ReturnTable.module.css';

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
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

const ReturnTable = ({
  returns = [],
  students = [],
  books = [],
  onView,
  isLoading = false,
}) => {
  const [sortField, setSortField] = useState('returnDate');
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

  const sortedReturns = useMemo(() => {
    const sorted = [...returns].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string' && sortField !== 'returnDate') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [returns, sortField, sortDirection]);

  const paginatedReturns = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedReturns.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedReturns, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(returns.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getConditionBadge = (condition) => {
    const conditionConfig = {
      good: { label: 'Tốt', className: styles.conditionGood },
      damaged: { label: 'Hỏng', className: styles.conditionDamaged },
    };
    const config = conditionConfig[condition] || conditionConfig.good;
    return <span className={`${styles.conditionBadge} ${config.className}`}>{config.label}</span>;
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
                <th>Mã phiếu</th>
                <th>Học sinh</th>
                <th>Sách</th>
                <th>Ngày trả</th>
                <th>Tình trạng</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i}>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonTextLarge} /></td>
                  <td><div className={styles.skeletonTextLarge} /></td>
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

  if (returns.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <polyline points="23 4 23 10 17 10"/>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
          </svg>
          <h3>Không có phiếu trả nào</h3>
          <p>Chưa có phiếu trả sách nào được ghi nhận</p>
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
              <SortHeader field="returnId" label="Mã phiếu" />
              <SortHeader field="studentId" label="Học sinh" />
              <SortHeader field="bookId" label="Sách" />
              <SortHeader field="returnDate" label="Ngày trả" />
              <SortHeader field="condition" label="Tình trạng" />
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedReturns.map((ret) => (
              <tr key={ret.id}>
                <td className={styles.returnIdCell}>{ret.returnId}</td>
                <td className={styles.studentCell}>
                  <span className={styles.studentName}>{studentMap[ret.studentId] || ret.studentId}</span>
                </td>
                <td className={styles.bookCell}>
                  <span className={styles.bookTitle}>{bookMap[ret.bookId] || ret.bookId}</span>
                </td>
                <td className={styles.dateCell}>{formatDate(ret.returnDate)}</td>
                <td>{getConditionBadge(ret.condition)}</td>
                <td className={styles.actionsCell}>
                  <button onClick={() => onView?.(ret)} className={styles.actionBtn} title="Xem chi tiết">
                    <EyeIcon />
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
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, returns.length)} của {returns.length} phiếu trả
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

export default ReturnTable;
