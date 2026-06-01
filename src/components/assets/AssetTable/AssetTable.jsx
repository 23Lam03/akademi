import { useState, useMemo } from 'react';
import styles from './AssetTable.module.css';

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const ChevronUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const AssetTable = ({ assets, onView, onEdit, onDelete, loading }) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [sortField, setSortField] = useState('assetCode');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const sortedAssets = useMemo(() => {
    if (!assets) return [];
    return [...assets].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [assets, sortField, sortOrder]);

  const paginatedAssets = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedAssets.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedAssets, currentPage]);

  const totalPages = Math.ceil((assets?.length || 0) / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(paginatedAssets.map(a => a.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      in_use: { label: 'Đang sử dụng', class: styles.statusInUse },
      available: { label: 'Khả dụng', class: styles.statusAvailable },
      maintenance: { label: 'Bảo trì', class: styles.statusMaintenance },
      broken: { label: 'Hỏng', class: styles.statusBroken },
      disposed: { label: 'Đã thanh lý', class: styles.statusDisposed },
    };
    const info = statusMap[status] || { label: status, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getConditionBadge = (condition) => {
    const conditionMap = {
      good: { label: 'Tốt', class: styles.conditionGood },
      fair: { label: 'Trung bình', class: styles.conditionFair },
      poor: { label: 'Kém', class: styles.conditionPoor },
      maintenance: { label: 'Bảo trì', class: styles.conditionMaintenance },
    };
    const info = conditionMap[condition] || { label: condition, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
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
            <div key={i} className={styles.skeletonRow} />
          ))}
        </div>
      </div>
    );
  }

  if (!assets || assets.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
          </svg>
          <p>Không có tài sản nào</p>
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
              <th className={styles.checkboxCol}>
                <input 
                  type="checkbox" 
                  checked={selectedRows.length === paginatedAssets.length && paginatedAssets.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('assetCode')}>
                Mã tài sản <SortIcon field="assetCode" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('name')}>
                Tên tài sản <SortIcon field="name" />
              </th>
              <th>Loại</th>
              <th className={styles.sortable} onClick={() => handleSort('location')}>
                Vị trí <SortIcon field="location" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('purchaseDate')}>
                Ngày mua <SortIcon field="purchaseDate" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('currentValue')}>
                Giá trị <SortIcon field="currentValue" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('status')}>
                Trạng thái <SortIcon field="status" />
              </th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedAssets.map((asset) => (
              <tr key={asset.id} className={selectedRows.includes(asset.id) ? styles.selected : ''}>
                <td>
                  <input 
                    type="checkbox" 
                    checked={selectedRows.includes(asset.id)}
                    onChange={() => handleSelectRow(asset.id)}
                  />
                </td>
                <td className={styles.code}>{asset.assetCode}</td>
                <td className={styles.name}>{asset.name}</td>
                <td>
                  <span className={styles.categoryBadge}>
                    {asset.category === 'electronics' && 'Điện tử'}
                    {asset.category === 'furniture' && 'Nội thất'}
                    {asset.category === 'equipment' && 'Thiết bị'}
                    {asset.category === 'vehicle' && 'Phương tiện'}
                    {asset.category === 'sports' && 'Thể thao'}
                    {asset.category === 'other' && 'Khác'}
                  </span>
                </td>
                <td>{asset.location}</td>
                <td>{formatDate(asset.purchaseDate)}</td>
                <td className={styles.value}>{formatCurrency(asset.currentValue)}</td>
                <td>
                  {getStatusBadge(asset.status)}
                  <div className={styles.condition}>
                    {getConditionBadge(asset.condition)}
                  </div>
                </td>
                <td className={styles.actions}>
                  <button 
                    className={styles.actionBtn} 
                    onClick={() => onView?.(asset)}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button 
                    className={styles.actionBtn} 
                    onClick={() => onEdit?.(asset)}
                    title="Chỉnh sửa"
                  >
                    <EditIcon />
                  </button>
                  <button 
                    className={`${styles.actionBtn} ${styles.deleteBtn}`} 
                    onClick={() => onDelete?.(asset)}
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
          <span className={styles.pageInfo}>
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, assets.length)} của {assets.length}
          </span>
          <div className={styles.pageButtons}>
            <button 
              className={styles.pageBtn}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
            >
              Đầu
            </button>
            <button 
              className={styles.pageBtn}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
            >
              Trước
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                className={`${styles.pageBtn} ${currentPage === i + 1 ? styles.activePage : ''}`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button 
              className={styles.pageBtn}
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              Sau
            </button>
            <button 
              className={styles.pageBtn}
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(totalPages)}
            >
              Cuối
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssetTable;
