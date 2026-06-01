import { useState, useEffect } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import { mockClasses } from '../../../../data/mock/mockClasses';
import styles from './EventFormModal.module.css';

const EventFormModal = ({ isOpen, onClose, onSubmit, event }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'event',
    date: '',
    startTime: '',
    endTime: '',
    location: '',
    responsibleId: '',
    classId: '',
  });

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title || '',
        description: event.description || '',
        type: event.type || 'event',
        date: event.date || '',
        startTime: event.startTime || '',
        endTime: event.endTime || '',
        location: event.location || '',
        responsibleId: event.responsibleId || '',
        classId: event.classId || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        type: 'event',
        date: '',
        startTime: '',
        endTime: '',
        location: '',
        responsibleId: '',
        classId: '',
      });
    }
  }, [event]);

  const typeOptions = [
    { value: 'event', label: 'Sự kiện' },
    { value: 'meeting', label: 'Họp' },
    { value: 'holiday', label: 'Nghỉ lễ' },
    { value: 'exam', label: 'Thi' },
    { value: 'activity', label: 'Hoạt động' },
  ];

  const teacherOptions = mockTeachers.map(t => ({
    value: t.id,
    label: t.fullName,
  }));

  const classOptions = [
    { value: '', label: 'Tất cả lớp' },
    ...mockClasses.map(c => ({
      value: c.id,
      label: c.className,
    })),
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedTeacher = mockTeachers.find(t => t.id === formData.responsibleId);

    onSubmit({
      ...formData,
      responsibleName: selectedTeacher?.fullName || 'Chưa phân công',
    });
  };

  const isFormValid = formData.title && formData.type && formData.date && formData.startTime && formData.endTime;

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {event ? 'Chỉnh sửa sự kiện' : 'Tạo sự kiện mới'}
          </h2>
          <button className={styles.closeButton} onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Thông tin sự kiện</h3>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Tên sự kiện <span className={styles.required}>*</span>
              </label>
              <Input
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="VD: Họp phụ huynh học sinh"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Mô tả</label>
              <textarea
                className={styles.textarea}
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Nhập mô tả sự kiện..."
                rows={3}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Loại sự kiện <span className={styles.required}>*</span>
              </label>
              <Select
                options={typeOptions}
                value={formData.type}
                onChange={(val) => handleChange('type', val)}
              />
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Thời gian & Địa điểm</h3>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Ngày <span className={styles.required}>*</span>
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Địa điểm
                </label>
                <Input
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  placeholder="VD: Hội trường A"
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Giờ bắt đầu <span className={styles.required}>*</span>
                </label>
                <Input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => handleChange('startTime', e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Giờ kết thúc <span className={styles.required}>*</span>
                </label>
                <Input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => handleChange('endTime', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Phụ trách</h3>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Người phụ trách</label>
                <Select
                  options={[{ value: '', label: 'Chọn người phụ trách' }, ...teacherOptions]}
                  value={formData.responsibleId}
                  onChange={(val) => handleChange('responsibleId', val)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Lớp liên quan</label>
                <Select
                  options={classOptions}
                  value={formData.classId}
                  onChange={(val) => handleChange('classId', val)}
                />
              </div>
            </div>
          </div>

          <div className={styles.formActions}>
            <Button variant="secondary" type="button" onClick={onClose}>
              Hủy
            </Button>
            <Button variant="primary" type="submit" disabled={!isFormValid}>
              {event ? 'Lưu thay đổi' : 'Tạo sự kiện'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventFormModal;
