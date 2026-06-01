import styles from './InfrastructureStatus.module.css';

const LightningIcon = () => (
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
    <path d="M23 7l-7 5 7 5V7z"/>
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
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

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const AlertTriangleIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const WrenchIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const getStatusIcon = (status) => {
  switch (status) {
    case 'operational':
      return <CheckCircleIcon />;
    case 'maintenance':
      return <WrenchIcon />;
    case 'fault':
      return <AlertTriangleIcon />;
    default:
      return <ClockIcon />;
  }
};

const getStatusLabel = (status) => {
  const labels = {
    operational: 'Hoạt động tốt',
    maintenance: 'Bảo trì',
    fault: 'Sự cố',
  };
  return labels[status] || 'Không xác định';
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const InfrastructureStatus = ({
  infrastructure = [],
  onReportIssue,
  onViewDetails,
  isLoading = false,
}) => {
  const typeIcons = {
    electricity: <LightningIcon />,
    water: <DropletIcon />,
    internet: <WifiIcon />,
    camera: <CameraIcon />,
    server: <ServerIcon />,
  };

  const typeLabels = {
    electricity: 'Điện',
    water: 'Nước',
    internet: 'Internet',
    camera: 'Camera',
    server: 'Máy chủ',
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.grid}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={styles.skeletonCard}>
              <div className={styles.skeletonIcon} />
              <div className={styles.skeletonText} />
              <div className={styles.skeletonBadge} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (infrastructure.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <ServerIcon />
          <h3>Không có dữ liệu hạ tầng</h3>
          <p>Chưa có thông tin hệ thống hạ tầng nào</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {infrastructure.map((item) => {
          const IconComponent = typeIcons[item.type] || ServerIcon;
          const label = typeLabels[item.type] || item.type;

          return (
            <div
              key={item.id}
              className={`${styles.card} ${styles[`card${item.status?.charAt(0).toUpperCase() + item.status?.slice(1)}`]}`}
              onClick={() => onViewDetails?.(item)}
            >
              <div className={styles.cardHeader}>
                <div className={`${styles.iconWrapper} ${styles[`icon${item.status?.charAt(0).toUpperCase() + item.status?.slice(1)}`]}`}>
                  {IconComponent}
                </div>
                <div className={`${styles.statusBadge} ${styles[`status${item.status?.charAt(0).toUpperCase() + item.status?.slice(1)}`]}`}>
                  {getStatusIcon(item.status)}
                  <span>{getStatusLabel(item.status)}</span>
                </div>
              </div>

              <div className={styles.cardBody}>
                <h4 className={styles.cardTitle}>{label}</h4>
                {item.name && (
                  <p className={styles.cardName}>{item.name}</p>
                )}
                {item.location && (
                  <p className={styles.cardLocation}>{item.location}</p>
                )}
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.lastChecked}>
                  <ClockIcon />
                  <span>Kiểm tra: {formatDate(item.lastChecked || item.updatedAt)}</span>
                </div>
                {item.status === 'fault' && onReportIssue && (
                  <button
                    className={styles.reportBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      onReportIssue(item);
                    }}
                  >
                    Báo cáo
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InfrastructureStatus;
