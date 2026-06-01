import { useState } from 'react';
import styles from './AssetForm.module.css';

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const AssetForm = ({ initialData, onSubmit, onCancel, isLoading, mode = 'create' }) => {
  const [formData, setFormData] = useState(initialData || {
    assetCode: '',
    name: '',
    description: '',
    category: 'electronics',
    supplier: '',
    purchaseDate: '',
    purchasePrice: '',
    location: '',
    condition: 'good',
    status: 'available',
    warrantyExpiry: '',
    assignedTo: '',
    assignedType: '',
  });

  const [errors, setErrors] = useState({});

  const categories = [
    { value: 'electronics', label: 'Điện tử' },
    { value: 'furniture', label: 'Nội thất' },
    { value: 'equipment', label: 'Thiết bị' },
    { value: 'vehicle', label: 'Phương tiện' },
    { value: 'sports', label: 'Thể thao' },
    { value: 'other', label: 'Khác' },
  ];

  const conditions = [
    { value: 'good', label: 'Tốt' },
    { value: 'fair', label: 'Trung bình' },
    { value: 'poor', label: 'Kém' },
  ];

  const statuses = [
    { value: 'available', label: 'Khả dụng' },
    { value: 'in_use', label: 'Đang sử dụng' },
    { value: 'maintenance', label: 'Bảo trì' },
    { value: 'broken', label: 'Hỏng' },
    { value: 'disposed', label: 'Đã thanh lý' },
  ];

  const assignedTypes = [
    { value: 'teacher', label: 'Giáo viên' },
    { value: 'class', label: 'Lớp học' },
    { value: 'room', label: 'Phòng' },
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
    if (!formData.assetCode.trim()) newErrors.assetCode = 'Mã tài sản là bắt buộc';
    if (!formData.name.trim()) newErrors.name = 'Tên tài sản là bắt buộc';
    if (!formData.purchaseDate) newErrors.purchaseDate = 'Ngày mua là bắt buộc';
    if (!formData.purchasePrice || formData.purchasePrice <= 0) newErrors.purchasePrice = 'Giá mua phải lớn hơn 0';
    if (!formData.location.trim()) newErrors.location = 'Vị trí là bắt buộc';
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
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {mode === 'create' ? 'Thêm tài sản mới' : 'Chỉnh sửa tài sản'}
          </h2>
          <button className={styles.closeBtn} onClick={onCancel}>
            <XIcon />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Mã tài sản <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="assetCode"
                value={formData.assetCode}
                onChange={handleChange}
                className={`${styles.input} ${errors.assetCode ? styles.inputError : ''}`}
                placeholder="Nhập mã tài sản"
                disabled={mode === 'edit'}
              />
              {errors.assetCode && <span className={styles.error}>{errors.assetCode}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Tên tài sản <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                placeholder="Nhập tên tài sản"
              />
              {errors.name && <span className={styles.error}>{errors.name}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Loại tài sản <span className={styles.required}>*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={styles.select}
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Nhà cung cấp
              </label>
              <input
                type="text"
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
                className={styles.input}
                placeholder="Nhập nhà cung cấp"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Ngày mua <span className={styles.required}>*</span>
              </label>
              <input
                type="date"
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleChange}
                className={`${styles.input} ${errors.purchaseDate ? styles.inputError : ''}`}
              />
              {errors.purchaseDate && <span className={styles.error}>{errors.purchaseDate}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Giá mua (VND) <span className={styles.required}>*</span>
              </label>
              <input
                type="number"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                className={`${styles.input} ${errors.purchasePrice ? styles.inputError : ''}`}
                placeholder="0"
                min="0"
              />
              {errors.purchasePrice && <span className={styles.error}>{errors.purchasePrice}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Vị trí <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`${styles.input} ${errors.location ? styles.inputError : ''}`}
                placeholder="Nhập vị trí"
              />
              {errors.location && <span className={styles.error}>{errors.location}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Ngày hết bảo hành
              </label>
              <input
                type="date"
                name="warrantyExpiry"
                value={formData.warrantyExpiry}
                onChange={handleChange}
                className={styles.input}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Tình trạng <span className={styles.required}>*</span>
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                className={styles.select}
              >
                {conditions.map(cond => (
                  <option key={cond.value} value={cond.value}>{cond.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Trạng thái <span className={styles.required}>*</span>
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={styles.select}
              >
                {statuses.map(stat => (
                  <option key={stat.value} value={stat.value}>{stat.label}</option>
                ))}
              </select>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>
                Mô tả
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Nhập mô tả tài sản"
                rows="3"
              />
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>
                Gán cho
              </label>
              <div className={styles.rowGroup}>
                <select
                  name="assignedType"
                  value={formData.assignedType}
                  onChange={handleChange}
                  className={styles.select}
                >
                  <option value="">Chọn loại</option>
                  {assignedTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
                <input
                  type="text"
                  name="assignedTo"
                  value={formData.assignedTo}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Tên người/lớp/phòng"
                />
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onCancel}>
              Hủy bỏ
            </button>
            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
              {isLoading ? 'Đang xử lý...' : mode === 'create' ? 'Thêm mới' : 'Lưu thay đổi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssetForm;
