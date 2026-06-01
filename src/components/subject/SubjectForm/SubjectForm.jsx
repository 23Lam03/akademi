import { useState, useEffect } from 'react';
import { Input, Select, Textarea, Button } from '../../ui';
import styles from './SubjectForm.module.css';

const SaveIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const gradeOptions = [
  { value: '10', label: 'Khối 10' },
  { value: '11', label: 'Khối 11' },
  { value: '12', label: 'Khối 12' },
  { value: 'all', label: 'Tất cả khối' },
];

const typeOptions = [
  { value: 'required', label: 'Bắt buộc' },
  { value: 'optional', label: 'Tự chọn' },
];

const statusOptions = [
  { value: 'active', label: 'Hoạt động' },
  { value: 'inactive', label: 'Không hoạt động' },
  { value: 'archived', label: 'Lưu trữ' },
];

const SubjectForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create'
}) => {
  const [formData, setFormData] = useState({
    subjectCode: '',
    subjectName: '',
    description: '',
    credits: 0,
    grade: '',
    type: 'required',
    status: 'active',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        subjectCode: initialData.subjectCode || '',
        subjectName: initialData.subjectName || '',
        description: initialData.description || '',
        credits: initialData.credits || 0,
        grade: initialData.grade || '',
        type: initialData.type || 'required',
        status: initialData.status || 'active',
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.subjectCode.trim()) {
      newErrors.subjectCode = 'Mã môn học là bắt buộc';
    } else if (formData.subjectCode.length < 2) {
      newErrors.subjectCode = 'Mã môn học phải có ít nhất 2 ký tự';
    }

    if (!formData.subjectName.trim()) {
      newErrors.subjectName = 'Tên môn học là bắt buộc';
    } else if (formData.subjectName.length < 2) {
      newErrors.subjectName = 'Tên môn học phải có ít nhất 2 ký tự';
    }

    if (formData.credits === '' || formData.credits === null || formData.credits === undefined) {
      newErrors.credits = 'Số tín chỉ là bắt buộc';
    } else if (Number(formData.credits) < 0) {
      newErrors.credits = 'Số tín chỉ không được âm';
    } else if (Number(formData.credits) > 10) {
      newErrors.credits = 'Số tín chỉ không được vượt quá 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleSaveAndAdd = () => {
    if (validate()) {
      onSubmit(formData, true);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Mã môn học <span className={styles.required}>*</span>
          </label>
          <Input
            placeholder="VD: MAT, VNL, ENG"
            value={formData.subjectCode}
            onChange={(e) => handleChange('subjectCode', e.target.value.toUpperCase())}
            error={errors.subjectCode}
            disabled={mode === 'edit'}
          />
          {errors.subjectCode && <span className={styles.error}>{errors.subjectCode}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Tên môn học <span className={styles.required}>*</span>
          </label>
          <Input
            placeholder="VD: Toán học, Ngữ văn"
            value={formData.subjectName}
            onChange={(e) => handleChange('subjectName', e.target.value)}
            error={errors.subjectName}
          />
          {errors.subjectName && <span className={styles.error}>{errors.subjectName}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Số tín chỉ <span className={styles.required}>*</span>
          </label>
          <Input
            type="number"
            min="0"
            max="10"
            placeholder="VD: 4"
            value={formData.credits}
            onChange={(e) => handleChange('credits', parseInt(e.target.value) || 0)}
            error={errors.credits}
          />
          {errors.credits && <span className={styles.error}>{errors.credits}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Khối</label>
          <Select
            placeholder="Chọn khối"
            options={gradeOptions}
            value={formData.grade}
            onChange={(val) => handleChange('grade', val)}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Loại môn học</label>
          <Select
            placeholder="Chọn loại"
            options={typeOptions}
            value={formData.type}
            onChange={(val) => handleChange('type', val)}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Trạng thái</label>
          <Select
            placeholder="Chọn trạng thái"
            options={statusOptions}
            value={formData.status}
            onChange={(val) => handleChange('status', val)}
          />
        </div>

        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
          <label className={styles.label}>Mô tả</label>
          <Textarea
            placeholder="Nhập mô tả về môn học..."
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={4}
          />
        </div>
      </div>

      <div className={styles.formActions}>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Hủy
        </Button>
        
        {mode === 'create' && (
          <Button
            type="button"
            variant="secondary"
            icon={PlusIcon}
            onClick={handleSaveAndAdd}
            disabled={isLoading}
          >
            Lưu & Thêm mới
          </Button>
        )}
        
        <Button
          type="submit"
          variant="primary"
          icon={SaveIcon}
          loading={isLoading}
        >
          Lưu
        </Button>
      </div>
    </form>
  );
};

export default SubjectForm;
