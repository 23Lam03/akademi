import { useState } from 'react';
import styles from './ConflictTable.module.css';

const AlertIcon = ({ severity }) => {
  const icons = {
    critical: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L1 16H17L9 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 7V10M9 13H9.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    high: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L1 16H17L9 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 7V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="9" cy="13" r="0.5" fill="currentColor"/>
      </svg>
    ),
    medium: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="9" cy="12" r="0.5" fill="currentColor"/>
      </svg>
    ),
    low: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 13V9M9 6V6.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  };
  return <span className={styles.severityIcon}>{icons[severity] || icons.medium}</span>;
};

const CheckCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M5 8L7 10L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EyeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 8C2 8 4 3 8 3C12 3 14 8 14 8C14 8 12 13 8 13C4 13 2 8 2 8Z" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3 3L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const SeverityBadge = ({ severity }) => {
  const configs = {
    critical: { label: 'Nghiêm trọng', className: styles.severityCritical },
    high: { label: 'Cao', className: styles.severityHigh },
    medium: { label: 'Trung bình', className: styles.severityMedium },
    low: { label: 'Thấp', className: styles.severityLow },
  };
  const config = configs[severity] || configs.medium;
  return (
    <span className={`${styles.severityBadge} ${config.className}`}>
      <AlertIcon severity={severity} />
      {config.label}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const configs = {
    pending: { label: 'Chờ xử lý', className: styles.statusPending },
    resolved: { label: 'Đã giải quyết', className: styles.statusResolved },
    ignored: { label: 'Bỏ qua', className: styles.statusIgnored },
  };
  const config = configs[status] || configs.pending;
  return <span className={`${styles.statusBadge} ${config.className}`}>{config.label}</span>;
};

const EmptyState = () => (
  <tbody>
    <tr>
      <td colSpan="6" className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="2"/>
            <path d="M24 32L30 38L40 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p>Không có xung đột lịch học nào</p>
        </div>
      </td>
    </tr>
  </tbody>
);

const ConflictTable = ({ conflicts = [], onResolve, onIgnore }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'severity', direction: 'desc' });

  const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };

  const sortedConflicts = [...conflicts].sort((a, b) => {
    const aVal = sortConfig.key === 'severity' ? severityOrder[a.severity] : a[sortConfig.key];
    const bVal = sortConfig.key === 'severity' ? severityOrder[b.severity] : b[sortConfig.key];
    if (sortConfig.direction === 'asc') return aVal - bVal;
    return bVal - aVal;
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
    }));
  };

  const getConflictTypeLabel = (type) => {
    const labels = {
      teacher_room: 'GV - Phòng',
      teacher_teacher: 'GV - GV',
      room_room: 'Phòng - Phòng',
      class_room: 'Lớp - Phòng',
    };
    return labels[type] || type;
  };

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Mức độ</th>
            <th>Loại xung đột</th>
            <th>Mô tả</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        {conflicts.length === 0 ? (
          <EmptyState />
        ) : (
          <tbody>
            {sortedConflicts.map((conflict, index) => (
              <tr key={index} className={styles.row}>
                <td>
                  <SeverityBadge severity={conflict.severity} />
                </td>
                <td className={styles.typeCell}>{getConflictTypeLabel(conflict.type)}</td>
                <td className={styles.descCell}>{conflict.description}</td>
                <td>
                  <StatusBadge status={conflict.status || 'pending'} />
                </td>
                <td className={styles.actionsCell}>
                  {conflict.status === 'pending' && (
                    <>
                      <button
                        className={styles.resolveBtn}
                        onClick={() => onResolve?.(conflict)}
                      >
                        <CheckCircleIcon />
                        <span>Giải quyết</span>
                      </button>
                      <button
                        className={styles.ignoreBtn}
                        onClick={() => onIgnore?.(conflict)}
                      >
                        <EyeOffIcon />
                        <span>Bỏ qua</span>
                      </button>
                    </>
                  )}
                  {conflict.status === 'resolved' && (
                    <span className={styles.resolvedText}>Đã giải quyết</span>
                  )}
                  {conflict.status === 'ignored' && (
                    <span className={styles.ignoredText}>Đã bỏ qua</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
};

export default ConflictTable;
