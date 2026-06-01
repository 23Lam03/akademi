import { useState, useCallback, useMemo } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import styles from './TuitionFormModal.module.css';

const TuitionFormModal = ({ isOpen, onClose, onSubmit, students }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    semester: 'HK1 2025-2026',
    academicYear: '2025-2026',
    tuitionAmount: '',
    facilityFee: '',
    libraryFee: '',
    activityFee: '',
    otherFee: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const studentOptions = students.map(s => ({
    value: s.id,
    label: `${s.studentCode} - ${s.fullName}`,
  }));

  const semesterOptions = [
    { value: 'HK1 2025-2026', label: 'Học kỳ 1 2025-2026' },
    { value: 'HK2 2025-2026', label: 'Học kỳ 2 2025-2026' },
  ];

  const academicYearOptions = [
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
  ];

  const selectedStudent = students.find(s => s.id === formData.studentId);

  const totalAmount = useMemo(() => {
    const tuition = parseFloat(formData.tuitionAmount) || 0;
    const facility = parseFloat(formData.facilityFee) || 0;
    const library = parseFloat(formData.libraryFee) || 0;
    const activity = parseFloat(formData.activityFee) || 0;
    const other = parseFloat(formData.otherFee) || 0;
    return tuition + facility + library + activity + other;
  }, [formData.tuitionAmount, formData.facilityFee, formData.libraryFee, formData.activityFee, formData.otherFee]);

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

    if (!formData.tuitionAmount) {
      newErrors.tuitionAmount = 'Vui lòng nhập học phí chính';
    } else if (parseFloat(formData.tuitionAmount) <= 0) {
      newErrors.tuitionAmount = 'Học phí phải lớn hơn 0';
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

    onSubmit({
      studentId: formData.studentId,
      studentName: student?.fullName || '',
      studentCode: student?.studentCode || '',
      className: student?.className || '',
      semester: formData.semester,
      academicYear: formData.academicYear,
      tuitionAmount: parseFloat(formData.tuitionAmount),
      facilityFee: parseFloat(formData.facilityFee) || 0,
      libraryFee: parseFloat(formData.libraryFee) || 0,
      activityFee: parseFloat(formData.activityFee) || 0,
      otherFee: parseFloat(formData.otherFee) || 0,
      totalAmount,
      notes: formData.notes,
    });

    setFormData({
      studentId: '',
      semester: 'HK1 2025-2026',
      academicYear: '2025-2026',
      tuitionAmount: '',
      facilityFee: '',
      libraryFee: '',
      activityFee: '',
      otherFee: '',
      notes: '',
    });
    setErrors({});
    setLoading(false);
  }, [formData, validate, onSubmit, students, totalAmount]);

  const handleClose = useCallback(() => {
    setFormData({
      studentId: '',
      semester: 'HK1 2025-2026',
      academicYear: '2025-2026',
      tuitionAmount: '',
      facilityFee: '',
      libraryFee: '',
      activityFee: '',
      otherFee: '',
      notes: '',
    });
    setErrors({});
    onClose();
  }, [onClose]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tạo học phí mới"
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
          <Select
            label="Học kỳ"
            options={semesterOptions}
            value={formData.semester}
            onChange={(val) => handleChange('semester', val)}
          />
          <Select
            label="Năm học"
            options={academicYearOptions}
            value={formData.academicYear}
            onChange={(val) => handleChange('academicYear', val)}
          />
        </div>

        <div className={styles.divider}>
          <span>Chi tiết học phí</span>
        </div>

        <div className={styles.formRow}>
          <Input
            label="Học phí chính"
            type="number"
            value={formData.tuitionAmount}
            onChange={(e) => handleChange('tuitionAmount', e.target.value)}
            placeholder="0"
            suffix="đ"
            error={errors.tuitionAmount}
            required
          />
          <Input
            label="Phí cơ sở vật chất"
            type="number"
            value={formData.facilityFee}
            onChange={(e) => handleChange('facilityFee', e.target.value)}
            placeholder="0"
            suffix="đ"
          />
        </div>

        <div className={styles.formRow}>
          <Input
            label="Phí thư viện"
            type="number"
            value={formData.libraryFee}
            onChange={(e) => handleChange('libraryFee', e.target.value)}
            placeholder="0"
            suffix="đ"
          />
          <Input
            label="Phí hoạt động"
            type="number"
            value={formData.activityFee}
            onChange={(e) => handleChange('activityFee', e.target.value)}
            placeholder="0"
            suffix="đ"
          />
        </div>

        <div className={styles.formRow}>
          <Input
            label="Phí khác"
            type="number"
            value={formData.otherFee}
            onChange={(e) => handleChange('otherFee', e.target.value)}
            placeholder="0"
            suffix="đ"
          />
          <div className={styles.totalField}>
            <label className={styles.label}>Tổng cộng</label>
            <div className={styles.totalValue}>
              {totalAmount.toLocaleString()}đ
            </div>
          </div>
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
            Tạo học phí
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TuitionFormModal;
