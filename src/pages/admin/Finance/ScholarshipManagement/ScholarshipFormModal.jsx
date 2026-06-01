import { useState, useEffect } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import styles from './ScholarshipFormModal.module.css';

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ScholarshipFormModal = ({ isOpen, onClose, onSave, scholarship, students }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'excellence',
    value: '',
    studentId: '',
    academicYear: '2025-2026',
    semester: 1,
    criteria: '',
    startDate: '',
    endDate: '',
    status: 'active'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (scholarship) {
      setFormData({
        name: scholarship.name || '',
        type: scholarship.type || 'excellence',
        value: scholarship.value || '',
        studentId: scholarship.studentId || '',
        academicYear: scholarship.academicYear || '2025-2026',
        semester: scholarship.semester || 1,
        criteria: scholarship.criteria || '',
        startDate: scholarship.startDate || '',
        endDate: scholarship.endDate || '',
        status: scholarship.status || 'active'
      });
    } else {
      setFormData({
        name: '',
        type: 'excellence',
        value: '',
        studentId: '',
        academicYear: '2025-2026',
        semester: 1,
        criteria: '',
        startDate: '',
        endDate: '',
        status: 'active'
      });
    }
    setErrors({});
  }, [scholarship, isOpen]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập tên học bổng';
    }

    if (!formData.value || formData.value <= 0) {
      newErrors.value = 'Vui lòng nhập giá trị hợp lệ';
    }

    if (!formData.studentId) {
      newErrors.studentId = 'Vui lòng chọn học sinh';
    }

    if (!formData.criteria.trim()) {
      newErrors.criteria = 'Vui lòng nhập tiêu chí';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Vui lòng chọn ngày bắt đầu';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'Vui lòng chọn ngày kết thúc';
    }

    if (formData.startDate && formData.endDate && new Date(formData.endDate) <= new Date(formData.startDate)) {
      newErrors.endDate = 'Ngày kết thúc phải sau ngày bắt đầu';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const selectedStudent = students.find(s => s.id === formData.studentId);
    
    const data = {
      ...formData,
      value: Number(formData.value),
      semester: Number(formData.semester),
      studentName: selectedStudent?.fullName || '',
      studentCode: selectedStudent?.studentCode || '',
      className: selectedStudent?.className || '',
      createdAt: scholarship?.createdAt || new Date().toISOString().split('T')[0],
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
          <h3>{scholarship ? 'Sửa học bổng' : 'Thêm học bổng mới'}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.modalBody}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Tên học bổng</label>
              <Input
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Nhập tên học bổng"
                error={errors.name}
              />
              {errors.name && <span className={styles.errorText}>{errors.name}</span>}
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Loại học bổng</label>
                <select
                  className={styles.select}
                  value={formData.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                >
                  <option value="excellence">Học bổng xuất sắc</option>
                  <option value="talent">Học bổng tài năng</option>
                  <option value="need">Học bổng hoàn cảnh</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Giá trị (VNĐ)</label>
                <Input
                  type="number"
                  value={formData.value}
                  onChange={(e) => handleChange('value', e.target.value)}
                  placeholder="VD: 5000000"
                  error={errors.value}
                />
                {errors.value && <span className={styles.errorText}>{errors.value}</span>}
              </div>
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
              <label className={styles.label}>Tiêu chí</label>
              <Input
                value={formData.criteria}
                onChange={(e) => handleChange('criteria', e.target.value)}
                placeholder="VD: Điểm trung bình >= 9.0"
                error={errors.criteria}
              />
              {errors.criteria && <span className={styles.errorText}>{errors.criteria}</span>}
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Ngày bắt đầu</label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleChange('startDate', e.target.value)}
                  error={errors.startDate}
                />
                {errors.startDate && <span className={styles.errorText}>{errors.startDate}</span>}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Ngày kết thúc</label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleChange('endDate', e.target.value)}
                  error={errors.endDate}
                />
                {errors.endDate && <span className={styles.errorText}>{errors.endDate}</span>}
              </div>
            </div>

            {scholarship && (
              <div className={styles.formGroup}>
                <label className={styles.label}>Trạng thái</label>
                <select
                  className={styles.select}
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="active">Đang hoạt động</option>
                  <option value="expired">Đã hết hạn</option>
                </select>
              </div>
            )}
          </div>

          <div className={styles.modalFooter}>
            <Button type="button" variant="secondary" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              {scholarship ? 'Lưu thay đổi' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScholarshipFormModal;
