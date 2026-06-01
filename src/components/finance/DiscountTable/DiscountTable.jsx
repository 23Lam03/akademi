import { useState, useMemo } from 'react';
import styles from './DiscountTable.module.css';

// Icons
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

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const TagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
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

const DiscountTable = ({ 
  discounts = [], 
  students = [], 
  onView, 
  onEdit,
  onDelete,
  loading = false 
}) => {
  const [sortField, setSortField] = useState('academicYear');
  const [sortOrder, setSortOrder] = useState('desc');

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.fullName : studentId;
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'sibling':
        return <UsersIcon />;
      case 'early_payment':
        return <CalendarIcon />;
      case 'special':
        return <TagIcon />;
      default:
        return null;
    }
  };

  const getTypeLabel = (type) => {
    const labels = {
      sibling: 'Anh chị em',
      early_payment: 'Thanh toán sớm',
      special: 'Đặc biệt',
    };
    return labels[type] || type;
  };

  const getTypeColor = (type) => {
    const colors = {
      sibling: '#3B82F6',
      early_payment: '#10B981',
      special: '#8B5CF6',
    };
    return colors[type] || '#6B7280';
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { variant: 'success', label: 'Đang hoạt động' },
      used: { variant: 'info', label: 'Đã sử dụng' },
      expired: { variant: 'default', label: 'Hết hạn' },
    };
    const config = statusConfig[status] || statusConfig.active;
    return <span className={`${styles.badge} ${styles[config.variant]}`}>{config.label}</span>;
  };

  const sortedDiscounts = useMemo(() => {
    return [...discounts].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (sortField === 'value') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });
  }, [discounts, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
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
              <div className={styles.skeletonCell} style={{ width: '150px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
              <div className={styles.skeletonCell} style={{ width: '150px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (discounts.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
            <line x1="7" y1="7" x2="7.01" y2="7"/>
          </svg>
          <h3>Không có giảm giá nào</h3>
          <p>Danh sách giảm giá trống</p>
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
              <th onClick={() => handleSort('name')} style={{ width: '180px' }}>
                <div className={styles.thContent}>
                  <span>Tên</span>
                  <SortIcon field="name" />
                </div>
              </th>
              <th style={{ width: '130px' }}>
                <span>Loại</span>
              </th>
              <th onClick={() => handleSort('value')} style={{ width: '100px' }}>
                <div className={styles.thContent}>
                  <span>Giá trị (%)</span>
                  <SortIcon field="value" />
                </div>
              </th>
              <th onClick={() => handleSort('studentId')} style={{ width: '180px' }}>
                <div className={styles.thContent}>
                  <span>Học sinh</span>
                  <SortIcon field="studentId" />
                </div>
              </th>
              <th onClick={() => handleSort('academicYear')} style={{ width: '130px' }}>
                <div className={styles.thContent}>
                  <span>Năm học</span>
                  <SortIcon field="academicYear" />
                </div>
              </th>
              <th style={{ width: '120px' }}>
                <span>Trạng thái</span>
              </th>
              <th style={{ width: '100px' }}>
                <span>Thao tác</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedDiscounts.map((discount) => (
              <tr key={discount.id}>
                <td>
                  <span className={styles.discountName}>{discount.name}</span>
                </td>
                <td>
                  <div className={styles.typeCell}>
                    <span className={styles.typeIcon} style={{ color: getTypeColor(discount.type) }}>
                      {getTypeIcon(discount.type)}
                    </span>
                    <span>{getTypeLabel(discount.type)}</span>
                  </div>
                </td>
                <td>
                  <span className={styles.value}>{discount.value}%</span>
                </td>
                <td>
                  <span className={styles.studentName}>{getStudentName(discount.studentId)}</span>
                </td>
                <td>
                  <span className={styles.academicYear}>{discount.academicYear}</span>
                </td>
                <td>{getStatusBadge(discount.status)}</td>
                <td>
                  <div className={styles.actions}>
                    {onView && (
                      <button className={styles.actionBtn} onClick={() => onView(discount)} title="Xem chi tiết">
                        <EyeIcon />
                      </button>
                    )}
                    {onEdit && (
                      <button className={styles.actionBtn} onClick={() => onEdit(discount)} title="Chỉnh sửa">
                        <EditIcon />
                      </button>
                    )}
                    {onDelete && (
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(discount)} title="Xóa">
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

export default DiscountTable;
