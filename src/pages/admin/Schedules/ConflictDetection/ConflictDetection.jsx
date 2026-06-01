import { useState, useMemo } from 'react';
import { Button, Badge } from '../../../../components/ui';
import Pagination from '../../../../components/common/Pagination/Pagination';
import Modal from '../../../../components/common/Modal/Modal';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import ConflictTable from '../../../../components/schedule/ConflictTable/ConflictTable';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import styles from './ConflictDetection.module.css';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 4 23 10 17 10"/>
    <polyline points="1 20 1 14 7 14"/>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const WarningIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const ConflictDetection = () => {
  const { toast } = useToast();

  const [filters, setFilters] = useState({
    type: '',
    severity: '',
    status: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [suggestionModal, setSuggestionModal] = useState({ isOpen: false, conflict: null });
  const [isResolving, setIsResolving] = useState(false);

  const [conflicts, setConflicts] = useState([
    {
      id: 'CF001',
      type: 'room',
      title: 'Xung đột phòng học',
      description: 'Phòng A101 được lên lịch cho 2 lớp cùng thời điểm',
      severity: 'critical',
      status: 'pending',
      affectedSchedules: ['SCH001', 'SCH002'],
      classNames: ['10A1', '10A2'],
      roomName: 'Phòng A101',
      teacherName: 'Nguyễn Thị Mai',
      dayOfWeek: 'Thứ 2',
      timeSlot: '07:00 - 08:45',
      suggestions: [
        { type: 'room', label: 'Đổi phòng', description: 'Chuyển sang Phòng A102' },
        { type: 'time', label: 'Đổi giờ', description: 'Chuyển sang tiết 3-4' },
      ],
    },
    {
      id: 'CF002',
      type: 'teacher',
      title: 'Xung đột giáo viên',
      description: 'Giáo viên Nguyễn Thị Mai bị lên lịch dạy 2 lớp cùng thời điểm',
      severity: 'high',
      status: 'pending',
      affectedSchedules: ['SCH003', 'SCH004'],
      classNames: ['10A1', '11A1'],
      teacherName: 'Nguyễn Thị Mai',
      dayOfWeek: 'Thứ 3',
      timeSlot: '09:00 - 10:45',
      suggestions: [
        { type: 'teacher', label: 'Đổi giáo viên', description: 'Thay bằng Trần Văn Hùng' },
        { type: 'time', label: 'Đổi giờ', description: 'Chuyển sang tiết 5-6' },
      ],
    },
    {
      id: 'CF003',
      type: 'time',
      title: 'Xung đột thời gian',
      description: 'Lớp 10A1 có 3 môn học cùng tiết',
      severity: 'medium',
      status: 'resolved',
      affectedSchedules: ['SCH005', 'SCH006', 'SCH007'],
      classNames: ['10A1'],
      dayOfWeek: 'Thứ 4',
      timeSlot: '13:00 - 14:45',
      resolvedAt: '2025-01-18',
      resolvedBy: 'Admin',
    },
    {
      id: 'CF004',
      type: 'room',
      title: 'Xung đột phòng học',
      description: 'Phòng B201 được lên lịch cho 2 sự kiện cùng thời điểm',
      severity: 'high',
      status: 'pending',
      affectedSchedules: ['EVT001', 'SCH008'],
      roomName: 'Phòng B201',
      dayOfWeek: 'Thứ 5',
      timeSlot: '14:00 - 16:00',
      suggestions: [
        { type: 'room', label: 'Đổi phòng', description: 'Chuyển sang Phòng B202' },
        { type: 'time', label: 'Đổi giờ', description: 'Chuyển sang 16:00 - 18:00' },
      ],
    },
    {
      id: 'CF005',
      type: 'teacher',
      title: 'Xung đột giáo viên',
      description: 'Giáo viên Hoàng Thị Lan có lịch coi thi và dạy trùng nhau',
      severity: 'medium',
      status: 'pending',
      affectedSchedules: ['EX001', 'SCH009'],
      teacherName: 'Hoàng Thị Lan',
      dayOfWeek: 'Thứ 6',
      timeSlot: '07:00 - 09:00',
      suggestions: [
        { type: 'teacher', label: 'Đổi giáo viên coi thi', description: 'Thay bằng Vũ Minh Đức' },
      ],
    },
  ]);

  const stats = useMemo(() => {
    const total = conflicts.length;
    const critical = conflicts.filter(c => c.severity === 'critical').length;
    const medium = conflicts.filter(c => c.severity === 'medium').length;
    const resolved = conflicts.filter(c => c.status === 'resolved').length;
    const pending = conflicts.filter(c => c.status === 'pending').length;
    return { total, critical, medium, resolved, pending };
  }, [conflicts]);

  const filteredConflicts = useMemo(() => {
    let result = [...conflicts];

    if (filters.type) {
      result = result.filter(c => c.type === filters.type);
    }

    if (filters.severity) {
      result = result.filter(c => c.severity === filters.severity);
    }

    if (filters.status) {
      result = result.filter(c => c.status === filters.status);
    }

    return result.sort((a, b) => {
      const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      return severityOrder[a.severity] - severityOrder[b.severity];
    });
  }, [conflicts, filters]);

  const paginatedConflicts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredConflicts.slice(start, start + pageSize);
  }, [filteredConflicts, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredConflicts.length / pageSize);

  const chartData = useMemo(() => {
    const typeCount = conflicts.reduce((acc, c) => {
      acc[c.type] = (acc[c.type] || 0) + 1;
      return acc;
    }, {});

    const severityCount = conflicts.reduce((acc, c) => {
      acc[c.severity] = (acc[c.severity] || 0) + 1;
      return acc;
    }, {});

    return {
      byType: {
        labels: ['Phòng học', 'Giáo viên', 'Thời gian'],
        datasets: [{
          data: [typeCount.room || 0, typeCount.teacher || 0, typeCount.time || 0],
          backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981'],
          borderWidth: 0,
        }],
      },
      bySeverity: {
        labels: ['Nghiêm trọng', 'Cao', 'Trung bình', 'Thấp'],
        datasets: [{
          label: 'Số lượng',
          data: [severityCount.critical || 0, severityCount.high || 0, severityCount.medium || 0, severityCount.low || 0],
          backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'],
          borderWidth: 0,
        }],
      },
    };
  }, [conflicts]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const handleResolve = (conflict) => {
    setConflicts(prev => prev.map(c =>
      c.id === conflict.id
        ? { ...c, status: 'resolved', resolvedAt: new Date().toISOString().split('T')[0], resolvedBy: 'Admin' }
        : c
    ));
    toast('Đã giải quyết xung đột thành công', { variant: 'success' });
  };

  const handleResolveAll = async () => {
    setIsResolving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setConflicts(prev => prev.map(c =>
      c.status === 'pending'
        ? { ...c, status: 'resolved', resolvedAt: new Date().toISOString().split('T')[0], resolvedBy: 'Admin' }
        : c
    ));
    setIsResolving(false);
    toast(`Đã giải quyết ${stats.pending} xung đột`, { variant: 'success' });
  };

  const handleRefresh = () => {
    toast('Đã làm mới danh sách xung đột', { variant: 'info' });
  };

  const handleApplySuggestion = (conflict, suggestion) => {
    handleResolve(conflict);
    setSuggestionModal({ isOpen: false, conflict: null });
    toast(`Đã áp dụng đề xuất: ${suggestion.label}`, { variant: 'success' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Phát hiện xung đột</h1>
          <p className={styles.breadcrumb}>
            Trang chủ / Quản trị / Thời khóa biểu / Xung đột
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="secondary" icon={RefreshIcon} onClick={handleRefresh}>
            Làm mới
          </Button>
          <Button
            variant="primary"
            icon={CheckCircleIcon}
            onClick={handleResolveAll}
            disabled={stats.pending === 0}
            loading={isResolving}
          >
            Giải quyết tất cả ({stats.pending})
          </Button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <AlertIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.total}</span>
            <span className={styles.statLabel}>Tổng xung đột</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.critical}`}>
            <WarningIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.critical}</span>
            <span className={styles.statLabel}>Nghiêm trọng</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.medium}`}>
            <ClockIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.medium}</span>
            <span className={styles.statLabel}>Trung bình</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.resolved}`}>
            <CheckCircleIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.resolved}</span>
            <span className={styles.statLabel}>Đã giải quyết</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.pending}`}>
            <ClockIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.pending}</span>
            <span className={styles.statLabel}>Đang chờ</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsSection}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Xung đột theo loại</h3>
          <div className={styles.chartContainer}>
            <Pie data={chartData.byType} options={chartOptions} />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Phân bố theo mức độ</h3>
          <div className={styles.chartContainer}>
            <Bar data={chartData.bySeverity} options={barOptions} />
          </div>
        </div>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.filters}>
          <select
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả loại</option>
            <option value="room">Phòng học</option>
            <option value="teacher">Giáo viên</option>
            <option value="time">Thời gian</option>
          </select>

          <select
            value={filters.severity}
            onChange={(e) => setFilters(prev => ({ ...prev, severity: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả mức độ</option>
            <option value="critical">Nghiêm trọng</option>
            <option value="high">Cao</option>
            <option value="medium">Trung bình</option>
            <option value="low">Thấp</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="pending">Đang chờ</option>
            <option value="resolved">Đã giải quyết</option>
          </select>
        </div>
      </div>

      <div className={styles.tableSection}>
        <ConflictTable
          conflicts={paginatedConflicts}
          onSuggest={(conflict) => setSuggestionModal({ isOpen: true, conflict })}
          onResolve={handleResolve}
        />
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
          totalItems={filteredConflicts.length}
        />
      </div>

      <Modal
        isOpen={suggestionModal.isOpen}
        onClose={() => setSuggestionModal({ isOpen: false, conflict: null })}
        title="Đề xuất giải quyết"
        size="md"
        centered
      >
        {suggestionModal.conflict && (
          <div className={styles.suggestionContent}>
            <div className={styles.conflictInfo}>
              <h4>{suggestionModal.conflict.title}</h4>
              <p>{suggestionModal.conflict.description}</p>
            </div>

            <div className={styles.suggestionList}>
              <h5>Giải pháp đề xuất:</h5>
              {suggestionModal.conflict.suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  className={styles.suggestionItem}
                  onClick={() => handleApplySuggestion(suggestionModal.conflict, suggestion)}
                >
                  <div className={styles.suggestionIcon}>
                    {suggestion.type === 'room' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 21V3h18v18H3z"/>
                        <path d="M9 21V10h6v11"/>
                      </svg>
                    )}
                    {suggestion.type === 'time' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                    )}
                    {suggestion.type === 'teacher' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    )}
                  </div>
                  <div className={styles.suggestionText}>
                    <span className={styles.suggestionLabel}>{suggestion.label}</span>
                    <span className={styles.suggestionDesc}>{suggestion.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
        <div className={styles.suggestionActions}>
          <Button variant="secondary" onClick={() => setSuggestionModal({ isOpen: false, conflict: null })}>
            Đóng
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ConflictDetection;
