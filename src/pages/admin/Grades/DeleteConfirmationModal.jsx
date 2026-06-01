import styles from './DeleteConfirmationModal.module.css';

// Icons
const AlertIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  grade = null,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <button className={styles.closeBtn} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <div className={styles.iconWrapper}>
            <AlertIcon />
          </div>
          <h2 className={styles.title}>Xác nhận xóa</h2>
          <p className={styles.message}>
            Bạn có chắc chắn muốn xóa bản ghi điểm này không?
          </p>
          {grade && (
            <div className={styles.details}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Học sinh:</span>
                <span className={styles.detailValue}>{grade.studentName}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Môn:</span>
                <span className={styles.detailValue}>{grade.subjectName}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Học kỳ:</span>
                <span className={styles.detailValue}>{grade.semester} - {grade.academicYear}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Điểm TB:</span>
                <span className={styles.detailValue}>{grade.averageScore?.toFixed(1)}</span>
              </div>
            </div>
          )}
          <p className={styles.warning}>
            Hành động này không thể hoàn tác.
          </p>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button
            className={styles.cancelBtn}
            onClick={onClose}
            disabled={loading}
          >
            Hủy
          </button>
          <button
            className={styles.deleteBtn}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? (
              <span className={styles.loadingSpinner} />
            ) : (
              <TrashIcon />
            )}
            <span>Xóa</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
