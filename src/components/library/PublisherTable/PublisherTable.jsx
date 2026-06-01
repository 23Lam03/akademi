import { useState, useMemo } from 'react';
import styles from './PublisherTable.module.css';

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

const MapPinIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const MailIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const PublisherTable = ({ publishers = [], onView, onEdit, onDelete, isLoading = false }) => {
  const [selectedPublishers, setSelectedPublishers] = useState([]);
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const sortedPublishers = useMemo(() => {
    const sorted = [...publishers].sort((a, b) => {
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
  }, [publishers, sortField, sortDirection]);

  const paginatedPublishers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedPublishers.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedPublishers, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(publishers.length / itemsPerPage);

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
      setSelectedPublishers(paginatedPublishers.map(pub => pub.id));
    } else {
      setSelectedPublishers([]);
    }
  };

  const handleSelectPublisher = (publisherId) => {
    setSelectedPublishers(prev =>
      prev.includes(publisherId)
        ? prev.filter(id => id !== publisherId)
        : [...prev, publisherId]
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
                <th>Tên NXB</th>
                <th>Địa chỉ</th>
                <th>Email</th>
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

  if (publishers.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          <h3>Không có nhà xuất bản nào</h3>
          <p>Thêm nhà xuất bản mới để bắt đầu quản lý</p>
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
                  checked={selectedPublishers.length === paginatedPublishers.length && paginatedPublishers.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <SortHeader field="name" label="Tên NXB" />
              <SortHeader field="address" label="Địa chỉ" />
              <SortHeader field="email" label="Email" />
              <SortHeader field="bookCount" label="Số sách" />
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedPublishers.map((publisher) => (
              <tr key={publisher.id} className={selectedPublishers.includes(publisher.id) ? styles.selectedRow : ''}>
                <td className={styles.checkboxCell}>
                  <input
                    type="checkbox"
                    checked={selectedPublishers.includes(publisher.id)}
                    onChange={() => handleSelectPublisher(publisher.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.nameCell}>
                  <span className={styles.publisherName}>{publisher.name}</span>
                  {publisher.website && (
                    <span className={styles.publisherWebsite}>{publisher.website}</span>
                  )}
                </td>
                <td>
                  <div className={styles.addressCell}>
                    <MapPinIcon />
                    <span>{publisher.address}</span>
                  </div>
                </td>
                <td>
                  <div className={styles.contactCell}>
                    <MailIcon />
                    <span>{publisher.email}</span>
                  </div>
                </td>
                <td className={styles.numberCell}>{publisher.bookCount}</td>
                <td className={styles.actionsCell}>
                  <button onClick={() => onView?.(publisher)} className={styles.actionBtn} title="Xem chi tiết">
                    <EyeIcon />
                  </button>
                  <button onClick={() => onEdit?.(publisher)} className={styles.actionBtn} title="Chỉnh sửa">
                    <EditIcon />
                  </button>
                  <button onClick={() => onDelete?.(publisher)} className={`${styles.actionBtn} ${styles.deleteBtn}`} title="Xóa">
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
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, publishers.length)} của {publishers.length} NXB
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

export default PublisherTable;
