import { useState } from 'react';
import { Card, Button, Input, Select, Textarea } from '../../../components/ui';
import styles from './TicketFormModal.module.css';

const TicketFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    priority: 'medium',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { value: 'system', label: 'Hệ thống học tập' },
    { value: 'grades', label: 'Điểm số' },
    { value: 'schedule', label: 'Thời khóa biểu' },
    { value: 'library', label: 'Thư viện' },
    { value: 'tuition', label: 'Học phí' },
    { value: 'account', label: 'Tài khoản' },
    { value: 'other', label: 'Khác' }
  ];

  const priorities = [
    { value: 'low', label: 'Thấp' },
    { value: 'medium', label: 'Trung bình' },
    { value: 'high', label: 'Cao' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newTicket = {
      id: `tk${Date.now()}`,
      ticketCode: `SPT-2026-${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}`,
      userName: 'Nguyễn Văn Minh',
      role: 'student',
      subject: formData.category ? categories.find(c => c.value === formData.category)?.label : formData.subject,
      message: formData.message,
      priority: formData.priority,
      status: 'pending',
      createdAt: new Date().toLocaleString('vi-VN'),
      updates: []
    };

    onSubmit(newTicket);
    setFormData({ subject: '', category: '', priority: 'medium', message: '' });
    setIsSubmitting(false);
    onClose();
  };

  const handleClose = () => {
    setFormData({ subject: '', category: '', priority: 'medium', message: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
            <h2>Tạo phiếu hỗ trợ mới</h2>
          </div>
          <button className={styles.closeBtn} onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formBody}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Chủ đề <span className={styles.required}>*</span></label>
                <Input
                  type="text"
                  name="subject"
                  placeholder="Nhập tiêu đề vấn đề của bạn"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Danh mục</label>
                <Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  options={categories}
                  placeholder="Chọn danh mục"
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Mức độ ưu tiên <span className={styles.required}>*</span></label>
                <Select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  options={priorities}
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Mô tả chi tiết <span className={styles.required}>*</span></label>
              <Textarea
                name="message"
                placeholder="Mô tả chi tiết vấn đề của bạn để chúng tôi có thể hỗ trợ tốt hơn..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
              />
            </div>

            <div className={styles.note}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              <p>Chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc. Bạn có thể theo dõi trạng thái phiếu hỗ trợ trong mục "Lịch sử phiếu hỗ trợ".</p>
            </div>
          </div>

          <div className={styles.footer}>
            <Button type="button" variant="outline" onClick={handleClose}>
              Hủy bỏ
            </Button>
            <Button type="submit" loading={isSubmitting}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Gửi phiếu hỗ trợ
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketFormModal;
