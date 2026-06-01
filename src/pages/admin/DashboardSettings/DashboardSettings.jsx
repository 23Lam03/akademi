import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { Card } from '../../../components/ui';
import styles from './DashboardSettings.module.css';

const StarIcon = ({ filled }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill={filled ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M10 1.66669L12.575 7.24169L18.3334 8.09169L14.1667 12.3417L15.15 18.0167L10 15.1584L4.85004 18.0167L5.83337 12.3417L1.66671 8.09169L7.42504 7.24169L10 1.66669Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.33337 8.66669L6.66671 12L12.6667 5.33335" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ResetIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 8C2 4.68629 4.68629 2 8 2C10.3337 2 12.3609 3.28157 13.3334 5.16669M14 8C14 11.3137 11.3137 14 8 14C5.66629 14 3.63908 12.7184 2.66663 10.8334M13.3334 2V5.16669H10.1667M2.66663 14V10.8334H5.83329" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.3334 13.3334H2.66671C2.31312 13.3334 1.97395 13.1929 1.7239 12.9428C1.47386 12.6928 1.33337 12.3536 1.33337 12V4.00004C1.33337 3.64645 1.47386 3.30729 1.7239 3.05724C1.97395 2.80719 2.31312 2.66671 2.66671 2.66671H11.0534C11.2654 2.66609 11.4721 2.74173 11.6425 2.88237L13.8091 4.66904C13.9549 4.78857 14.0627 4.94912 14.1194 5.12956C14.176 5.31 14.179 5.50217 14.1278 5.68237C14.0767 5.86258 13.9736 6.02334 13.8309 6.14458C13.6883 6.26582 13.5119 6.3424 13.3254 6.36537L11.3334 6.66671M5.33337 13.3334H10.6667M5.33337 10.6667H10.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ToggleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.8333 10.0001C16.7511 10.0001 17.5 9.25116 17.5 8.33342C17.5 7.41569 16.7511 6.66675 15.8333 6.66675C14.9156 6.66675 14.1667 7.41569 14.1667 8.33342C14.1667 9.25116 14.9156 10.0001 15.8333 10.0001Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4.16667 10.0001C5.0844 10.0001 5.83334 9.25116 5.83334 8.33342C5.83334 7.41569 5.0844 6.66675 4.16667 6.66675C3.24893 6.66675 2.5 7.41569 2.5 8.33342C2.5 9.25116 3.24893 10.0001 4.16667 10.0001Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15.8333 10.0001V15.0001C16.7511 15.0001 17.5 14.2512 17.5 13.3334V8.33342C17.5 7.41569 16.7511 6.66675 15.8333 6.66675" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4.16667 10.0001V15.0001C5.0844 15.0001 5.83334 14.2512 5.83334 13.3334V8.33342C5.83334 7.41569 5.0844 6.66675 4.16667 6.66675" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const defaultWidgets = {
  kpiCards: { label: 'KPI Cards', description: 'Thẻ thống kê tổng quan', enabled: true, pinned: false },
  charts: { label: 'Biểu đồ', description: 'Các biểu đồ phân tích', enabled: true, pinned: false },
  recentActivities: { label: 'Hoạt động gần đây', description: 'Danh sách hoạt động gần đây', enabled: true, pinned: false },
  notifications: { label: 'Thông báo', description: 'Trung tâm thông báo', enabled: true, pinned: false },
  topStudents: { label: 'Học sinh xuất sắc', description: 'Danh sách học sinh xuất sắc', enabled: true, pinned: false },
  topTeachers: { label: 'Giáo viên xuất sắc', description: 'Danh sách giáo viên xuất sắc', enabled: true, pinned: false },
  todaySchedule: { label: 'Lịch hôm nay', description: 'Thời khóa biểu hôm nay', enabled: true, pinned: false },
  upcomingEvents: { label: 'Sự kiện sắp tới', description: 'Các sự kiện sắp diễn ra', enabled: true, pinned: false },
  calendar: { label: 'Lịch tháng', description: 'Lịch với các sự kiện', enabled: true, pinned: false },
  schoolStats: { label: 'Thống kê trường', description: 'Tổng quan thống kê trường học', enabled: true, pinned: false },
  quickActions: { label: 'Thao tác nhanh', description: 'Các thao tác nhanh', enabled: true, pinned: false },
  search: { label: 'Tìm kiếm', description: 'Thanh tìm kiếm toàn cục', enabled: true, pinned: false },
};

const STORAGE_KEY = 'dashboardSettings';

const DashboardSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [widgets, setWidgets] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultWidgets;
      }
    }
    return defaultWidgets;
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(widgets));
  }, [widgets]);

  const handleToggle = useCallback((key) => {
    setWidgets(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        enabled: !prev[key].enabled
      }
    }));
  }, []);

  const handleTogglePin = useCallback((key) => {
    setWidgets(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        pinned: !prev[key].pinned
      }
    }));
  }, []);

  const handleSave = useCallback(() => {
    setIsSaving(true);
    setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(widgets));
      setIsSaving(false);
      toast('Cài đặt đã được lưu thành công!', { variant: 'success' });
    }, 500);
  }, [widgets, toast]);

  const handleReset = useCallback(() => {
    setWidgets(defaultWidgets);
    toast('Đã đặt lại về mặc định!', { variant: 'info' });
  }, [toast]);

  const enabledCount = Object.values(widgets).filter(w => w.enabled).length;
  const pinnedCount = Object.values(widgets).filter(w => w.pinned).length;

  const widgetEntries = Object.entries(widgets).sort((a, b) => {
    if (a[1].pinned && !b[1].pinned) return -1;
    if (!a[1].pinned && b[1].pinned) return 1;
    return 0;
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Cài đặt Dashboard</h1>
          <p className={styles.subtitle}>Tùy chỉnh giao diện và các widget trên dashboard</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.resetButton} onClick={handleReset}>
            <ResetIcon />
            Đặt lại
          </button>
          <button className={styles.saveButton} onClick={handleSave} disabled={isSaving}>
            <SaveIcon />
            {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{enabledCount}</span>
          <span className={styles.statLabel}>Widget đang bật</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{12 - enabledCount}</span>
          <span className={styles.statLabel}>Widget đang ẩn</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{pinnedCount}</span>
          <span className={styles.statLabel}>Widget đã ghim</span>
        </div>
      </div>

      <div className={styles.content}>
        <Card className={styles.settingsCard}>
          <Card.Header title="Quản lý Widget" />
          <Card.Body>
            <div className={styles.widgetList}>
              {widgetEntries.map(([key, widget]) => (
                <div
                  key={key}
                  className={`${styles.widgetItem} ${widget.pinned ? styles.pinned : ''} ${!widget.enabled ? styles.disabled : ''}`}
                >
                  <div className={styles.widgetInfo}>
                    <div className={styles.widgetHeader}>
                      <span className={styles.widgetLabel}>{widget.label}</span>
                      {widget.pinned && (
                        <span className={styles.pinnedBadge}>
                          <StarIcon filled />
                          Đã ghim
                        </span>
                      )}
                    </div>
                    <span className={styles.widgetDescription}>{widget.description}</span>
                  </div>
                  <div className={styles.widgetActions}>
                    <button
                      className={`${styles.pinButton} ${widget.pinned ? styles.active : ''}`}
                      onClick={() => handleTogglePin(key)}
                      title={widget.pinned ? 'Bỏ ghim' : 'Ghim lên đầu'}
                    >
                      <StarIcon filled={widget.pinned} />
                    </button>
                    <button
                      className={`${styles.toggleButton} ${widget.enabled ? styles.enabled : ''}`}
                      onClick={() => handleToggle(key)}
                      role="switch"
                      aria-checked={widget.enabled}
                    >
                      <span className={styles.toggleTrack}>
                        <span className={styles.toggleThumb} />
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

        <Card className={styles.previewCard}>
          <Card.Header title="Xem trước" subtitle={`${enabledCount} widget đang hiển thị`} />
          <Card.Body>
            <div className={styles.preview}>
              {Object.entries(widgets)
                .filter(([_, w]) => w.enabled)
                .sort((a, b) => {
                  if (a[1].pinned && !b[1].pinned) return -1;
                  if (!a[1].pinned && b[1].pinned) return 1;
                  return 0;
                })
                .map(([key, widget]) => (
                  <div
                    key={key}
                    className={`${styles.previewItem} ${widget.pinned ? styles.pinnedItem : ''}`}
                  >
                    <ToggleIcon />
                    <span>{widget.label}</span>
                    {widget.pinned && <StarIcon filled />}
                  </div>
                ))}
              {enabledCount === 0 && (
                <div className={styles.emptyPreview}>
                  <p>Tất cả widget đang bị ẩn</p>
                </div>
              )}
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default DashboardSettings;
