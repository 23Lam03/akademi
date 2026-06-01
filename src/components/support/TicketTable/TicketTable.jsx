import { useState, useMemo } from 'react';
import styles from './TicketTable.module.css';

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

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const UserPlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="8.5" cy="7" r="4"/>
    <line x1="20" y1="8" x2="20" y2="14"/>
    <line x1="23" y1="11" x2="17" y2="11"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const TicketIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const TicketTable = ({
  tickets = [],
  onView,
  onAssign,
  onDelete,
  loading = false,
}) => {
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortedTickets = useMemo(() => {
    if (!sortConfig.key) return tickets;

    return [...tickets].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      if (sortConfig.key === 'createdAt' || sortConfig.key === 'updatedAt') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [tickets, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleSelectAll = () => {
    if (selectedTickets.length === sortedTickets.length) {
      setSelectedTickets([]);
    } else {
      setSelectedTickets(sortedTickets.map(t => t.id));
    }
  };

  const handleSelectRow = (id) => {
    setSelectedTickets(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? <ChevronUpIcon /> : <ChevronDownIcon />;
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'low': return styles.priorityLow;
      case 'medium': return styles.priorityMedium;
      case 'high': return styles.priorityHigh;
      case 'urgent': return styles.priorityUrgent;
      default: return '';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'low': return 'Thấp';
      case 'medium': return 'Trung bình';
      case 'high': return 'Cao';
      case 'urgent': return 'Khẩn cấp';
      default: return priority;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'new': return styles.statusNew;
      case 'assigned': return styles.statusAssigned;
      case 'in_progress': return styles.statusInProgress;
      case 'resolved': return styles.statusResolved;
      case 'closed': return styles.statusClosed;
      default: return '';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'new': return 'Mới';
      case 'assigned': return 'Đã giao';
      case 'in_progress': return 'Đang xử lý';
      case 'resolved': return 'Đã giải quyết';
      case 'closed': return 'Đã đóng';
      default: return status;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'technical': return 'Kỹ thuật';
      case 'academic': return 'Học thuật';
      case 'facility': return 'Cơ sở vật chất';
      case 'financial': return 'Tài chính';
      case 'other': return 'Khác';
      default: return type;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={styles.skeletonRow}>
              <div className={styles.skeletonCell} style={{ width: '40px' }} />
              <div className={styles.skeletonCell} style={{ width: '120px' }} />
              <div className={styles.skeletonCell} style={{ width: '200px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '80px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
              <div className={styles.skeletonCell} style={{ width: '100px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (!loading && tickets.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <TicketIcon />
          <h3>Không có phiếu hỗ trợ</h3>
          <p>Hiện tại không có phiếu hỗ trợ nào</p>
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
              <th className={styles.checkboxCell}>
                <input
                  type="checkbox"
                  checked={selectedTickets.length === sortedTickets.length && sortedTickets.length > 0}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <th className={styles.sortable} onClick={() => handleSort('ticketCode')}>
                Mã {renderSortIcon('ticketCode')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('title')}>
                Tiêu đề {renderSortIcon('title')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('requesterName')}>
                Người gửi {renderSortIcon('requesterName')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('type')}>
                Loại {renderSortIcon('type')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('priority')}>
                Mức độ {renderSortIcon('priority')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('status')}>
                Trạng thái {renderSortIcon('status')}
              </th>
              <th className={styles.sortable} onClick={() => handleSort('createdAt')}>
                Ngày {renderSortIcon('createdAt')}
              </th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {sortedTickets.map((ticket) => (
              <tr
                key={ticket.id}
                className={`${selectedTickets.includes(ticket.id) ? styles.selectedRow : ''}`}
                onClick={() => onView?.(ticket)}
              >
                <td className={styles.checkboxCell} onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedTickets.includes(ticket.id)}
                    onChange={() => handleSelectRow(ticket.id)}
                    className={styles.checkbox}
                  />
                </td>
                <td className={styles.codeCell}>{ticket.ticketCode}</td>
                <td className={styles.titleCell}>
                  <span className={styles.title}>{ticket.title}</span>
                </td>
                <td className={styles.requesterCell}>
                  <div className={styles.requesterInfo}>
                    <span className={styles.requesterName}>{ticket.requesterName}</span>
                    <span className={styles.requesterRole}>{ticket.requesterRole}</span>
                  </div>
                </td>
                <td>{getTypeLabel(ticket.type)}</td>
                <td>
                  <span className={`${styles.priorityBadge} ${getPriorityBadgeClass(ticket.priority)}`}>
                    {getPriorityLabel(ticket.priority)}
                  </span>
                </td>
                <td>
                  <span className={`${styles.statusBadge} ${getStatusBadgeClass(ticket.status)}`}>
                    {getStatusLabel(ticket.status)}
                  </span>
                </td>
                <td className={styles.dateCell}>{formatDate(ticket.createdAt)}</td>
                <td className={styles.actionsCell} onClick={(e) => e.stopPropagation()}>
                  {!ticket.assigneeId && ticket.status === 'new' && (
                    <button
                      className={styles.actionBtn}
                      onClick={() => onAssign?.(ticket)}
                      title="Giao việc"
                    >
                      <UserPlusIcon />
                    </button>
                  )}
                  <button
                    className={styles.actionBtn}
                    onClick={() => onView?.(ticket)}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete?.(ticket)}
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

      <div className={styles.pagination}>
        <span className={styles.paginationInfo}>
          Hiển thị {sortedTickets.length} / {tickets.length} phiếu hỗ trợ
        </span>
      </div>
    </div>
  );
};

export default TicketTable;
