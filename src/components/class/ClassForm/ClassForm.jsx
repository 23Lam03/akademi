import { useState, useEffect } from 'react';
import Input from '../../ui/Input';
import Select from '../../ui/Select';
import Button from '../../ui/Button';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import styles from './ClassForm.module.css';

const ClassForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
  existingClassCodes = [],
}) => {
  const [formData, setFormData] = useState({
    classCode: '',
    className: '',
    grade: '',
    academicYear: '',
    room: '',
    homeroomTeacherId: '',
    maxStudents: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        classCode: initialData.classCode || '',
        className: initialData.className || '',
        grade: initialData.grade?.toString() || '',
        academicYear: initialData.academicYear || '',
        room: initialData.room || '',
        homeroomTeacherId: initialData.homeroomTeacherId || '',
        maxStudents: initialData.maxStudents?.toString() || '45',
      });
    }
  }, [initialData]);

  const gradeOptions = [
    { value: '', label: 'Chon khoi' },
    { value: '10', label: 'Khoi 10' },
    { value: '11', label: 'Khoi 11' },
    { value: '12', label: 'Khoi 12' },
  ];

  const academicYearOptions = [
    { value: '', label: 'Chon nam hoc' },
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
    { value: '2023-2024', label: '2023-2024' },
  ];

  const teacherOptions = [
    { value: '', label: 'Chon giao vien' },
    ...mockTeachers.map(t => ({
      value: t.id,
      label: `${t.fullName} - ${t.subjectName}`,
    })),
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.classCode.trim()) {
      newErrors.classCode = 'Ma lop la bat buoc';
    } else if (existingClassCodes.includes(formData.classCode.trim()) && mode === 'create') {
      newErrors.classCode = 'Ma lop da ton tai';
    }

    if (!formData.className.trim()) {
      newErrors.className = 'Ten lop la bat buoc';
    }

    if (!formData.grade) {
      newErrors.grade = 'Khoi la bat buoc';
    }

    if (!formData.academicYear) {
      newErrors.academicYear = 'Nam hoc la bat buoc';
    }

    if (!formData.room.trim()) {
      newErrors.room = 'Phong hoc la bat buoc';
    }

    if (formData.maxStudents && (isNaN(formData.maxStudents) || parseInt(formData.maxStudents) < 1)) {
      newErrors.maxStudents = 'Si so toi da phai lon hon 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submitData = {
      ...formData,
      grade: parseInt(formData.grade),
      maxStudents: parseInt(formData.maxStudents) || 45,
    };

    onSubmit?.(submitData);
  };

  const handleSubmitAndAddNew = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submitData = {
      ...formData,
      grade: parseInt(formData.grade),
      maxStudents: parseInt(formData.maxStudents) || 45,
    };

    onSubmit?.(submitData, true);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        <Input
          label="Ma lop"
          value={formData.classCode}
          onChange={(e) => handleChange('classCode', e.target.value)}
          placeholder="VD: 10A1"
          error={errors.classCode}
          required
          disabled={mode === 'edit'}
          maxLength={20}
        />
        <Input
          label="Ten lop"
          value={formData.className}
          onChange={(e) => handleChange('className', e.target.value)}
          placeholder="VD: Lop 10A1"
          error={errors.className}
          required
          maxLength={50}
        />
        <Select
          label="Khoi"
          options={gradeOptions}
          value={formData.grade}
          onChange={(val) => handleChange('grade', val)}
          error={errors.grade}
          required
          placeholder="Chon khoi"
        />
        <Select
          label="Nam hoc"
          options={academicYearOptions}
          value={formData.academicYear}
          onChange={(val) => handleChange('academicYear', val)}
          error={errors.academicYear}
          required
          placeholder="Chon nam hoc"
        />
        <Input
          label="Phong hoc"
          value={formData.room}
          onChange={(e) => handleChange('room', e.target.value)}
          placeholder="VD: 101"
          error={errors.room}
          required
          maxLength={20}
        />
        <Input
          label="Si so toi da"
          type="number"
          value={formData.maxStudents}
          onChange={(e) => handleChange('maxStudents', e.target.value)}
          placeholder="VD: 45"
          error={errors.maxStudents}
          min="1"
          max="100"
        />
      </div>

      <div className={styles.fullWidth}>
        <Select
          label="Giao vien chu nhiem"
          options={teacherOptions}
          value={formData.homeroomTeacherId}
          onChange={(val) => handleChange('homeroomTeacherId', val)}
          placeholder="Chon giao vien chu nhiem"
        />
      </div>

      <div className={styles.formActions}>
        <Button variant="outline" onClick={onCancel} disabled={isLoading}>
          Huy
        </Button>
        {mode === 'create' && (
          <Button
            type="button"
            variant="secondary"
            onClick={handleSubmitAndAddNew}
            disabled={isLoading}
            loading={isLoading}
          >
            Luu va Them moi
          </Button>
        )}
        <Button type="submit" disabled={isLoading} loading={isLoading}>
          Luu
        </Button>
      </div>
    </form>
  );
};

export default ClassForm;
