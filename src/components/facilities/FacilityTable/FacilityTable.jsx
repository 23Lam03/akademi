import { useState, useMemo } from 'react';
import styles from './FacilityTable.module.css';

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

const FacilityTable = ({ facilities, onView, onEdit, onDelete, loading }) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [sortField, setSortField] = useState('roomCode');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const sortedFacilities = useMemo(() => {
    if (!facilities) return [];
    return [...facilities].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [facilities, sortField, sortOrder]);

  const paginatedFacilities = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedFacilities.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedFacilities, currentPage]);

  const totalPages = Math.ceil((facilities?.length || 0) / itemsPerPage);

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
      setSelectedRows(paginatedFacilities.map(f => f.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getTypeBadge = (type) => {
    const typeMap = {
      classroom: { label: 'Phòng học', class: styles.typeClassroom },
      computer_lab: { label: 'Phòng máy', class: styles.typeComputerLab },
      laboratory: { label: 'Lab', class: styles.typeLaboratory },
      library: { label: 'Thư viện', class: styles.typeLibrary },
      auditorium: { label: 'Hội trường', class: styles.typeAuditorium },
      gym: { label: 'Gym', class: styles.typeGym },
      cafeteria: { label: 'Căng tin', class: styles.typeCafeteria },
      office: { label: 'Văn phòng', class: styles.typeOffice },
      other: { label: 'Khác', class: styles.typeOther },
    };
    const info = typeMap[type] || { label: type, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      available: { label: 'Khả dụng', class: styles.statusAvailable },
      occupied: { label: 'Đang sử dụng', class: styles.statusOccupied },
      maintenance: { label: 'Bảo trì', class: styles.statusMaintenance },
      closed: { label: 'Đóng cửa', class: styles.statusClosed },
    };
    const info = statusMap[status] || { label: status, class: '' };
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

  if (!facilities || facilities.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <p>Không có cơ sở vật chất nào</p>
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
                  checked={selectedRows.length === paginatedFacilities.length && paginatedFacilities.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('roomCode')}>
                Mã phòng <SortIcon field="roomCode" />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('name')}>
                Tên phòng <SortIcon field="name" />
              </th>
              <th>Loại</th>
              <th className={styles.sortable} onClick={() => handleSort('capacity')}>
                Sức chứa <SortIcon field="capacity" />
              </th>
              <th>Tầng</th>
              <th className={styles.sortable} onClick={() => handleSort('status')}>
                Trạng thái <SortIcon field="status" />
              </th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedFacilities.map((facility) => (
              <tr key={facility.id} className={selectedRows.includes(facility.id) ? styles.selected : ''}>
                <td>
                  <input 
                    type="checkbox" 
                    checked={selectedRows.includes(facility.id)}
                    onChange={() => handleSelectRow(facility.id)}
                  />
                </td>
                <td className={styles.code}>{facility.roomCode}</td>
                <td className={styles.name}>{facility.name}</td>
                <td>{getTypeBadge(facility.type)}</td>
                <td>{facility.capacity}</td>
                <td>{facility.floor}</td>
                <td>{getStatusBadge(facility.status)}</td>
                <td className={styles.actions}>
                  <button 
                    className={styles.actionBtn} 
                    onClick={() => onView?.(facility)}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button 
                    className={styles.actionBtn} 
                    onClick={() => onEdit?.(facility)}
                    title="Chỉnh sửa"
                  >
                    <EditIcon />
                  </button>
                  <button 
                    className={`${styles.actionBtn} ${styles.deleteBtn}`} 
                    onClick={() => onDelete?.(facility)}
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
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, facilities.length)} của {facilities.length}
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

export default FacilityTable;
