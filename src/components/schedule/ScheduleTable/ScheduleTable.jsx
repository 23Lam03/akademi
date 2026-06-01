import { useState, useMemo } from 'react';
import styles from './ScheduleTable.module.css';

const SubjectColors = {
  toan: '#3b82f6',
  van: '#8b5cf6',
  anh: '#10b981',
  ly: '#f59e0b',
  hoa: '#ef4444',
  sinh: '#06b6d4',
  su: '#6366f1',
  dia: '#14b8a6',
  gdcd: '#a855f7',
  cn: '#f97316',
  tin: '#64748b',
  td: '#22c55e',
  amnhac: '#ec4899',
  mythuat: '#f43f5e',
  qd: '#78716c',
};

const StatusBadge = ({ status }) => {
  const statusConfig = {
    active: { label: 'Hoạt động', className: styles.statusActive },
    inactive: { label: 'Không hoạt động', className: styles.statusInactive },
    pending: { label: 'Chờ duyệt', className: styles.statusPending },
  };
  const config = statusConfig[status] || statusConfig.active;
  return <span className={`${styles.statusBadge} ${config.className}`}>{config.label}</span>;
};

const SubjectBadge = ({ subjectName, subjectId }) => {
  const color = SubjectColors[subjectId] || '#64748b';
  return (
    <span className={styles.subjectBadge} style={{ '--subject-color': color }}>
      {subjectName}
    </span>
  );
};

const CheckboxIcon = ({ checked }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    {checked ? (
      <>
        <rect x="0.5" y="0.5" width="17" height="17" rx="4" fill="#3b82f6" stroke="#3b82f6"/>
        <path d="M5 9L7.5 11.5L13 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </>
    ) : (
      <rect x="0.5" y="0.5" width="17" height="17" rx="4" stroke="currentColor" fill="none"/>
    )}
  </svg>
);

const ChevronIcon = ({ direction, active }) => (
  <svg 
    width="16" 
    height="16" 
    viewBox="0 0 16 16" 
    fill="none"
    className={`${styles.sortIcon} ${active ? styles.sortIconActive : ''}`}
  >
    {direction === 'asc' ? (
      <path d="M8 4L12 8L8 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    ) : (
      <path d="M8 12L4 8L8 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    )}
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M9 4.5C5.5 4.5 2.5 9 1.5 9C2.5 9 5.5 13.5 9 13.5C12.5 13.5 15.5 9 16.5 9C15.5 9 12.5 4.5 9 4.5Z" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M12.5 2.5L15.5 5.5L6 15H3V12L12.5 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11 4L14 7" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M3 5H15M6 5V3C6 2.5 6.5 2 7 2H11C11.5 2 12 2.5 12 3V5M7 8V13M11 8V13M4 5L5 15C5 15.5 5.5 16 6 16H12C12.5 16 13 15.5 13 15L14 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LoadingSkeleton = () => (
  <tbody>
    {[...Array(5)].map((_, idx) => (
      <tr key={idx} className={styles.skeletonRow}>
        <td><div className={styles.skeletonCheckbox}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
        <td><div className={styles.skeleton}></div></td>
      </tr>
    ))}
  </tbody>
);

const EmptyState = () => (
  <tbody>
    <tr>
      <td colSpan="11" className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="12" width="48" height="40" rx="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M8 22H56" stroke="currentColor" strokeWidth="2"/>
            <path d="M20 8V16M44 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M24 32H40M32 32V48" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p>Không có lịch học nào được tìm thấy</p>
        </div>
      </td>
    </tr>
  </tbody>
);

const ScheduleTable = ({
  schedules = [],
  classes = [],
  subjects = [],
  teachers = [],
  rooms = [],
  onView,
  onEdit,
  onDelete,
  selectedIds = [],
  onSelect,
  isLoading = false,
}) => {
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const sortedSchedules = useMemo(() => {
    if (!schedules.length) return [];
    const sorted = [...schedules].sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [schedules, sortConfig]);

  const handleSelectAll = () => {
    if (selectedIds.length === schedules.length) {
      onSelect?.([]);
    } else {
      onSelect?.(schedules.map((s) => s.id));
    }
  };

  const handleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      onSelect?.(selectedIds.filter((sid) => sid !== id));
    } else {
      onSelect?.([...selectedIds, id]);
    }
  };

  const getRoomDisplay = (roomId) => {
    const room = rooms.find((r) => r.id === roomId || r.roomCode === roomId);
    return room ? `${room.roomCode} - ${room.roomName}` : roomId;
  };

  const dayNames = ['', 'Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkboxCol}>
              <button 
                className={styles.checkboxBtn} 
                onClick={handleSelectAll}
                aria-label="Chọn tất cả"
              >
                <CheckboxIcon checked={selectedIds.length === schedules.length && schedules.length > 0} />
              </button>
            </th>
            <th className={styles.sortable} onClick={() => handleSort('id')}>
              <span>Mã lịch</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'id'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('className')}>
              <span>Lớp</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'className'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('subjectName')}>
              <span>Môn học</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'subjectName'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('teacherName')}>
              <span>Giáo viên</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'teacherName'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('room')}>
              <span>Phòng</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'room'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('dayOfWeek')}>
              <span>Thứ</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'dayOfWeek'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('startTime')}>
              <span>Giờ BD</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'startTime'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('endTime')}>
              <span>Giờ KT</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'endTime'} />
            </th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        {isLoading ? (
          <LoadingSkeleton />
        ) : schedules.length === 0 ? (
          <EmptyState />
        ) : (
          <tbody>
            {sortedSchedules.map((schedule) => (
              <tr
                key={schedule.id}
                className={`${styles.row} ${selectedIds.includes(schedule.id) ? styles.rowSelected : ''}`}
              >
                <td>
                  <button
                    className={styles.checkboxBtn}
                    onClick={() => handleSelectOne(schedule.id)}
                    aria-label="Chọn"
                  >
                    <CheckboxIcon checked={selectedIds.includes(schedule.id)} />
                  </button>
                </td>
                <td className={styles.codeCell}>{schedule.id}</td>
                <td>{schedule.className}</td>
                <td>
                  <SubjectBadge subjectName={schedule.subjectName} subjectId={schedule.subjectId} />
                </td>
                <td>{schedule.teacherName}</td>
                <td>{schedule.room}</td>
                <td>{dayNames[schedule.dayOfWeek] || schedule.dayName}</td>
                <td>{schedule.startTime}</td>
                <td>{schedule.endTime}</td>
                <td>
                  <StatusBadge status={schedule.status || 'active'} />
                </td>
                <td className={styles.actionsCell}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(schedule)}
                    aria-label="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onEdit?.(schedule)}
                    aria-label="Sửa"
                  >
                    <EditIcon />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(schedule)}
                    aria-label="Xóa"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
};

export default ScheduleTable;
