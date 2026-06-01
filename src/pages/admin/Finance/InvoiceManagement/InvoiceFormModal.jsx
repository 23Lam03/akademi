import { useState, useCallback, useMemo } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import styles from './InvoiceFormModal.module.css';

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const InvoiceFormModal = ({ isOpen, onClose, onSubmit, students }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    items: [
      { description: 'Học phí chính', quantity: 1, unitPrice: '' },
    ],
    discount: '',
    tax: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const studentOptions = students.map(s => ({
    value: s.id,
    label: `${s.studentCode} - ${s.fullName}`,
  }));

  const selectedStudent = students.find(s => s.id === formData.studentId);

  const subtotal = useMemo(() => {
    return formData.items.reduce((sum, item) => {
      const qty = parseFloat(item.quantity) || 0;
      const price = parseFloat(item.unitPrice) || 0;
      return sum + (qty * price);
    }, 0);
  }, [formData.items]);

  const discount = parseFloat(formData.discount) || 0;
  const tax = parseFloat(formData.tax) || 0;
  const total = subtotal - discount + tax;

  const handleStudentChange = useCallback((value) => {
    setFormData(prev => ({ ...prev, studentId: value }));
    if (errors.studentId) {
      setErrors(prev => ({ ...prev, studentId: '' }));
    }
  }, [errors]);

  const handleItemChange = useCallback((index, field, value) => {
    setFormData(prev => {
      const newItems = [...prev.items];
      newItems[index] = { ...newItems[index], [field]: value };
      return { ...prev, items: newItems };
    });
  }, []);

  const handleAddItem = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { description: '', quantity: 1, unitPrice: '' }],
    }));
  }, []);

  const handleRemoveItem = useCallback((index) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index),
      }));
    }
  }, [formData.items.length]);

  const handleFieldChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  }, [errors]);

  const validate = useCallback(() => {
    const newErrors = {};

    if (!formData.studentId) {
      newErrors.studentId = 'Vui lòng chọn học sinh';
    }

    const hasValidItem = formData.items.some(item =>
      item.description && parseFloat(item.unitPrice) > 0
    );
    if (!hasValidItem) {
      newErrors.items = 'Vui lòng thêm ít nhất một khoản mục hợp lệ';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const student = students.find(s => s.id === formData.studentId);
    const validItems = formData.items.filter(item =>
      item.description && parseFloat(item.unitPrice) > 0
    );

    onSubmit({
      studentId: formData.studentId,
      studentName: student?.fullName || '',
      studentCode: student?.studentCode || '',
      className: student?.className || '',
      semester: 'HK1 2025-2026',
      items: validItems,
      subtotal,
      discount,
      tax,
      total,
      notes: formData.notes,
    });

    setFormData({
      studentId: '',
      items: [{ description: 'Học phí chính', quantity: 1, unitPrice: '' }],
      discount: '',
      tax: '',
      notes: '',
    });
    setErrors({});
    setLoading(false);
  }, [formData, validate, onSubmit, students, subtotal, discount, tax]);

  const handleClose = useCallback(() => {
    setFormData({
      studentId: '',
      items: [{ description: 'Học phí chính', quantity: 1, unitPrice: '' }],
      discount: '',
      tax: '',
      notes: '',
    });
    setErrors({});
    onClose();
  }, [onClose]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tạo hóa đơn mới"
      size="lg"
      centered
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <Select
            label="Học sinh"
            options={studentOptions}
            value={formData.studentId}
            onChange={handleStudentChange}
            placeholder="Chọn học sinh"
            error={errors.studentId}
            required
          />
          {selectedStudent && (
            <div className={styles.studentInfo}>
              <span>Lớp: {selectedStudent.className}</span>
            </div>
          )}
        </div>

        <div className={styles.itemsSection}>
          <label className={styles.label}>Các khoản mục</label>
          <div className={styles.itemsHeader}>
            <span>Mô tả</span>
            <span>Số lượng</span>
            <span>Đơn giá</span>
            <span></span>
          </div>
          {formData.items.map((item, index) => (
            <div key={index} className={styles.itemRow}>
              <input
                type="text"
                className={styles.input}
                value={item.description}
                onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                placeholder="Mô tả"
              />
              <input
                type="number"
                className={styles.inputSmall}
                value={item.quantity}
                onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                min="1"
              />
              <input
                type="number"
                className={styles.inputSmall}
                value={item.unitPrice}
                onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                placeholder="0"
              />
              <button
                type="button"
                className={styles.removeBtn}
                onClick={() => handleRemoveItem(index)}
                disabled={formData.items.length === 1}
              >
                <TrashIcon />
              </button>
            </div>
          ))}
          {errors.items && <span className={styles.error}>{errors.items}</span>}
          <Button type="button" variant="ghost" size="sm" icon={PlusIcon} onClick={handleAddItem}>
            Thêm khoản mục
          </Button>
        </div>

        <div className={styles.formRow}>
          <Input
            label="Giảm trừ"
            type="number"
            value={formData.discount}
            onChange={(e) => handleFieldChange('discount', e.target.value)}
            placeholder="0"
            suffix="đ"
          />
          <Input
            label="Thuế"
            type="number"
            value={formData.tax}
            onChange={(e) => handleFieldChange('tax', e.target.value)}
            placeholder="0"
            suffix="đ"
          />
        </div>

        <div className={styles.summaryRow}>
          <span>Tạm tính:</span>
          <span>{subtotal.toLocaleString()}đ</span>
        </div>
        {discount > 0 && (
          <div className={`${styles.summaryRow} ${styles.discount}`}>
            <span>Giảm trừ:</span>
            <span>-{discount.toLocaleString()}đ</span>
          </div>
        )}
        {tax > 0 && (
          <div className={styles.summaryRow}>
            <span>Thuế:</span>
            <span>{tax.toLocaleString()}đ</span>
          </div>
        )}
        <div className={`${styles.summaryRow} ${styles.total}`}>
          <span>Tổng cộng:</span>
          <span>{total.toLocaleString()}đ</span>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Ghi chú</label>
          <textarea
            className={styles.textarea}
            value={formData.notes}
            onChange={(e) => handleFieldChange('notes', e.target.value)}
            placeholder="Nhập ghi chú (nếu có)"
            rows={3}
          />
        </div>

        <div className={styles.footer}>
          <Button type="button" variant="secondary" onClick={handleClose}>
            Hủy
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Tạo hóa đơn
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default InvoiceFormModal;
