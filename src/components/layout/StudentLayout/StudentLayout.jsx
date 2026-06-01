import { useState } from 'react';
import Sidebar from '../Sidebar';
import Header from '../Header';
import { useAuth } from '../../../contexts/AuthContext';
import styles from './StudentLayout.module.css';

const StudentLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className={styles.layout}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        role={user?.role || 'student'}
        open={mobileOpen}
      />
      <Header
        collapsed={collapsed}
        onMobileMenu={() => setMobileOpen(!mobileOpen)}
      />
      <main className={`${styles.main} ${collapsed ? styles.mainCollapsed : ''}`}>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
};

export default StudentLayout;
