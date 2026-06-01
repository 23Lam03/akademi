import { useNavigate } from 'react-router-dom';
import styles from './QuickActions.module.css';

const UserPlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <line x1="20" y1="8" x2="20" y2="14" />
    <line x1="23" y1="11" x2="17" y2="11" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const FolderPlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    <line x1="12" y1="11" x2="12" y2="17" />
    <line x1="9" y1="14" x2="15" y2="14" />
  </svg>
);

const BellPlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    <line x1="12" y1="2" x2="12" y2="4" />
  </svg>
);

const CalendarPlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="12" y1="14" x2="12" y2="18" />
    <line x1="10" y1="16" x2="14" y2="16" />
  </svg>
);

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const quickActions = [
  {
    id: 'add-student',
    label: 'Thêm học sinh',
    icon: UserPlusIcon,
    path: '/admin/students/new',
    color: '#3b82f6',
    bgColor: '#dbeafe',
  },
  {
    id: 'add-teacher',
    label: 'Thêm giáo viên',
    icon: BriefcaseIcon,
    path: '/admin/teachers/new',
    color: '#8b5cf6',
    bgColor: '#f3e8ff',
  },
  {
    id: 'create-class',
    label: 'Tạo lớp học',
    icon: FolderPlusIcon,
    path: '/admin/classes/new',
    color: '#f59e0b',
    bgColor: '#fef3c7',
  },
  {
    id: 'create-notification',
    label: 'Tạo thông báo',
    icon: BellPlusIcon,
    path: '/admin/notifications/new',
    color: '#ec4899',
    bgColor: '#fce7f3',
  },
  {
    id: 'create-activity',
    label: 'Tạo hoạt động',
    icon: CalendarPlusIcon,
    color: '#10b981',
    bgColor: '#dcfce7',
    path: '/admin/activities/new',
  },
  {
    id: 'export-report',
    label: 'Xuất báo cáo',
    icon: DownloadIcon,
    color: '#ef4444',
    bgColor: '#fee2e2',
    path: '/admin/reports',
  },
];

const QuickActions = () => {
  const navigate = useNavigate();

  const handleAction = (path) => {
    navigate(path);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Thao tác nhanh</h3>
      </div>
      <div className={styles.grid}>
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              className={styles.actionBtn}
              onClick={() => handleAction(action.path)}
              style={{
                '--action-color': action.color,
                '--action-bg': action.bgColor,
              }}
            >
              <div className={styles.iconWrapper}>
                <Icon />
              </div>
              <span className={styles.label}>{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
