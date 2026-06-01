import { useState, useMemo } from 'react';
import styles from './AuthorTable.module.css';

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

const GlobeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const getCountryFlag = (country) => {
  const flags = {
    'Việt Nam': 'VN',
    'Hoa Kỳ': 'US',
    'Anh': 'GB',
    'Brazil': 'BR',
    'Israel': 'IL',
    'Hà Lan': 'NL',
    'Pháp': 'FR',
    'Đức': 'DE',
    'Nhật Bản': 'JP',
    'Trung Quốc': 'CN',
  };
  return flags[country] || 'UN';
};

const AuthorTable = ({ authors = [], onView, onEdit, onDelete, isLoading = false }) => {
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const sortedAuthors = useMemo(() => {
    const sorted = [...authors].sort((a, b) => {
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
  }, [authors, sortField, sortDirection]);

  const paginatedAuthors = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedAuthors.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedAuthors, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(authors.length / itemsPerPage);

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
      setSelectedAuthors(paginatedAuthors.map(author => author.id));
    } else {
      setSelectedAuthors([]);
    }
  };

  const handleSelectAuthor = (authorId) => {
    setSelectedAuthors(prev =>
      prev.includes(authorId)
        ? prev.filter(id => id !== authorId)
        : [...prev, authorId]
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
                <th>Tên tác giả</th>
                <th>Quốc gia</th>
                <th>Số sách</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i}>
                  <td><div className={styles.skeletonCheckbox} /></td>
                  <td><div className={styles.skeletonTextLarge} /></td>
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonNumber} /></td>
                  <td><div className={styles.skeletonActions} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (authors.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <h3>Không có tác giả nào</h3>
          <p>Thêm tác giả mới để bắt đầu quản lý</p>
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
                  checked={selectedAuthors.length === paginatedAuthors.length && paginatedAuthors.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <SortHeader field="name" label="Tên tác giả" />
              <SortHeader field="country" label="Quốc gia" />
              <SortHeader field="bookCount" label="Số sách" />
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedAuthors.map((author) => (
              <tr key={author.id} className={selectedAuthors.includes(author.id) ? styles.selectedRow : ''}>
                <td className={styles.checkboxCell}>
                  <input
                    type="checkbox"
                    checked={selectedAuthors.includes(author.id)}
                    onChange={() => handleSelectAuthor(author.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.nameCell}>
                  <div className={styles.authorInfo}>
                    <span className={styles.authorName}>{author.name}</span>
                    {author.deathYear && (
                      <span className={styles.authorYears}>
                        {author.birthYear} - {author.deathYear}
                      </span>
                    )}
                    {!author.deathYear && author.birthYear && (
                      <span className={styles.authorYears}>
                        Sinh năm {author.birthYear}
                      </span>
                    )}
                  </div>
                </td>
                <td>
                  <div className={styles.countryCell}>
                    <span className={styles.countryFlag}>{getCountryFlag(author.country)}</span>
                    <GlobeIcon />
                    <span>{author.country}</span>
                  </div>
                </td>
                <td className={styles.numberCell}>{author.bookCount}</td>
                <td className={styles.actionsCell}>
                  <button onClick={() => onView?.(author)} className={styles.actionBtn} title="Xem chi tiết">
                    <EyeIcon />
                  </button>
                  <button onClick={() => onEdit?.(author)} className={styles.actionBtn} title="Chỉnh sửa">
                    <EditIcon />
                  </button>
                  <button onClick={() => onDelete?.(author)} className={`${styles.actionBtn} ${styles.deleteBtn}`} title="Xóa">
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
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, authors.length)} của {authors.length} tác giả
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

export default AuthorTable;
