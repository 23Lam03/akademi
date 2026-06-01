import { useState } from 'react';
import styles from './MaintenanceForm.module.css';

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const MaintenanceForm = ({ initialData, onSubmit, onCancel, isLoading, mode = 'create', assets }) => {
  const [formData, setFormData] = useState(initialData || {
    assetId: '',
    type: 'preventive',
    priority: 'medium',
    requestDate: new Date().toISOString().split('T')[0],
    scheduledDate: '',
    description: '',
    estimatedCost: '',
    technician: '',
  });

  const [errors, setErrors] = useState({});

  const types = [
    { value: 'preventive', label: 'Bảo trì định kỳ' },
    { value: 'emergency', label: 'Khẩn cấp' },
    { value: 'repair', label: 'Sửa chữa' },
    { value: 'replacement', label: 'Thay thế' },
  ];

  const priorities = [
    { value: 'low', label: 'Thấp' },
    { value: 'medium', label: 'Trung bình' },
    { value: 'high', label: 'Cao' },
    { value: 'urgent', label: 'Khẩn cấp' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.assetId) newErrors.assetId = 'Vui lòng chọn tài sản';
    if (!formData.description.trim()) newErrors.description = 'Mô tả là bắt buộc';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit?.(formData);
    }
  };

  const selectedAsset = assets?.find(a => a.id === formData.assetId);

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {mode === 'create' ? 'Tạo yêu cầu bảo trì' : 'Chỉnh sửa bảo trì'}
          </h2>
          <button className={styles.closeBtn} onClick={onCancel}>
            <XIcon />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Tài sản <span className={styles.required}>*</span>
              </label>
              <select
                name="assetId"
                value={formData.assetId}
                onChange={handleChange}
                className={`${styles.select} ${errors.assetId ? styles.inputError : ''}`}
                disabled={mode === 'edit'}
              >
                <option value="">Chọn tài sản</option>
                {assets?.map(asset => (
                  <option key={asset.id} value={asset.id}>
                    {asset.assetCode} - {asset.name}
                  </option>
                ))}
              </select>
              {errors.assetId && <span className={styles.error}>{errors.assetId}</span>}
              {selectedAsset && (
                <span className={styles.assetInfo}>
                  Vị trí: {selectedAsset.location} | Tình trạng: {selectedAsset.condition}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Loại bảo trì <span className={styles.required}>*</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className={styles.select}
              >
                {types.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Mức ưu tiên <span className={styles.required}>*</span>
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={styles.select}
              >
                {priorities.map(priority => (
                  <option key={priority.value} value={priority.value}>{priority.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Ngày yêu cầu</label>
              <input
                type="date"
                name="requestDate"
                value={formData.requestDate}
                onChange={handleChange}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Ngày lên lịch</label>
              <input
                type="date"
                name="scheduledDate"
                value={formData.scheduledDate}
                onChange={handleChange}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Chi phí ước tính (VND)</label>
              <input
                type="number"
                name="estimatedCost"
                value={formData.estimatedCost}
                onChange={handleChange}
                className={styles.input}
                placeholder="0"
                min="0"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Kỹ thuật viên</label>
              <input
                type="text"
                name="technician"
                value={formData.technician}
                onChange={handleChange}
                className={styles.input}
                placeholder="Tên kỹ thuật viên"
              />
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>
                Mô tả <span className={styles.required}>*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
                placeholder="Mô tả chi tiết công việc bảo trì"
                rows="4"
              />
              {errors.description && <span className={styles.error}>{errors.description}</span>}
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onCancel}>
              Hủy bỏ
            </button>
            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
              {isLoading ? 'Đang xử lý...' : mode === 'create' ? 'Tạo yêu cầu' : 'Lưu thay đổi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaintenanceForm;
