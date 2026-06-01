import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Textarea } from '../../../components/ui';
import styles from './ActivityCreate.module.css';

const ActivityCreate = () => {
  const navigate = useNavigate();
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
    console.log('Created activity:', formData);
    navigate('/admin/activities');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Tạo hoạt động mới</h1>
        <p className={styles.subtitle}>Tạo và quản lý hoạt động ngoại khóa</p>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/activities')}>Hoạt động</span>
        <span className={styles.separator}>/</span>
        <span>Tạo mới</span>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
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
            placeholder="Nhập mô tả hoạt động"
            rows={4}
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Ngày bắt đầu *</label>
            <Input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Ngày kết thúc *</label>
            <Input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className={styles.formRow}>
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
            <label className={styles.label}>Đối tượng tham gia</label>
            <Input
              name="participants"
              value={formData.participants}
              onChange={handleChange}
              placeholder="VD: Khối 10, 11, 12"
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <Button 
            type="button"
            variant="secondary"
            onClick={() => navigate('/admin/activities')}
          >
            Hủy bỏ
          </Button>
          <Button type="submit" variant="primary">
            Tạo hoạt động
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ActivityCreate;
