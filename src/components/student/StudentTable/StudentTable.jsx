import { useState } from 'react';
import Avatar from '../../ui/Avatar';
import Badge from '../../ui/Badge';
import EmptyState from '../../common/EmptyState/EmptyState';
import { formatDate } from '../../../utils/helpers';
import styles from './StudentTable.module.css';

const StudentTable = ({
  students = [],
  onView,
  onEdit,
  onDelete,
  onSelect,
  selectedIds = [],
  sortConfig,
  onSort,
  onViewDetail,
  loading = false,
}) => {
  const [localSelectedIds, setLocalSelectedIds] = useState([]);

  const displaySelectedIds = selectedIds.length > 0 ? selectedIds : localSelectedIds;

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = students.map((s) => s.id);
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

  const getScoreColor = (score) => {
    if (score >= 8.5) return styles.scoreExcellent;
    if (score >= 7.0) return styles.scoreGood;
    if (score >= 5.5) return styles.scoreAverage;
    return styles.scorePoor;
  };

  const getTuitionStatusBadge = (status) => {
    switch (status) {
      case 'paid':
        return <Badge variant="success" size="sm">Da dong</Badge>;
      case 'partial':
        return <Badge variant="warning" size="sm">Mot phan</Badge>;
      case 'unpaid':
        return <Badge variant="danger" size="sm">Chua dong</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm" dot>Dang hoc</Badge>;
      case 'inactive':
        return <Badge variant="warning" size="sm" dot>Tam nghi</Badge>;
      case 'graduated':
        return <Badge variant="info" size="sm" dot>Tot nghiep</Badge>;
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
        <td><div className={styles.skeletonAvatar} /></td>
        <td><div className={styles.skeletonText} style={{ width: '60px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '120px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '50px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '40px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '150px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '100px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '40px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '70px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '70px' }} /></td>
        <td><div className={styles.skeletonActions} /></td>
      </tr>
    ));
  };

  const isAllSelected = students.length > 0 && displaySelectedIds.length === students.length;

  if (!loading && students.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Khong co hoc sinh nao"
          description="Khong tim thay hoc sinh phu hop voi yeu cau cua ban."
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
            <th></th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'studentCode' ? styles.sorted : ''}`}
              onClick={() => handleSort('studentCode')}
            >
              <span>Ma HS</span>
              {renderSortIcon('studentCode')}
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'fullName' ? styles.sorted : ''}`}
              onClick={() => handleSort('fullName')}
            >
              <span>Ho ten</span>
              {renderSortIcon('fullName')}
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'className' ? styles.sorted : ''}`}
              onClick={() => handleSort('className')}
            >
              <span>Lop</span>
              {renderSortIcon('className')}
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'gender' ? styles.sorted : ''}`}
              onClick={() => handleSort('gender')}
            >
              <span>Gioi tinh</span>
              {renderSortIcon('gender')}
            </th>
            <th>Email</th>
            <th>SDT</th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'averageScore' ? styles.sorted : ''}`}
              onClick={() => handleSort('averageScore')}
            >
              <span>Diem TB</span>
              {renderSortIcon('averageScore')}
            </th>
            <th>Hoc phi</th>
            <th>Trang thai</th>
            <th className={styles.actionsCol}>Thao tac</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            renderSkeletonRows()
          ) : (
            students.map((student) => (
              <tr
                key={student.id}
                className={`${styles.row} ${displaySelectedIds.includes(student.id) ? styles.selected : ''}`}
                onClick={() => onViewDetail?.(student)}
              >
                <td
                  className={styles.checkboxCol}
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={displaySelectedIds.includes(student.id)}
                    onChange={() => handleSelectOne(student.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td>
                  <div
                    className={styles.avatarWrapper}
                    style={{ backgroundColor: getInitialsColor(student.fullName) }}
                  >
                    <span className={styles.avatarInitials}>
                      {student.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                </td>
                <td className={styles.codeCell}>{student.studentCode}</td>
                <td className={styles.nameCell}>{student.fullName}</td>
                <td>{student.className}</td>
                <td>{student.gender}</td>
                <td className={styles.emailCell}>{student.email}</td>
                <td>{student.phone}</td>
                <td>
                  <span className={`${styles.score} ${getScoreColor(student.averageScore)}`}>
                    {student.averageScore?.toFixed(1) || '-'}
                  </span>
                </td>
                <td>{getTuitionStatusBadge(student.tuitionStatus)}</td>
                <td>{getStatusBadge(student.status)}</td>
                <td className={styles.actionsCell} onClick={(e) => e.stopPropagation()}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(student)}
                    title="Xem chi tiet"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onEdit?.(student)}
                    title="Chinh sua"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(student)}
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

export default StudentTable;
