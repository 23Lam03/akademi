import styles from './FacilityDetail.module.css';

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

const WrenchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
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

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const FacilityDetail = ({ facility, onEdit, onBack, onScheduleMaintenance }) => {
  if (!facility) return null;

  const getTypeLabel = (type) => {
    const labels = {
      classroom: 'Phòng học',
      computer_lab: 'Phòng máy tính',
      laboratory: 'Phòng thí nghiệm',
      library: 'Thư viện',
      auditorium: 'Hội trường',
      gym: 'Nhà thể chất',
      cafeteria: 'Căng tin',
      office: 'Văn phòng',
      other: 'Khác',
    };
    return labels[type] || type;
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      available: { label: 'Khả dụng', class: styles.statusAvailable },
      occupied: { label: 'Đang sử dụng', class: styles.statusOccupied },
      maintenance: { label: 'Bảo trì', class: styles.statusMaintenance },
      closed: { label: 'Đóng cửa', class: styles.statusClosed },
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

  const getAmenityLabel = (amenity) => {
    const labels = {
      wifi: 'Wifi',
      projector: 'Máy chiếu',
      smart_board: 'Bảng thông minh',
      air_conditioning: 'Điều hòa',
      fan: 'Quạt',
      computers: 'Máy tính',
      tv: 'TV',
      sound_system: 'Âm thanh',
      stage: 'Sân khấu',
    };
    return labels[amenity] || amenity;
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
          <button className={styles.maintenanceBtn} onClick={() => onScheduleMaintenance?.(facility)}>
            <WrenchIcon />
            <span>Lên lịch bảo trì</span>
          </button>
          <button className={styles.editBtn} onClick={() => onEdit?.(facility)}>
            <EditIcon />
            <span>Chỉnh sửa</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Left Column */}
        <div className={styles.mainInfo}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h1 className={styles.facilityName}>{facility.name}</h1>
                <span className={styles.roomCode}>{facility.roomCode}</span>
              </div>
              {getStatusBadge(facility.status)}
            </div>

            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  <MapPinIcon />
                  Tòa nhà
                </span>
                <span className={styles.infoValue}>{facility.building || '-'}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Tầng</span>
                <span className={styles.infoValue}>{facility.floor || '-'}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>
                  <UsersIcon />
                  Sức chứa
                </span>
                <span className={styles.infoValue}>{facility.capacity} người</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Loại phòng</span>
                <span className={styles.infoValue}>{getTypeLabel(facility.type)}</span>
              </div>
            </div>
          </div>

          {/* Amenities */}
          {facility.amenities && facility.amenities.length > 0 && (
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Tiện ích</h3>
              <div className={styles.amenitiesList}>
                {facility.amenities.map((amenity, index) => (
                  <span key={index} className={styles.amenityBadge}>
                    {getAmenityLabel(amenity)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className={styles.sideInfo}>
          {/* Equipment */}
          {facility.equipment && facility.equipment.length > 0 && (
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Trang thiết bị</h3>
              <div className={styles.equipmentList}>
                {facility.equipment.map((eq, index) => (
                  <div key={index} className={styles.equipmentItem}>
                    <div className={styles.equipmentInfo}>
                      <span className={styles.equipmentName}>{eq.name}</span>
                      <span className={styles.equipmentQuantity}>x{eq.quantity}</span>
                    </div>
                    {getConditionBadge(eq.condition)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Maintenance Schedule */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Lịch bảo trì</h3>
            <div className={styles.maintenanceInfo}>
              <div className={styles.maintenanceItem}>
                <span className={styles.maintenanceLabel}>
                  <CalendarIcon />
                  Bảo trì gần nhất
                </span>
                <span className={styles.maintenanceValue}>
                  {facility.lastMaintenance ? formatDate(facility.lastMaintenance) : '-'}
                </span>
              </div>
              <div className={styles.maintenanceItem}>
                <span className={styles.maintenanceLabel}>
                  <CalendarIcon />
                  Bảo trì tiếp theo
                </span>
                <span className={`${styles.maintenanceValue} ${styles.highlight}`}>
                  {facility.nextMaintenance ? formatDate(facility.nextMaintenance) : '-'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityDetail;
