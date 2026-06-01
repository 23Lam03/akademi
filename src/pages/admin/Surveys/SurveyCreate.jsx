import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Textarea } from '../../../components/ui';
import styles from './SurveyCreate.module.css';

const SurveyCreate = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    audience: 'all'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Created survey:', formData);
    navigate('/admin/surveys');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Tạo khảo sát mới</h1>
        <p className={styles.subtitle}>Tạo và thiết lập khảo sát mới</p>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/surveys')}>Khảo sát</span>
        <span className={styles.separator}>/</span>
        <span>Tạo mới</span>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Tiêu đề khảo sát *</label>
          <Input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Nhập tiêu đề khảo sát"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Mô tả</label>
          <Textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Nhập mô tả khảo sát"
            rows={4}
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
          <label className={styles.label}>Đối tượng khảo sát</label>
          <select
            name="audience"
            value={formData.audience}
            onChange={handleChange}
            className={styles.select}
          >
            <option value="all">Tất cả</option>
            <option value="student">Học sinh</option>
            <option value="teacher">Giáo viên</option>
            <option value="parent">Phụ huynh</option>
          </select>
        </div>

        <div className={styles.formActions}>
          <Button 
            type="button"
            variant="secondary"
            onClick={() => navigate('/admin/surveys')}
          >
            Hủy bỏ
          </Button>
          <Button type="submit" variant="primary">
            Tạo khảo sát
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SurveyCreate;
