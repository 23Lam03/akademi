import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Input, Textarea, Select } from '../../../components/ui';
import NotificationFormModal from './NotificationFormModal';
import styles from './NotificationCreate.module.css';

const NotificationCreate = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    targetRole: 'all',
    priority: 'normal'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newNotification = {
      ...formData,
      id: `not${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      isRead: false
    };
    console.log('Created notification:', newNotification);
    navigate('/admin/notifications');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Tạo thông báo mới</h1>
        <p className={styles.subtitle}>Tạo và gửi thông báo đến người dùng</p>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/notifications')}>Thông báo</span>
        <span className={styles.separator}>/</span>
        <span>Tạo mới</span>
      </div>

      <div className={styles.formContainer}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Tiêu đề thông báo *</label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Nhập tiêu đề thông báo"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Nội dung thông báo *</label>
            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Nhập nội dung thông báo"
              rows={6}
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Đối tượng nhận</label>
              <select
                name="targetRole"
                value={formData.targetRole}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="all">Tất cả</option>
                <option value="admin">Admin</option>
                <option value="teacher">Giáo viên</option>
                <option value="student">Học sinh</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Mức độ ưu tiên</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="normal">Bình thường</option>
                <option value="important">Quan trọng</option>
                <option value="urgent">Khẩn cấp</option>
              </select>
            </div>
          </div>

          <div className={styles.formActions}>
            <Button 
              type="button"
              variant="secondary"
              onClick={() => navigate('/admin/notifications')}
            >
              Hủy bỏ
            </Button>
            <Button type="submit" variant="primary">
              Tạo thông báo
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NotificationCreate;
