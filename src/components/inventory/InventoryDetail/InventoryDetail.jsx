import styles from './InventoryDetail.module.css';

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const PrinterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const ClipboardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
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

const getResultLabel = (result) => {
  const labels = {
    enough: 'Đủ',
    missing: 'Thiếu',
    extra: 'Dư',
    damaged: 'Hỏng',
  };
  return labels[result] || result;
};

const getConditionLabel = (condition) => {
  const labels = {
    good: 'Tốt',
    fair: 'Trung bình',
    poor: 'Kém',
  };
  return labels[condition] || condition;
};

const InventoryDetail = ({
  inventory,
  onEdit,
  onComplete,
  onCancel,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton}>
          <div className={styles.skeletonHeader} />
          <div className={styles.skeletonSummary}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={styles.skeletonCard} />
            ))}
          </div>
          <div className={styles.skeletonTable}>
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={styles.skeletonRow} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!inventory) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <ClipboardIcon />
          <h3>Không có dữ liệu kiểm kê</h3>
          <p>Vui lòng chọn một phiếu kiểm kê để xem chi tiết</p>
        </div>
      </div>
    );
  }

  const {
    inventoryCode,
    inventoryDate,
    location,
    inspector,
    notes,
    status,
    items = [],
    completedAt,
    createdAt,
  } = inventory;

  const enoughCount = items.filter(item => item.result === 'enough').length;
  const missingCount = items.filter(item => item.result === 'missing').length;
  const extraCount = items.filter(item => item.result === 'extra').length;
  const damagedCount = items.filter(item => item.result === 'damaged').length;

  const timeline = [
    { label: 'Tạo phiếu', date: createdAt, active: true },
    { label: 'Đang kiểm kê', date: inventoryDate, active: status !== 'pending' },
    { label: 'Hoàn thành', date: completedAt, active: status === 'completed' },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <h2 className={styles.title}>{inventoryCode}</h2>
          <span className={`${styles.statusBadge} ${status === 'completed' ? styles.statusCompleted : styles.statusPending}`}>
            {status === 'completed' ? 'Hoàn thành' : 'Chờ duyệt'}
          </span>
        </div>
        <div className={styles.headerActions}>
          {status !== 'completed' && (
            <>
              <button onClick={() => onEdit?.(inventory)} className={styles.btnSecondary}>
                <EditIcon />
                <span>Chỉnh sửa</span>
              </button>
              <button onClick={handlePrint} className={styles.btnSecondary}>
                <PrinterIcon />
                <span>In phiếu</span>
              </button>
              <button onClick={() => onComplete?.(inventory)} className={styles.btnPrimary}>
                <CheckIcon />
                <span>Hoàn thành</span>
              </button>
            </>
          )}
          {status === 'completed' && (
            <button onClick={handlePrint} className={styles.btnSecondary}>
              <PrinterIcon />
              <span>In phiếu</span>
            </button>
          )}
        </div>
      </div>

      {/* Info Cards */}
      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}>
            <CalendarIcon />
          </div>
          <div className={styles.infoContent}>
            <span className={styles.infoLabel}>Ngày kiểm kê</span>
            <span className={styles.infoValue}>{formatDate(inventoryDate)}</span>
          </div>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}>
            <MapPinIcon />
          </div>
          <div className={styles.infoContent}>
            <span className={styles.infoLabel}>Địa điểm</span>
            <span className={styles.infoValue}>{location || '-'}</span>
          </div>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.infoIcon}>
            <UserIcon />
          </div>
          <div className={styles.infoContent}>
            <span className={styles.infoLabel}>Người thực hiện</span>
            <span className={styles.infoValue}>{inspector || '-'}</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className={styles.summaryGrid}>
        <div className={`${styles.summaryCard} ${styles.summaryEnough}`}>
          <div className={styles.summaryIcon}>
            <CheckIcon />
          </div>
          <div className={styles.summaryContent}>
            <span className={styles.summaryCount}>{enoughCount}</span>
            <span className={styles.summaryLabel}>Đủ</span>
          </div>
        </div>
        <div className={`${styles.summaryCard} ${styles.summaryMissing}`}>
          <div className={styles.summaryIcon}>
            <XIcon />
          </div>
          <div className={styles.summaryContent}>
            <span className={styles.summaryCount}>{missingCount}</span>
            <span className={styles.summaryLabel}>Thiếu</span>
          </div>
        </div>
        <div className={`${styles.summaryCard} ${styles.summaryExtra}`}>
          <div className={styles.summaryIcon}>
            <PlusIcon />
          </div>
          <div className={styles.summaryContent}>
            <span className={styles.summaryCount}>{extraCount}</span>
            <span className={styles.summaryLabel}>Dư</span>
          </div>
        </div>
        <div className={`${styles.summaryCard} ${styles.summaryDamaged}`}>
          <div className={styles.summaryIcon}>
            <AlertIcon />
          </div>
          <div className={styles.summaryContent}>
            <span className={styles.summaryCount}>{damagedCount}</span>
            <span className={styles.summaryLabel}>Hỏng</span>
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <div className={styles.timeline}>
        <h3 className={styles.sectionTitle}>Tiến trình</h3>
        <div className={styles.timelineTrack}>
          {timeline.map((step, index) => (
            <div key={index} className={`${styles.timelineStep} ${step.active ? styles.timelineActive : ''}`}>
              <div className={styles.timelineDot} />
              {index < timeline.length - 1 && <div className={styles.timelineLine} />}
              <div className={styles.timelineInfo}>
                <span className={styles.timelineLabel}>{step.label}</span>
                {step.date && (
                  <span className={styles.timelineDate}>{formatDate(step.date)}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className={styles.notes}>
          <h3 className={styles.sectionTitle}>Ghi chú</h3>
          <p className={styles.notesText}>{notes}</p>
        </div>
      )}

      {/* Items Table */}
      <div className={styles.itemsSection}>
        <h3 className={styles.sectionTitle}>Danh sách tài sản kiểm kê ({items.length})</h3>
        {items.length > 0 ? (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Tài sản</th>
                  <th>Mã</th>
                  <th>Kết quả</th>
                  <th>Tình trạng</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={item.id || index}>
                    <td className={styles.sttCell}>{index + 1}</td>
                    <td className={styles.assetCell}>
                      <span className={styles.assetName}>{item.assetName || item.name}</span>
                      {item.description && (
                        <span className={styles.assetDesc}>{item.description}</span>
                      )}
                    </td>
                    <td className={styles.codeCell}>{item.assetCode || item.code || '-'}</td>
                    <td>
                      <span className={`${styles.resultBadge} ${styles[`result${item.result?.charAt(0).toUpperCase() + item.result?.slice(1)}`]}`}>
                        {getResultLabel(item.result)}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.conditionBadge} ${styles[`condition${item.condition?.charAt(0).toUpperCase() + item.condition?.slice(1)}`]}`}>
                        {getConditionLabel(item.condition)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.emptyItems}>
            <p>Chưa có tài sản nào trong danh sách kiểm kê</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryDetail;
