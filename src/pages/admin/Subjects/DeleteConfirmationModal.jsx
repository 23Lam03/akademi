import { Button } from '../../../components/ui';
import Modal from '../../../components/common/Modal/Modal';
import styles from './DeleteConfirmationModal.module.css';

const WarningIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, subjectName }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Xác nhận xóa"
      size="sm"
    >
      <div className={styles.content}>
        <div className={styles.icon}>
          <WarningIcon />
        </div>
        
        <h3 className={styles.title}>Bạn có chắc chắn muốn xóa?</h3>
        
        <p className={styles.message}>
          Bạn đang xóa môn học <strong>{subjectName}</strong>. Hành động này không thể hoàn tác.
        </p>

        <div className={styles.actions}>
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Hủy
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
          >
            Xóa
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmationModal;
