import { useState } from 'react';
import { Button } from '../../ui';
import styles from './MaintenanceForm.module.css';

const MaintenanceForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(initialData || {
    assetId: '',
    type: '',
    priority: 'medium',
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
        <label>Tài sản</label>
        <input
          type="text"
          value={formData.assetId}
          onChange={(e) => handleChange('assetId', e.target.value)}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label>Loại yêu cầu</label>
        <select
          value={formData.type}
          onChange={(e) => handleChange('type', e.target.value)}
          required
        >
          <option value="">-- Chọn --</option>
          <option value="repair">Sửa chữa</option>
          <option value="warranty">Bảo hành</option>
          <option value="upgrade">Nâng cấp</option>
          <option value="inspection">Kiểm tra định kỳ</option>
        </select>
      </div>
      <div className={styles.formGroup}>
        <label>Độ ưu tiên</label>
        <select
          value={formData.priority}
          onChange={(e) => handleChange('priority', e.target.value)}
        >
          <option value="low">Thấp</option>
          <option value="medium">Trung bình</option>
          <option value="high">Cao</option>
          <option value="urgent">Khẩn cấp</option>
        </select>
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
        <Button type="submit" variant="primary">Gửi yêu cầu</Button>
      </div>
    </form>
  );
};

export default MaintenanceForm;
