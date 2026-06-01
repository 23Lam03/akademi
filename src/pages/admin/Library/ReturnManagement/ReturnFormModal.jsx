import { useState, useCallback, useMemo, useEffect } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import { mockBorrowings } from '../../../../data/mock/mockBorrowings';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import styles from './ReturnFormModal.module.css';

const ReturnFormModal = ({ isOpen, onClose, onSubmit }) => {
  const today = new Date().toISOString().split('T')[0];
  const [formData, setFormData] = useState({
    borrowId: '',
    returnDate: today,
    condition: 'good',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const activeBorrowings = useMemo(() => {
    return mockBorrowings.filter(b => b.status === 'borrowed' || b.status === 'overdue');
  }, []);

  const borrowOptions = useMemo(() => [
    { value: '', label: 'Chọn phiếu mượn' },
    ...activeBorrowings.map(b => ({
      value: b.id,
      label: `${b.borrowCode} - ${b.studentName} - ${b.bookTitle}`,
    })),
  ], [activeBorrowings]);

  const selectedBorrowing = mockBorrowings.find(b => b.id === formData.borrowId);

  const calculateFine = useCallback(() => {
    if (!selectedBorrowing) return { isLate: false, daysLate: 0, fineAmount: 0 };

    const returnDate = new Date(formData.returnDate);
    const dueDate = new Date(selectedBorrowing.dueDate);
    const isLate = returnDate > dueDate;
    const daysLate = isLate ? Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24)) : 0;

    let fineAmount = 0;
    if (isLate) {
      fineAmount += daysLate * 5000;
    }
    if (formData.condition === 'damaged') {
      fineAmount += 30000;
    }

    return { isLate, daysLate, fineAmount };
  }, [selectedBorrowing, formData.returnDate, formData.condition]);

  const { isLate, daysLate, fineAmount } = useMemo(() => calculateFine(), [calculateFine]);

  const handleChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  }, [errors]);

  const validate = useCallback(() => {
    const newErrors = {};

    if (!formData.borrowId) {
      newErrors.borrowId = 'Vui lòng chọn phiếu mượn';
    }

    if (!formData.returnDate) {
      newErrors.returnDate = 'Vui lòng chọn ngày trả';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const student = mockStudents.find(s => s.id === selectedBorrowing.studentId);
    const book = mockLibrary.find(b => b.id === selectedBorrowing.bookId);

    onSubmit({
      borrowId: selectedBorrowing.id,
      borrowCode: selectedBorrowing.borrowCode,
      studentId: selectedBorrowing.studentId,
      studentName: student?.fullName || selectedBorrowing.studentName,
      studentCode: student?.studentCode || selectedBorrowing.studentCode,
      className: student?.className || selectedBorrowing.className,
      bookId: selectedBorrowing.bookId,
      bookTitle: book?.title || selectedBorrowing.bookTitle,
      bookCode: book?.bookCode || selectedBorrowing.bookCode,
      returnDate: formData.returnDate,
      condition: formData.condition,
      isLate,
      daysLate,
      fineAmount,
      notes: formData.notes,
    });

    setFormData({
      borrowId: '',
      returnDate: today,
      condition: 'good',
      notes: '',
    });
    setErrors({});
    setLoading(false);
  }, [formData, validate, onSubmit, selectedBorrowing, isLate, daysLate, fineAmount, today]);

  const handleClose = useCallback(() => {
    setFormData({
      borrowId: '',
      returnDate: today,
      condition: 'good',
      notes: '',
    });
    setErrors({});
    onClose();
  }, [onClose, today]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tạo phiếu trả sách"
      size="md"
      centered
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <Select
            label="Phiếu mượn"
            options={borrowOptions}
            value={formData.borrowId}
            onChange={(val) => handleChange('borrowId', val)}
            placeholder="Chọn phiếu mượn"
            error={errors.borrowId}
            required
          />
          {selectedBorrowing && (
            <div className={styles.borrowInfo}>
              <div className={styles.infoRow}>
                <span>Học sinh:</span>
                <span>{selectedBorrowing.studentName} ({selectedBorrowing.className})</span>
              </div>
              <div className={styles.infoRow}>
                <span>Sách:</span>
                <span>{selectedBorrowing.bookTitle}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Hạn trả:</span>
                <span>{selectedBorrowing.dueDate}</span>
              </div>
            </div>
          )}
        </div>

        <div className={styles.formRow}>
          <Input
            label="Ngày trả"
            type="date"
            value={formData.returnDate}
            onChange={(e) => handleChange('returnDate', e.target.value)}
            error={errors.returnDate}
            required
          />
          <div className={styles.formGroup}>
            <label className={styles.label}>Tình trạng sách</label>
            <div className={styles.radioGroup}>
              <label className={`${styles.radioLabel} ${formData.condition === 'good' ? styles.radioSelected : ''}`}>
                <input
                  type="radio"
                  name="condition"
                  value="good"
                  checked={formData.condition === 'good'}
                  onChange={(e) => handleChange('condition', e.target.value)}
                />
                <span>Tốt</span>
              </label>
              <label className={`${styles.radioLabel} ${formData.condition === 'damaged' ? styles.radioSelected : ''}`}>
                <input
                  type="radio"
                  name="condition"
                  value="damaged"
                  checked={formData.condition === 'damaged'}
                  onChange={(e) => handleChange('condition', e.target.value)}
                />
                <span>Bị hỏng</span>
              </label>
            </div>
          </div>
        </div>

        {selectedBorrowing && (
          <div className={styles.finePreview}>
            <h4>Thông tin phạt</h4>
            <div className={styles.fineDetails}>
              {isLate ? (
                <>
                  <div className={styles.fineRow}>
                    <span>Phạt trễ ({daysLate} ngày x 5,000đ)</span>
                    <span className={styles.fineAmount}>{(daysLate * 5000).toLocaleString()}đ</span>
                  </div>
                </>
              ) : (
                <div className={styles.fineRow}>
                  <span>Trả đúng hạn</span>
                  <span className={styles.noFine}>0đ</span>
                </div>
              )}
              {formData.condition === 'damaged' && (
                <div className={styles.fineRow}>
                  <span>Phạt hỏng sách</span>
                  <span className={styles.fineAmount}>30,000đ</span>
                </div>
              )}
              <div className={`${styles.fineRow} ${styles.fineTotal}`}>
                <span>Tổng phạt</span>
                <span className={styles.fineAmount}>{fineAmount.toLocaleString()}đ</span>
              </div>
            </div>
          </div>
        )}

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
            Tạo phiếu trả
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ReturnFormModal;
