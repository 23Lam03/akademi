import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import styles from './Layout.module.css';

const Layout = ({ children, title, description, actions }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const handleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <div className={styles.layout}>
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={handleToggleSidebar}
        open={mobileMenuOpen}
      />
      <Header
        collapsed={sidebarCollapsed}
        onMobileMenu={handleMobileMenu}
      />
      <main className={`${styles.main} ${sidebarCollapsed ? styles.mainCollapsed : ''}`}>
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

export default Layout;
