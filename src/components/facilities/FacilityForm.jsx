import { useState } from 'react';
import { Button } from '../../ui';
import styles from './FacilityForm.module.css';

const FacilityForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(initialData || {
    facilityName: '',
    type: '',
    location: '',
    capacity: '',
    status: 'active',
    description: '',
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label>Tên cơ sở</label>
        <input
          type="text"
          value={formData.facilityName}
          onChange={(e) => handleChange('facilityName', e.target.value)}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label>Loại</label>
        <select
          value={formData.type}
          onChange={(e) => handleChange('type', e.target.value)}
          required
        >
          <option value="">-- Chọn --</option>
          <option value="Phòng học">Phòng học</option>
          <option value="Phòng chức năng">Phòng chức năng</option>
          <option value="Hội trường">Hội trường</option>
          <option value="Sân chơi">Sân chơi</option>
        </select>
      </div>
      <div className={styles.formGroup}>
        <label>Vị trí</label>
        <input
          type="text"
          value={formData.location}
          onChange={(e) => handleChange('location', e.target.value)}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label>Sức chứa</label>
        <input
          type="number"
          value={formData.capacity}
          onChange={(e) => handleChange('capacity', e.target.value)}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label>Mô tả</label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={4}
        />
      </div>
      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onCancel}>Hủy</Button>
        <Button type="submit" variant="primary">Lưu</Button>
      </div>
    </form>
  );
};

export default FacilityForm;
