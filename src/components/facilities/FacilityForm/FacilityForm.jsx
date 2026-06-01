import { useState } from 'react';
import styles from './FacilityForm.module.css';

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const FacilityForm = ({ initialData, onSubmit, onCancel, isLoading, mode = 'create' }) => {
  const [formData, setFormData] = useState(initialData || {
    roomCode: '',
    name: '',
    type: 'classroom',
    capacity: '',
    floor: '',
    building: '',
    status: 'available',
    equipment: [],
    amenities: [],
    description: '',
  });

  const [errors, setErrors] = useState({});

  const types = [
    { value: 'classroom', label: 'Phòng học' },
    { value: 'computer_lab', label: 'Phòng máy tính' },
    { value: 'laboratory', label: 'Phòng thí nghiệm' },
    { value: 'library', label: 'Thư viện' },
    { value: 'auditorium', label: 'Hội trường' },
    { value: 'gym', label: 'Nhà thể chất' },
    { value: 'cafeteria', label: 'Căng tin' },
    { value: 'office', label: 'Văn phòng' },
    { value: 'other', label: 'Khác' },
  ];

  const statuses = [
    { value: 'available', label: 'Khả dụng' },
    { value: 'occupied', label: 'Đang sử dụng' },
    { value: 'maintenance', label: 'Bảo trì' },
    { value: 'closed', label: 'Đóng cửa' },
  ];

  const amenityOptions = [
    { value: 'wifi', label: 'Wifi' },
    { value: 'projector', label: 'Máy chiếu' },
    { value: 'smart_board', label: 'Bảng thông minh' },
    { value: 'air_conditioning', label: 'Điều hòa' },
    { value: 'fan', label: 'Quạt' },
    { value: 'computers', label: 'Máy tính' },
    { value: 'tv', label: 'TV' },
    { value: 'sound_system', label: 'Hệ thống âm thanh' },
    { value: 'stage', label: 'Sân khấu' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleAmenityChange = (value) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(value)
        ? prev.amenities.filter(a => a !== value)
        : [...prev.amenities, value]
    }));
  };

  const handleEquipmentChange = (index, field, value) => {
    const newEquipment = [...formData.equipment];
    newEquipment[index] = { ...newEquipment[index], [field]: value };
    setFormData(prev => ({ ...prev, equipment: newEquipment }));
  };

  const addEquipment = () => {
    setFormData(prev => ({
      ...prev,
      equipment: [...prev.equipment, { name: '', quantity: 1, condition: 'good' }]
    }));
  };

  const removeEquipment = (index) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.filter((_, i) => i !== index)
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.roomCode.trim()) newErrors.roomCode = 'Mã phòng là bắt buộc';
    if (!formData.name.trim()) newErrors.name = 'Tên phòng là bắt buộc';
    if (!formData.capacity || formData.capacity <= 0) newErrors.capacity = 'Sức chứa phải lớn hơn 0';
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
            {mode === 'create' ? 'Thêm phòng mới' : 'Chỉnh sửa phòng'}
          </h2>
          <button className={styles.closeBtn} onClick={onCancel}>
            <XIcon />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Mã phòng <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="roomCode"
                value={formData.roomCode}
                onChange={handleChange}
                className={`${styles.input} ${errors.roomCode ? styles.inputError : ''}`}
                placeholder="VD: A101"
                disabled={mode === 'edit'}
              />
              {errors.roomCode && <span className={styles.error}>{errors.roomCode}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Tên phòng <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                placeholder="VD: Phòng học 10A1"
              />
              {errors.name && <span className={styles.error}>{errors.name}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Loại phòng <span className={styles.required}>*</span>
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
                Sức chứa <span className={styles.required}>*</span>
              </label>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                className={`${styles.input} ${errors.capacity ? styles.inputError : ''}`}
                placeholder="0"
                min="1"
              />
              {errors.capacity && <span className={styles.error}>{errors.capacity}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Tầng</label>
              <input
                type="number"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                className={styles.input}
                placeholder="0"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Tòa nhà</label>
              <input
                type="text"
                name="building"
                value={formData.building}
                onChange={handleChange}
                className={styles.input}
                placeholder="VD: A"
              />
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Trạng thái</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={styles.select}
              >
                {statuses.map(status => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Tiện ích</label>
              <div className={styles.amenitiesGrid}>
                {amenityOptions.map(amenity => (
                  <label key={amenity.value} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={formData.amenities.includes(amenity.value)}
                      onChange={() => handleAmenityChange(amenity.value)}
                      className={styles.checkbox}
                    />
                    <span>{amenity.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Trang thiết bị</label>
              <div className={styles.equipmentList}>
                {formData.equipment.map((eq, index) => (
                  <div key={index} className={styles.equipmentRow}>
                    <input
                      type="text"
                      value={eq.name}
                      onChange={(e) => handleEquipmentChange(index, 'name', e.target.value)}
                      className={styles.input}
                      placeholder="Tên thiết bị"
                    />
                    <input
                      type="number"
                      value={eq.quantity}
                      onChange={(e) => handleEquipmentChange(index, 'quantity', parseInt(e.target.value) || 0)}
                      className={styles.smallInput}
                      placeholder="SL"
                      min="1"
                    />
                    <select
                      value={eq.condition}
                      onChange={(e) => handleEquipmentChange(index, 'condition', e.target.value)}
                      className={styles.smallSelect}
                    >
                      <option value="good">Tốt</option>
                      <option value="fair">Trung bình</option>
                      <option value="poor">Kém</option>
                    </select>
                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => removeEquipment(index)}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}
                <button type="button" className={styles.addBtn} onClick={addEquipment}>
                  <PlusIcon />
                  <span>Thêm thiết bị</span>
                </button>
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

export default FacilityForm;
