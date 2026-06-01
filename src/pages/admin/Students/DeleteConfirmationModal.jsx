import Modal from '../../../components/common/Modal/Modal';
import Button from '../../../components/ui/Button';
import styles from './DeleteConfirmationModal.module.css';

const WarningIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  studentName,
  loading = false
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Xác nhận xóa"
      size="sm"
      centered
      showCloseButton
    >
      <div className={styles.content}>
        <div className={styles.iconWrapper}>
          <WarningIcon />
        </div>
        <p className={styles.message}>
          Bạn có chắc chắn muốn xóa học sinh <strong>{studentName}</strong>?
        </p>
        <p className={styles.warning}>
          Hành động này không thể hoàn tác. Tất cả dữ liệu liên quan đến học sinh này sẽ bị xóa vĩnh viễn.
        </p>
      </div>
      <div className={styles.footer}>
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          Hủy bỏ
        </Button>
        <Button variant="danger" onClick={handleConfirm} loading={loading}>
          Xóa
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteConfirmationModal;
