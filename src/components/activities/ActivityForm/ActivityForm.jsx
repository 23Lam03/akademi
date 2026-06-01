import { useState, useEffect } from 'react';
import styles from './ActivityForm.module.css';

const activityTypes = [
  { value: 'sports', label: 'Thể thao' },
  { value: 'art', label: 'Nghệ thuật' },
  { value: 'academic', label: 'Học thuật' },
  { value: 'volunteer', label: 'Tình nguyện' },
  { value: 'soft_skills', label: 'Kỹ năng mềm' },
];

function ActivityForm({ initialData, onSubmit, onCancel, isLoading, mode = 'create' }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'academic',
    startDate: '',
    endDate: '',
    location: '',
    participants: '',
    maxParticipants: 50,
    registeredParticipants: 0,
    status: 'upcoming',
    imageUrl: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...formData,
        ...initialData,
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Vui lòng nhập tên hoạt động';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Vui lòng nhập mô tả';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Vui lòng chọn ngày bắt đầu';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'Vui lòng chọn ngày kết thúc';
    }

    if (formData.startDate && formData.endDate && new Date(formData.endDate) < new Date(formData.startDate)) {
      newErrors.endDate = 'Ngày kết thúc phải sau ngày bắt đầu';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Vui lòng nhập địa điểm';
    }

    if (!formData.maxParticipants || formData.maxParticipants < 1) {
      newErrors.maxParticipants = 'Số người tham gia tối đa phải lớn hơn 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="title" className={styles.label}>
          Tên hoạt động <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
          placeholder="Nhập tên hoạt động"
          disabled={isLoading}
        />
        {errors.title && <span className={styles.error}>{errors.title}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="description" className={styles.label}>
          Mô tả <span className={styles.required}>*</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
          placeholder="Nhập mô tả hoạt động"
          rows={4}
          disabled={isLoading}
        />
        {errors.description && <span className={styles.error}>{errors.description}</span>}
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="type" className={styles.label}>
            Loại hoạt động <span className={styles.required}>*</span>
          </label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={styles.select}
            disabled={isLoading}
          >
            {activityTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="status" className={styles.label}>
            Trạng thái
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={styles.select}
            disabled={isLoading}
          >
            <option value="upcoming">Sắp diễn ra</option>
            <option value="ongoing">Đang diễn ra</option>
            <option value="completed">Đã kết thúc</option>
            <option value="cancelled">Đã hủy</option>
          </select>
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="startDate" className={styles.label}>
            Ngày bắt đầu <span className={styles.required}>*</span>
          </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className={`${styles.input} ${errors.startDate ? styles.inputError : ''}`}
            disabled={isLoading}
          />
          {errors.startDate && <span className={styles.error}>{errors.startDate}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="endDate" className={styles.label}>
            Ngày kết thúc <span className={styles.required}>*</span>
          </label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            className={`${styles.input} ${errors.endDate ? styles.inputError : ''}`}
            disabled={isLoading}
          />
          {errors.endDate && <span className={styles.error}>{errors.endDate}</span>}
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="location" className={styles.label}>
          Địa điểm <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          className={`${styles.input} ${errors.location ? styles.inputError : ''}`}
          placeholder="Nhập địa điểm tổ chức"
          disabled={isLoading}
        />
        {errors.location && <span className={styles.error}>{errors.location}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="participants" className={styles.label}>
          Đối tượng tham gia
        </label>
        <input
          type="text"
          id="participants"
          name="participants"
          value={formData.participants}
          onChange={handleChange}
          className={styles.input}
          placeholder="VD: Khối 10, 11, 12"
          disabled={isLoading}
        />
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="maxParticipants" className={styles.label}>
            Số người tham gia tối đa <span className={styles.required}>*</span>
          </label>
          <input
            type="number"
            id="maxParticipants"
            name="maxParticipants"
            value={formData.maxParticipants}
            onChange={handleChange}
            className={`${styles.input} ${errors.maxParticipants ? styles.inputError : ''}`}
            min="1"
            disabled={isLoading}
          />
          {errors.maxParticipants && <span className={styles.error}>{errors.maxParticipants}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="registeredParticipants" className={styles.label}>
            Số người đã đăng ký
          </label>
          <input
            type="number"
            id="registeredParticipants"
            name="registeredParticipants"
            value={formData.registeredParticipants}
            onChange={handleChange}
            className={styles.input}
            min="0"
            max={formData.maxParticipants}
            disabled={isLoading}
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="imageUrl" className={styles.label}>
          URL hình ảnh
        </label>
        <input
          type="url"
          id="imageUrl"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          className={styles.input}
          placeholder="https://example.com/image.jpg"
          disabled={isLoading}
        />
      </div>

      <div className={styles.formActions}>
        <button type="button" onClick={onCancel} className={styles.cancelBtn} disabled={isLoading}>
          Hủy bỏ
        </button>
        <button type="submit" className={styles.submitBtn} disabled={isLoading}>
          {isLoading ? (
            <span className={styles.loading}>
              <svg className={styles.spinner} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" strokeDasharray="31.416" strokeDashoffset="10" />
              </svg>
              Đang xử lý...
            </span>
          ) : mode === 'create' ? (
            'Tạo hoạt động'
          ) : (
            'Cập nhật'
          )}
        </button>
      </div>
    </form>
  );
}

export default ActivityForm;
