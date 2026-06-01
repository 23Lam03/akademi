import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import TeacherLayout from '../../../components/layout/TeacherLayout/TeacherLayout';
import { Card, Badge, Button } from '../../../../components/ui';
import { mockAssets } from '../../../../data/mock/mockAssets';
import { mockAssetAllocations } from '../../../../data/mock/mockAssetAllocations';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import MaintenanceRequestModal from './MaintenanceRequestModal';
import styles from './TeacherAssets.module.css';

const CURRENT_TEACHER_ID = 'gv001';

const MonitorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

const ProjectorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
  </svg>
);

const PrinterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);

const TabletIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
    <line x1="12" y1="18" x2="12.01" y2="18"/>
  </svg>
);

const ChipIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
    <rect x="9" y="9" width="6" height="6"/>
    <line x1="9" y1="1" x2="9" y2="4"/>
    <line x1="15" y1="1" x2="15" y2="4"/>
    <line x1="9" y1="20" x2="9" y2="23"/>
    <line x1="15" y1="20" x2="15" y2="23"/>
    <line x1="20" y1="9" x2="23" y2="9"/>
    <line x1="20" y1="14" x2="23" y2="14"/>
    <line x1="1" y1="9" x2="4" y2="9"/>
    <line x1="1" y1="14" x2="4" y2="14"/>
  </svg>
);

const InteractiveIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="3" y1="9" x2="21" y2="9"/>
    <line x1="9" y1="21" x2="9" y2="9"/>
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

const ExperimentIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 3h6v5H9zM6 8h12l-1.5 13H7.5L6 8z"/>
    <path d="M10 13v4h4v-4"/>
  </svg>
);

const MicroscopeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 18h8"/>
    <path d="M3 22h18"/>
    <path d="M14 22a7 7 0 1 0 0-14h-1"/>
    <path d="M9 14h2"/>
    <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2z"/>
    <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>
  </svg>
);

const SofaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/>
    <path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0z"/>
    <path d="M4 18v2"/>
    <path d="M20 18v2"/>
  </svg>
);

const SnowflakeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="2" x2="12" y2="22"/>
    <path d="M20 7l-8 5-8-5"/>
    <path d="M20 17l-8-5-8 5"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const WrenchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const AlertTriangleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const ActivityIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
);

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Thiết bị điện tử': return <MonitorIcon />;
    case 'Thiết bị nghe nhìn': return <ProjectorIcon />;
    case 'Thiết bị văn phòng': return <PrinterIcon />;
    case 'Thiết bị giáo dục': return <InteractiveIcon />;
    case 'Thiết bị điện gia dụng': return <SnowflakeIcon />;
    case 'Thiết bị thí nghiệm': return <ExperimentIcon />;
    case 'Nội thất': return <SofaIcon />;
    default: return <PackageIcon />;
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case 'Thiết bị điện tử': return { bg: '#EEF2FF', color: '#4F46E5' };
    case 'Thiết bị nghe nhìn': return { bg: '#FEF3C7', color: '#D97706' };
    case 'Thiết bị văn phòng': return { bg: '#D1FAE5', color: '#059669' };
    case 'Thiết bị giáo dục': return { bg: '#FCE7F3', color: '#DB2777' };
    case 'Thiết bị điện gia dụng': return { bg: '#E0F2FE', color: '#0284C7' };
    case 'Thiết bị thí nghiệm': return { bg: '#F3E8FF', color: '#7C3AED' };
    case 'Nội thất': return { bg: '#FEE2E2', color: '#DC2626' };
    default: return { bg: '#F3F4F6', color: '#6B7280' };
  }
};

const getConditionConfig = (condition) => {
  switch (condition) {
    case 'Tốt': return { variant: 'success', label: 'Tốt' };
    case 'Khá': return { variant: 'warning', label: 'Khá' };
    default: return { variant: 'secondary', label: condition };
  }
};

const formatCurrency = (value) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
  }).format(value);
};

const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
};

const getWarrantyExpiry = (purchaseDate) => {
  if (!purchaseDate) return null;
  const purchase = new Date(purchaseDate);
  const expiry = new Date(purchase);
  expiry.setFullYear(expiry.getFullYear() + 2);
  return expiry;
};

const isWarrantyExpired = (purchaseDate) => {
  const expiry = getWarrantyExpiry(purchaseDate);
  if (!expiry) return false;
  return new Date() > expiry;
};

