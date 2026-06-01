import { useMemo } from 'react';
import AdminLayout from '../../../components/layout/AdminLayout/AdminLayout';
import { mockInfrastructure } from '../../../data/mock/mockInfrastructure';
import styles from './Infrastructure.module.css';

const ZapIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const DropletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
  </svg>
);

const WifiIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
    <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
    <line x1="12" y1="20" x2="12.01" y2="20"/>
  </svg>
);

const CameraIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);

const ServerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/>
    <line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);

const WindIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const InfrastructurePage = () => {
  const stats = useMemo(() => {
    const operational = mockInfrastructure.filter(i => i.status === 'operational').length;
    const maintenance = mockInfrastructure.filter(i => i.status === 'maintenance').length;
    const fault = mockInfrastructure.filter(i => i.status === 'fault').length;
    
    const byType = mockInfrastructure.reduce((acc, item) => {
      acc[item.type] = (acc[item.type] || 0) + 1;
      return acc;
    }, {});
    
    return { operational, maintenance, fault, byType, total: mockInfrastructure.length };
  }, []);

  const infrastructureTypes = [
    { key: 'electricity', label: 'Điện', icon: <ZapIcon />, color: '#FBBF24' },
    { key: 'water', label: 'Nước', icon: <DropletIcon />, color: '#3B82F6' },
    { key: 'internet', label: 'Internet', icon: <WifiIcon />, color: '#10B981' },
    { key: 'camera', label: 'Camera', icon: <CameraIcon />, color: '#8B5CF6' },
    { key: 'server', label: 'Máy chủ', icon: <ServerIcon />, color: '#F97316' },
    { key: 'hvac', label: 'HVAC', icon: <WindIcon />, color: '#06B6D4' },
  ];

  const getStatusBadge = (status) => {
    const statusMap = {
      operational: { label: 'Hoạt động', class: styles.statusOperational },
      maintenance: { label: 'Bảo trì', class: styles.statusMaintenance },
      fault: { label: 'Lỗi', class: styles.statusFault },
    };
    const info = statusMap[status] || { label: status, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getTypeLabel = (type) => {
    const labels = {
      electricity: 'Điện',
      water: 'Nước',
      internet: 'Internet',
      camera: 'Camera',
      server: 'Máy chủ',
      hvac: 'HVAC',
    };
    return labels[type] || type;
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Quản lý hạ tầng</h1>
            <div className={styles.breadcrumb}>
              <span>Trang chủ</span>
              <span className={styles.separator}>/</span>
              <span>Quản trị</span>
              <span className={styles.separator}>/</span>
              <span>Cơ sở vật chất</span>
              <span className={styles.separator}>/</span>
              <span className={styles.current}>Hạ tầng</span>
            </div>
          </div>
          <button className={styles.createBtn}>
            <PlusIcon />
            <span>Tạo yêu cầu</span>
          </button>
        </div>

        {/* Status Dashboard */}
        <div className={styles.statusDashboard}>
          <div className={`${styles.statusCard} ${styles.operational}`}>
            <div className={styles.statusIcon}>
              <CheckIcon />
            </div>
            <div className={styles.statusInfo}>
              <span className={styles.statusCount}>{stats.operational}</span>
              <span className={styles.statusLabel}>Hoạt động</span>
            </div>
          </div>
          <div className={`${styles.statusCard} ${styles.maintenanceStatus}`}>
            <div className={styles.statusIcon}>
              <ClockIcon />
            </div>
            <div className={styles.statusInfo}>
              <span className={styles.statusCount}>{stats.maintenance}</span>
              <span className={styles.statusLabel}>Bảo trì</span>
            </div>
          </div>
          <div className={`${styles.statusCard} ${styles.faultStatus}`}>
            <div className={styles.statusIcon}>
              <XIcon />
            </div>
            <div className={styles.statusInfo}>
              <span className={styles.statusCount}>{stats.fault}</span>
              <span className={styles.statusLabel}>Lỗi</span>
            </div>
          </div>
        </div>

        {/* Infrastructure Type Cards */}
        <div className={styles.typeCards}>
          {infrastructureTypes.map((type) => (
            <div key={type.key} className={styles.typeCard} style={{ borderColor: type.color }}>
              <div className={styles.typeIcon} style={{ backgroundColor: `${type.color}15`, color: type.color }}>
                {type.icon}
              </div>
              <div className={styles.typeInfo}>
                <span className={styles.typeCount}>{stats.byType[type.key] || 0}</span>
                <span className={styles.typeLabel}>{type.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Infrastructure Table */}
        <div className={styles.tableSection}>
          <h3 className={styles.sectionTitle}>Danh sách hạ tầng</h3>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Tên hệ thống</th>
                  <th>Loại</th>
                  <th>Vị trí</th>
                  <th>Trạng thái</th>
                  <th>Kiểm tra cuối</th>
                  <th>Bảo trì tiếp</th>
                </tr>
              </thead>
              <tbody>
                {mockInfrastructure.map((item) => (
                  <tr key={item.id}>
                    <td className={styles.name}>{item.name}</td>
                    <td>
                      <span className={styles.typeBadge} style={{ backgroundColor: `${infrastructureTypes.find(t => t.key === item.type)?.color}15`, color: infrastructureTypes.find(t => t.key === item.type)?.color }}>
                        {getTypeLabel(item.type)}
                      </span>
                    </td>
                    <td>{item.location}</td>
                    <td>{getStatusBadge(item.status)}</td>
                    <td>{formatDate(item.lastChecked)}</td>
                    <td>{formatDate(item.nextMaintenance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Facility Requests */}
        <div className={styles.requestsSection}>
          <h3 className={styles.sectionTitle}>Yêu cầu hạ tầng</h3>
          <div className={styles.requestCards}>
            <div className={styles.requestCard}>
              <div className={styles.requestIcon} style={{ backgroundColor: '#FEF2F2', color: '#DC2626' }}>
                <XIcon />
              </div>
              <div className={styles.requestInfo}>
                <span className={styles.requestCount}>0</span>
                <span className={styles.requestLabel}>Yêu cầu sửa chữa</span>
              </div>
            </div>
            <div className={styles.requestCard}>
              <div className={styles.requestIcon} style={{ backgroundColor: '#FFFBEB', color: '#D97706' }}>
                <ClockIcon />
              </div>
              <div className={styles.requestInfo}>
                <span className={styles.requestCount}>0</span>
                <span className={styles.requestLabel}>Yêu cầu bảo trì</span>
              </div>
            </div>
            <div className={styles.requestCard}>
              <div className={styles.requestIcon} style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
                <PlusIcon />
              </div>
              <div className={styles.requestInfo}>
                <span className={styles.requestCount}>0</span>
                <span className={styles.requestLabel}>Yêu cầu nâng cấp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default InfrastructurePage;
