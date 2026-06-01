import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import Avatar from '../ui/Avatar';
import styles from './Header.module.css';

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const pathLabels = {
  '/': 'Dashboard',
  '/students': 'Học sinh',
  '/teachers': 'Giáo viên',
  '/parents': 'Phụ huynh',
  '/subjects': 'Môn học',
  '/classrooms': 'Lớp học',
  '/grades': 'Điểm số',
  '/attendance': 'Điểm danh',
  '/timetable': 'Thời khóa biểu',
  '/exams': 'Kỳ thi',
  '/finance': 'Tài chính',
  '/library': 'Thư viện',
  '/settings': 'Cài đặt',
};

const roleLabels = {
  admin: 'Quản trị viên',
  teacher: 'Giáo viên',
  parent: 'Phụ huynh',
  student: 'Học sinh',
};

const Header = ({ collapsed, onMobileMenu }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPage = pathLabels[location.pathname] || 'Dashboard';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={`${styles.header} ${collapsed ? styles.headerCollapsed : ''}`}>
      <div className={styles.headerLeft}>
        <button className={styles.mobileMenuBtn} onClick={onMobileMenu}>
          <MenuIcon />
        </button>
        <div className={styles.breadcrumb}>
          <span className={styles.breadcrumbItem}>Akademi</span>
          <span className={styles.breadcrumbSeparator}>/</span>
          <span className={`${styles.breadcrumbItem} ${styles.active}`}>
            {currentPage}
          </span>
        </div>
      </div>

      <div className={styles.headerRight}>
        <button className={styles.iconBtn} title="Thông báo">
          <BellIcon />
          <span className={styles.notificationDot} />
        </button>

        <button className={styles.iconBtn} onClick={toggleTheme} title="Chế độ giao diện">
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>

        <div className={styles.userMenu} onClick={handleLogout}>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.fullName || 'Admin'}</span>
            <span className={styles.userRole}>{roleLabels[user?.role] || 'Quản trị'}</span>
          </div>
          <Avatar name={user?.fullName || 'Admin'} size="sm" />
          <ChevronDownIcon />
        </div>
      </div>
    </header>
  );
};

export default Header;
