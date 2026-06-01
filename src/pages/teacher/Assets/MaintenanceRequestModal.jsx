import { useState, useEffect } from 'react';
import { Modal, Button, Badge } from '../../../components/ui';
import styles from './MaintenanceRequestModal.module.css';

const WrenchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const AlertTriangleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const CameraIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const MAINTENANCE_TYPES = [
  { value: 'repair', label: 'Sửa chữa', description: 'Tài sản bị hỏng cần sửa chữa' },
  { value: 'warranty', label: 'Bảo hành', description: 'Yêu cầu bảo hành theo chính sách' },
  { value: 'upgrade', label: 'Nâng cấp', description: 'Nâng cấp phần mềm hoặc phần cứng' },
  { value: 'inspection', label: 'Kiểm tra định kỳ', description: 'Kiểm tra tình trạng tài sản' },
];

const PRIORITIES = [
  { value: 'low', label: 'Thấp', color: '#059669', bg: '#D1FAE5' },
  { value: 'medium', label: 'Trung bình', color: '#D97706', bg: '#FEF3C7' },
  { value: 'high', label: 'Cao', color: '#DC2626', bg: '#FEE2E2' },
  { value: 'urgent', label: 'Khẩn cấp', color: '#7C3AED', bg: '#F3E8FF' },
];

