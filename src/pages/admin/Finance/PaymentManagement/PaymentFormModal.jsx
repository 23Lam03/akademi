import { useState, useCallback } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import styles from './PaymentFormModal.module.css';

const PaymentFormModal = ({ isOpen, onClose, onSubmit, students }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    amount: '',
    paymentDate: '',
    paymentMethod: '',
    reference: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const studentOptions = students.map(s => ({
    value: s.id,
    label: `${s.studentCode} - ${s.fullName}`,
  }));

  const paymentMethodOptions = [
    { value: 'Tiền mặt', label: 'Tiền mặt' },
    { value: 'Chuyển khoản', label: 'Chuyển khoản' },
    { value: 'Thẻ', label: 'Thẻ' },
    { value: 'Ví điện tử', label: 'Ví điện tử' },
  ];

  const selectedStudent = students.find(s => s.id === formData.studentId);

  const handleChange = useCallback((field, value) => {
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

    if (!formData.amount) {
      newErrors.amount = 'Vui lòng nhập số tiền';
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Số tiền phải lớn hơn 0';
    }

    if (!formData.paymentDate) {
      newErrors.paymentDate = 'Vui lòng chọn ngày thanh toán';
    }

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = 'Vui lòng chọn phương thức thanh toán';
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
    const reference = `TT-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;

    onSubmit({
      studentId: formData.studentId,
      studentName: student?.fullName || '',
      studentCode: student?.studentCode || '',
      className: student?.className || '',
      amount: parseFloat(formData.amount),
      paymentDate: formData.paymentDate,
      paymentMethod: formData.paymentMethod,
      reference,
      notes: formData.notes,
    });

    setFormData({
      studentId: '',
      amount: '',
      paymentDate: '',
      paymentMethod: '',
      reference: '',
      notes: '',
    });
    setErrors({});
    setLoading(false);
  }, [formData, validate, onSubmit, students]);

  const handleClose = useCallback(() => {
    setFormData({
      studentId: '',
      amount: '',
      paymentDate: '',
      paymentMethod: '',
      reference: '',
      notes: '',
    });
    setErrors({});
    onClose();
  }, [onClose]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tạo thanh toán mới"
      size="md"
      centered
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <Select
            label="Học sinh"
            options={studentOptions}
            value={formData.studentId}
            onChange={(val) => handleChange('studentId', val)}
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

        <div className={styles.formRow}>
          <Input
            label="Số tiền"
            type="number"
            value={formData.amount}
            onChange={(e) => handleChange('amount', e.target.value)}
            placeholder="0"
            suffix="đ"
            error={errors.amount}
            required
          />
          <Input
            label="Ngày thanh toán"
            type="date"
            value={formData.paymentDate}
            onChange={(e) => handleChange('paymentDate', e.target.value)}
            error={errors.paymentDate}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <Select
            label="Phương thức thanh toán"
            options={paymentMethodOptions}
            value={formData.paymentMethod}
            onChange={(val) => handleChange('paymentMethod', val)}
            placeholder="Chọn phương thức"
            error={errors.paymentMethod}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <Input
            label="Mã tham chiếu"
            value={formData.reference}
            onChange={(e) => handleChange('reference', e.target.value)}
            placeholder="Tự động tạo nếu để trống"
            helper="Mã tham chiếu sẽ được tự động tạo nếu để trống"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Ghi chú</label>
          <textarea
            className={styles.textarea}
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Nhập ghi chú (nếu có)"
            rows={3}
          />
        </div>

        <div className={styles.footer}>
          <Button type="button" variant="secondary" onClick={handleClose}>
            Hủy
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Tạo thanh toán
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default PaymentFormModal;
