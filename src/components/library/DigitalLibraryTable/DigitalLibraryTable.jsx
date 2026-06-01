import { useState, useMemo } from 'react';
import styles from './DigitalLibraryTable.module.css';

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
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

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const getFileIcon = (type) => {
  const icons = {
    pdf: { label: 'PDF', color: '#DC2626' },
    docx: { label: 'DOCX', color: '#2563EB' },
    pptx: { label: 'PPTX', color: '#EA580C' },
    video: { label: 'VIDEO', color: '#7C3AED' },
  };
  return icons[type] || { label: 'FILE', color: '#6B7280' };
};

const DigitalLibraryTable = ({
  digitalItems = [],
  onView,
  onDownload,
  onDelete,
  isLoading = false,
}) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortField, setSortField] = useState('uploadDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const sortedItems = useMemo(() => {
    const sorted = [...digitalItems].sort((a, b) => {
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
  }, [digitalItems, sortField, sortDirection]);

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedItems.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedItems, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(digitalItems.length / itemsPerPage);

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
      setSelectedItems(paginatedItems.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (itemId) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getTypeBadge = (type) => {
    const config = getFileIcon(type);
    return (
      <span className={styles.typeBadge} style={{ backgroundColor: `${config.color}15`, color: config.color }}>
        {config.label}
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
                <th>Tên tài liệu</th>
                <th>Loại</th>
                <th>Dung lượng</th>
                <th>Ngày tải lên</th>
                <th>Lượt xem</th>
                <th>Lượt tải</th>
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
                  <td><div className={styles.skeletonText} /></td>
                  <td><div className={styles.skeletonNumber} /></td>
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

  if (digitalItems.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
            <polyline points="13 2 13 9 20 9"/>
          </svg>
          <h3>Không có tài liệu nào</h3>
          <p>Thêm tài liệu số để bắt đầu quản lý thư viện số</p>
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
                  checked={selectedItems.length === paginatedItems.length && paginatedItems.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <SortHeader field="title" label="Tên tài liệu" />
              <SortHeader field="type" label="Loại" />
              <SortHeader field="fileSize" label="Dung lượng" />
              <SortHeader field="uploadDate" label="Ngày tải lên" />
              <SortHeader field="viewCount" label="Lượt xem" />
              <SortHeader field="downloadCount" label="Lượt tải" />
              <th className={styles.actionsHeader}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedItems.map((item) => (
              <tr key={item.id} className={selectedItems.includes(item.id) ? styles.selectedRow : ''}>
                <td className={styles.checkboxCell}>
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => handleSelectItem(item.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.titleCell}>
                  <span className={styles.itemTitle}>{item.title}</span>
                  <span className={styles.itemTags}>
                    {item.tags?.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className={styles.tag}>#{tag}</span>
                    ))}
                  </span>
                </td>
                <td>{getTypeBadge(item.type)}</td>
                <td className={styles.sizeCell}>{formatFileSize(item.fileSize)}</td>
                <td className={styles.dateCell}>{formatDate(item.uploadDate)}</td>
                <td className={styles.countCell}>{item.viewCount?.toLocaleString() || 0}</td>
                <td className={styles.countCell}>{item.downloadCount?.toLocaleString() || 0}</td>
                <td className={styles.actionsCell}>
                  <button onClick={() => onView?.(item)} className={styles.actionBtn} title="Xem">
                    <EyeIcon />
                  </button>
                  <button onClick={() => onDownload?.(item)} className={`${styles.actionBtn} ${styles.downloadBtn}`} title="Tải xuống">
                    <DownloadIcon />
                  </button>
                  <button onClick={() => onDelete?.(item)} className={`${styles.actionBtn} ${styles.deleteBtn}`} title="Xóa">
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
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, digitalItems.length)} của {digitalItems.length} tài liệu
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

export default DigitalLibraryTable;