const MaintenanceRequestModal = ({ isOpen, onClose, preselectedAsset, isIncident }) => {
  const [formData, setFormData] = useState({
    assetId: '',
    type: '',
    priority: 'medium',
    description: '',
    photos: [],
    isIncident: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        assetId: preselectedAsset?.id || '',
        type: '',
        priority: 'medium',
        description: '',
        photos: [],
        isIncident: isIncident || false,
      });
      setErrors({});
      setSuccess(false);
    }
  }, [isOpen, preselectedAsset, isIncident]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newPhotos = files.map((file) => ({
        id: Date.now() + Math.random(),
        name: file.name,
        url: URL.createObjectURL(file),
        size: file.size,
      }));
      setFormData((prev) => ({ ...prev, photos: [...prev.photos, ...newPhotos] }));
    }
  };

  const handleRemovePhoto = (photoId) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== photoId),
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.assetId) {
      newErrors.assetId = 'Vui lòng chọn tài sản';
    }
    if (!formData.type) {
      newErrors.type = 'Vui lòng chọn loại yêu cầu';
    }
    if (!formData.description || formData.description.trim().length < 10) {
      newErrors.description = 'Mô tả phải có ít nhất 10 ký tự';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 1000);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  if (success) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} size="md">
        <div className={styles.successContent}>
          <div className={styles.successIcon}>
            <CheckCircleIcon />
          </div>
          <h3 className={styles.successTitle}>Gửi yêu cầu thành công</h3>
          <p className={styles.successText}>
            Yêu cầu của bạn đã được gửi đến bộ phận kỹ thuật. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={formData.isIncident ? 'Báo cáo sự cố' : 'Yêu cầu bảo trì'}
      headerIcon={formData.isIncident ? <AlertTriangleIcon /> : <WrenchIcon />}
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        {/* Asset Selection */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Tài sản <span className={styles.required}>*</span>
          </label>
          {preselectedAsset ? (
            <div className={styles.selectedAsset}>
              <div className={styles.assetInfo}>
                <span className={styles.assetName}>{preselectedAsset.assetName}</span>
                <span className={styles.assetCode}>
                  Mã: {preselectedAsset.assetCode || preselectedAsset.id}
                </span>
              </div>
              <Badge variant="primary" size="sm">Đã chọn</Badge>
            </div>
          ) : (
            <select
              className={`${styles.select} ${errors.assetId ? styles.selectError : ''}`}
              value={formData.assetId}
              onChange={(e) => handleChange('assetId', e.target.value)}
            >
              <option value="">-- Chọn tài sản --</option>
              <option value="as027">Laptop MacBook Pro 14"</option>
              <option value="as028">Laptop Dell XPS 15</option>
              <option value="as029">iPad Pro 12.9"</option>
              <option value="as030">iPad Pro 12.9"</option>
            </select>
          )}
          {errors.assetId && <span className={styles.errorText}>{errors.assetId}</span>}
        </div>

        {/* Maintenance Type */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Loại yêu cầu <span className={styles.required}>*</span>
          </label>
          <div className={styles.typeGrid}>
            {MAINTENANCE_TYPES.map((type) => (
              <label
                key={type.value}
                className={`${styles.typeOption} ${formData.type === type.value ? styles.typeOptionSelected : ''}`}
              >
                <input
                  type="radio"
                  name="type"
                  value={type.value}
                  checked={formData.type === type.value}
                  onChange={(e) => handleChange('type', e.target.value)}
                  className={styles.radioInput}
                />
                <div className={styles.typeContent}>
                  <span className={styles.typeLabel}>{type.label}</span>
                  <span className={styles.typeDesc}>{type.description}</span>
                </div>
              </label>
            ))}
          </div>
          {errors.type && <span className={styles.errorText}>{errors.type}</span>}
        </div>

        {/* Priority */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Mức độ ưu tiên</label>
          <div className={styles.priorityGrid}>
            {PRIORITIES.map((p) => (
              <label
                key={p.value}
                className={`${styles.priorityOption} ${formData.priority === p.value ? styles.prioritySelected : ''}`}
                style={{
                  '--priority-color': p.color,
                  '--priority-bg': p.bg,
                }}
              >
                <input
                  type="radio"
                  name="priority"
                  value={p.value}
                  checked={formData.priority === p.value}
                  onChange={(e) => handleChange('priority', e.target.value)}
                  className={styles.radioInput}
                />
                <span className={styles.priorityDot} style={{ backgroundColor: p.color }} />
                <span className={styles.priorityLabel}>{p.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Mô tả chi tiết <span className={styles.required}>*</span>
          </label>
          <textarea
            className={`${styles.textarea} ${errors.description ? styles.textareaError : ''}`}
            rows={4}
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder={
              formData.isIncident
                ? 'Mô tả chi tiết sự cố xảy ra, thời gian, nguyên nhân (nếu biết)...'
                : 'Mô tả chi tiết vấn đề cần bảo trì, tình trạng hiện tại của tài sản...'
            }
          />
          <div className={styles.charCount}>
            <span className={formData.description.length < 10 ? styles.charCountError : ''}>
              {formData.description.length}
            </span>
            /500 (tối thiểu 10 ký tự)
          </div>
          {errors.description && <span className={styles.errorText}>{errors.description}</span>}
        </div>

        {/* Photos */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Hình ảnh đính kèm</label>
          <div className={styles.photoUpload}>
            <label className={styles.uploadButton}>
              <CameraIcon />
              <span>Thêm hình ảnh</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className={styles.fileInput}
              />
            </label>
            <span className={styles.uploadHint}>Hỗ trợ JPG, PNG, GIF (tối đa 5MB mỗi ảnh)</span>
          </div>

          {formData.photos.length > 0 && (
            <div className={styles.photoGrid}>
              {formData.photos.map((photo) => (
                <div key={photo.id} className={styles.photoItem}>
                  <div className={styles.photoPreview}>
                    <img src={photo.url} alt={photo.name} />
                  </div>
                  <div className={styles.photoInfo}>
                    <span className={styles.photoName}>{photo.name}</span>
                    <span className={styles.photoSize}>{formatFileSize(photo.size)}</span>
                  </div>
                  <button
                    type="button"
                    className={styles.removePhotoBtn}
                    onClick={() => handleRemovePhoto(photo.id)}
                  >
                    <XIcon />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className={styles.formActions}>
          <Button variant="secondary" type="button" onClick={onClose} disabled={submitting}>
            Hủy
          </Button>
          <Button
            variant={formData.isIncident ? 'danger' : 'primary'}
            type="submit"
            loading={submitting}
          >
            {formData.isIncident ? 'Gửi báo cáo' : 'Gửi yêu cầu'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default MaintenanceRequestModal;
