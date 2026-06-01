import { useState, useEffect } from 'react';
import styles from './NotificationForm.module.css';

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

const classes = [
  { id: 'lop10a1', name: '10A1' },
  { id: 'lop10a2', name: '10A2' },
  { id: 'lop10a3', name: '10A3' },
  { id: 'lop10a4', name: '10A4' },
  { id: 'lop10a5', name: '10A5' },
  { id: 'lop10a6', name: '10A6' },
  { id: 'lop11a1', name: '11A1' },
  { id: 'lop11a2', name: '11A2' },
  { id: 'lop11a3', name: '11A3' },
  { id: 'lop11a4', name: '11A4' },
  { id: 'lop11a5', name: '11A5' },
  { id: 'lop11a6', name: '11A6' },
  { id: 'lop12a1', name: '12A1' },
  { id: 'lop12a2', name: '12A2' },
  { id: 'lop12a3', name: '12A3' },
  { id: 'lop12a4', name: '12A4' },
  { id: 'lop12a5', name: '12A5' },
  { id: 'lop12a6', name: '12A6' },
];

const NotificationForm = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
}) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'general',
    priority: 'medium',
    recipientType: 'all',
    recipientIds: [],
    attachments: [],
    ...initialData,
  });

  const [errors, setErrors] = useState({});
  const [newAttachment, setNewAttachment] = useState(null);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        title: initialData.title || '',
        content: initialData.content || '',
        type: initialData.type || 'general',
        priority: initialData.priority || 'medium',
        recipientType: initialData.recipientType || 'all',
        recipientIds: initialData.recipientIds || [],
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

  const handleRecipientTypeChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      recipientType: value,
      recipientIds: value === 'class' ? prev.recipientIds : [],
    }));
  };

  const handleClassToggle = (classId) => {
    setFormData(prev => ({
      ...prev,
      recipientIds: prev.recipientIds.includes(classId)
        ? prev.recipientIds.filter(id => id !== classId)
        : [...prev.recipientIds, classId],
    }));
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
    if (!formData.content.trim()) {
      newErrors.content = 'Nội dung không được để trống';
    }
    if (formData.recipientType === 'class' && formData.recipientIds.length === 0) {
      newErrors.recipientIds = 'Vui lòng chọn ít nhất một lớp';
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
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Tiêu đề <span className={styles.required}>*</span></label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
            placeholder="Nhập tiêu đề thông báo"
          />
          {errors.title && <span className={styles.error}>{errors.title}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Loại thông báo <span className={styles.required}>*</span></label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={styles.select}
          >
            <option value="general">Chung</option>
            <option value="urgent">Khẩn</option>
            <option value="academic">Học thuật</option>
            <option value="financial">Tài chính</option>
            <option value="event">Sự kiện</option>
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
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Người nhận <span className={styles.required}>*</span></label>
          <select
            name="recipientType"
            value={formData.recipientType}
            onChange={handleRecipientTypeChange}
            className={styles.select}
          >
            <option value="all">Toàn trường</option>
            <option value="teachers">Giáo viên</option>
            <option value="students">Học sinh</option>
            <option value="class">Theo lớp</option>
          </select>
        </div>
      </div>

      {formData.recipientType === 'class' && (
        <div className={styles.formGroup}>
          <label className={styles.label}>Chọn lớp <span className={styles.required}>*</span></label>
          <div className={styles.classGrid}>
            {classes.map((cls) => (
              <label key={cls.id} className={styles.classCheckbox}>
                <input
                  type="checkbox"
                  checked={formData.recipientIds.includes(cls.id)}
                  onChange={() => handleClassToggle(cls.id)}
                />
                <span>{cls.name}</span>
              </label>
            ))}
          </div>
          {errors.recipientIds && <span className={styles.error}>{errors.recipientIds}</span>}
        </div>
      )}

      <div className={styles.formGroup}>
        <label className={styles.label}>Nội dung <span className={styles.required}>*</span></label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          className={`${styles.textarea} ${errors.content ? styles.inputError : ''}`}
          placeholder="Nhập nội dung thông báo"
          rows={6}
        />
        {errors.content && <span className={styles.error}>{errors.content}</span>}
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
          {isLoading ? 'Đang xử lý...' : mode === 'create' ? 'Gửi thông báo' : 'Cập nhật'}
        </button>
      </div>
    </form>
  );
};

export default NotificationForm;
