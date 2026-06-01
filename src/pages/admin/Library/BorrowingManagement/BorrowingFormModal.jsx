import { useState, useCallback, useMemo } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockLibrary } from '../../../../data/mock/mockLibrary';
import styles from './BorrowingFormModal.module.css';

const BorrowingFormModal = ({ isOpen, onClose, onSubmit }) => {
  const today = new Date().toISOString().split('T')[0];
  const twoWeeksLater = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    studentId: '',
    bookId: '',
    borrowDate: today,
    dueDate: twoWeeksLater,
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

  const availableBooks = useMemo(() => {
    return mockLibrary.filter(b => b.available > 0);
  }, []);

  const bookOptions = useMemo(() => [
    { value: '', label: 'Chọn sách' },
    ...availableBooks.map(b => ({
      value: b.id,
      label: `${b.bookCode} - ${b.title}`,
    })),
  ], [availableBooks]);

  const selectedStudent = mockStudents.find(s => s.id === formData.studentId);
  const selectedBook = mockLibrary.find(b => b.id === formData.bookId);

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

    if (!formData.bookId) {
      newErrors.bookId = 'Vui lòng chọn sách';
    } else {
      const book = mockLibrary.find(b => b.id === formData.bookId);
      if (book && book.available <= 0) {
        newErrors.bookId = 'Sách này hiện không có sẵn';
      }
    }

    if (!formData.borrowDate) {
      newErrors.borrowDate = 'Vui lòng chọn ngày mượn';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Vui lòng chọn hạn trả';
    } else if (formData.borrowDate && formData.dueDate < formData.borrowDate) {
      newErrors.dueDate = 'Hạn trả phải sau ngày mượn';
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
    const book = mockLibrary.find(b => b.id === formData.bookId);

    onSubmit({
      studentId: formData.studentId,
      studentName: student?.fullName || '',
      studentCode: student?.studentCode || '',
      className: student?.className || '',
      bookId: formData.bookId,
      bookTitle: book?.title || '',
      bookCode: book?.bookCode || '',
      author: book?.author || '',
      borrowDate: formData.borrowDate,
      dueDate: formData.dueDate,
      notes: formData.notes,
    });

    setFormData({
      studentId: '',
      bookId: '',
      borrowDate: today,
      dueDate: twoWeeksLater,
      notes: '',
    });
    setErrors({});
    setLoading(false);
  }, [formData, validate, onSubmit, today, twoWeeksLater]);

  const handleClose = useCallback(() => {
    setFormData({
      studentId: '',
      bookId: '',
      borrowDate: today,
      dueDate: twoWeeksLater,
      notes: '',
    });
    setErrors({});
    onClose();
  }, [onClose, today, twoWeeksLater]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tạo phiếu mượn sách"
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
              <span>Email: {selectedStudent.email}</span>
            </div>
          )}
        </div>

        <div className={styles.formGroup}>
          <Select
            label="Sách"
            options={bookOptions}
            value={formData.bookId}
            onChange={(val) => handleChange('bookId', val)}
            placeholder="Chọn sách"
            error={errors.bookId}
            required
          />
          {selectedBook && (
            <div className={styles.bookInfo}>
              <span>Tác giả: {selectedBook.author}</span>
              <span>Còn lại: {selectedBook.available} / {selectedBook.quantity} cuốn</span>
            </div>
          )}
        </div>

        <div className={styles.formRow}>
          <Input
            label="Ngày mượn"
            type="date"
            value={formData.borrowDate}
            onChange={(e) => handleChange('borrowDate', e.target.value)}
            error={errors.borrowDate}
            required
          />
          <Input
            label="Hạn trả"
            type="date"
            value={formData.dueDate}
            onChange={(e) => handleChange('dueDate', e.target.value)}
            error={errors.dueDate}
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
            Tạo phiếu mượn
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default BorrowingFormModal;
