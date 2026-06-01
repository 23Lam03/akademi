import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge, Input, Select } from '../../../components/ui';
import Table from '../../../components/common/Table/Table';
import Pagination from '../../../components/common/Pagination/Pagination';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import { mockSchedules } from '../../../data/mock/mockSchedules';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import { mockSubjects } from '../../../data/mock/mockSubjects';
import { mockRooms } from '../../../data/mock/mockRooms';
import { mockScheduleConflicts } from '../../../data/mock/mockScheduleConflicts';
import { exportSchedulesExcel, exportSchedulesPDF, exportSchedulesCSV, exportScheduleICS } from '../../../utils/scheduleExport';
import styles from './Schedules.module.css';

// Icons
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

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const BuildingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
    <path d="M9 22v-4h6v4"/>
    <path d="M8 6h.01"/>
    <path d="M16 6h.01"/>
    <path d="M12 6h.01"/>
    <path d="M12 10h.01"/>
    <path d="M12 14h.01"/>
    <path d="M16 10h.01"/>
    <path d="M16 14h.01"/>
    <path d="M8 10h.01"/>
    <path d="M8 14h.01"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const RoomIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const ListIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="8" y1="6" x2="21" y2="6"/>
    <line x1="8" y1="12" x2="21" y2="12"/>
    <line x1="8" y1="18" x2="21" y2="18"/>
    <line x1="3" y1="6" x2="3.01" y2="6"/>
    <line x1="3" y1="12" x2="3.01" y2="12"/>
    <line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);

const ExportIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const Schedules = () => {
  const navigate = useNavigate();
  const [schedules, setSchedules] = useState(mockSchedules);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    grade: '',
    classId: '',
    teacherId: '',
    subjectId: '',
    date: '',
    status: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, schedule: null });
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedSchedules, setSelectedSchedules] = useState([]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [currentWeekStart, setCurrentWeekStart] = useState(getWeekStart(new Date()));

  // Animation state for count-up
  const [animatedStats, setAnimatedStats] = useState({
    totalSchedules: 0,
    totalPeriods: 0,
    totalRooms: 0,
    conflicts: 0,
    todaySchedules: 0,
    weekSchedules: 0,
  });

  function getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  }

  function getWeekDates(startDate) {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push(date);
    }
    return dates;
  }

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Count-up animation
  useEffect(() => {
    const targetStats = {
      totalSchedules: schedules.length,
      totalPeriods: schedules.reduce((sum, s) => sum + 6, 0), // Each schedule is 6 periods
      totalRooms: mockRooms.length,
      conflicts: mockScheduleConflicts.length,
      todaySchedules: schedules.filter(s => {
        const today = new Date().getDay();
        return s.dayOfWeek === today || (today === 0 && s.dayOfWeek === 1);
      }).length,
      weekSchedules: schedules.length,
    };

    const duration = 1000;
    const steps = 30;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats({
        totalSchedules: Math.round(targetStats.totalSchedules * easeOut),
        totalPeriods: Math.round(targetStats.totalPeriods * easeOut),
        totalRooms: Math.round(targetStats.totalRooms * easeOut),
        conflicts: Math.round(targetStats.conflicts * easeOut),
        todaySchedules: Math.round(targetStats.todaySchedules * easeOut),
        weekSchedules: Math.round(targetStats.weekSchedules * easeOut),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [schedules.length]);

  // Get unique values for filters
  const gradeOptions = [
    { value: 10, label: 'Khối 10' },
    { value: 11, label: 'Khối 11' },
    { value: 12, label: 'Khối 12' },
  ];

  const classOptions = useMemo(() => {
    return mockClasses.map(c => ({ value: c.id, label: c.className }));
  }, []);

  const teacherOptions = useMemo(() => {
    return mockTeachers.map(t => ({ value: t.id, label: t.fullName }));
  }, []);

  const subjectOptions = useMemo(() => {
    return mockSubjects.map(s => ({ value: s.id, label: s.subjectName }));
  }, []);

  const statusOptions = [
    { value: 'scheduled', label: 'Đã lên lịch' },
    { value: 'completed', label: 'Hoàn thành' },
    { value: 'cancelled', label: 'Đã hủy' },
  ];

  const dayOfWeekOptions = [
    { value: 2, label: 'Thứ 2' },
    { value: 3, label: 'Thứ 3' },
    { value: 4, label: 'Thứ 4' },
    { value: 5, label: 'Thứ 5' },
    { value: 6, label: 'Thứ 6' },
    { value: 7, label: 'Thứ 7' },
  ];

  // Filter schedules
  const filteredSchedules = useMemo(() => {
    return schedules.filter(schedule => {
      const searchLower = debouncedSearch.toLowerCase();
      const matchesSearch = !debouncedSearch ||
        schedule.className?.toLowerCase().includes(searchLower) ||
        schedule.subjectName?.toLowerCase().includes(searchLower) ||
        schedule.teacherName?.toLowerCase().includes(searchLower) ||
        schedule.room?.toLowerCase().includes(searchLower) ||
        schedule.id?.toLowerCase().includes(searchLower);

      const matchesGrade = !filters.grade || 
        mockClasses.find(c => c.id === schedule.classId)?.grade === parseInt(filters.grade);
      const matchesClass = !filters.classId || schedule.classId === filters.classId;
      const matchesTeacher = !filters.teacherId || schedule.teacherId === filters.teacherId;
      const matchesSubject = !filters.subjectId || schedule.subjectId === filters.subjectId;
      const matchesStatus = !filters.status || schedule.status === filters.status;
      const matchesDay = !filters.date || schedule.dayOfWeek === parseInt(filters.date);

      return matchesSearch && matchesGrade && matchesClass && matchesTeacher && 
             matchesSubject && matchesStatus && matchesDay;
    });
  }, [schedules, debouncedSearch, filters]);

  const totalPages = Math.ceil(filteredSchedules.length / pageSize);
  const paginatedSchedules = filteredSchedules.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Handle delete
  const handleDelete = () => {
    if (!deleteModal.schedule) return;
    
    setIsDeleting(true);
    setTimeout(() => {
      setSchedules(prev => prev.filter(s => s.id !== deleteModal.schedule.id));
      setSelectedSchedules(prev => prev.filter(id => id !== deleteModal.schedule.id));
      setIsDeleting(false);
      setDeleteModal({ isOpen: false, schedule: null });
    }, 1000);
  };

  // Handle bulk delete
  const handleBulkDelete = () => {
    if (selectedSchedules.length === 0) return;
    
    setIsDeleting(true);
    setTimeout(() => {
      setSchedules(prev => prev.filter(s => !selectedSchedules.includes(s.id)));
      setSelectedSchedules([]);
      setIsDeleting(false);
    }, 1000);
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedSchedules.length === paginatedSchedules.length) {
      setSelectedSchedules([]);
    } else {
      setSelectedSchedules(paginatedSchedules.map(s => s.id));
    }
  };

  // Handle export
  const handleExport = (type) => {
    const dataToExport = selectedSchedules.length > 0 
      ? filteredSchedules.filter(s => selectedSchedules.includes(s.id))
      : filteredSchedules;

    switch (type) {
      case 'excel':
        exportSchedulesExcel(dataToExport);
        break;
      case 'pdf':
        exportSchedulesPDF(dataToExport);
        break;
      case 'csv':
        exportSchedulesCSV(dataToExport);
        break;
      case 'ics':
        exportScheduleICS(dataToExport);
        break;
      default:
        break;
    }
    setShowExportMenu(false);
  };

  // Week navigation
  const navigateWeek = (direction) => {
    const newStart = new Date(currentWeekStart);
    newStart.setDate(newStart.getDate() + (direction * 7));
    setCurrentWeekStart(newStart);
  };

  const weekDates = getWeekDates(currentWeekStart);

  // Get events for a specific date
  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return filteredSchedules.filter(s => {
      // Simplified - in real app would map dayOfWeek to actual date
      return true;
    }).slice(0, 3);
  };

  // Get subject color
  const getSubjectColor = (subjectId) => {
    const colors = {
      'toan': '#4F46E5',
      'van': '#7C3AED',
      'anh': '#2563EB',
      'ly': '#DC2626',
      'hoa': '#059669',
      'sinh': '#10B981',
      'su': '#F59E0B',
      'dia': '#6366F1',
      'gdcd': '#8B5CF6',
      'tin': '#0EA5E9',
      'td': '#EF4444',
    };
    return colors[subjectId] || '#6B7280';
  };

  const columns = [
    {
      key: 'select',
      title: (
        <input
          type="checkbox"
          checked={selectedSchedules.length === paginatedSchedules.length && paginatedSchedules.length > 0}
          onChange={handleSelectAll}
          className={styles.checkbox}
        />
      ),
      width: '40px',
      render: (_, schedule) => (
        <input
          type="checkbox"
          checked={selectedSchedules.includes(schedule.id)}
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedSchedules(prev => [...prev, schedule.id]);
            } else {
              setSelectedSchedules(prev => prev.filter(id => id !== schedule.id));
            }
          }}
          className={styles.checkbox}
        />
      ),
    },
    {
      key: 'id',
      title: 'Mã lịch',
      width: '100px',
      render: (_, schedule) => (
        <span className={styles.scheduleId}>{schedule.id}</span>
      ),
    },
    {
      key: 'className',
      title: 'Lớp',
      width: '80px',
      render: (_, schedule) => (
        <Badge variant="primary">{schedule.className}</Badge>
      ),
    },
    {
      key: 'subjectName',
      title: 'Môn học',
      width: '150px',
      render: (_, schedule) => (
        <div className={styles.subjectCell}>
          <span 
            className={styles.subjectDot}
            style={{ backgroundColor: getSubjectColor(schedule.subjectId) }}
          />
          <span>{schedule.subjectName}</span>
        </div>
      ),
    },
    {
      key: 'teacherName',
      title: 'Giáo viên',
      width: '160px',
      render: (_, schedule) => (
        <span className={styles.teacherName}>{schedule.teacherName}</span>
      ),
    },
    {
      key: 'room',
      title: 'Phòng',
      width: '80px',
      render: (_, schedule) => (
        <span className={styles.room}>{schedule.room}</span>
      ),
    },
    {
      key: 'dayName',
      title: 'Thứ',
      width: '80px',
      render: (_, schedule) => (
        <span className={styles.dayName}>{schedule.dayName}</span>
      ),
    },
    {
      key: 'startTime',
      title: 'Bắt đầu',
      width: '100px',
      render: (_, schedule) => (
        <span className={styles.time}>{schedule.startTime}</span>
      ),
    },
    {
      key: 'endTime',
      title: 'Kết thúc',
      width: '100px',
      render: (_, schedule) => (
        <span className={styles.time}>{schedule.endTime}</span>
      ),
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '120px',
      render: (_, schedule) => {
        const statusConfig = {
          scheduled: { variant: 'info', label: 'Đã lên lịch' },
          completed: { variant: 'success', label: 'Hoàn thành' },
          cancelled: { variant: 'danger', label: 'Đã hủy' },
          conflict: { variant: 'warning', label: 'Xung đột' },
        };
        const config = statusConfig[schedule.status] || statusConfig.scheduled;
        return <Badge variant={config.variant}>{config.label}</Badge>;
      },
    },
    {
      key: 'actions',
      title: 'Thao tác',
      width: '140px',
      render: (_, schedule) => (
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={() => navigate(`/admin/schedules/${schedule.id}`)}
            title="Xem chi tiết"
          >
            <EyeIcon />
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => navigate(`/admin/schedules/${schedule.id}/edit`)}
            title="Chỉnh sửa"
          >
            <EditIcon />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            onClick={() => setDeleteModal({ isOpen: true, schedule })}
            title="Xóa"
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ];

  const resetFilters = () => {
    setFilters({
      grade: '',
      classId: '',
      teacherId: '',
      subjectId: '',
      date: '',
      status: '',
    });
    setSearchTerm('');
  };

  const hasActiveFilters = filters.grade || filters.classId || filters.teacherId || 
                           filters.subjectId || filters.date || filters.status || debouncedSearch;

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Quản lý thời khóa biểu</h1>
          <span className={styles.subtitle}>
            Quản lý lịch học, lịch thi, sự kiện ({filteredSchedules.length} lịch)
          </span>
        </div>
        <div className={styles.headerActions}>
          <Button variant="outline" onClick={() => navigate('/admin/schedules/calendar')}>
            <CalendarIcon />
            <span>Lịch</span>
          </Button>
          <div className={styles.exportWrapper}>
            <Button variant="outline" onClick={() => setShowExportMenu(!showExportMenu)}>
              <ExportIcon />
              <span>Xuất lịch</span>
            </Button>
            {showExportMenu && (
              <div className={styles.exportMenu}>
                <button onClick={() => handleExport('excel')}>Xuất Excel</button>
                <button onClick={() => handleExport('pdf')}>Xuất PDF</button>
                <button onClick={() => handleExport('csv')}>Xuất CSV</button>
                <button onClick={() => handleExport('ics')}>Xuất iCalendar</button>
              </div>
            )}
          </div>
          <Button variant="outline" onClick={() => navigate('/admin/rooms')}>
            <RoomIcon />
            <span>Phòng học</span>
          </Button>
          <Button variant="primary" onClick={() => navigate('/admin/schedules/create')}>
            <PlusIcon />
            <span>Tạo thời khóa biểu</span>
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
            <CalendarIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{animatedStats.totalSchedules}</span>
            <span className={styles.statLabel}>Tổng lịch học</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
            <ClockIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{animatedStats.totalPeriods}</span>
            <span className={styles.statLabel}>Tổng tiết học</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
            <BuildingIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{animatedStats.totalRooms}</span>
            <span className={styles.statLabel}>Tổng phòng học</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#FEF2F2', color: '#DC2626' }}>
            <AlertIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{animatedStats.conflicts}</span>
            <span className={styles.statLabel}>Lịch bị xung đột</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
            <CheckIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{animatedStats.todaySchedules}</span>
            <span className={styles.statLabel}>Lịch hôm nay</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ backgroundColor: '#F5F3FF', color: '#7C3AED' }}>
            <ListIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{animatedStats.weekSchedules}</span>
            <span className={styles.statLabel}>Lịch tuần này</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={styles.quickActions}>
        <Button variant="primary" onClick={() => navigate('/admin/schedules/create')}>
          <PlusIcon />
          <span>Tạo thời khóa biểu</span>
        </Button>
        <Button variant="outline" onClick={() => navigate('/admin/schedules/exams')}>
          <PlusIcon />
          <span>Tạo lịch thi</span>
        </Button>
        <Button variant="outline" onClick={() => navigate('/admin/schedules/events')}>
          <PlusIcon />
          <span>Tạo sự kiện</span>
        </Button>
        <Button variant="outline" onClick={() => navigate('/admin/schedules/conflicts')}>
          <AlertIcon />
          <span>Kiểm tra xung đột</span>
        </Button>
      </div>

      {/* Calendar Mini View */}
      <div className={styles.calendarMini}>
        <div className={styles.calendarMiniHeader}>
          <button className={styles.navBtn} onClick={() => navigateWeek(-1)}>
            <ChevronLeftIcon />
          </button>
          <span className={styles.calendarMiniTitle}>
            Tuần {currentWeekStart.toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })}
          </span>
          <button className={styles.navBtn} onClick={() => navigateWeek(1)}>
            <ChevronRightIcon />
          </button>
          <Button variant="ghost" onClick={() => setCurrentWeekStart(getWeekStart(new Date()))}>
            Hôm nay
          </Button>
        </div>
        <div className={styles.calendarMiniDays}>
          {weekDates.map((date, index) => {
            const isToday = date.toDateString() === new Date().toDateString();
            const events = getEventsForDate(date);
            return (
              <div 
                key={index} 
                className={`${styles.calendarMiniDay} ${isToday ? styles.today : ''}`}
              >
                <div className={styles.dayHeader}>
                  <span className={styles.dayName}>
                    {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][date.getDay()]}
                  </span>
                  <span className={styles.dayDate}>{date.getDate()}</span>
                </div>
                <div className={styles.dayEvents}>
                  {events.slice(0, 3).map((event, i) => (
                    <div 
                      key={i} 
                      className={styles.dayEvent}
                      style={{ backgroundColor: getSubjectColor(event.subjectId) + '20' }}
                    >
                      <span className={styles.eventTime}>{event.startTime}</span>
                      <span className={styles.eventText}>{event.subjectName}</span>
                    </div>
                  ))}
                  {events.length > 3 && (
                    <span className={styles.moreEvents}>+{events.length - 3} more</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Tìm kiếm lớp học, môn học, giáo viên..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <Select
          value={filters.grade}
          onChange={(value) => setFilters(prev => ({ ...prev, grade: value }))}
          options={gradeOptions}
          placeholder="Tất cả khối"
          allowClear
          style={{ minWidth: '130px' }}
        />
        <Select
          value={filters.classId}
          onChange={(value) => setFilters(prev => ({ ...prev, classId: value }))}
          options={classOptions}
          placeholder="Tất cả lớp"
          allowClear
          style={{ minWidth: '120px' }}
        />
        <Select
          value={filters.teacherId}
          onChange={(value) => setFilters(prev => ({ ...prev, teacherId: value }))}
          options={teacherOptions}
          placeholder="Tất cả giáo viên"
          allowClear
          style={{ minWidth: '180px' }}
        />
        <Select
          value={filters.subjectId}
          onChange={(value) => setFilters(prev => ({ ...prev, subjectId: value }))}
          options={subjectOptions}
          placeholder="Tất cả môn"
          allowClear
          style={{ minWidth: '150px' }}
        />
        <Select
          value={filters.date}
          onChange={(value) => setFilters(prev => ({ ...prev, date: value }))}
          options={dayOfWeekOptions}
          placeholder="Tất cả thứ"
          allowClear
          style={{ minWidth: '100px' }}
        />
        <Select
          value={filters.status}
          onChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
          options={statusOptions}
          placeholder="Tất cả trạng thái"
          allowClear
          style={{ minWidth: '150px' }}
        />
        {hasActiveFilters && (
          <Button variant="ghost" onClick={resetFilters}>
            <span>Đặt lại</span>
          </Button>
        )}
      </div>

      {/* Bulk Actions Bar */}
      {selectedSchedules.length > 0 && (
        <div className={styles.bulkActions}>
          <span className={styles.selectedCount}>
            Đã chọn {selectedSchedules.length} lịch học
          </span>
          <div className={styles.bulkButtons}>
            <Button variant="outline" onClick={handleBulkDelete}>
              <TrashIcon />
              <span>Xóa hàng loạt</span>
            </Button>
            <Button variant="outline" onClick={() => handleExport('csv')}>
              <DownloadIcon />
              <span>Export</span>
            </Button>
            <Button variant="ghost" onClick={() => setSelectedSchedules([])}>
              <span>Bỏ chọn</span>
            </Button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className={styles.tableWrapper}>
        <Table columns={columns} data={paginatedSchedules} />
      </div>

      {/* Pagination */}
      {filteredSchedules.length > pageSize && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          pageSizeOptions={[10, 20, 50, 100]}
          totalItems={filteredSchedules.length}
        />
      )}

      {/* Empty State */}
      {filteredSchedules.length === 0 && (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <h3>Không tìm thấy lịch học nào</h3>
          <p>Hãy thử điều chỉnh bộ lọc hoặc tạo lịch học mới</p>
          <Button variant="primary" onClick={() => navigate('/admin/schedules/create')}>
            <PlusIcon />
            <span>Tạo thời khóa biểu</span>
          </Button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, schedule: null })}
        onConfirm={handleDelete}
        schedule={deleteModal.schedule}
        loading={isDeleting}
      />
    </div>
  );
};

export default Schedules;
