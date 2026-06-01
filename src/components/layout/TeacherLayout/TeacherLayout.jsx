import { useState } from 'react';
import Sidebar from '../Sidebar';
import Header from '../Header';
import { useAuth } from '../../../contexts/AuthContext';
import styles from './TeacherLayout.module.css';

const TeacherLayout = ({ children, title, description, actions }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className={styles.layout}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        role={user?.role || 'teacher'}
        open={mobileOpen}
      />
      <Header
        collapsed={collapsed}
        onMobileMenu={() => setMobileOpen(!mobileOpen)}
      />
      <main className={`${styles.main} ${collapsed ? styles.mainCollapsed : ''}`}>
        <div className={styles.content}>
          {(title || description || actions) && (
            <div className={styles.pageHeader}>
              <div className={styles.pageHeaderRow}>
                <div className={styles.pageHeaderCol}>
                  {title && <h1 className={styles.pageTitle}>{title}</h1>}
                  {description && (
                    <p className={styles.pageDescription}>{description}</p>
                  )}
                </div>
                {actions && (
                  <div className={styles.pageActions}>{actions}</div>
                )}
              </div>
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
};

export default TeacherLayout;
