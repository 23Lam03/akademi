import { NavLink, useLocation } from 'react-router-dom';
import styles from './Sidebar.module.css';
import { ROLES } from '../../data/roles';

const DashboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/>
  </svg>
);

const ProfileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const StudentsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const TeachersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    <path d="M12 6v4"/>
    <path d="M12 14h.01"/>
  </svg>
);

const SubjectsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    <line x1="12" y1="6" x2="12" y2="12"/>
    <line x1="9" y1="9" x2="15" y2="9"/>
  </svg>
);

const ClassroomsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const GradesIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const TimetableIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const FinanceIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const LibraryIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    <path d="M8 7h8"/>
    <path d="M8 11h8"/>
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const ReportsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const ExamsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <path d="M9 15l2 2 4-4"/>
  </svg>
);

const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const PackageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);

const BuildingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

const WrenchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const ClipboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ServerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/>
    <line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);

const CollapseLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="11 17 6 12 11 7"/>
    <polyline points="18 17 13 12 18 7"/>
  </svg>
);

const adminNavItems = [
  {
    section: 'Tổng quan',
    items: [
      { path: '/admin', icon: DashboardIcon, label: 'Dashboard' },
    ],
  },
  {
    section: 'Quản lý',
    items: [
      { path: '/admin/students', icon: StudentsIcon, label: 'Học sinh' },
      { path: '/admin/teachers', icon: TeachersIcon, label: 'Giáo viên' },
      { path: '/admin/classes', icon: ClassroomsIcon, label: 'Lớp học' },
      { path: '/admin/subjects', icon: SubjectsIcon, label: 'Môn học' },
    ],
  },
  {
    section: 'Học tập',
    items: [
      { path: '/admin/schedules', icon: TimetableIcon, label: 'Thời khóa biểu' },
      { path: '/admin/grades', icon: GradesIcon, label: 'Điểm số' },
    ],
  },
  {
    section: 'Tài chính',
    items: [
      { path: '/admin/finance', icon: FinanceIcon, label: 'Tài chính' },
    ],
  },
  {
    section: 'Tài sản',
    items: [
      { path: '/admin/assets', icon: PackageIcon, label: 'Tài sản' },
      { path: '/admin/facilities', icon: BuildingIcon, label: 'Cơ sở vật chất' },
      { path: '/admin/maintenance', icon: WrenchIcon, label: 'Bảo trì' },
      { path: '/admin/inventory', icon: ClipboardIcon, label: 'Kiểm kê' },
      { path: '/admin/asset-allocations', icon: UsersIcon, label: 'Cấp phát' },
      { path: '/admin/asset-reports', icon: ReportsIcon, label: 'Báo cáo' },
      { path: '/admin/infrastructure', icon: ServerIcon, label: 'Hạ tầng' },
    ],
  },
  {
    section: 'Tài nguyên',
    items: [
      { path: '/admin/library', icon: LibraryIcon, label: 'Thư viện' },
    ],
  },
  {
    section: 'Báo cáo',
    items: [
      { path: '/admin/reports', icon: ReportsIcon, label: 'Báo cáo' },
    ],
  },
  {
    section: 'Hệ thống',
    items: [
      { path: '/admin/settings', icon: SettingsIcon, label: 'Cài đặt' },
    ],
  },
];

const teacherNavItems = [
  {
    section: 'Tổng quan',
    items: [
      { path: '/teacher', icon: DashboardIcon, label: 'Dashboard' },
    ],
  },
  {
    section: 'Hồ sơ',
    items: [
      { path: '/teacher/profile', icon: ProfileIcon, label: 'Hồ sơ' },
      { path: '/teacher/assets', icon: ClassroomsIcon, label: 'Tài sản' },
    ],
  },
  {
    section: 'Giảng dạy',
    items: [
      { path: '/teacher/students', icon: StudentsIcon, label: 'Học sinh' },
      { path: '/teacher/grades', icon: GradesIcon, label: 'Điểm số' },
      { path: '/teacher/schedule', icon: TimetableIcon, label: 'Lịch dạy' },
    ],
  },
  {
    section: 'Tài nguyên',
    items: [
      { path: '/teacher/materials', icon: LibraryIcon, label: 'Tài liệu' },
      { path: '/teacher/tests', icon: ExamsIcon, label: 'Bài kiểm tra' },
      { path: '/teacher/activities', icon: ReportsIcon, label: 'Hoạt động' },
    ],
  },
  {
    section: 'Thông tin',
    items: [
      { path: '/teacher/notifications', icon: BellIcon, label: 'Thông báo' },
      { path: '/teacher/support', icon: SettingsIcon, label: 'Hỗ trợ' },
    ],
  },
];

const studentNavItems = [
  {
    section: 'Tổng quan',
    items: [
      { path: '/student', icon: DashboardIcon, label: 'Dashboard' },
    ],
  },
  {
    section: 'Hồ sơ',
    items: [
      { path: '/student/profile', icon: ProfileIcon, label: 'Hồ sơ' },
    ],
  },
  {
    section: 'Học tập',
    items: [
      { path: '/student/academic-result', icon: GradesIcon, label: 'Kết quả học tập' },
      { path: '/student/schedule', icon: TimetableIcon, label: 'Thời khóa biểu' },
    ],
  },
  {
    section: 'Tài nguyên',
    items: [
      { path: '/student/materials', icon: LibraryIcon, label: 'Tài liệu' },
      { path: '/student/library', icon: BookIcon, label: 'Thư viện' },
    ],
  },
  {
    section: 'Tài chính',
    items: [
      { path: '/student/tuition', icon: FinanceIcon, label: 'Học phí' },
    ],
  },
  {
    section: 'Thông tin',
    items: [
      { path: '/student/notifications', icon: BellIcon, label: 'Thông báo' },
    ],
  },
];

const Sidebar = ({ collapsed, onToggle, role = ROLES.ADMIN, open }) => {
  const location = useLocation();

  const getNavItems = () => {
    switch (role) {
      case ROLES.TEACHER:
        return teacherNavItems;
      case ROLES.STUDENT:
        return studentNavItems;
      case ROLES.ADMIN:
      default:
        return adminNavItems;
    }
  };

  const navItems = getNavItems();

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''} ${open ? styles.open : ''}`}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>A</div>
        <span className={styles.logoText}>Akademi</span>
      </div>

      <nav className={styles.nav}>
        {navItems.map((section) => (
          <div key={section.section} className={styles.navSection}>
            <div className={styles.navSectionTitle}>{section.section}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin' || item.path === '/teacher' || item.path === '/student'}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ''}`
                }
                data-tooltip={collapsed ? item.label : undefined}
              >
                <span className={styles.navItemIcon}>{item.icon()}</span>
                <span className={styles.navItemText}>{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className={styles.sidebarFooter}>
        <button className={styles.collapseBtn} onClick={onToggle}>
          <span className={styles.collapseBtnText}>Thu gọn</span>
          <CollapseLeftIcon />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
