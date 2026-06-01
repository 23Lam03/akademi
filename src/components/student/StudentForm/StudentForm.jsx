import { useState, useEffect } from 'react';
import Input from '../../ui/Input';
import Select from '../../ui/Select';
import Button from '../../ui/Button';
import { mockClasses } from '../../../data/mock/mockClasses';
import styles from './StudentForm.module.css';

const StudentForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
}) => {
  const [formData, setFormData] = useState({
    studentCode: '',
    fullName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    classId: '',
    admissionDate: '',
    parentName: '',
    parentPhone: '',
    parentRelation: '',
    avatar: null,
  });

  const [errors, setErrors] = useState({});
  const [avatarPreview, setAvatarPreview] = useState(null);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        studentCode: initialData.studentCode || '',
        fullName: initialData.fullName || '',
        dateOfBirth: initialData.dateOfBirth || '',
        gender: initialData.gender || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        address: initialData.address || '',
        classId: initialData.classId || '',
        admissionDate: initialData.enrollmentDate || '',
        parentName: initialData.parentName || '',
        parentPhone: initialData.parentPhone || '',
        parentRelation: initialData.parentRelation || '',
        avatar: initialData.avatar || null,
      });
      if (initialData.avatar) {
        setAvatarPreview(initialData.avatar);
      }
    }
  }, [initialData]);

  const validateField = (name, value) => {
    switch (name) {
      case 'studentCode':
        if (!value.trim()) return 'Ma hoc sinh la bat buoc';
        if (value.length < 3) return 'Ma hoc sinh phai co it nhat 3 ky tu';
        return '';
      case 'fullName':
        if (!value.trim()) return 'Ho ten la bat buoc';
        if (value.trim().length < 2) return 'Ho ten phai co it nhat 2 ky tu';
        return '';
      case 'email':
        if (!value.trim()) return 'Email la bat buoc';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Email khong hop le';
        return '';
      case 'phone':
        if (!value.trim()) return 'So dien thoai la bat buoc';
        const phoneRegex = /^[0-9]{10,}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) return 'So dien thoai phai co it nhat 10 chu so';
        return '';
      case 'classId':
        if (!value) return 'Vui long chon lop hoc';
        return '';
      case 'dateOfBirth':
        if (!value) return 'Ngay sinh la bat buoc';
        const birthDate = new Date(value);
        const today = new Date();
        if (birthDate >= today) return 'Ngay sinh khong hop le';
        return '';
      case 'admissionDate':
        if (!value) return 'Ngay nhap hoc la bat buoc';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, avatar: 'Kich thuoc anh qua lon (toi da 5MB)' }));
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
        setFormData((prev) => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
      setErrors((prev) => ({ ...prev, avatar: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      'studentCode',
      'fullName',
      'dateOfBirth',
      'gender',
      'email',
      'phone',
      'classId',
      'admissionDate',
    ];

    requiredFields.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    if (!formData.parentName.trim()) {
      newErrors.parentName = 'Ten phu huynh la bat buoc';
    }
    if (!formData.parentPhone.trim()) {
      newErrors.parentPhone = 'SDT phu huynh la bat buoc';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm() && onSubmit) {
      onSubmit(formData);
    }
  };

  const handleSaveAndAddNew = () => {
    if (validateForm() && onSubmit) {
      onSubmit(formData, true);
    }
  };

  const classOptions = mockClasses.map((c) => ({
    value: c.id,
    label: `${c.className} - Khoi ${c.grade}`,
  }));

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Thong tin ca nhan
          </h3>
          <div className={styles.fieldGrid}>
            <Input
              label="Ma hoc sinh"
              name="studentCode"
              value={formData.studentCode}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.studentCode}
              required
              disabled={mode === 'edit'}
              placeholder="VD: SV001"
            />
            <Input
              label="Ho va ten"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.fullName}
              required
              placeholder="VD: Nguyen Van A"
            />
            <Input
              label="Ngay sinh"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.dateOfBirth}
              required
            />
            <Select
              label="Gioi tinh"
              options={[
                { value: 'Nam', label: 'Nam' },
                { value: 'Nu', label: 'Nu' },
              ]}
              value={formData.gender}
              onChange={(val) => handleSelectChange('gender', val)}
              error={errors.gender}
              required
              placeholder="Chon gioi tinh"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              required
              placeholder="VD: email@domain.com"
            />
            <Input
              label="So dien thoai"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.phone}
              required
              placeholder="VD: 0901234567"
            />
          </div>
          <div className={styles.fullWidth}>
            <Input
              label="Dia chi"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="VD: 123 Duong ABC, Quan 1, TP.HCM"
            />
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            Thong tin hoc vu
          </h3>
          <div className={styles.fieldGrid}>
            <Select
              label="Lop hoc"
              options={classOptions}
              value={formData.classId}
              onChange={(val) => handleSelectChange('classId', val)}
              error={errors.classId}
              required
              placeholder="Chon lop hoc"
            />
            <Input
              label="Ngay nhap hoc"
              name="admissionDate"
              type="date"
              value={formData.admissionDate}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.admissionDate}
              required
            />
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Thong tin phu huynh
          </h3>
          <div className={styles.fieldGrid}>
            <Input
              label="Ten phu huynh"
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.parentName}
              required
              placeholder="VD: Nguyen Van B"
            />
            <Input
              label="SDT phu huynh"
              name="parentPhone"
              value={formData.parentPhone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.parentPhone}
              required
              placeholder="VD: 0931234567"
            />
            <Select
              label="Quan he"
              options={[
                { value: 'Bo', label: 'Bo' },
                { value: 'Me', label: 'Me' },
                { value: 'Anh', label: 'Anh' },
                { value: 'Chi', label: 'Chi' },
                { value: 'O', label: 'Bo me' },
                { value: 'Bac', label: 'Bac' },
                { value: 'Co', label: 'Co' },
                { value: 'Chu', label: 'Chu' },
                { value: 'Co', label: 'Co' },
                { value: 'Khac', label: 'Khac' },
              ]}
              value={formData.parentRelation}
              onChange={(val) => handleSelectChange('parentRelation', val)}
              placeholder="Chon quan he"
            />
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            Avatar
          </h3>
          <div className={styles.avatarSection}>
            <div className={styles.avatarPreview}>
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar preview" className={styles.avatarImage} />
              ) : (
                <div className={styles.avatarPlaceholder}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
              )}
            </div>
            <div className={styles.avatarActions}>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className={styles.fileInput}
                id="avatar-upload"
              />
              <label htmlFor="avatar-upload" className={styles.uploadBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Tai anh len
              </label>
              {avatarPreview && (
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => {
                    setAvatarPreview(null);
                    setFormData((prev) => ({ ...prev, avatar: null }));
                  }}
                >
                  Xoa anh
                </button>
              )}
              {errors.avatar && <span className={styles.avatarError}>{errors.avatar}</span>}
              <span className={styles.avatarHint}>Chon anh co dung luong nho hon 5MB</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.formActions}>
        <Button variant="outline" onClick={onCancel} type="button">
          Huy
        </Button>
        {mode === 'create' && (
          <Button
            variant="secondary"
            onClick={handleSaveAndAddNew}
            type="button"
            disabled={isLoading}
          >
            Luu va them moi
          </Button>
        )}
        <Button variant="primary" type="submit" loading={isLoading}>
          Luu
        </Button>
      </div>
    </form>
  );
};

export default StudentForm;
