import { useState, useMemo } from 'react';
import styles from './ScholarshipTable.module.css';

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

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const AwardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="6"/>
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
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

const ScholarshipTable = ({ 
  scholarships = [], 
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
      case 'excellent':
        return <StarIcon />;
      case 'talent':
        return <AwardIcon />;
      case 'needy':
        return <HeartIcon />;
      default:
        return null;
    }
  };

  const getTypeLabel = (type) => {
    const labels = {
      excellent: 'Xuất sắc',
      talent: 'Tài năng',
      needy: 'Hỗ trợ',
    };
    return labels[type] || type;
  };

  const getTypeColor = (type) => {
    const colors = {
      excellent: '#F59E0B',
      talent: '#8B5CF6',
      needy: '#EC4899',
    };
    return colors[type] || '#6B7280';
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { variant: 'success', label: 'Đang hoạt động' },
      expired: { variant: 'default', label: 'Hết hạn' },
      cancelled: { variant: 'danger', label: 'Đã hủy' },
    };
    const config = statusConfig[status] || statusConfig.active;
    return <span className={`${styles.badge} ${styles[config.variant]}`}>{config.label}</span>;
  };

  const sortedScholarships = useMemo(() => {
    return [...scholarships].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });
  }, [scholarships, sortField, sortOrder]);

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
              <div className={styles.skeletonCell} style={{ width: '180px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '150px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scholarships.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          <h3>Không có học bổng nào</h3>
          <p>Danh sách học bổng trống</p>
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
              <th onClick={() => handleSort('name')} style={{ width: '200px' }}>
                <div className={styles.thContent}>
                  <span>Tên học bổng</span>
                  <SortIcon field="name" />
                </div>
              </th>
              <th style={{ width: '120px' }}>
                <span>Loại</span>
              </th>
              <th onClick={() => handleSort('value')} style={{ width: '130px' }}>
                <div className={styles.thContent}>
                  <span>Giá trị</span>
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
            {sortedScholarships.map((scholarship) => (
              <tr key={scholarship.id}>
                <td>
                  <span className={styles.scholarshipName}>{scholarship.name}</span>
                </td>
                <td>
                  <div className={styles.typeCell}>
                    <span className={styles.typeIcon} style={{ color: getTypeColor(scholarship.type) }}>
                      {getTypeIcon(scholarship.type)}
                    </span>
                    <span>{getTypeLabel(scholarship.type)}</span>
                  </div>
                </td>
                <td>
                  <span className={styles.value}>{formatCurrency(scholarship.value)}</span>
                </td>
                <td>
                  <span className={styles.studentName}>{getStudentName(scholarship.studentId)}</span>
                </td>
                <td>
                  <span className={styles.academicYear}>{scholarship.academicYear}</span>
                </td>
                <td>{getStatusBadge(scholarship.status)}</td>
                <td>
                  <div className={styles.actions}>
                    {onView && (
                      <button className={styles.actionBtn} onClick={() => onView(scholarship)} title="Xem chi tiết">
                        <EyeIcon />
                      </button>
                    )}
                    {onEdit && (
                      <button className={styles.actionBtn} onClick={() => onEdit(scholarship)} title="Chỉnh sửa">
                        <EditIcon />
                      </button>
                    )}
                    {onDelete && (
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(scholarship)} title="Xóa">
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

export default ScholarshipTable;
