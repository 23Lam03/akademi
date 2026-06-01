import { useState, useCallback, useMemo } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockBorrowings } from '../../../../data/mock/mockBorrowings';
import styles from './FineFormModal.module.css';

const FineFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    borrowId: '',
    amount: '',
    reason: 'late',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const studentOptions = useMemo(() => [
    { value: '', label: 'Chọn học sinh' },
    ...mockStudents
      .filter(s => s.status === 'active')
      .map(s => ({
        value: s.id,
        label: `${s.studentCode} - ${s.fullName} (${s.className})`,
      })),
  ], []);

  const borrowOptions = useMemo(() => [
    { value: '', label: 'Chọn phiếu mượn (không bắt buộc)' },
    ...mockBorrowings.map(b => ({
      value: b.id,
      label: `${b.borrowCode} - ${b.studentName} - ${b.bookTitle}`,
    })),
  ], []);

  const selectedStudent = mockStudents.find(s => s.id === formData.studentId);
  const selectedBorrowing = mockBorrowings.find(b => b.id === formData.borrowId);

  const calculateAmount = useCallback((reason, borrowId) => {
    const borrowing = mockBorrowings.find(b => b.id === borrowId);
    switch (reason) {
      case 'late':
        return 10000;
      case 'damaged':
        return borrowing ? 30000 : 30000;
      case 'lost':
        return 150000;
      default:
        return 0;
    }
  }, []);

  useMemo(() => {
    if (formData.reason) {
      const amount = calculateAmount(formData.reason, formData.borrowId);
      setFormData(prev => ({ ...prev, amount: amount.toString() }));
    }
  }, [formData.reason, formData.borrowId, calculateAmount]);

  const reasonLabels = { late: 'Trả trễ', damaged: 'Làm hỏng', lost: 'Làm mất' };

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

    if (!formData.reason) {
      newErrors.reason = 'Vui lòng chọn lý do';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Vui lòng nhập số tiền phạt';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const student = mockStudents.find(s => s.id === formData.studentId);
    const borrowing = mockBorrowings.find(b => b.id === formData.borrowId);

    onSubmit({
      studentId: formData.studentId,
      studentName: student?.fullName || '',
      studentCode: student?.studentCode || '',
      className: student?.className || '',
      borrowId: borrowing?.id || null,
      borrowCode: borrowing?.borrowCode || null,
      amount: parseFloat(formData.amount),
      reason: formData.reason,
      reasonLabel: reasonLabels[formData.reason],
      status: 'unpaid',
      paidDate: null,
      notes: formData.notes,
    });

    setFormData({
      studentId: '',
      borrowId: '',
      amount: '',
      reason: 'late',
      notes: '',
    });
    setErrors({});
    setLoading(false);
  }, [formData, validate, onSubmit, reasonLabels]);

  const handleClose = useCallback(() => {
    setFormData({
      studentId: '',
      borrowId: '',
      amount: '',
      reason: 'late',
      notes: '',
    });
    setErrors({});
    onClose();
  }, [onClose]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tạo khoản phạt mới"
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

        <div className={styles.formGroup}>
          <Select
            label="Phiếu mượn (không bắt buộc)"
            options={borrowOptions}
            value={formData.borrowId}
            onChange={(val) => handleChange('borrowId', val)}
            placeholder="Chọn phiếu mượn"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Lý do phạt</label>
          <div className={styles.reasonGroup}>
            <label className={`${styles.reasonOption} ${formData.reason === 'late' ? styles.reasonSelected : ''}`}>
              <input
                type="radio"
                name="reason"
                value="late"
                checked={formData.reason === 'late'}
                onChange={(e) => handleChange('reason', e.target.value)}
              />
              <div className={styles.reasonContent}>
                <span className={styles.reasonLabel}>Trả trễ</span>
                <span className={styles.reasonAmount}>10,000đ/ngày</span>
              </div>
            </label>
            <label className={`${styles.reasonOption} ${formData.reason === 'damaged' ? styles.reasonSelected : ''}`}>
              <input
                type="radio"
                name="reason"
                value="damaged"
                checked={formData.reason === 'damaged'}
                onChange={(e) => handleChange('reason', e.target.value)}
              />
              <div className={styles.reasonContent}>
                <span className={styles.reasonLabel}>Làm hỏng</span>
                <span className={styles.reasonAmount}>30,000đ</span>
              </div>
            </label>
            <label className={`${styles.reasonOption} ${formData.reason === 'lost' ? styles.reasonSelected : ''}`}>
              <input
                type="radio"
                name="reason"
                value="lost"
                checked={formData.reason === 'lost'}
                onChange={(e) => handleChange('reason', e.target.value)}
              />
              <div className={styles.reasonContent}>
                <span className={styles.reasonLabel}>Làm mất</span>
                <span className={styles.reasonAmount}>150,000đ</span>
              </div>
            </label>
          </div>
        </div>

        <div className={styles.formGroup}>
          <Input
            label="Số tiền phạt"
            type="number"
            value={formData.amount}
            onChange={(e) => handleChange('amount', e.target.value)}
            placeholder="0"
            suffix="đ"
            error={errors.amount}
            required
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
            Tạo khoản phạt
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default FineFormModal;
