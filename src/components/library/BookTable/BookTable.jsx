import { useState, useMemo } from 'react';
import styles from './BookTable.module.css';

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
    <line x1="10" y1="11" x2="10" y2="17"/>
    <line x1="14" y1="11" x2="14" y2="17"/>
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

const BookTable = ({
  books = [],
  categories = [],
  authors = [],
  publishers = [],
  onView,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [sortField, setSortField] = useState('title');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const categoryMap = useMemo(() => {
    return categories.reduce((acc, cat) => {
      acc[cat.id] = cat.name;
      return acc;
    }, {});
  }, [categories]);

  const authorMap = useMemo(() => {
    return authors.reduce((acc, author) => {
      acc[author.id] = author.name;
      return acc;
    }, {});
  }, [authors]);

  const publisherMap = useMemo(() => {
    return publishers.reduce((acc, pub) => {
      acc[pub.id] = pub.name;
      return acc;
    }, {});
  }, [publishers]);

  const sortedBooks = useMemo(() => {
    const sorted = [...books].sort((a, b) => {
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
  }, [books, sortField, sortDirection]);

  const paginatedBooks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedBooks.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedBooks, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(books.length / itemsPerPage);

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
      setSelectedBooks(paginatedBooks.map(book => book.id));
    } else {
      setSelectedBooks([]);
    }
  };

  const handleSelectBook = (bookId) => {
    setSelectedBooks(prev =>
      prev.includes(bookId)
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    );
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      available: { label: 'Có sẵn', className: styles.statusAvailable },
      low: { label: 'Sắp hết', className: styles.statusLow },
      out: { label: 'Hết', className: styles.statusOut },
    };
    const config = statusConfig[status] || statusConfig.available;
    return <span className={`${styles.statusBadge} ${config.className}`}>{config.label}</span>;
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
                <th>ISBN</th>
                <th>Tên sách</th>
                <th>Danh mục</th>
                <th>Tác giả</th>
                <th>NXB</th>
                <th>Số lượng</th>
                <th>Có sẵn</th>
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
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonText} /></td>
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

  if (books.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          <h3>Không có sách nào</h3>
          <p>Thêm sách mới để bắt đầu quản lý thư viện</p>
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
                  checked={selectedBooks.length === paginatedBooks.length && paginatedBooks.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <SortHeader field="isbn" label="ISBN" />
              <SortHeader field="title" label="Tên sách" />
              <SortHeader field="categoryId" label="Danh mục" />
              <SortHeader field="authorId" label="Tác giả" />
              <SortHeader field="publisherId" label="NXB" />
              <SortHeader field="totalCopies" label="Số lượng" />
              <SortHeader field="availableCopies" label="Có sẵn" />
              <SortHeader field="status" label="Trạng thái" />
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBooks.map((book) => (
              <tr key={book.id} className={selectedBooks.includes(book.id) ? styles.selectedRow : ''}>
                <td className={styles.checkboxCell}>
                  <input
                    type="checkbox"
                    checked={selectedBooks.includes(book.id)}
                    onChange={() => handleSelectBook(book.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.isbnCell}>{book.isbn}</td>
                <td className={styles.titleCell}>
                  <div className={styles.bookInfo}>
                    <img src={book.coverImage} alt={book.title} className={styles.bookCover} />
                    <div className={styles.bookDetails}>
                      <span className={styles.bookTitle}>{book.title}</span>
                      <span className={styles.bookYear}>{book.publishYear}</span>
                    </div>
                  </div>
                </td>
                <td>{categoryMap[book.categoryId] || '-'}</td>
                <td>{authorMap[book.authorId] || '-'}</td>
                <td>{publisherMap[book.publisherId] || '-'}</td>
                <td className={styles.numberCell}>{book.totalCopies}</td>
                <td className={styles.numberCell}>{book.availableCopies}</td>
                <td>{getStatusBadge(book.status)}</td>
                <td className={styles.actionsCell}>
                  <button
                    onClick={() => onView?.(book)}
                    className={styles.actionBtn}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    onClick={() => onEdit?.(book)}
                    className={styles.actionBtn}
                    title="Chỉnh sửa"
                  >
                    <EditIcon />
                  </button>
                  <button
                    onClick={() => onDelete?.(book)}
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    title="Xóa"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, books.length)} của {books.length} sách
          </span>
          <div className={styles.paginationButtons}>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={styles.pageBtn}
            >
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
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={styles.pageBtn}
            >
              Sau
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookTable;
