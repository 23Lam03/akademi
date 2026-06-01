import { useState } from 'react';
import { Button, Input, Textarea } from '../../../components/ui';
import styles from './ActivityFormModal.module.css';

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ActivityFormModal = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    location: '',
    participants: '',
    status: 'upcoming'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Tạo hoạt động mới</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.body}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Tên hoạt động *</label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Nhập tên hoạt động"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Mô tả</label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Nhập mô tả"
                rows={3}
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Ngày bắt đầu</label>
                <Input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Ngày kết thúc</label>
                <Input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Địa điểm</label>
              <Input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Nhập địa điểm"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Đối tượng</label>
              <Input
                name="participants"
                value={formData.participants}
                onChange={handleChange}
                placeholder="VD: Khối 10, 11"
              />
            </div>
          </div>

          <div className={styles.footer}>
            <Button type="button" variant="secondary" onClick={onClose}>
              Hủy bỏ
            </Button>
            <Button type="submit" variant="primary">
              Tạo hoạt động
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ActivityFormModal;
