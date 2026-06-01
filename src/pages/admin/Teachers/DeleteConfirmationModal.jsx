import { Button } from '../../../components/ui';
import styles from './DeleteConfirmationModal.module.css';

const WarningIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  teacherName
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.iconWrapper}>
          <WarningIcon />
        </div>
        
        <h2 className={styles.title}>Xác nhận xóa</h2>
        
        <p className={styles.message}>
          Bạn có chắc chắn muốn xóa giáo viên <strong>{teacherName}</strong> không?
        </p>
        
        <p className={styles.warning}>
          Hành động này không thể hoàn tác. Tất cả dữ liệu liên quan đến giáo viên này sẽ bị xóa vĩnh viễn.
        </p>
        
        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            Hủy bỏ
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            Xóa
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
