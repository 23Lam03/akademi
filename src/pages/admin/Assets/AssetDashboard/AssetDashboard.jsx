import { useMemo } from 'react';
import { Card, Badge } from '../../../../components/ui';
import { mockAssets } from '../../../../data/mock/mockAssets';
import styles from './AssetDashboard.module.css';

const PackageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const WrenchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const DollarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const AssetDashboardPage = () => {
  const stats = useMemo(() => {
    const totalAssets = mockAssets?.length || 0;
    const inUse = mockAssets?.filter(a => a.status === 'active').length || 0;
    const broken = mockAssets?.filter(a => a.condition === 'Kém').length || 0;
    const maintenance = mockAssets?.filter(a => a.condition === 'Khá').length || 0;
    const totalValue = mockAssets?.reduce((sum, a) => sum + (a.value || 0), 0) || 0;
    return { totalAssets, inUse, broken, maintenance, totalValue };
  }, []);

  const categoryStats = useMemo(() => {
    const categories = mockAssets?.reduce((acc, a) => {
      acc[a.category] = (acc[a.category] || 0) + 1;
      return acc;
    }, {});
    return categories || {};
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard Tài sản</h1>
        <p className={styles.subtitle}>Tổng quan tình trạng tài sản trường học</p>
      </div>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
              <PackageIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.totalAssets}</span>
              <span className={styles.statLabel}>Tổng tài sản</span>
            </div>
          </div>
        </Card>

        <Card className={styles.statCard}>
          <div className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
              <CheckCircleIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.inUse}</span>
              <span className={styles.statLabel}>Đang sử dụng</span>
            </div>
          </div>
        </Card>

        <Card className={styles.statCard}>
          <div className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
              <WrenchIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.maintenance}</span>
              <span className={styles.statLabel}>Cần bảo trì</span>
            </div>
          </div>
        </Card>

        <Card className={styles.statCard}>
          <div className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
              <AlertCircleIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.broken}</span>
              <span className={styles.statLabel}>Hết hạn bảo hành</span>
            </div>
          </div>
        </Card>

        <Card className={styles.statCard}>
          <div className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: '#F3E8FF', color: '#7C3AED' }}>
              <DollarIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{formatCurrency(stats.totalValue)}</span>
              <span className={styles.statLabel}>Tổng giá trị</span>
            </div>
          </div>
        </Card>
      </div>

      <div className={styles.grid}>
        <Card className={styles.card}>
          <Card.Header title="Tài sản theo danh mục" />
          <Card.Body>
            <div className={styles.categoryList}>
              {Object.entries(categoryStats).map(([category, count]) => (
                <div key={category} className={styles.categoryItem}>
                  <span className={styles.categoryName}>{category}</span>
                  <Badge variant="primary">{count}</Badge>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

        <Card className={styles.card}>
          <Card.Header title="Tình trạng tài sản" />
          <Card.Body>
            <div className={styles.conditionList}>
              <div className={styles.conditionItem}>
                <span className={styles.conditionDot} style={{ backgroundColor: '#059669' }} />
                <span className={styles.conditionName}>Tốt</span>
                <span className={styles.conditionCount}>
                  {mockAssets.filter(a => a.condition === 'Tốt').length}
                </span>
              </div>
              <div className={styles.conditionItem}>
                <span className={styles.conditionDot} style={{ backgroundColor: '#D97706' }} />
                <span className={styles.conditionName}>Khá</span>
                <span className={styles.conditionCount}>
                  {mockAssets.filter(a => a.condition === 'Khá').length}
                </span>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default AssetDashboardPage;
