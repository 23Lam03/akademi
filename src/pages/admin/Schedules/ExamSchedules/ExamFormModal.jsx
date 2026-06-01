import { useState, useEffect } from 'react';
import { Button, Input, Select } from '../../../../components/ui';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import { mockRooms } from '../../../../data/mock/mockRooms';
import styles from './ExamFormModal.module.css';

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ExamFormModal = ({ isOpen, onClose, onSubmit, exam }) => {
  const [formData, setFormData] = useState({
    examName: '',
    subjectId: '',
    classId: '',
    teacherId: '',
    roomId: '',
    date: '',
    startTime: '',
    endTime: '',
    duration: 90,
    semester: 'HK1',
    academicYear: '2025-2026',
    notes: '',
  });

  useEffect(() => {
    if (exam) {
      setFormData({
        examName: exam.examName || '',
        subjectId: exam.subjectId || '',
        classId: exam.classId || '',
        teacherId: exam.teacherId || '',
        roomId: exam.roomId || '',
        date: exam.date || '',
        startTime: exam.startTime || '',
        endTime: exam.endTime || '',
        duration: exam.duration || 90,
        semester: exam.semester || 'HK1',
        academicYear: exam.academicYear || '2025-2026',
        notes: exam.notes || '',
      });
    } else {
      setFormData({
        examName: '',
        subjectId: '',
        classId: '',
        teacherId: '',
        roomId: '',
        date: '',
        startTime: '',
        endTime: '',
        duration: 90,
        semester: 'HK1',
        academicYear: '2025-2026',
        notes: '',
      });
    }
  }, [exam]);

  const subjectOptions = mockSubjects.map(s => ({
    value: s.id,
    label: s.subjectName,
  }));

  const classOptions = mockClasses.map(c => ({
    value: c.id,
    label: `${c.className} - Khối ${c.grade}`,
  }));

  const teacherOptions = mockTeachers.map(t => ({
    value: t.id,
    label: `${t.fullName} - ${t.subjectName}`,
  }));

  const roomOptions = mockRooms
    .filter(r => r.status === 'available' || r.status === 'occupied')
    .map(r => ({
      value: r.id,
      label: `${r.roomCode} - ${r.roomName}`,
    }));

  const semesterOptions = [
    { value: 'HK1', label: 'Học kỳ 1' },
    { value: 'HK2', label: 'Học kỳ 2' },
  ];

  const academicYearOptions = [
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
    { value: '2026-2027', label: '2026-2027' },
  ];

  const durationOptions = [
    { value: 45, label: '45 phút' },
    { value: 60, label: '60 phút' },
    { value: 90, label: '90 phút' },
    { value: 120, label: '120 phút' },
    { value: 180, label: '180 phút' },
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'subjectId' ? { teacherId: '' } : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedSubject = mockSubjects.find(s => s.id === formData.subjectId);
    const selectedClass = mockClasses.find(c => c.id === formData.classId);
    const selectedTeacher = mockTeachers.find(t => t.id === formData.teacherId);
    const selectedRoom = mockRooms.find(r => r.id === formData.roomId);

    onSubmit({
      ...formData,
      subjectName: selectedSubject?.subjectName || '',
      className: selectedClass?.className || '',
      teacherName: selectedTeacher?.fullName || '',
      roomName: selectedRoom ? `${selectedRoom.roomCode} - ${selectedRoom.roomName}` : '',
    });
  };

  const isFormValid = formData.examName && formData.subjectId && formData.classId &&
    formData.teacherId && formData.roomId && formData.date && formData.startTime && formData.endTime;

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {exam ? 'Chỉnh sửa lịch thi' : 'Tạo lịch thi mới'}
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
            <h3 className={styles.sectionTitle}>Thông tin kỳ thi</h3>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Tên kỳ thi <span className={styles.required}>*</span>
              </label>
              <Input
                value={formData.examName}
                onChange={(e) => handleChange('examName', e.target.value)}
                placeholder="VD: Kiểm tra giữa kỳ - Toán học"
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  <CalendarIcon />
                  Môn học <span className={styles.required}>*</span>
                </label>
                <Select
                  options={[{ value: '', label: 'Chọn môn học' }, ...subjectOptions]}
                  value={formData.subjectId}
                  onChange={(val) => handleChange('subjectId', val)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  <CalendarIcon />
                  Lớp học <span className={styles.required}>*</span>
                </label>
                <Select
                  options={[{ value: '', label: 'Chọn lớp học' }, ...classOptions]}
                  value={formData.classId}
                  onChange={(val) => handleChange('classId', val)}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Giám thị <span className={styles.required}>*</span>
                </label>
                <Select
                  options={[{ value: '', label: 'Chọn giám thị' }, ...teacherOptions]}
                  value={formData.teacherId}
                  onChange={(val) => handleChange('teacherId', val)}
                  disabled={!formData.subjectId}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Phòng thi <span className={styles.required}>*</span>
                </label>
                <Select
                  options={[{ value: '', label: 'Chọn phòng thi' }, ...roomOptions]}
                  value={formData.roomId}
                  onChange={(val) => handleChange('roomId', val)}
                />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Thời gian</h3>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Ngày thi <span className={styles.required}>*</span>
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Thời lượng <span className={styles.required}>*</span>
                </label>
                <Select
                  options={[{ value: '', label: 'Chọn thời lượng' }, ...durationOptions]}
                  value={formData.duration}
                  onChange={(val) => handleChange('duration', val)}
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

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Học kỳ</label>
                <Select
                  options={semesterOptions}
                  value={formData.semester}
                  onChange={(val) => handleChange('semester', val)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Năm học</label>
                <Select
                  options={academicYearOptions}
                  value={formData.academicYear}
                  onChange={(val) => handleChange('academicYear', val)}
                />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>Ghi chú</h3>
            <div className={styles.formGroup}>
              <textarea
                className={styles.textarea}
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                placeholder="Nhập ghi chú nếu có..."
                rows={3}
              />
            </div>
          </div>

          <div className={styles.formActions}>
            <Button variant="secondary" type="button" onClick={onClose}>
              Hủy
            </Button>
            <Button variant="primary" type="submit" disabled={!isFormValid}>
              {exam ? 'Lưu thay đổi' : 'Tạo lịch thi'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExamFormModal;
