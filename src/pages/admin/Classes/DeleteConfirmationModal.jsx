import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, classData, loading }) => {
  if (!classData) return null;

  return (
    <ConfirmDialog
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Xóa lớp học"
      message={`Bạn có chắc chắn muốn xóa lớp học "${classData.className}" (${classData.classCode})? Hành động này không thể hoàn tác.`}
      confirmText="Xóa"
      cancelText="Hủy"
      variant="danger"
      loading={loading}
    />
  );
};

export default DeleteConfirmationModal;
