import { useState } from 'react';
import Badge from '../../ui/Badge';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './TeacherTable.module.css';

const TeacherTable = ({
  teachers = [],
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
      const allIds = teachers.map((t) => t.id);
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
        return <Badge variant="success" size="sm" dot>Đang dạy</Badge>;
      case 'inactive':
        return <Badge variant="warning" size="sm" dot>Tạm nghỉ</Badge>;
      case 'onleave':
        return <Badge variant="info" size="sm" dot>Nghỉ phép</Badge>;
      case 'retired':
        return <Badge variant="default" size="sm" dot>Đã nghỉ</Badge>;
      default:
        return <Badge variant="default" size="sm">{status}</Badge>;
    }
  };

  const getSubjectBadge = (subjectName) => {
    const subjectColors = {
      'Toán học': '#3B82F6',
      'Ngữ văn': '#10B981',
      'Tiếng Anh': '#F59E0B',
      'Vật lý': '#8B5CF6',
      'Hóa học': '#EF4444',
      'Sinh học': '#22C55E',
      'Lịch sử': '#F97316',
      'Địa lý': '#06B6D4',
      'Giáo dục công dân': '#EC4899',
      'Tin học': '#6366F1',
      'Thể dục': '#84CC16',
      'Âm nhạc': '#D946EF',
    };
    const color = subjectColors[subjectName] || '#6B7280';
    return (
      <span className={styles.subjectBadge} style={{ backgroundColor: `${color}20`, color }}>
        {subjectName}
      </span>
    );
  };

  const formatSalary = (salary) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(salary);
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
        <td><div className={styles.skeletonText} style={{ width: '80px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '150px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '100px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '40px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '80px' }} /></td>
        <td><div className={styles.skeletonText} style={{ width: '70px' }} /></td>
        <td><div className={styles.skeletonActions} /></td>
      </tr>
    ));
  };

  const isAllSelected = teachers.length > 0 && displaySelectedIds.length === teachers.length;

  if (!loading && teachers.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Không có giáo viên nào"
          description="Không tìm thấy giáo viên phù hợp với yêu cầu của bạn."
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
              className={`${styles.sortable} ${sortConfig?.key === 'teacherCode' ? styles.sorted : ''}`}
              onClick={() => handleSort('teacherCode')}
            >
              <span>Mã GV</span>
              {renderSortIcon('teacherCode')}
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'fullName' ? styles.sorted : ''}`}
              onClick={() => handleSort('fullName')}
            >
              <span>Họ tên</span>
              {renderSortIcon('fullName')}
            </th>
            <th>Môn học</th>
            <th>Email</th>
            <th>SĐT</th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'experienceYears' ? styles.sorted : ''}`}
              onClick={() => handleSort('experienceYears')}
            >
              <span>Kinh nghiệm</span>
              {renderSortIcon('experienceYears')}
            </th>
            <th
              className={`${styles.sortable} ${sortConfig?.key === 'salary' ? styles.sorted : ''}`}
              onClick={() => handleSort('salary')}
            >
              <span>Lương CB</span>
              {renderSortIcon('salary')}
            </th>
            <th>Trạng thái</th>
            <th className={styles.actionsCol}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            renderSkeletonRows()
          ) : (
            teachers.map((teacher) => (
              <tr
                key={teacher.id}
                className={`${styles.row} ${displaySelectedIds.includes(teacher.id) ? styles.selected : ''}`}
                onClick={() => onViewDetail?.(teacher)}
              >
                <td
                  className={styles.checkboxCol}
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={displaySelectedIds.includes(teacher.id)}
                    onChange={() => handleSelectOne(teacher.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td>
                  <div
                    className={styles.avatarWrapper}
                    style={{ backgroundColor: getInitialsColor(teacher.fullName) }}
                  >
                    <span className={styles.avatarInitials}>
                      {teacher.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                </td>
                <td className={styles.codeCell}>{teacher.teacherCode}</td>
                <td className={styles.nameCell}>{teacher.fullName}</td>
                <td>{getSubjectBadge(teacher.subjectName)}</td>
                <td className={styles.emailCell}>{teacher.email}</td>
                <td>{teacher.phone}</td>
                <td>
                  <span className={styles.experience}>
                    {teacher.experienceYears} năm
                  </span>
                </td>
                <td className={styles.salaryCell}>{formatSalary(teacher.salary)}</td>
                <td>{getStatusBadge(teacher.status)}</td>
                <td className={styles.actionsCell} onClick={(e) => e.stopPropagation()}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(teacher)}
                    title="Xem chi tiết"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onEdit?.(teacher)}
                    title="Chỉnh sửa"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(teacher)}
                    title="Xóa"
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

export default TeacherTable;
