import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Select, Card } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import { mockRooms } from '../../../../data/mock/mockRooms';
import styles from './ScheduleCreate.module.css';

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const DoorIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 21V3h18v18H3z"/>
    <path d="M9 21V10h6v11"/>
    <circle cx="15" cy="15" r="1"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const SaveIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const ScheduleCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    classId: '',
    subjectId: '',
    teacherId: '',
    roomId: '',
    dayOfWeek: '',
    startTime: '',
    endTime: '',
    semester: 'HK1',
    academicYear: '2025-2026',
    note: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const dayOptions = [
    { value: '2', label: 'Thứ 2' },
    { value: '3', label: 'Thứ 3' },
    { value: '4', label: 'Thứ 4' },
    { value: '5', label: 'Thứ 5' },
    { value: '6', label: 'Thứ 6' },
    { value: '7', label: 'Thứ 7' },
    { value: '8', label: 'Chủ nhật' },
  ];

  const semesterOptions = [
    { value: 'HK1', label: 'Học kỳ 1' },
    { value: 'HK2', label: 'Học kỳ 2' },
  ];

  const academicYearOptions = [
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
    { value: '2026-2027', label: '2026-2027' },
  ];

  const classOptions = mockClasses.map(c => ({
    value: c.id,
    label: `${c.className} - Khối ${c.grade}`,
  }));

  const subjectOptions = mockSubjects.map(s => ({
    value: s.id,
    label: s.subjectName,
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

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'subjectId' ? { teacherId: '' } : {}),
    }));
  };

  const handleSubmit = async (action) => {
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));

      const selectedClass = mockClasses.find(c => c.id === formData.classId);
      const selectedSubject = mockSubjects.find(s => s.id === formData.subjectId);
      const selectedTeacher = mockTeachers.find(t => t.id === formData.teacherId);
      const selectedRoom = mockRooms.find(r => r.id === formData.roomId);
      const selectedDay = dayOptions.find(d => d.value === formData.dayOfWeek);

      const newSchedule = {
        id: `SCH${Date.now()}`,
        ...formData,
        className: selectedClass?.className || '',
        subjectName: selectedSubject?.subjectName || '',
        teacherName: selectedTeacher?.fullName || '',
        roomName: selectedRoom ? `${selectedRoom.roomCode} - ${selectedRoom.roomName}` : '',
        dayName: selectedDay?.label || '',
        status: 'active',
        createdAt: new Date().toISOString(),
      };

      console.log('Created schedule:', newSchedule);

      toast(`Đã tạo thời khóa biểu thành công`, { variant: 'success' });

      if (action === 'save') {
        navigate('/admin/schedules');
      } else if (action === 'saveAndAdd') {
        setFormData({
          classId: '',
          subjectId: '',
          teacherId: '',
          roomId: '',
          dayOfWeek: '',
          startTime: '',
          endTime: '',
          semester: 'HK1',
          academicYear: '2025-2026',
          note: '',
        });
        toast('Đã tạo thành công. Đang tạo thêm...', { variant: 'info' });
      }
    } catch (error) {
      toast('Đã xảy ra lỗi khi tạo thời khóa biểu', { variant: 'danger' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.classId && formData.subjectId && formData.teacherId &&
    formData.dayOfWeek && formData.startTime && formData.endTime;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <button className={styles.backButton} onClick={() => navigate('/admin/schedules')}>
            <ArrowLeftIcon />
          </button>
          <div>
            <h1 className={styles.title}>Tạo thời khóa biểu</h1>
            <p className={styles.breadcrumb}>
              Trang chủ / Quản trị / Thời khóa biểu / Tạo mới
            </p>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.formSection}>
          <Card>
            <Card.Header title="Thông tin thời khóa biểu" />
            <Card.Body>
              <div className={styles.form}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <CalendarIcon />
                      Lớp học <span className={styles.required}>*</span>
                    </label>
                    <Select
                      options={[{ value: '', label: 'Chọn lớp học' }, ...classOptions]}
                      value={formData.classId}
                      onChange={(val) => handleChange('classId', val)}
                      placeholder="Chọn lớp học"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <BookIcon />
                      Môn học <span className={styles.required}>*</span>
                    </label>
                    <Select
                      options={[{ value: '', label: 'Chọn môn học' }, ...subjectOptions]}
                      value={formData.subjectId}
                      onChange={(val) => handleChange('subjectId', val)}
                      placeholder="Chọn môn học"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <UserIcon />
                      Giáo viên <span className={styles.required}>*</span>
                    </label>
                    <Select
                      options={[{ value: '', label: 'Chọn giáo viên' }, ...teacherOptions]}
                      value={formData.teacherId}
                      onChange={(val) => handleChange('teacherId', val)}
                      placeholder="Chọn giáo viên"
                      disabled={!formData.subjectId}
                    />
                    {!formData.subjectId && (
                      <span className={styles.hint}>Vui lòng chọn môn học trước</span>
                    )}
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <DoorIcon />
                      Phòng học <span className={styles.required}>*</span>
                    </label>
                    <Select
                      options={[{ value: '', label: 'Chọn phòng học' }, ...roomOptions]}
                      value={formData.roomId}
                      onChange={(val) => handleChange('roomId', val)}
                      placeholder="Chọn phòng học"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <CalendarIcon />
                      Ngày trong tuần <span className={styles.required}>*</span>
                    </label>
                    <Select
                      options={[{ value: '', label: 'Chọn ngày' }, ...dayOptions]}
                      value={formData.dayOfWeek}
                      onChange={(val) => handleChange('dayOfWeek', val)}
                      placeholder="Chọn ngày"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <ClockIcon />
                      Học kỳ / Năm học
                    </label>
                    <div className={styles.rowGap}>
                      <Select
                        options={semesterOptions}
                        value={formData.semester}
                        onChange={(val) => handleChange('semester', val)}
                        style={{ flex: 1 }}
                      />
                      <Select
                        options={academicYearOptions}
                        value={formData.academicYear}
                        onChange={(val) => handleChange('academicYear', val)}
                        style={{ flex: 1 }}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <ClockIcon />
                      Giờ bắt đầu <span className={styles.required}>*</span>
                    </label>
                    <Input
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => handleChange('startTime', e.target.value)}
                      placeholder="VD: 07:00"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <ClockIcon />
                      Giờ kết thúc <span className={styles.required}>*</span>
                    </label>
                    <Input
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => handleChange('endTime', e.target.value)}
                      placeholder="VD: 08:45"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Ghi chú</label>
                  <textarea
                    className={styles.textarea}
                    value={formData.note}
                    onChange={(e) => handleChange('note', e.target.value)}
                    placeholder="Nhập ghi chú nếu có..."
                    rows={3}
                  />
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>

        <div className={styles.actions}>
          <Card>
            <Card.Body>
              <div className={styles.actionsContent}>
                <div className={styles.actionsHint}>
                  <p>Các trường có dấu <span className={styles.required}>*</span> là bắt buộc</p>
                </div>
                <div className={styles.actionsButtons}>
                  <Button
                    variant="secondary"
                    onClick={() => navigate('/admin/schedules')}
                    disabled={isSubmitting}
                  >
                    Hủy
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleSubmit('saveAndAdd')}
                    disabled={!isFormValid || isSubmitting}
                    loading={isSubmitting}
                    icon={PlusIcon}
                  >
                    Lưu & Thêm mới
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => handleSubmit('save')}
                    disabled={!isFormValid || isSubmitting}
                    loading={isSubmitting}
                    icon={SaveIcon}
                  >
                    Lưu
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ScheduleCreate;