const TeacherAssets = () => {
  const [loading, setLoading] = useState(true);
  const [maintenanceModalOpen, setMaintenanceModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [incidentAsset, setIncidentAsset] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const teacher = useMemo(
    () => mockTeachers.find((t) => t.id === CURRENT_TEACHER_ID) || mockTeachers[0],
    []
  );

  const myAllocations = useMemo(
    () => mockAssetAllocations.filter((a) => a.teacherId === CURRENT_TEACHER_ID && a.status === 'active'),
    []
  );

  const myAssets = useMemo(() => {
    const allocatedAssetIds = new Set(myAllocations.map((a) => a.assetId));
    const assignedAssets = mockAssets.filter(
      (a) => a.assignedTo === CURRENT_TEACHER_ID || allocatedAssetIds.has(a.id)
    );
    return assignedAssets.map((asset) => {
      const allocation = myAllocations.find((a) => a.assetId === asset.id);
      return {
        ...asset,
        allocatedAt: allocation?.allocatedAt,
        returnDate: allocation?.returnDate,
        status: allocation?.status || asset.status,
      };
    });
  }, [myAllocations]);

  const totalUsageTime = useMemo(() => {
    let totalDays = 0;
    myAllocations.forEach((a) => {
      if (a.allocatedAt) {
        const start = new Date(a.allocatedAt);
        const end = a.returnDate ? new Date(a.returnDate) : new Date();
        const diff = Math.floor((end - start) / (1000 * 60 * 60 * 24));
        totalDays += diff;
      }
    });
    if (totalDays > 365) {
      return `${Math.floor(totalDays / 365)} năm ${totalDays % 365} ngày`;
    }
    return `${totalDays} ngày`;
  }, [myAllocations]);

  const kpis = useMemo(() => {
    const expired = myAssets.filter((a) => isWarrantyExpired(a.purchaseDate)).length;
    return {
      total: myAssets.length,
      inUse: myAssets.filter((a) => a.status === 'active').length,
      expired: expired,
    };
  }, [myAssets]);

  const handleOpenMaintenance = (asset) => {
    setSelectedAsset(asset);
    setMaintenanceModalOpen(true);
  };

  const handleOpenIncident = (asset) => {
    setIncidentAsset(asset);
    setMaintenanceModalOpen(true);
  };

  const handleModalClose = () => {
    setMaintenanceModalOpen(false);
    setSelectedAsset(null);
    setIncidentAsset(null);
  };

  const breadcrumbs = [
    { label: 'Trang chủ', path: '/teacher' },
    { label: 'Giáo viên', path: '/teacher' },
    { label: 'Tài sản' },
  ];

  return (
    <TeacherLayout
      title="Tài sản của tôi"
      description={`Xin chào, ${teacher?.fullName || 'Giáo viên'}`}
    >
      {/* KPI Row */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <Card>
            <div className={styles.kpiBody}>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
                <PackageIcon />
              </div>
              <div className={styles.kpiInfo}>
                <span className={styles.kpiValue}>
                  {loading ? <span className={styles.skeleton} /> : kpis.total}
                </span>
                <span className={styles.kpiLabel}>Tài sản được cấp</span>
              </div>
            </div>
          </Card>
        </div>

        <div className={styles.kpiCard}>
          <Card>
            <div className={styles.kpiBody}>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
                <ActivityIcon />
              </div>
              <div className={styles.kpiInfo}>
                <span className={styles.kpiValue}>
                  {loading ? <span className={styles.skeleton} /> : kpis.inUse}
                </span>
                <span className={styles.kpiLabel}>Đang sử dụng</span>
              </div>
            </div>
          </Card>
        </div>

        <div className={styles.kpiCard}>
          <Card>
            <div className={styles.kpiBody}>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                <AlertTriangleIcon />
              </div>
              <div className={styles.kpiInfo}>
                <span className={styles.kpiValue}>
                  {loading ? <span className={styles.skeleton} /> : kpis.expired}
                </span>
                <span className={styles.kpiLabel}>Hết hạn bảo hành</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Asset Cards Grid */}
      <Card className={styles.assetsCard}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Danh sách tài sản</h3>
          <div className={styles.headerRight}>
            <span className={styles.assetCount}>
              {loading ? '' : `${myAssets.length} tài sản`}
            </span>
          </div>
        </div>

        {loading ? (
          <div className={styles.assetsGrid}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={styles.assetCardSkeleton}>
                <div className={styles.skeletonImage} />
                <div className={styles.skeletonContent}>
                  <div className={styles.skeletonLine} style={{ width: '80%' }} />
                  <div className={styles.skeletonLine} style={{ width: '60%' }} />
                  <div className={styles.skeletonLine} style={{ width: '40%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : myAssets.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <PackageIcon />
            </div>
            <h4 className={styles.emptyTitle}>Chưa có tài sản nào</h4>
            <p className={styles.emptyText}>
              Bạn chưa được cấp phát tài sản nào. Vui lòng liên hệ bộ phận quản lý tài sản.
            </p>
          </div>
        ) : (
          <div className={styles.assetsGrid}>
            {myAssets.map((asset) => {
              const categoryColors = getCategoryColor(asset.category);
              const conditionConfig = getConditionConfig(asset.condition);
              const expired = isWarrantyExpired(asset.purchaseDate);
              const warrantyExpiry = getWarrantyExpiry(asset.purchaseDate);
              const daysUntilExpiry = warrantyExpiry
                ? Math.floor((warrantyExpiry - new Date()) / (1000 * 60 * 60 * 24))
                : null;

              return (
                <div key={asset.id} className={styles.assetCard}>
                  <div className={styles.assetCardHeader}>
                    <div
                      className={styles.assetCategoryIcon}
                      style={{ backgroundColor: categoryColors.bg, color: categoryColors.color }}
                    >
                      {getCategoryIcon(asset.category)}
                    </div>
                    <Badge
                      variant={conditionConfig.variant}
                      size="sm"
                    >
                      {conditionConfig.label}
                    </Badge>
                  </div>

                  <div className={styles.assetCardBody}>
                    <h4 className={styles.assetName}>{asset.assetName}</h4>
                    <p className={styles.assetMeta}>
                      <MapPinIcon /> {asset.location || asset.assignedToName}
                    </p>
                    <p className={styles.assetMeta}>
                      <CalendarIcon /> {formatDate(asset.allocatedAt || asset.purchaseDate)}
                    </p>
                    <p className={styles.assetMeta}>
                      <ClockIcon /> {asset.category}
                    </p>
                  </div>

                  <div className={styles.assetWarranty}>
                    {expired ? (
                      <span className={styles.warrantyExpired}>
                        <AlertTriangleIcon /> Hết hạn bảo hành
                      </span>
                    ) : daysUntilExpiry !== null && daysUntilExpiry <= 90 ? (
                      <span className={styles.warrantyWarning}>
                        <AlertTriangleIcon /> Còn {daysUntilExpiry} ngày bảo hành
                      </span>
                    ) : (
                      <span className={styles.warrantyOk}>
                        <ActivityIcon /> Còn {daysUntilExpiry} ngày bảo hành
                      </span>
                    )}
                  </div>

                  <div className={styles.assetCardActions}>
                    <button
                      className={styles.actionBtn}
                      onClick={() => handleOpenMaintenance(asset)}
                      title="Yêu cầu bảo trì"
                    >
                      <WrenchIcon />
                      <span>Bảo trì</span>
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                      onClick={() => handleOpenIncident(asset)}
                      title="Báo cáo sự cố"
                    >
                      <AlertTriangleIcon />
                      <span>Sự cố</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Usage History */}
      <Card className={styles.historyCard}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Lịch sử sử dụng</h3>
          <div className={styles.headerRight}>
            <span className={styles.totalTime}>
              <ClockIcon /> Tổng thời gian: {totalUsageTime}
            </span>
          </div>
        </div>

        {loading ? (
          <div className={styles.timeline}>
            {[1, 2, 3].map((i) => (
              <div key={i} className={styles.timelineItemSkeleton}>
                <div className={styles.timelineDotSkeleton} />
                <div className={styles.timelineContentSkeleton}>
                  <div className={styles.skeletonLine} style={{ width: '70%' }} />
                  <div className={styles.skeletonLine} style={{ width: '50%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : myAllocations.length === 0 ? (
          <div className={styles.emptyStateSmall}>
            <p>Chưa có lịch sử sử dụng</p>
          </div>
        ) : (
          <div className={styles.timeline}>
            {myAllocations.map((allocation, index) => {
              const asset = mockAssets.find((a) => a.id === allocation.assetId);
              const isActive = !allocation.returnDate;
              const duration = allocation.allocatedAt
                ? (() => {
                    const start = new Date(allocation.allocatedAt);
                    const end = allocation.returnDate
                      ? new Date(allocation.returnDate)
                      : new Date();
                    const days = Math.floor((end - start) / (1000 * 60 * 60 * 24));
                    return days > 0 ? `${days} ngày` : 'Hôm nay';
                  })()
                : '-';

              return (
                <div key={allocation.id || index} className={styles.timelineItem}>
                  <div className={`${styles.timelineDot} ${isActive ? styles.timelineDotActive : ''}`} />
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineHeader}>
                      <h4 className={styles.timelineTitle}>
                        {asset?.assetName || 'Tài sản không xác định'}
                      </h4>
                      {isActive && (
                        <Badge variant="success" size="sm">Đang sử dụng</Badge>
                      )}
                    </div>
                    <div className={styles.timelineMeta}>
                      <span className={styles.timelineDate}>
                        <CalendarIcon />
                        {formatDate(allocation.allocatedAt)} -{' '}
                        {allocation.returnDate ? formatDate(allocation.returnDate) : 'Hiện tại'}
                      </span>
                      <span className={styles.timelineDuration}>
                        <ClockIcon /> {duration}
                      </span>
                    </div>
                    {allocation.notes && (
                      <p className={styles.timelineNotes}>{allocation.notes}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className={styles.actionBar}>
        <Button
          variant="primary"
          onClick={() => setMaintenanceModalOpen(true)}
        >
          <WrenchIcon />
          Yêu cầu bảo trì
        </Button>
        <Button
          variant="danger"
          onClick={() => setMaintenanceModalOpen(true)}
        >
          <AlertTriangleIcon />
          Báo cáo sự cố
        </Button>
      </div>

      {/* Maintenance Request Modal */}
      <MaintenanceRequestModal
        isOpen={maintenanceModalOpen}
        onClose={handleModalClose}
        preselectedAsset={selectedAsset || incidentAsset}
        isIncident={!!incidentAsset}
      />
    </TeacherLayout>
  );
};

export default TeacherAssets;
