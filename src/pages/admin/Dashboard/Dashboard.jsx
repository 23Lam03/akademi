import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { Card } from '../../../components/ui';
import DashboardFilters, { getFilteredData } from '../../../components/dashboard/DashboardFilters';
import CalendarWidget from '../../../components/dashboard/CalendarWidget';
import DashboardSearch from '../../../components/dashboard/DashboardSearch';
import { exportDashboardPDF, exportDashboardExcel } from '../../../utils/exportDashboard';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockActivities } from '../../../data/mock/mockActivities';
import styles from './Dashboard.module.css';

const STORAGE_KEY_PINNED = 'dashboardPinnedWidgets';
const STORAGE_KEY_HIDDEN = 'dashboardHiddenWidgets';

const StudentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
    <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const TeacherIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
    <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 4L19 7M19 4L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const ClassIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M8 22H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 19V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 11L12 9L16 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MoneyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 7V17M15 9.5C15 8.12 13.66 7 12 7C10.34 7 9 8.12 9 9.5C9 10.88 10.34 12 12 12C13.66 12 15 13.12 15 14.5C15 15.88 13.66 17 12 17C10.34 17 9 15.88 9 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 20V10M12 20V4M6 20V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const StarIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M8 1.33334L9.93998 5.77934L14.6667 6.33334L11.3333 9.55934L12.2267 14.1733L8 11.8933L3.77337 14.1733L4.66671 9.55934L1.33337 6.33334L6.06004 5.77934L8 1.33334Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PinIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M10 1.33337L10 7.33337L13.3333 4.00004L10 1.33337Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 1.33337L10 7.33337L3.33337 14L2 15.3334L3.33337 14L10 7.33337" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ExportIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.25 11.25V14.25C14.25 14.6478 14.092 15.0294 13.8076 15.3138C13.5232 15.5982 13.1416 15.7562 12.7438 15.7562H4.25625C3.85844 15.7562 3.47691 15.5982 3.19249 15.3138C2.90807 15.0294 2.75002 14.6478 2.75002 14.25V11.25M5.25 7.5L9 11.25M9 11.25L12.75 7.5M9 11.25V2.25002" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SettingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.1666 12.5C16.0554 12.7513 16.0223 13.0302 16.0712 13.3005C16.12 13.5707 16.2488 13.8202 16.4416 14.0167L16.4916 14.0667C16.6495 14.2246 16.7788 14.4088 16.8738 14.6109C16.9688 14.813 17.0279 15.0298 17.0483 15.2513C17.0687 15.4729 17.05 15.6957 16.9931 15.909C16.9362 16.1223 16.8421 16.3227 16.7154 16.5005C16.5888 16.6782 16.4318 16.8302 16.2519 16.9489C16.072 17.0676 15.8722 17.1509 15.6624 17.1948C15.4526 17.2387 15.2364 17.2425 15.0249 17.2058C14.8134 17.1691 14.6103 17.0926 14.4254 16.9802C14.2404 16.8678 14.077 16.7214 13.9433 16.5484L13.8933 16.4984C13.7094 16.3056 13.4729 16.1694 13.2111 16.1045C12.9493 16.0397 12.6718 16.0488 12.4141 16.1308L11.5833 16.4167C10.9574 16.6101 10.4055 16.9644 9.98681 17.4391C9.56811 17.9138 9.30039 18.4901 9.21413 19.1034C9.18149 19.3467 9.08946 19.5789 8.94522 19.7818C8.80098 19.9847 8.60858 20.1527 8.38247 20.2725C8.15636 20.3924 7.90254 20.4608 7.63988 20.4724C7.37723 20.4839 7.11317 20.4382 6.8683 20.3384C6.62343 20.2386 6.40457 20.0876 6.22834 19.8964C6.05212 19.7052 5.92319 19.4788 5.85141 19.2338C5.77962 18.9888 5.76691 18.7315 5.81413 18.4817L6.09996 17.6667C6.18621 17.409 6.20202 17.1361 6.14592 16.8728C6.08981 16.6096 5.96344 16.3644 5.77829 16.1608C5.59314 15.9573 5.35507 15.8022 5.08627 15.7105C4.81748 15.6188 4.52649 15.5935 4.24163 15.6367L3.40829 15.7584C3.13166 15.7977 2.86697 15.886 2.62839 16.0184C2.3898 16.1508 2.18176 16.3247 2.01539 16.5309C1.84903 16.7371 1.72752 16.9716 1.65743 17.2218C1.58734 17.4719 1.57006 17.7331 1.60663 17.9901C1.6432 18.2471 1.73283 18.4948 1.8704 18.7192C2.00797 18.9435 2.19077 19.1401 2.40829 19.2975C2.6258 19.4549 2.87385 19.57 3.13829 19.6367L3.66663 20.0667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.3333 5C14.0507 5.55065 14.6243 6.2717 14.9999 7.09292C15.3755 7.91413 15.5404 8.80807 15.4782 9.70037C15.4161 10.5927 15.1289 11.4536 14.6442 12.2045C14.1595 12.9554 13.4932 13.5715 12.7083 13.9917L12.75 14L10 17L7.25 14L7.29163 13.9917C6.50678 13.5715 5.84048 12.9554 5.35576 12.2045C4.87104 11.4536 4.58389 10.5927 4.52173 9.70037C4.45957 8.80807 4.62451 7.91413 5.0001 7.09292C5.37569 6.2717 5.94927 5.55065 6.66663 5L10 2.5L13.3333 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LoadingSkeleton = () => (
  <div className={styles.skeleton}>
    <div className={styles.skeletonHeader} />
    <div className={styles.skeletonContent}>
      <div className={styles.skeletonItem} />
      <div className={styles.skeletonItem} />
      <div className={styles.skeletonItem} />
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [filters, setFilters] = useState({
    academicYear: '2025-2026',
    grade: 'all',
    classId: 'all'
  });
  const [pinnedWidgets, setPinnedWidgets] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PINNED);
    return saved ? JSON.parse(saved) : [];
  });
  const [hiddenWidgets, setHiddenWidgets] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_HIDDEN);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PINNED, JSON.stringify(pinnedWidgets));
  }, [pinnedWidgets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HIDDEN, JSON.stringify(hiddenWidgets));
  }, [hiddenWidgets]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const kpiCards = useMemo(() => {
    const filteredStudents = getFilteredData(mockStudents, filters);
    const filteredTeachers = mockTeachers;
    const filteredClasses = getFilteredData(mockClasses, filters);

    return [
      { id: 'students', icon: <StudentIcon />, value: filteredStudents.length, label: 'Tổng học sinh', color: '#3b82f6', link: '/admin/students' },
      { id: 'teachers', icon: <TeacherIcon />, value: filteredTeachers.length, label: 'Tổng giáo viên', color: '#10b981', link: '/admin/teachers' },
      { id: 'classes', icon: <ClassIcon />, value: filteredClasses.length, label: 'Tổng lớp', color: '#f59e0b', link: '/admin/classes' },
      { id: 'subjects', icon: <BookIcon />, value: 12, label: 'Tổng môn học', color: '#8b5cf6', link: '/admin/subjects' },
      { id: 'revenue', icon: <MoneyIcon />, value: '500M', label: 'Doanh thu tháng', color: '#ef4444', link: '/admin/finance' },
      { id: 'attendance', icon: <CheckIcon />, value: '97%', label: 'Tỷ lệ điểm danh', color: '#06b6d4', link: '/admin/reports' },
    ];
  }, [filters]);

  const topStudents = useMemo(() => {
    return [...mockStudents]
      .sort((a, b) => (b.averageScore || 0) - (a.averageScore || 0))
      .slice(0, 5)
      .map(s => ({
        id: s.id,
        name: s.fullName,
        class: s.className,
        score: s.averageScore,
        avatar: s.avatar
      }));
  }, []);

  const topTeachers = useMemo(() => {
    return mockTeachers.slice(0, 5).map(t => ({
      id: t.id,
      name: t.fullName,
      subject: t.subjectName,
      experience: t.experienceYears,
      avatar: t.avatar
    }));
  }, []);

  const recentActivities = useMemo(() => {
    return mockActivities.slice(0, 6).map(a => ({
      id: a.id,
      title: a.title,
      time: a.startDate,
      status: a.status
    }));
  }, []);

  const upcomingEvents = useMemo(() => {
    return mockActivities
      .filter(a => a.status === 'upcoming')
      .slice(0, 4)
      .map(e => ({
        id: e.id,
        title: e.title,
        date: e.startDate,
        location: e.location
      }));
  }, []);

  const handleExportPDF = useCallback(async () => {
    setIsExporting(true);
    toast('Đang xuất file PDF...', { variant: 'info' });
    await exportDashboardPDF({ filters });
    toast('Xuất file PDF thành công!', { variant: 'success' });
    setIsExporting(false);
  }, [filters, toast]);

  const handleExportExcel = useCallback(async () => {
    setIsExporting(true);
    toast('Đang xuất file Excel...', { variant: 'info' });
    await exportDashboardExcel({ filters });
    toast('Xuất file Excel thành công!', { variant: 'success' });
    setIsExporting(false);
  }, [filters, toast]);

  const handlePinWidget = useCallback((widgetId) => {
    setPinnedWidgets(prev =>
      prev.includes(widgetId)
        ? prev.filter(id => id !== widgetId)
        : [...prev, widgetId]
    );
  }, []);

  const handleHideWidget = useCallback((widgetId) => {
    setHiddenWidgets(prev =>
      prev.includes(widgetId)
        ? prev.filter(id => id !== widgetId)
        : [...prev, widgetId]
    );
  }, []);

  const isPinned = (widgetId) => pinnedWidgets.includes(widgetId);
  const isHidden = (widgetId) => hiddenWidgets.includes(widgetId);

  const renderWidget = (widgetId, content, className = '') => {
    if (isHidden(widgetId)) return null;
    return (
      <div
        className={`${styles.widget} ${isPinned(widgetId) ? styles.pinned : ''} ${className}`}
      >
        <button
          className={`${styles.pinButton} ${isPinned(widgetId) ? styles.active : ''}`}
          onClick={() => handlePinWidget(widgetId)}
          title={isPinned(widgetId) ? 'Bỏ ghim' : 'Ghim lên đầu'}
        >
          <PinIcon filled={isPinned(widgetId)} />
        </button>
        {content}
      </div>
    );
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Dashboard</h1>
          <div className={styles.breadcrumb}>
            <span>Trang chủ</span>
            <span className={styles.separator}>/</span>
            <span>Quản trị</span>
            <span className={styles.separator}>/</span>
            <span className={styles.current}>Dashboard</span>
          </div>
        </div>
        <div className={styles.headerRight}>
          <button
            className={styles.settingsButton}
            onClick={() => navigate('/admin/dashboard-settings')}
            title="Cài đặt Dashboard"
          >
            <SettingIcon />
            <span>Cài đặt</span>
          </button>
          <button
            className={styles.exportButton}
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            <ExportIcon />
            <span>PDF</span>
          </button>
          <button
            className={styles.exportButton}
            onClick={handleExportExcel}
            disabled={isExporting}
          >
            <ExportIcon />
            <span>Excel</span>
          </button>
        </div>
      </div>

      <div className={styles.searchRow}>
        <DashboardSearch />
      </div>

      <DashboardFilters onFilterChange={setFilters} initialFilters={filters} />

      {renderWidget('kpiCards', (
        <div className={styles.kpiGrid}>
          {kpiCards.map(card => (
            <Card
              key={card.id}
              className={styles.kpiCard}
              onClick={() => navigate(card.link)}
            >
              <div className={styles.kpiContent} style={{ borderLeftColor: card.color }}>
                <div className={styles.kpiIcon} style={{ backgroundColor: `${card.color}15` }}>
                  {card.icon}
                </div>
                <div className={styles.kpiInfo}>
                  <span className={styles.kpiValue}>{card.value}</span>
                  <span className={styles.kpiLabel}>{card.label}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ))}

      {renderWidget('charts', (
        <div className={styles.chartsGrid}>
          <Card className={styles.chartCard}>
            <Card.Header title="Doanh thu" subtitle="Theo tháng" />
            <Card.Body>
              <div className={styles.chartPlaceholder}>
                <ChartIcon />
                <span>Biểu đồ doanh thu</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.chartCard}>
            <Card.Header title="Học sinh" subtitle="Theo khối" />
            <Card.Body>
              <div className={styles.chartPlaceholder}>
                <ChartIcon />
                <span>Biểu đồ học sinh</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.chartCard}>
            <Card.Header title="Học lực" subtitle="Phân bố điểm" />
            <Card.Body>
              <div className={styles.chartPlaceholder}>
                <ChartIcon />
                <span>Biểu đồ học lực</span>
              </div>
            </Card.Body>
          </Card>
        </div>
      ))}

      <div className={styles.middleGrid}>
        {renderWidget('quickActions', (
          <Card className={styles.quickActionsCard}>
            <Card.Header title="Thao tác nhanh" />
            <Card.Body>
              <div className={styles.quickActions}>
                <button className={styles.quickActionBtn} onClick={() => navigate('/admin/students')}>
                  <span className={styles.quickActionIcon}><StudentIcon /></span>
                  <span>Thêm học sinh</span>
                </button>
                <button className={styles.quickActionBtn} onClick={() => navigate('/admin/teachers')}>
                  <span className={styles.quickActionIcon}><TeacherIcon /></span>
                  <span>Thêm giáo viên</span>
                </button>
                <button className={styles.quickActionBtn} onClick={() => navigate('/admin/schedules')}>
                  <span className={styles.quickActionIcon}><CalendarIcon /></span>
                  <span>Tạo thời khóa biểu</span>
                </button>
                <button className={styles.quickActionBtn} onClick={() => navigate('/admin/finance')}>
                  <span className={styles.quickActionIcon}><MoneyIcon /></span>
                  <span>Thu học phí</span>
                </button>
              </div>
            </Card.Body>
          </Card>
        ))}

        {renderWidget('todaySchedule', (
          <Card className={styles.scheduleCard}>
            <Card.Header title="Lịch hôm nay" />
            <Card.Body>
              <div className={styles.scheduleList}>
                {[1, 2, 3].map(i => (
                  <div key={i} className={styles.scheduleItem}>
                    <span className={styles.scheduleTime}>7h00 - 8h00</span>
                    <span className={styles.scheduleSubject}>Toán - 10A{i}</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        ))}

        {renderWidget('upcomingEvents', (
          <Card className={styles.eventsCard}>
            <Card.Header title="Sự kiện sắp tới" />
            <Card.Body>
              <div className={styles.eventsList}>
                {upcomingEvents.map(event => (
                  <div key={event.id} className={styles.eventItem}>
                    <div className={styles.eventDot} />
                    <div className={styles.eventInfo}>
                      <span className={styles.eventTitle}>{event.title}</span>
                      <span className={styles.eventDate}>{event.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      <div className={styles.bottomGrid}>
        {renderWidget('topStudents', (
          <Card className={styles.topCard}>
            <Card.Header title="Học sinh xuất sắc" />
            <Card.Body>
              <div className={styles.topList}>
                {topStudents.map((student, index) => (
                  <div key={student.id} className={styles.topItem}>
                    <span className={styles.rank}>#{index + 1}</span>
                    <div className={styles.topAvatar}>
                      {student.avatar ? (
                        <img src={student.avatar} alt={student.name} />
                      ) : (
                        <span>{student.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className={styles.topInfo}>
                      <span className={styles.topName}>{student.name}</span>
                      <span className={styles.topDetail}>{student.class} - {student.score} điểm</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        ))}

        {renderWidget('topTeachers', (
          <Card className={styles.topCard}>
            <Card.Header title="Giáo viên xuất sắc" />
            <Card.Body>
              <div className={styles.topList}>
                {topTeachers.map((teacher, index) => (
                  <div key={teacher.id} className={styles.topItem}>
                    <span className={styles.rank}>#{index + 1}</span>
                    <div className={styles.topAvatar}>
                      {teacher.avatar ? (
                        <img src={teacher.avatar} alt={teacher.name} />
                      ) : (
                        <span>{teacher.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className={styles.topInfo}>
                      <span className={styles.topName}>{teacher.name}</span>
                      <span className={styles.topDetail}>{teacher.subject} - {teacher.experience} năm kinh nghiệm</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        ))}

        {renderWidget('notifications', (
          <Card className={styles.notificationCard}>
            <Card.Header title="Thông báo" />
            <Card.Body>
              <div className={styles.notificationList}>
                <div className={styles.notificationItem}>
                  <div className={styles.notificationDot} />
                  <div className={styles.notificationContent}>
                    <span className={styles.notificationText}>Lịch thi học kỳ đã được cập nhật</span>
                    <span className={styles.notificationTime}>5 phút trước</span>
                  </div>
                </div>
                <div className={styles.notificationItem}>
                  <div className={styles.notificationDot} />
                  <div className={styles.notificationContent}>
                    <span className={styles.notificationText}>Có 3 học sinh chưa đóng học phí</span>
                    <span className={styles.notificationTime}>30 phút trước</span>
                  </div>
                </div>
                <div className={styles.notificationItem}>
                  <div className={styles.notificationDot} />
                  <div className={styles.notificationContent}>
                    <span className={styles.notificationText}>Thông báo nghỉ lễ 2/9</span>
                    <span className={styles.notificationTime}>1 giờ trước</span>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        ))}

        {renderWidget('recentActivities', (
          <Card className={styles.activitiesCard}>
            <Card.Header title="Hoạt động gần đây" />
            <Card.Body>
              <div className={styles.activitiesList}>
                {recentActivities.map(activity => (
                  <div key={activity.id} className={styles.activityItem}>
                    <div className={styles.activityDot} />
                    <div className={styles.activityContent}>
                      <span className={styles.activityTitle}>{activity.title}</span>
                      <span className={styles.activityTime}>{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      <div className={styles.lastGrid}>
        {renderWidget('calendar', (
          <CalendarWidget />
        ))}

        {renderWidget('schoolStats', (
          <Card className={styles.statsCard}>
            <Card.Header title="Thống kê trường" />
            <Card.Body>
              <div className={styles.statsList}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Tổng học sinh</span>
                  <span className={styles.statValue}>150</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Tổng giáo viên</span>
                  <span className={styles.statValue}>25</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Tổng lớp</span>
                  <span className={styles.statValue}>15</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Tỷ lệ đậu</span>
                  <span className={styles.statValue}>95%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
