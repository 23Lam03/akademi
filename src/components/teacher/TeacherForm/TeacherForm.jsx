import { useState, useEffect } from 'react';
import Input from '../../ui/Input';
import Select from '../../ui/Select';
import Button from '../../ui/Button';
import { mockClasses } from '../../../data/mock/mockClasses';
import styles from './TeacherForm.module.css';

const mockSubjects = [
  { id: 'toan', subjectName: 'Toán học' },
  { id: 'van', subjectName: 'Ngữ văn' },
  { id: 'anh', subjectName: 'Tiếng Anh' },
  { id: 'ly', subjectName: 'Vật lý' },
  { id: 'hoa', subjectName: 'Hóa học' },
  { id: 'sinh', subjectName: 'Sinh học' },
  { id: 'su', subjectName: 'Lịch sử' },
  { id: 'dia', subjectName: 'Địa lý' },
  { id: 'gdcd', subjectName: 'Giáo dục công dân' },
  { id: 'tin', subjectName: 'Tin học' },
  { id: 'td', subjectName: 'Thể dục' },
  { id: 'amnhac', subjectName: 'Âm nhạc' },
];

const TeacherForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
}) => {
  const [formData, setFormData] = useState({
    teacherCode: '',
    fullName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    subjectId: '',
    qualification: '',
    experienceYears: '',
    specialization: '',
    hireDate: '',
    baseSalary: '',
    isHomeroom: false,
    isSubject: false,
    avatar: null,
  });

  const [errors, setErrors] = useState({});
  const [avatarPreview, setAvatarPreview] = useState(null);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        teacherCode: initialData.teacherCode || '',
        fullName: initialData.fullName || '',
        dateOfBirth: initialData.dateOfBirth || '',
        gender: initialData.gender || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        address: initialData.address || '',
        subjectId: initialData.subjectId || '',
        qualification: initialData.qualification || '',
        experienceYears: initialData.experienceYears?.toString() || '',
        specialization: initialData.specialization || '',
        hireDate: initialData.joinDate || '',
        baseSalary: initialData.salary?.toString() || '',
        isHomeroom: initialData.isHomeroom || false,
        isSubject: initialData.isSubject || false,
        avatar: initialData.avatar || null,
      });
      if (initialData.avatar) {
        setAvatarPreview(initialData.avatar);
      }
    }
  }, [initialData]);

  const validateField = (name, value) => {
    switch (name) {
      case 'teacherCode':
        if (!value.trim()) return 'Mã giáo viên là bắt buộc';
        if (value.length < 3) return 'Mã giáo viên phải có ít nhất 3 ký tự';
        return '';
      case 'fullName':
        if (!value.trim()) return 'Họ tên là bắt buộc';
        if (value.trim().length < 2) return 'Họ tên phải có ít nhất 2 ký tự';
        return '';
      case 'email':
        if (!value.trim()) return 'Email là bắt buộc';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Email không hợp lệ';
        return '';
      case 'phone':
        if (!value.trim()) return 'Số điện thoại là bắt buộc';
        const phoneRegex = /^[0-9]{10,}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) return 'Số điện thoại phải có ít nhất 10 chữ số';
        return '';
      case 'subjectId':
        if (!value) return 'Vui lòng chọn môn học';
        return '';
      case 'baseSalary':
        if (!value) return 'Lương cơ bản là bắt buộc';
        const salary = parseFloat(value);
        if (isNaN(salary) || salary <= 0) return 'Lương phải là số dương';
        return '';
      case 'dateOfBirth':
        if (!value) return 'Ngày sinh là bắt buộc';
        const birthDate = new Date(value);
        const today = new Date();
        if (birthDate >= today) return 'Ngày sinh không hợp lệ';
        return '';
      case 'hireDate':
        if (!value) return 'Ngày vào làm là bắt buộc';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: newValue }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, newValue) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    const error = validateField(name, newValue);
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
        setErrors((prev) => ({ ...prev, avatar: 'Kích thước ảnh quá lớn (tối đa 5MB)' }));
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
      'teacherCode',
      'fullName',
      'dateOfBirth',
      'gender',
      'email',
      'phone',
      'subjectId',
      'qualification',
      'hireDate',
      'baseSalary',
    ];

    requiredFields.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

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

  const subjectOptions = mockSubjects.map((s) => ({
    value: s.id,
    label: s.subjectName,
  }));

  const genderOptions = [
    { value: 'Nam', label: 'Nam' },
    { value: 'Nữ', label: 'Nữ' },
  ];

  const degreeOptions = [
    { value: 'Cử nhân', label: 'Cử nhân' },
    { value: 'Giáo viên', label: 'Giáo viên' },
    { value: 'Giáo viên chính', label: 'Giáo viên chính' },
    { value: 'Thạc sĩ', label: 'Thạc sĩ' },
    { value: 'Tiến sĩ', label: 'Tiến sĩ' },
  ];

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Thông tin cá nhân
          </h3>
          <div className={styles.fieldGrid}>
            <Input
              label="Mã giáo viên"
              name="teacherCode"
              value={formData.teacherCode}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.teacherCode}
              required
              disabled={mode === 'edit'}
              placeholder="VD: GV001"
            />
            <Input
              label="Họ và tên"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.fullName}
              required
              placeholder="VD: Nguyễn Văn A"
            />
            <Input
              label="Ngày sinh"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.dateOfBirth}
              required
            />
            <Select
              label="Giới tính"
              options={genderOptions}
              value={formData.gender}
              onChange={(val) => handleSelectChange('gender', val)}
              error={errors.gender}
              required
              placeholder="Chọn giới tính"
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
              label="Số điện thoại"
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
              label="Địa chỉ"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="VD: 123 Đường ABC, Quận 1, TP.HCM"
            />
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            Thông tin chuyên môn
          </h3>
          <div className={styles.fieldGrid}>
            <Select
              label="Môn học"
              options={subjectOptions}
              value={formData.subjectId}
              onChange={(val) => handleSelectChange('subjectId', val)}
              error={errors.subjectId}
              required
              placeholder="Chọn môn học"
            />
            <Select
              label="Trình độ"
              options={degreeOptions}
              value={formData.qualification}
              onChange={(val) => handleSelectChange('qualification', val)}
              error={errors.qualification}
              required
              placeholder="Chọn trình độ"
            />
            <Input
              label="Kinh nghiệm (năm)"
              name="experienceYears"
              type="number"
              value={formData.experienceYears}
              onChange={handleChange}
              placeholder="VD: 5"
              min="0"
            />
            <Input
              label="Chuyên môn"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              placeholder="VD: Toán sơ cấp"
            />
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
            Thông tin công việc
          </h3>
          <div className={styles.fieldGrid}>
            <Input
              label="Ngày vào làm"
              name="hireDate"
              type="date"
              value={formData.hireDate}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.hireDate}
              required
            />
            <Input
              label="Lương cơ bản (VNĐ)"
              name="baseSalary"
              type="number"
              value={formData.baseSalary}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.baseSalary}
              required
              placeholder="VD: 15000000"
              min="0"
            />
          </div>
          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="isHomeroom"
                checked={formData.isHomeroom}
                onChange={handleChange}
                className={styles.checkbox}
              />
              <span className={styles.checkboxText}>Là giáo viên chủ nhiệm</span>
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="isSubject"
                checked={formData.isSubject}
                onChange={handleChange}
                className={styles.checkbox}
              />
              <span className={styles.checkboxText}>Là giáo viên bộ môn</span>
            </label>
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
                Tải ảnh lên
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
                  Xóa ảnh
                </button>
              )}
              {errors.avatar && <span className={styles.avatarError}>{errors.avatar}</span>}
              <span className={styles.avatarHint}>Chọn ảnh có dung lượng nhỏ hơn 5MB</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.formActions}>
        <Button variant="outline" onClick={onCancel} type="button">
          Hủy
        </Button>
        {mode === 'create' && (
          <Button
            variant="secondary"
            onClick={handleSaveAndAddNew}
            type="button"
            disabled={isLoading}
          >
            Lưu & Thêm mới
          </Button>
        )}
        <Button variant="primary" type="submit" loading={isLoading}>
          Lưu
        </Button>
      </div>
    </form>
  );
};

export default TeacherForm;
