import styles from './AssetDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const WrenchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const DollarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <polyline points="9 12 11 14 15 10"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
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

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const AssetDetail = ({ asset, onEdit, onDelete, onBack, onCreateMaintenance }) => {
  if (!asset) return null;

  const getStatusBadge = (status) => {
    const statusMap = {
      in_use: { label: 'Đang sử dụng', class: styles.statusInUse },
      available: { label: 'Khả dụng', class: styles.statusAvailable },
      maintenance: { label: 'Bảo trì', class: styles.statusMaintenance },
      broken: { label: 'Hỏng', class: styles.statusBroken },
      disposed: { label: 'Đã thanh lý', class: styles.statusDisposed },
    };
    const info = statusMap[status] || { label: status, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getConditionBadge = (condition) => {
    const conditionMap = {
      good: { label: 'Tốt', class: styles.conditionGood },
      fair: { label: 'Trung bình', class: styles.conditionFair },
      poor: { label: 'Kém', class: styles.conditionPoor },
    };
    const info = conditionMap[condition] || { label: condition, class: '' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      electronics: 'Điện tử',
      furniture: 'Nội thất',
      equipment: 'Thiết bị',
      vehicle: 'Phương tiện',
      sports: 'Thể thao',
      other: 'Khác',
    };
    return labels[category] || category;
  };

  const getAssignedTypeLabel = (type) => {
    const labels = { teacher: 'Giáo viên', class: 'Lớp học', room: 'Phòng' };
    return labels[type] || type;
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeftIcon />
          <span>Quay lại</span>
        </button>
        <div className={styles.headerActions}>
          <button className={styles.maintenanceBtn} onClick={() => onCreateMaintenance?.(asset)}>
            <WrenchIcon />
            <span>Tạo bảo trì</span>
          </button>
          <button className={styles.editBtn} onClick={() => onEdit?.(asset)}>
            <EditIcon />
            <span>Chỉnh sửa</span>
          </button>
          <button className={styles.deleteBtn} onClick={() => onDelete?.(asset)}>
            <TrashIcon />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Left Column - Asset Info */}
        <div className={styles.mainInfo}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h1 className={styles.assetName}>{asset.name}</h1>
                <span className={styles.assetCode}>{asset.assetCode}</span>
              </div>
              <div className={styles.badges}>
                {getStatusBadge(asset.status)}
                {getConditionBadge(asset.condition)}
              </div>
            </div>

            {asset.description && (
              <p className={styles.description}>{asset.description}</p>
            )}

            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  <MapPinIcon />
                  Vị trí
                </span>
                <span className={styles.infoValue}>{asset.location}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  <CalendarIcon />
                  Ngày mua
                </span>
                <span className={styles.infoValue}>{formatDate(asset.purchaseDate)}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  <DollarIcon />
                  Giá mua
                </span>
                <span className={styles.infoValue}>{formatCurrency(asset.purchasePrice)}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  <DollarIcon />
                  Giá trị hiện tại
                </span>
                <span className={`${styles.infoValue} ${styles.highlight}`}>
                  {formatCurrency(asset.currentValue)}
                </span>
              </div>
              {asset.warrantyExpiry && (
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>
                    <ShieldCheckIcon />
                    Hết bảo hành
                  </span>
                  <span className={styles.infoValue}>{formatDate(asset.warrantyExpiry)}</span>
                </div>
              )}
              {asset.supplier && (
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Nhà cung cấp</span>
                  <span className={styles.infoValue}>{asset.supplier}</span>
                </div>
              )}
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Loại tài sản</span>
                <span className={styles.infoValue}>{getCategoryLabel(asset.category)}</span>
              </div>
            </div>
          </div>

          {/* Assigned To */}
          {(asset.assignedTo || asset.assignedType) && (
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Thông tin phân bổ</h3>
              <div className={styles.assignedInfo}>
                <div className={styles.assignedItem}>
                  <span className={styles.assignedLabel}>Loại phân bổ</span>
                  <span className={styles.assignedValue}>{getAssignedTypeLabel(asset.assignedType)}</span>
                </div>
                <div className={styles.assignedItem}>
                  <span className={styles.assignedLabel}>Người/Nơi nhận</span>
                  <span className={styles.assignedValue}>{asset.assignedTo}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - History */}
        <div className={styles.sideInfo}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Lịch sử sử dụng</h3>
            {asset.usageHistory && asset.usageHistory.length > 0 ? (
              <div className={styles.timeline}>
                {asset.usageHistory.map((item, index) => (
                  <div key={index} className={styles.timelineItem}>
                    <div className={styles.timelineDot} />
                    <div className={styles.timelineContent}>
                      <span className={styles.timelineDate}>
                        <ClockIcon />
                        {formatDate(item.date)}
                      </span>
                      <p className={styles.timelineAction}>{item.action}</p>
                      <span className={styles.timelineUser}>Bởi: {item.user}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.noHistory}>Chưa có lịch sử sử dụng</p>
            )}
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Thông tin hệ thống</h3>
            <div className={styles.systemInfo}>
              <div className={styles.systemItem}>
                <span className={styles.systemLabel}>ID</span>
                <span className={styles.systemValue}>{asset.id}</span>
              </div>
              <div className={styles.systemItem}>
                <span className={styles.systemLabel}>Ngày tạo</span>
                <span className={styles.systemValue}>{formatDate(asset.createdAt)}</span>
              </div>
              <div className={styles.systemItem}>
                <span className={styles.systemLabel}>Cập nhật cuối</span>
                <span className={styles.systemValue}>{formatDate(asset.updatedAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetDetail;
