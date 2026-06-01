import { useState, useEffect } from 'react';
import { Button, Input } from '../../../../components/ui';
import styles from './RevenueFormModal.module.css';

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const RevenueFormModal = ({ isOpen, onClose, onSave, revenue }) => {
  const [formData, setFormData] = useState({
    date: '',
    category: 'tuition',
    amount: '',
    description: '',
    academicYear: '2025-2026',
    semester: 1,
    status: 'completed'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (revenue) {
      setFormData({
        date: revenue.date || '',
        category: revenue.category || 'tuition',
        amount: revenue.amount || '',
        description: revenue.description || '',
        academicYear: revenue.academicYear || '2025-2026',
        semester: revenue.semester || 1,
        status: revenue.status || 'completed'
      });
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        category: 'tuition',
        amount: '',
        description: '',
        academicYear: '2025-2026',
        semester: 1,
        status: 'completed'
      });
    }
    setErrors({});
  }, [revenue, isOpen]);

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const categoryNames = {
      tuition: 'Học phí',
      fee: 'Phí dịch vụ',
      other: 'Khác'
    };

    const data = {
      ...formData,
      amount: Number(formData.amount),
      semester: Number(formData.semester),
      categoryName: categoryNames[formData.category],
      invoiceNumber: revenue?.invoiceNumber || `PT-${formData.date}-${Date.now().toString().slice(-4)}`,
      createdBy: 'Kế toán - Nguyễn Thị Lan'
    };

    onSave(data);
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>{revenue ? 'Sửa doanh thu' : 'Thêm doanh thu mới'}</h3>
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
                  <option value="tuition">Học phí</option>
                  <option value="fee">Phí dịch vụ</option>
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
                placeholder="Nhập mô tả"
                error={errors.description}
              />
              {errors.description && <span className={styles.errorText}>{errors.description}</span>}
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Năm học</label>
                <select
                  className={styles.select}
                  value={formData.academicYear}
                  onChange={(e) => handleChange('academicYear', e.target.value)}
                >
                  <option value="2025-2026">2025-2026</option>
                  <option value="2024-2025">2024-2025</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Học kỳ</label>
                <select
                  className={styles.select}
                  value={formData.semester}
                  onChange={(e) => handleChange('semester', e.target.value)}
                >
                  <option value={1}>Học kỳ 1</option>
                  <option value={2}>Học kỳ 2</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Trạng thái</label>
              <select
                className={styles.select}
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                <option value="completed">Hoàn thành</option>
                <option value="pending">Đang xử lý</option>
              </select>
            </div>
          </div>

          <div className={styles.modalFooter}>
            <Button type="button" variant="secondary" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              {revenue ? 'Lưu thay đổi' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RevenueFormModal;
