import { useState, useEffect } from 'react';
import { Button, Input } from '../../../../components/ui';
import styles from './ExpenseFormModal.module.css';

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ExpenseFormModal = ({ isOpen, onClose, onSave, expense }) => {
  const [formData, setFormData] = useState({
    date: '',
    category: 'salary',
    amount: '',
    description: '',
    recipient: '',
    invoiceNumber: '',
    status: 'paid'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (expense) {
      setFormData({
        date: expense.date || '',
        category: expense.category || 'salary',
        amount: expense.amount || '',
        description: expense.description || '',
        recipient: expense.recipient || '',
        invoiceNumber: expense.invoiceNumber || '',
        status: expense.status || 'paid'
      });
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        category: 'salary',
        amount: '',
        description: '',
        recipient: '',
        invoiceNumber: '',
        status: 'paid'
      });
    }
    setErrors({});
  }, [expense, isOpen]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.date) {
      newErrors.date = 'Vui lòng chọn ngày';
    }

    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Vui lòng nhập số tiền hợp lệ';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Vui lòng nhập mô tả';
    }

    if (!formData.recipient.trim()) {
      newErrors.recipient = 'Vui lòng nhập người nhận';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const categoryNames = {
      salary: 'Lương giáo viên',
      equipment: 'Mua sắm thiết bị',
      facility: 'Cơ sở vật chất',
      library: 'Thư viện',
      event: 'Sự kiện',
      utilities: 'Điện nước',
      other: 'Khác'
    };

    const data = {
      ...formData,
      amount: Number(formData.amount),
      categoryName: categoryNames[formData.category],
      invoiceNumber: formData.invoiceNumber || `PC-${formData.date}-${Date.now().toString().slice(-4)}`,
      createdBy: 'Kế toán - Nguyễn Thị Lan'
    };

    onSave(data);
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>{expense ? 'Sửa chi phí' : 'Thêm chi phí mới'}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.modalBody}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Ngày</label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  error={errors.date}
                />
                {errors.date && <span className={styles.errorText}>{errors.date}</span>}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Danh mục</label>
                <select
                  className={styles.select}
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                >
                  <option value="salary">Lương giáo viên</option>
                  <option value="equipment">Thiết bị</option>
                  <option value="facility">Cơ sở vật chất</option>
                  <option value="library">Thư viện</option>
                  <option value="event">Sự kiện</option>
                  <option value="utilities">Điện nước</option>
                  <option value="other">Khác</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Số tiền (VNĐ)</label>
              <Input
                type="number"
                value={formData.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
                placeholder="VD: 5000000"
                error={errors.amount}
              />
              {errors.amount && <span className={styles.errorText}>{errors.amount}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Mô tả</label>
              <Input
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Nhập mô tả chi phí"
                error={errors.description}
              />
              {errors.description && <span className={styles.errorText}>{errors.description}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Người nhận</label>
              <Input
                value={formData.recipient}
                onChange={(e) => handleChange('recipient', e.target.value)}
                placeholder="Nhập tên người nhận"
                error={errors.recipient}
              />
              {errors.recipient && <span className={styles.errorText}>{errors.recipient}</span>}
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Số hóa đơn</label>
                <Input
                  value={formData.invoiceNumber}
                  onChange={(e) => handleChange('invoiceNumber', e.target.value)}
                  placeholder="Số hóa đơn (tùy chọn)"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Trạng thái</label>
                <select
                  className={styles.select}
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="paid">Đã thanh toán</option>
                  <option value="pending">Chờ thanh toán</option>
                </select>
              </div>
            </div>
          </div>

          <div className={styles.modalFooter}>
            <Button type="button" variant="secondary" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              {expense ? 'Lưu thay đổi' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseFormModal;
