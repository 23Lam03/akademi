import { useState } from 'react';
import Modal from '../../../components/common/Modal/Modal';
import { Button, Select, Input } from '../../../components/ui';
import styles from './AssignmentFormModal.module.css';

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const ClassroomIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const AssignmentFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  teachers = [],
  subjects = [],
  classes = [],
  isLoading = false
}) => {
  const [formData, setFormData] = useState({
    teacherId: '',
    subjectId: '',
    classId: '',
    periodsPerWeek: '',
    semester: 1,
    academicYear: '2025-2026',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const teacherOptions = teachers.map(t => ({
    value: t.id,
    label: `${t.fullName} - ${t.subjectName || t.subjectId}`
  }));

  const subjectOptions = subjects.map(s => ({
    value: s.id,
    label: `${s.subjectName} (${s.subjectCode})`
  }));

  const classOptions = classes.map(c => ({
    value: c.id,
    label: `${c.className} - Khối ${c.grade}`
  }));

  const semesterOptions = [
    { value: 1, label: 'Học kỳ 1' },
    { value: 2, label: 'Học kỳ 2' },
  ];

  const yearOptions = [
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
    { value: '2023-2024', label: '2023-2024' },
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.teacherId) newErrors.teacherId = 'Giáo viên là bắt buộc';
    if (!formData.subjectId) newErrors.subjectId = 'Môn học là bắt buộc';
    if (!formData.classId) newErrors.classId = 'Lớp học là bắt buộc';
    if (!formData.periodsPerWeek) newErrors.periodsPerWeek = 'Số tiết là bắt buộc';
    if (!formData.academicYear) newErrors.academicYear = 'Năm học là bắt buộc';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    const submissionData = {
      ...formData,
      periodsPerWeek: parseInt(formData.periodsPerWeek)
    };
    
    onSubmit?.(submissionData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      teacherId: '',
      subjectId: '',
      classId: '',
      periodsPerWeek: '',
      semester: 1,
      academicYear: '2025-2026',
      notes: ''
    });
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tạo phân công giảng dạy"
      size="md"
      centered
      showCloseButton
    >
      <form onSubmit={handleSubmit}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>
              <UserIcon />
              Giáo viên <span className={styles.required}>*</span>
            </label>
            <Select
              placeholder="Chọn giáo viên"
              options={teacherOptions}
              value={formData.teacherId}
              onChange={(val) => handleChange('teacherId', val)}
              error={errors.teacherId}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              <BookIcon />
              Môn học <span className={styles.required}>*</span>
            </label>
            <Select
              placeholder="Chọn môn học"
              options={subjectOptions}
              value={formData.subjectId}
              onChange={(val) => handleChange('subjectId', val)}
              error={errors.subjectId}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              <ClassroomIcon />
              Lớp học <span className={styles.required}>*</span>
            </label>
            <Select
              placeholder="Chọn lớp học"
              options={classOptions}
              value={formData.classId}
              onChange={(val) => handleChange('classId', val)}
              error={errors.classId}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Số tiết/tuần <span className={styles.required}>*</span></label>
            <Input
              type="number"
              placeholder="VD: 4"
              value={formData.periodsPerWeek}
              onChange={(e) => handleChange('periodsPerWeek', e.target.value)}
              error={errors.periodsPerWeek}
              min={1}
              max={20}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Học kỳ</label>
            <Select
              placeholder="Chọn học kỳ"
              options={semesterOptions}
              value={formData.semester}
              onChange={(val) => handleChange('semester', val)}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Năm học <span className={styles.required}>*</span></label>
            <Select
              placeholder="Chọn năm học"
              options={yearOptions}
              value={formData.academicYear}
              onChange={(val) => handleChange('academicYear', val)}
              error={errors.academicYear}
            />
          </div>

          <div className={styles.formGroupFull}>
            <label className={styles.label}>Ghi chú</label>
            <textarea
              className={styles.textarea}
              placeholder="Nhập ghi chú (nếu có)"
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <div className={styles.footer}>
          <Button variant="secondary" onClick={handleClose} disabled={isLoading}>
            Hủy
          </Button>
          <Button type="submit" variant="primary" loading={isLoading}>
            Tạo phân công
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AssignmentFormModal;
