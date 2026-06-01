import { useMemo } from 'react';
import { Bar, Doughnut, Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import styles from './AssetDashboard.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const PackageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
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

const AssetDashboard = ({ assets, maintenance }) => {
  const stats = useMemo(() => {
    const totalAssets = assets?.length || 0;
    const inUse = assets?.filter(a => a.status === 'in_use').length || 0;
    const broken = assets?.filter(a => a.status === 'broken').length || 0;
    const maintenanceCount = assets?.filter(a => a.status === 'maintenance').length || 0;
    const totalValue = assets?.reduce((sum, a) => sum + (a.currentValue || 0), 0) || 0;
    
    const pendingMaintenance = maintenance?.filter(m => m.status === 'requested' || m.status === 'scheduled').length || 0;
    
    return { totalAssets, inUse, broken, maintenanceCount, totalValue, pendingMaintenance };
  }, [assets, maintenance]);

  const categoryChartData = useMemo(() => {
    const categories = assets?.reduce((acc, a) => {
      acc[a.category] = (acc[a.category] || 0) + 1;
      return acc;
    }, {}) || {};
    
    const labels = Object.keys(categories).map(k => {
      const names = { electronics: 'Điện tử', furniture: 'Nội thất', equipment: 'Thiết bị', vehicle: 'Phương tiện', sports: 'Thể thao', other: 'Khác' };
      return names[k] || k;
    });
    const data = Object.values(categories);
    
    return {
      labels,
      datasets: [{
        data,
        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6B7280'],
        borderWidth: 0,
      }],
    };
  }, [assets]);

  const statusChartData = useMemo(() => {
    const conditions = assets?.reduce((acc, a) => {
      acc[a.condition] = (acc[a.condition] || 0) + 1;
      return acc;
    }, {}) || {};
    
    return {
      labels: ['Tốt', 'Trung bình', 'Kém'],
      datasets: [{
        data: [conditions.good || 0, conditions.fair || 0, conditions.poor || 0],
        backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
        borderWidth: 0,
      }],
    };
  }, [assets]);

  const maintenanceCostData = useMemo(() => {
    const monthlyCost = maintenance?.reduce((acc, m) => {
      if (m.completedDate) {
        const month = m.completedDate.substring(0, 7);
        acc[month] = (acc[month] || 0) + (m.cost || 0);
      }
      return acc;
    }, {});
    
    const sortedMonths = Object.keys(monthlyCost || {}).sort();
    const labels = sortedMonths.map(m => {
      const [year, month] = m.split('-');
      return `T${parseInt(month)}/${year.slice(2)}`;
    });
    const data = sortedMonths.map(m => monthlyCost[m]);
    
    return {
      labels,
      datasets: [{
        label: 'Chi phí bảo trì (VND)',
        data,
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
      }],
    };
  }, [maintenance]);

  const valueByCategoryData = useMemo(() => {
    const values = assets?.reduce((acc, a) => {
      const name = a.category;
      acc[name] = (acc[name] || 0) + (a.currentValue || 0);
      return acc;
    }, {});
    
    const labels = Object.keys(values || {}).map(k => {
      const names = { electronics: 'Điện tử', furniture: 'Nội thất', equipment: 'Thiết bị', vehicle: 'Phương tiện', sports: 'Thể thao', other: 'Khác' };
      return names[k] || k;
    });
    const data = Object.values(values || {});
    
    return {
      labels,
      datasets: [{
        label: 'Giá trị (VND)',
        data,
        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6B7280'],
        borderWidth: 0,
      }],
    };
  }, [assets]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  return (
    <div className={styles.dashboard}>
      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#EFF6FF', color: '#3B82F6' }}>
            <PackageIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.totalAssets}</span>
            <span className={styles.kpiLabel}>Tổng tài sản</span>
          </div>
        </div>
        
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#ECFDF5', color: '#10B981' }}>
            <CheckCircleIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.inUse}</span>
            <span className={styles.kpiLabel}>Đang sử dụng</span>
          </div>
        </div>
        
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#FEF2F2', color: '#EF4444' }}>
            <AlertCircleIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.broken}</span>
            <span className={styles.kpiLabel}>Tài sản hỏng</span>
          </div>
        </div>
        
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#FFFBEB', color: '#F59E0B' }}>
            <WrenchIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.maintenanceCount}</span>
            <span className={styles.kpiLabel}>Đang bảo trì</span>
          </div>
        </div>
        
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#F3E8FF', color: '#8B5CF6' }}>
            <DollarIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{formatCurrency(stats.totalValue)}</span>
            <span className={styles.kpiLabel}>Giá trị tài sản</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Tài sản theo danh mục</h3>
          <div className={styles.chartWrapper}>
            <Pie data={categoryChartData} options={chartOptions} />
          </div>
        </div>
        
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Giá trị theo loại (VND)</h3>
          <div className={styles.chartWrapper}>
            <Bar data={valueByCategoryData} options={chartOptions} />
          </div>
        </div>
        
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Tình trạng tài sản</h3>
          <div className={styles.chartWrapper}>
            <Doughnut data={statusChartData} options={chartOptions} />
          </div>
        </div>
        
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Chi phí bảo trì theo tháng</h3>
          <div className={styles.chartWrapper}>
            <Line data={maintenanceCostData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className={styles.quickStats}>
        <div className={styles.quickStatItem}>
          <span className={styles.quickStatLabel}>Tài sản khả dụng</span>
          <span className={styles.quickStatValue}>{assets?.filter(a => a.status === 'available').length || 0}</span>
        </div>
        <div className={styles.quickStatItem}>
          <span className={styles.quickStatLabel}>Đã thanh lý</span>
          <span className={styles.quickStatValue}>{assets?.filter(a => a.status === 'disposed').length || 0}</span>
        </div>
        <div className={styles.quickStatItem}>
          <span className={styles.quickStatLabel}>Yêu cầu bảo trì</span>
          <span className={styles.quickStatValue}>{stats.pendingMaintenance}</span>
        </div>
        <div className={styles.quickStatItem}>
          <span className={styles.quickStatLabel}>Đã hoàn thành</span>
          <span className={styles.quickStatValue}>{maintenance?.filter(m => m.status === 'completed').length || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default AssetDashboard;
