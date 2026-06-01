import { useState, useMemo } from 'react';
import { Button, Badge } from '../../../../components/ui';
import Pagination from '../../../../components/common/Pagination/Pagination';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import EventFormModal from './EventFormModal';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import { mockClasses } from '../../../../data/mock/mockClasses';
import styles from './EventSchedules.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const CalendarEventIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const FileIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const ActivityIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
);

const getEventTypeIcon = (type) => {
  switch (type) {
    case 'event': return CalendarEventIcon;
    case 'meeting': return UsersIcon;
    case 'holiday': return StarIcon;
    case 'exam': return FileIcon;
    case 'activity': return ActivityIcon;
    default: return CalendarEventIcon;
  }
};

const getEventTypeColor = (type) => {
  switch (type) {
    case 'event': return '#3b82f6';
    case 'meeting': return '#8b5cf6';
    case 'holiday': return '#f59e0b';
    case 'exam': return '#ef4444';
    case 'activity': return '#10b981';
    default: return '#64748b';
  }
};

const EventSchedules = () => {
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    status: '',
    dateFrom: '',
    dateTo: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [events, setEvents] = useState([
    {
      id: 'EVT001',
      title: 'Họp phụ huynh học sinh',
      description: 'Họp phụ huynh học sinh khối 10, 11, 12',
      type: 'meeting',
      date: '2025-01-20',
      startTime: '14:00',
      endTime: '17:00',
      location: 'Hội trường A',
      responsibleId: 'gv001',
      responsibleName: 'Nguyễn Thị Mai',
      classId: '',
      status: 'upcoming',
    },
    {
      id: 'EVT002',
      title: 'Ngày hội thể thao',
      description: 'Ngày hội thể thao trường năm học 2025-2026',
      type: 'activity',
      date: '2025-01-25',
      startTime: '07:00',
      endTime: '17:00',
      location: 'Sân trường',
      responsibleId: 'gv028',
      responsibleName: 'Nguyễn Văn Hùng',
      classId: '',
      status: 'upcoming',
    },
    {
      id: 'EVT003',
      title: 'Tết Nguyên Đán',
      description: 'Nghỉ Tết Nguyên Đán 2025',
      type: 'holiday',
      date: '2025-01-28',
      startTime: '00:00',
      endTime: '23:59',
      location: '',
      responsibleId: '',
      responsibleName: 'Ban giám hiệu',
      classId: '',
      status: 'upcoming',
    },
    {
      id: 'EVT004',
      title: 'Thi Olympic Toán',
      description: 'Cuộc thi Olympic Toán học cấp trường',
      type: 'exam',
      date: '2025-02-01',
      startTime: '08:00',
      endTime: '11:00',
      location: 'Hội trường B',
      responsibleId: 'gv001',
      responsibleName: 'Nguyễn Thị Mai',
      classId: '',
      status: 'upcoming',
    },
    {
      id: 'EVT005',
      title: 'Lễ khai giảng',
      description: 'Lễ khai giảng năm học mới',
      type: 'event',
      date: '2025-09-05',
      startTime: '07:00',
      endTime: '10:00',
      location: 'Sân trường',
      responsibleId: 'gv001',
      responsibleName: 'Nguyễn Thị Mai',
      classId: '',
      status: 'completed',
    },
    {
      id: 'EVT006',
      title: 'Hội thảo giáo dục',
      description: 'Hội thảo về phương pháp giảng dạy mới',
      type: 'meeting',
      date: '2025-01-15',
      startTime: '08:00',
      endTime: '12:00',
      location: 'Phòng họp 1',
      responsibleId: 'gv008',
      responsibleName: 'Bùi Công Tâm',
      classId: '',
      status: 'completed',
    },
    {
      id: 'EVT007',
      title: 'Ngày hội STEAM',
      description: 'Ngày hội khoa học và công nghệ',
      type: 'activity',
      date: '2025-03-15',
      startTime: '08:00',
      endTime: '16:00',
      location: 'Khuôn viên trường',
      responsibleId: 'gv026',
      responsibleName: 'Phạm Hồng Sơn',
      classId: '',
      status: 'upcoming',
    },
  ]);

  const stats = useMemo(() => {
    const total = events.length;
    const upcoming = events.filter(e => e.status === 'upcoming').length;
    const completed = events.filter(e => e.status === 'completed').length;
    const ongoing = events.filter(e => e.status === 'ongoing').length;
    return { total, upcoming, completed, ongoing };
  }, [events]);

  const filteredEvents = useMemo(() => {
    let result = [...events];

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(e =>
        e.title.toLowerCase().includes(search) ||
        e.description.toLowerCase().includes(search) ||
        e.location.toLowerCase().includes(search)
      );
    }

    if (filters.type) {
      result = result.filter(e => e.type === filters.type);
    }

    if (filters.status) {
      result = result.filter(e => e.status === filters.status);
    }

    if (filters.dateFrom) {
      result = result.filter(e => e.date >= filters.dateFrom);
    }

    if (filters.dateTo) {
      result = result.filter(e => e.date <= filters.dateTo);
    }

    return result.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [events, searchTerm, filters]);

  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredEvents.slice(start, start + pageSize);
  }, [filteredEvents, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredEvents.length / pageSize);

  const handleCreateEvent = (eventData) => {
    const newEvent = {
      id: `EVT${Date.now()}`,
      ...eventData,
      status: 'upcoming',
    };
    setEvents(prev => [...prev, newEvent]);
    toast('Đã tạo sự kiện thành công', { variant: 'success' });
    setIsEventModalOpen(false);
  };

  const handleEditEvent = (eventData) => {
    setEvents(prev => prev.map(e =>
      e.id === editingEvent.id ? { ...e, ...eventData } : e
    ));
    toast('Đã cập nhật sự kiện thành công', { variant: 'success' });
    setIsEventModalOpen(false);
    setEditingEvent(null);
  };

  const handleDeleteEvent = (event) => {
    setEvents(prev => prev.filter(e => e.id !== event.id));
    toast('Đã xóa sự kiện thành công', { variant: 'success' });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      upcoming: { variant: 'warning', label: 'Sắp diễn ra' },
      completed: { variant: 'success', label: 'Đã hoàn thành' },
      ongoing: { variant: 'info', label: 'Đang diễn ra' },
      cancelled: { variant: 'danger', label: 'Đã hủy' },
    };
    const config = statusConfig[status] || statusConfig.upcoming;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Quản lý sự kiện</h1>
          <p className={styles.breadcrumb}>
            Trang chủ / Quản trị / Thời khóa biểu / Sự kiện
          </p>
        </div>
        <Button variant="primary" icon={PlusIcon} onClick={() => setIsEventModalOpen(true)}>
          Tạo sự kiện
        </Button>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <CalendarEventIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.total}</span>
            <span className={styles.statLabel}>Tổng sự kiện</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.upcoming}`}>
            <ActivityIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.upcoming}</span>
            <span className={styles.statLabel}>Sắp diễn ra</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.completed}`}>
            <FileIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.completed}</span>
            <span className={styles.statLabel}>Đã hoàn thành</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.ongoing}`}>
            <UsersIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.ongoing}</span>
            <span className={styles.statLabel}>Đang diễn ra</span>
          </div>
        </div>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Tìm kiếm sự kiện..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filters}>
          <select
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả loại</option>
            <option value="event">Sự kiện</option>
            <option value="meeting">Họp</option>
            <option value="holiday">Nghỉ lễ</option>
            <option value="exam">Thi</option>
            <option value="activity">Hoạt động</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="upcoming">Sắp diễn ra</option>
            <option value="ongoing">Đang diễn ra</option>
            <option value="completed">Đã hoàn thành</option>
            <option value="cancelled">Đã hủy</option>
          </select>

          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
            className={styles.filterInput}
            placeholder="Từ ngày"
          />

          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
            className={styles.filterInput}
            placeholder="Đến ngày"
          />
        </div>
      </div>

      <div className={styles.tableSection}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tên sự kiện</th>
              <th>Loại</th>
              <th>Ngày</th>
              <th>Giờ</th>
              <th>Địa điểm</th>
              <th>Phụ trách</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {paginatedEvents.length > 0 ? (
              paginatedEvents.map((event) => {
                const TypeIcon = getEventTypeIcon(event.type);
                const typeColor = getEventTypeColor(event.type);
                return (
                  <tr key={event.id}>
                    <td>
                      <div className={styles.eventTitle}>
                        <span className={styles.eventName}>{event.title}</span>
                        {event.description && (
                          <span className={styles.eventDesc}>{event.description}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className={styles.typeBadge} style={{ '--type-color': typeColor }}>
                        <TypeIcon />
                        <span>{event.type === 'event' ? 'Sự kiện' :
                               event.type === 'meeting' ? 'Họp' :
                               event.type === 'holiday' ? 'Nghỉ lễ' :
                               event.type === 'exam' ? 'Thi' : 'Hoạt động'}</span>
                      </div>
                    </td>
                    <td>{formatDate(event.date)}</td>
                    <td>{event.startTime} - {event.endTime}</td>
                    <td>{event.location || '-'}</td>
                    <td>{event.responsibleName}</td>
                    <td>{getStatusBadge(event.status)}</td>
                    <td>
                      <div className={styles.actions}>
                        <button
                          className={styles.actionBtn}
                          onClick={() => {
                            setEditingEvent(event);
                            setIsEventModalOpen(true);
                          }}
                          title="Sửa"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </button>
                        <button
                          className={`${styles.actionBtn} ${styles.deleteBtn}`}
                          onClick={() => handleDeleteEvent(event)}
                          title="Xóa"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className={styles.emptyState}>
                  <div className={styles.emptyContent}>
                    <CalendarEventIcon />
                    <p>Không có sự kiện nào được tìm thấy</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.paginationSection}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          totalItems={filteredEvents.length}
        />
      </div>

      <EventFormModal
        isOpen={isEventModalOpen}
        onClose={() => {
          setIsEventModalOpen(false);
          setEditingEvent(null);
        }}
        onSubmit={editingEvent ? handleEditEvent : handleCreateEvent}
        event={editingEvent}
      />
    </div>
  );
};

export default EventSchedules;
