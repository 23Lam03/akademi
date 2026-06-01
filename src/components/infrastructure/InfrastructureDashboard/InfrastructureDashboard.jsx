import { useMemo } from 'react';
import InfrastructureStatus from '../InfrastructureStatus';
import styles from './InfrastructureDashboard.module.css';

const ServerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/>
    <line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const WrenchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const AlertTriangleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const UserIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins} phút trước`;
  if (diffHours < 24) return `${diffHours} giờ trước`;
  return `${diffDays} ngày trước`;
};

const getRequestStatusLabel = (status) => {
  const labels = {
    pending: 'Chờ xử lý',
    in_progress: 'Đang xử lý',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy',
  };
  return labels[status] || status;
};

const getRequestStatusClass = (status) => {
  const classes = {
    pending: styles.statusPending,
    in_progress: styles.statusInProgress,
    completed: styles.statusCompleted,
    cancelled: styles.statusCancelled,
  };
  return classes[status] || '';
};

const InfrastructureDashboard = ({
  infrastructure = [],
  requests = [],
  onCreateRequest,
  onViewDetails,
  onReportIssue,
  isLoading = false,
}) => {
  const stats = useMemo(() => {
    const total = infrastructure.length;
    const operational = infrastructure.filter(item => item.status === 'operational').length;
    const maintenance = infrastructure.filter(item => item.status === 'maintenance').length;
    const fault = infrastructure.filter(item => item.status === 'fault').length;

    return { total, operational, maintenance, fault };
  }, [infrastructure]);

  const recentRequests = useMemo(() => {
    return [...requests]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [requests]);

  if (isLoading) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.statsGrid}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={styles.skeletonStat}>
              <div className={styles.skeletonStatIcon} />
              <div className={styles.skeletonStatContent}>
                <div className={styles.skeletonStatValue} />
                <div className={styles.skeletonStatLabel} />
              </div>
            </div>
          ))}
        </div>
        <div className={styles.statusSection}>
          <div className={styles.sectionHeader}>
            <h3>Tình trạng hệ thống</h3>
          </div>
          <InfrastructureStatus isLoading />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.statTotal}`}>
          <div className={styles.statIcon}>
            <ServerIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.total}</span>
            <span className={styles.statLabel}>Tổng hệ thống</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statOperational}`}>
          <div className={styles.statIcon}>
            <CheckCircleIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.operational}</span>
            <span className={styles.statLabel}>Hoạt động tốt</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statMaintenance}`}>
          <div className={styles.statIcon}>
            <WrenchIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.maintenance}</span>
            <span className={styles.statLabel}>Đang bảo trì</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statFault}`}>
          <div className={styles.statIcon}>
            <AlertTriangleIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.fault}</span>
            <span className={styles.statLabel}>Sự cố</span>
          </div>
        </div>
      </div>

      {/* Status Section */}
      <div className={styles.statusSection}>
        <div className={styles.sectionHeader}>
          <h3>Tình trạng hệ thống</h3>
        </div>
        <InfrastructureStatus
          infrastructure={infrastructure}
          onViewDetails={onViewDetails}
          onReportIssue={onReportIssue}
        />
      </div>

      {/* Recent Requests */}
      <div className={styles.requestsSection}>
        <div className={styles.sectionHeader}>
          <h3>Yêu cầu gần đây</h3>
          <button
            onClick={onCreateRequest}
            className={styles.createBtn}
          >
            <PlusIcon />
            <span>Tạo yêu cầu</span>
          </button>
        </div>

        {recentRequests.length > 0 ? (
          <div className={styles.requestsList}>
            {recentRequests.map((request) => (
              <div key={request.id} className={styles.requestItem}>
                <div className={styles.requestInfo}>
                  <div className={styles.requestHeader}>
                    <span className={styles.requestTitle}>{request.title || request.subject}</span>
                    <span className={`${styles.requestStatus} ${getRequestStatusClass(request.status)}`}>
                      {getRequestStatusLabel(request.status)}
                    </span>
                  </div>
                  {request.description && (
                    <p className={styles.requestDesc}>{request.description}</p>
                  )}
                  <div className={styles.requestMeta}>
                    <span className={styles.requestMetaItem}>
                      <ClockIcon />
                      <span>{formatRelativeTime(request.createdAt)}</span>
                    </span>
                    {request.reporter && (
                      <span className={styles.requestMetaItem}>
                        <UserIcon />
                        <span>{request.reporter}</span>
                      </span>
                    )}
                  </div>
                </div>
                <button className={styles.viewBtn}>
                  <ArrowRightIcon />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyRequests}>
            <ServerIcon />
            <p>Chưa có yêu cầu nào</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfrastructureDashboard;
