import { Button } from '../../../components/ui';
import styles from './DeleteConfirmationModal.module.css';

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

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, schedule, loading }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleBackdropClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <AlertIcon />
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <div className={styles.content}>
          <h2 className={styles.title}>Xác nhận xóa lịch học</h2>
          <p className={styles.description}>
            Bạn có chắc chắn muốn xóa lịch học này không? Hành động này không thể hoàn tác.
          </p>

          {schedule && (
            <div className={styles.scheduleInfo}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Mã lịch:</span>
                <span className={styles.value}>{schedule.id}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Lớp học:</span>
                <span className={styles.value}>{schedule.className}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Môn học:</span>
                <span className={styles.value}>{schedule.subjectName}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Giáo viên:</span>
                <span className={styles.value}>{schedule.teacherName}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Phòng học:</span>
                <span className={styles.value}>{schedule.room}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Thời gian:</span>
                <span className={styles.value}>
                  {schedule.dayName}, {schedule.startTime} - {schedule.endTime}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Hủy bỏ
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={loading}>
            {loading ? 'Đang xóa...' : 'Xóa lịch học'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
