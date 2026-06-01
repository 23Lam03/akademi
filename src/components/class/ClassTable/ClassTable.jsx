import { useState } from 'react';
import Badge from '../../ui/Badge';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './ClassTable.module.css';

const ClassTable = ({
  classes = [],
  onView,
  onEdit,
  onDelete,
  selectedIds = [],
  onSelect,
  sortConfig,
  onSort,
  loading = false,
}) => {
  const [localSelectedIds, setLocalSelectedIds] = useState([]);

  const displaySelectedIds = selectedIds.length > 0 ? selectedIds : localSelectedIds;

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = classes.map((c) => c.id);
      setLocalSelectedIds(allIds);
      onSelect?.(allIds);
    } else {
      setLocalSelectedIds([]);
      onSelect?.([]);
    }
  };

  const handleSelectOne = (id) => {
    const newSelected = displaySelectedIds.includes(id)
      ? displaySelectedIds.filter((i) => i !== id)
      : [...displaySelectedIds, id];
    setLocalSelectedIds(newSelected);
    onSelect?.(newSelected);
  };

  const getInitialsColor = (name) => {
    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm" dot>Hoat dong</Badge>;
      case 'inactive':
        return <Badge variant="warning" size="sm" dot>Khong hoat dong</Badge>;
      case 'archived':
        return <Badge variant="default" size="sm" dot>Dong</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const handleSort = (key) => {
    if (onSort) {
      const newDirection =
        sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
      onSort({ key, direction: newDirection });
    }
  };

  const renderSortIcon = (key) => {
    if (!sortConfig || sortConfig?.key !== key) {
      return (
        <svg className={styles.sortIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 10l5 5 5-5" />
          <path d="M7 14l5-5 5 5" opacity="0.3" />
        </svg>
      );
    }
    return sortConfig.direction === 'asc' ? (
      <svg className={`${styles.sortIcon} ${styles.sortActive}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 10l5 5 5-5" />
      </svg>
    ) : (
      <svg className={`${styles.sortIcon} ${styles.sortActive}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 14l5-5 5 5" />
      </svg>
    );
  };

  const renderSkeletonRows = () => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <tr key={idx} className={styles.skeletonRow}>
        <td><div className={styles.skeletonCheckbox} /></td>
        <td><div className={styles.skeletonText} style={{ width: '60px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '80px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '50px' }} /></td>
        <td><div className={styles.skeletonAvatar} /></td>
        <td><div className={styles.skeletonText} style={{ width: '40px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '50px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '100px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '70px' }} /></td>
        <td><div className={styles.skeletonActions} /></td>
      </tr>
    ));
  };

  const isAllSelected = classes.length > 0 && displaySelectedIds.length === classes.length;

  if (!loading && classes.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Khong co lop hoc nao"
          description="Khong tim thay lop hoc phu hop voi yeu cau cua ban."
        />
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkboxCol}>
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleSelectAll}
                className={styles.checkbox}
              />
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'classCode' ? styles.sorted : ''}`}
              onClick={() => handleSort('classCode')}
            >
              <span>Ma lop</span>
              {renderSortIcon('classCode')}
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'className' ? styles.sorted : ''}`}
              onClick={() => handleSort('className')}
            >
              <span>Ten lop</span>
              {renderSortIcon('className')}
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'grade' ? styles.sorted : ''}`}
              onClick={() => handleSort('grade')}
            >
              <span>Khoi</span>
              {renderSortIcon('grade')}
            </th>
            <th>GVCN</th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'studentCount' ? styles.sorted : ''}`}
              onClick={() => handleSort('studentCount')}
            >
              <span>Si so</span>
              {renderSortIcon('studentCount')}
            </th>
            <th>Phong hoc</th>
            <th>Nam hoc</th>
            <th>Trang thai</th>
            <th className={styles.actionsCol}>Thao tac</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            renderSkeletonRows()
          ) : (
            classes.map((cls) => (
              <tr
                key={cls.id}
                className={`${styles.row} ${displaySelectedIds.includes(cls.id) ? styles.selected : ''}`}
              >
                <td className={styles.checkboxCol} onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={displaySelectedIds.includes(cls.id)}
                    onChange={() => handleSelectOne(cls.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.codeCell}>{cls.classCode}</td>
                <td className={styles.nameCell}>{cls.className}</td>
                <td>Khoi {cls.grade}</td>
                <td>
                  <div className={styles.teacherCell}>
                    <div
                      className={styles.avatarWrapper}
                      style={{ backgroundColor: getInitialsColor(cls.homeroomTeacherName) }}
                    >
                      <span className={styles.avatarInitials}>
                        {cls.homeroomTeacherName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                    <span className={styles.teacherName}>{cls.homeroomTeacherName || '-'}</span>
                  </div>
                </td>
                <td>{cls.studentCount || 0}</td>
                <td>{cls.room || '-'}</td>
                <td>{cls.academicYear || '-'}</td>
                <td>{getStatusBadge(cls.status)}</td>
                <td className={styles.actionsCell}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(cls)}
                    title="Xem chi tiet"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onEdit?.(cls)}
                    title="Chinh sua"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(cls)}
                    title="Xoa"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ClassTable;
