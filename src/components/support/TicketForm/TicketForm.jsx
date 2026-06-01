import { useState, useEffect } from 'react';
import styles from './TicketForm.module.css';

const PaperclipIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const TicketForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'technical',
    priority: 'medium',
    attachments: [],
    ...initialData,
  });

  const [errors, setErrors] = useState({});
  const [newAttachment, setNewAttachment] = useState(null);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        type: initialData.type || 'technical',
        priority: initialData.priority || 'medium',
        attachments: initialData.attachments || [],
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewAttachment(file);
    }
  };

  const handleAddAttachment = () => {
    if (newAttachment) {
      setFormData(prev => ({
        ...prev,
        attachments: [...prev.attachments, { name: newAttachment.name, file: newAttachment }],
      }));
      setNewAttachment(null);
    }
  };

  const handleRemoveAttachment = (index) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Tiêu đề không được để trống';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Mô tả không được để trống';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit?.(formData);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label className={styles.label}>Tiêu đề <span className={styles.required}>*</span></label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
          placeholder="Nhập tiêu đề phiếu hỗ trợ"
        />
        {errors.title && <span className={styles.error}>{errors.title}</span>}
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Loại yêu cầu <span className={styles.required}>*</span></label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={styles.select}
          >
            <option value="technical">Kỹ thuật</option>
            <option value="academic">Học thuật</option>
            <option value="facility">Cơ sở vật chất</option>
            <option value="financial">Tài chính</option>
            <option value="other">Khác</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Mức độ ưu tiên <span className={styles.required}>*</span></label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className={styles.select}
          >
            <option value="low">Thấp</option>
            <option value="medium">Trung bình</option>
            <option value="high">Cao</option>
            <option value="urgent">Khẩn cấp</option>
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Mô tả chi tiết <span className={styles.required}>*</span></label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
          placeholder="Mô tả chi tiết vấn đề của bạn"
          rows={6}
        />
        {errors.description && <span className={styles.error}>{errors.description}</span>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Tệp đính kèm</label>
        <div className={styles.attachmentSection}>
          <div className={styles.fileInputWrapper}>
            <input
              type="file"
              id="attachment"
              onChange={handleFileChange}
              className={styles.fileInput}
            />
            <label htmlFor="attachment" className={styles.fileLabel}>
              <PaperclipIcon />
              <span>Chọn tệp</span>
            </label>
            {newAttachment && (
              <span className={styles.fileName}>{newAttachment.name}</span>
            )}
            {newAttachment && (
              <button
                type="button"
                onClick={handleAddAttachment}
                className={styles.addFileBtn}
              >
                Thêm
              </button>
            )}
          </div>

          {formData.attachments.length > 0 && (
            <div className={styles.attachmentList}>
              {formData.attachments.map((attachment, index) => (
                <div key={index} className={styles.attachmentItem}>
                  <span className={styles.attachmentName}>
                    <PaperclipIcon />
                    {attachment.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveAttachment(index)}
                    className={styles.removeBtn}
                  >
                    <XIcon />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.formActions}>
        <button
          type="button"
          onClick={onCancel}
          className={styles.cancelBtn}
          disabled={isLoading}
        >
          Hủy
        </button>
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isLoading}
        >
          {isLoading ? 'Đang xử lý...' : mode === 'create' ? 'Gửi phiếu hỗ trợ' : 'Cập nhật'}
        </button>
      </div>
    </form>
  );
};

export default TicketForm;
