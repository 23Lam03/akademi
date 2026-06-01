import { useState, useEffect } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import styles from './DiscountFormModal.module.css';

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const DiscountFormModal = ({ isOpen, onClose, onSave, discount, students }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'sibling',
    discountType: 'percentage',
    value: '',
    studentId: '',
    academicYear: '2025-2026',
    semester: 1,
    reason: '',
    validUntil: '',
    status: 'active'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (discount) {
      setFormData({
        name: discount.name || '',
        type: discount.type || 'sibling',
        discountType: discount.discountType || 'percentage',
        value: discount.value || '',
        studentId: discount.studentId || '',
        academicYear: discount.academicYear || '2025-2026',
        semester: discount.semester || 1,
        reason: discount.reason || '',
        validUntil: discount.validUntil || '',
        status: discount.status || 'active'
      });
    } else {
      setFormData({
        name: '',
        type: 'sibling',
        discountType: 'percentage',
        value: '',
        studentId: '',
        academicYear: '2025-2026',
        semester: 1,
        reason: '',
        validUntil: '',
        status: 'active'
      });
    }
    setErrors({});
  }, [discount, isOpen]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập tên giảm học phí';
    }

    if (!formData.value || formData.value <= 0) {
      newErrors.value = 'Vui lòng nhập giá trị hợp lệ';
    }

    if (formData.discountType === 'percentage' && formData.value > 100) {
      newErrors.value = 'Phần trăm không được vượt quá 100';
    }

    if (!formData.studentId) {
      newErrors.studentId = 'Vui lòng chọn học sinh';
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Vui lòng nhập lý do';
    }

    if (!formData.validUntil) {
      newErrors.validUntil = 'Vui lòng chọn ngày hết hạn';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const selectedStudent = students.find(s => s.id === formData.studentId);
    const valueNum = Number(formData.value);
    const amount = formData.discountType === 'percentage'
      ? (1500000 * valueNum / 100)
      : valueNum;

    const data = {
      ...formData,
      value: valueNum,
      amount: Math.round(amount),
      semester: Number(formData.semester),
      studentName: selectedStudent?.fullName || '',
      studentCode: selectedStudent?.studentCode || '',
      className: selectedStudent?.className || '',
      createdAt: discount?.createdAt || new Date().toISOString().split('T')[0],
      createdBy: 'Kế toán - Nguyễn Thị Lan'
    };

    onSave(data);
  };

  if (!isOpen) return null;

  const studentOptions = students.map(s => ({
    value: s.id,
    label: `${s.fullName} - ${s.studentCode}`
  }));

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>{discount ? 'Sửa giảm học phí' : 'Thêm giảm học phí mới'}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.modalBody}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Tên giảm học phí</label>
              <Input
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Nhập tên giảm học phí"
                error={errors.name}
              />
              {errors.name && <span className={styles.errorText}>{errors.name}</span>}
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Loại giảm</label>
                <select
                  className={styles.select}
                  value={formData.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                >
                  <option value="sibling">Giảm anh chị em</option>
                  <option value="early_payment">Giảm đóng sớm</option>
                  <option value="special">Ưu đãi đặc biệt</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Hình thức</label>
                <select
                  className={styles.select}
                  value={formData.discountType}
                  onChange={(e) => handleChange('discountType', e.target.value)}
                >
                  <option value="percentage">Phần trăm (%)</option>
                  <option value="fixed">Số tiền cố định</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Giá trị {formData.discountType === 'percentage' ? '(%)' : '(VNĐ)'}
              </label>
              <Input
                type="number"
                value={formData.value}
                onChange={(e) => handleChange('value', e.target.value)}
                placeholder={formData.discountType === 'percentage' ? 'VD: 10' : 'VD: 150000'}
                error={errors.value}
              />
              {errors.value && <span className={styles.errorText}>{errors.value}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Học sinh</label>
              <Select
                options={studentOptions}
                value={formData.studentId}
                onChange={(val) => handleChange('studentId', val)}
                placeholder="Chọn học sinh"
                error={errors.studentId}
              />
              {errors.studentId && <span className={styles.errorText}>{errors.studentId}</span>}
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
                  <option value="2023-2024">2023-2024</option>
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
              <label className={styles.label}>Lý do</label>
              <Input
                value={formData.reason}
                onChange={(e) => handleChange('reason', e.target.value)}
                placeholder="VD: Có anh/chị em đang học tại trường"
                error={errors.reason}
              />
              {errors.reason && <span className={styles.errorText}>{errors.reason}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Ngày hết hạn</label>
              <Input
                type="date"
                value={formData.validUntil}
                onChange={(e) => handleChange('validUntil', e.target.value)}
                error={errors.validUntil}
              />
              {errors.validUntil && <span className={styles.errorText}>{errors.validUntil}</span>}
            </div>

            {discount && (
              <div className={styles.formGroup}>
                <label className={styles.label}>Trạng thái</label>
                <select
                  className={styles.select}
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="active">Đang áp dụng</option>
                  <option value="used">Đã sử dụng</option>
                </select>
              </div>
            )}
          </div>

          <div className={styles.modalFooter}>
            <Button type="button" variant="secondary" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              {discount ? 'Lưu thay đổi' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DiscountFormModal;
