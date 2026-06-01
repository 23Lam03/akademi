import { useState, useMemo } from 'react';
import styles from './RoomTable.module.css';

const ChevronIcon = ({ direction, active }) => (
  <svg 
    width="16" height="16" viewBox="0 0 16 16" fill="none"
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

const ClassroomIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <rect x="3" y="4" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3 8H15" stroke="currentColor" strokeWidth="1.5"/>
    <rect x="5" y="10" width="3" height="2" stroke="currentColor" strokeWidth="1"/>
    <rect x="10" y="10" width="3" height="2" stroke="currentColor" strokeWidth="1"/>
    <path d="M6 4V2M12 4V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ComputerLabIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <rect x="2" y="3" width="14" height="9" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M5 14H13M9 12V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <rect x="6" y="5" width="6" height="4" stroke="currentColor" strokeWidth="1"/>
    <path d="M9 7V9" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

const ScienceLabIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M6 2V7L3 14C2.5 15 3 16 4 16H14C15 16 15.5 15 15 14L12 7V2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M6 2H12" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M5 11H13" stroke="currentColor" strokeWidth="1"/>
    <circle cx="7" cy="13" r="0.5" fill="currentColor"/>
    <circle cx="11" cy="13" r="0.5" fill="currentColor"/>
  </svg>
);

const AuditoriumIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M9 2L3 5V11C3 13 5 15 9 15C13 15 15 13 15 11V5L9 2Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M7 15V17M11 15V17M3 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

const LibraryIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M2 3H16V15C16 15.5 15.5 16 15 16H3C2.5 16 2 15.5 2 15V3Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M2 3C2 2.5 2.5 2 3 2H8L9 4H15C15.5 4 16 4.5 16 5V6H2V3Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M6 8V13M9 8V13M12 8V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const TypeIcon = ({ type }) => {
  const icons = {
    classroom: <ClassroomIcon />,
    computer_lab: <ComputerLabIcon />,
    science_lab: <ScienceLabIcon />,
    auditorium: <AuditoriumIcon />,
    library: <LibraryIcon />,
  };
  return <span className={styles.typeIcon}>{icons[type] || icons.classroom}</span>;
};

const StatusBadge = ({ status }) => {
  const configs = {
    available: { label: 'Sẵn sàng', className: styles.statusAvailable },
    in_use: { label: 'Đang sử dụng', className: styles.statusInUse },
    maintenance: { label: 'Bảo trì', className: styles.statusMaintenance },
  };
  const config = configs[status] || configs.available;
  return <span className={`${styles.statusBadge} ${config.className}`}>{config.label}</span>;
};

const getTypeLabel = (type) => {
  const labels = {
    classroom: 'Phòng học',
    computer_lab: 'Phòng máy',
    science_lab: 'Phòng thí nghiệm',
    auditorium: 'Hội trường',
    library: 'Thư viện',
  };
  return labels[type] || type;
};

const LoadingSkeleton = () => (
  <tbody>
    {[...Array(5)].map((_, idx) => (
      <tr key={idx} className={styles.skeletonRow}>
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
      <td colSpan="7" className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="16" width="48" height="36" rx="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M8 28H56" stroke="currentColor" strokeWidth="2"/>
            <rect x="16" y="36" width="12" height="8" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="36" y="36" width="12" height="8" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M28 8V16M36 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p>Không có phòng học nào được tìm thấy</p>
        </div>
      </td>
    </tr>
  </tbody>
);

const RoomTable = ({
  rooms = [],
  onView,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const [sortConfig, setSortConfig] = useState({ key: 'roomCode', direction: 'asc' });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const sortedRooms = useMemo(() => {
    if (!rooms.length) return [];
    return [...rooms].sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [rooms, sortConfig]);

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.sortable} onClick={() => handleSort('roomCode')}>
              <span>Mã phòng</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'roomCode'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('roomName')}>
              <span>Tên phòng</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'roomName'} />
            </th>
            <th>Loại phòng</th>
            <th className={styles.sortable} onClick={() => handleSort('capacity')}>
              <span>Sức chứa</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'capacity'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('building')}>
              <span>Tòa/Tầng</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'building'} />
            </th>
            <th className={styles.sortable} onClick={() => handleSort('status')}>
              <span>Trạng thái</span>
              <ChevronIcon direction={sortConfig.direction} active={sortConfig.key === 'status'} />
            </th>
            <th>Hành động</th>
          </tr>
        </thead>
        {isLoading ? (
          <LoadingSkeleton />
        ) : rooms.length === 0 ? (
          <EmptyState />
        ) : (
          <tbody>
            {sortedRooms.map((room) => (
              <tr key={room.id} className={styles.row}>
                <td className={styles.codeCell}>{room.roomCode}</td>
                <td>{room.roomName}</td>
                <td>
                  <span className={styles.typeBadge}>
                    <TypeIcon type={room.type} />
                    {getTypeLabel(room.type)}
                  </span>
                </td>
                <td>{room.capacity} người</td>
                <td>{room.building}</td>
                <td>
                  <StatusBadge status={room.status || 'available'} />
                </td>
                <td className={styles.actionsCell}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(room)}
                    aria-label="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => onEdit?.(room)}
                    aria-label="Sửa"
                  >
                    <EditIcon />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(room)}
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

export default RoomTable;
