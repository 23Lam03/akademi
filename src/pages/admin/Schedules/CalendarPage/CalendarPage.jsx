import { useState } from 'react';
import CalendarView from '../../../../components/schedule/CalendarView/CalendarView';
import Modal from '../../../../components/common/Modal/Modal';
import { Button, Input, Select } from '../../../../components/ui';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import { mockRooms } from '../../../../data/mock/mockRooms';
import styles from './CalendarPage.module.css';

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const CalendarPage = () => {
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [schedules, setSchedules] = useState([
    {
      id: 'SCH001',
      title: 'Toán học',
      subjectName: 'Toán học',
      classId: 'lop10a1',
      className: '10A1',
      teacherId: 'gv001',
      teacherName: 'Nguyễn Thị Mai',
      roomId: 'room001',
      roomName: 'Phòng 101',
      dayOfWeek: 2,
      startTime: '07:00',
      endTime: '08:45',
      subjectId: 'toan',
      color: '#3b82f6',
      status: 'active',
    },
    {
      id: 'SCH002',
      title: 'Ngữ văn',
      subjectName: 'Ngữ văn',
      classId: 'lop10a1',
      className: '10A1',
      teacherId: 'gv005',
      teacherName: 'Hoàng Thị Lan',
      roomId: 'room002',
      roomName: 'Phòng 102',
      dayOfWeek: 3,
      startTime: '07:00',
      endTime: '08:45',
      subjectId: 'van',
      color: '#8b5cf6',
      status: 'active',
    },
    {
      id: 'SCH003',
      title: 'Tiếng Anh',
      subjectName: 'Tiếng Anh',
      classId: 'lop10a1',
      className: '10A1',
      teacherId: 'gv008',
      teacherName: 'Bùi Công Tâm',
      roomId: 'room003',
      roomName: 'Phòng 103',
      dayOfWeek: 4,
      startTime: '09:00',
      endTime: '10:45',
      subjectId: 'anh',
      color: '#10b981',
      status: 'active',
    },
    {
      id: 'SCH004',
      title: 'Vật lý',
      subjectName: 'Vật lý',
      classId: 'lop11a1',
      className: '11A1',
      teacherId: 'gv011',
      teacherName: 'Lê Thị Chi',
      roomId: 'room004',
      roomName: 'Phòng 201',
      dayOfWeek: 2,
      startTime: '10:00',
      endTime: '11:45',
      subjectId: 'ly',
      color: '#f59e0b',
      status: 'active',
    },
    {
      id: 'SCH005',
      title: 'Hóa học',
      subjectName: 'Hóa học',
      classId: 'lop11a1',
      className: '11A1',
      teacherId: 'gv014',
      teacherName: 'Phạm Văn Dũng',
      roomId: 'room005',
      roomName: 'Phòng 202',
      dayOfWeek: 5,
      startTime: '07:00',
      endTime: '08:45',
      subjectId: 'hoa',
      color: '#ef4444',
      status: 'active',
    },
  ]);

  const [events] = useState([
    {
      id: 'EVT001',
      title: 'Họp phụ huynh',
      description: 'Họp phụ huynh học sinh khối 10',
      type: 'meeting',
      date: '2025-01-20',
      startTime: '14:00',
      endTime: '17:00',
      location: 'Hội trường A',
      responsibleId: 'gv001',
      responsibleName: 'Nguyễn Thị Mai',
      status: 'upcoming',
    },
    {
      id: 'EVT002',
      title: 'Ngày hội thể thao',
      description: 'Ngày hội thể thao trường',
      type: 'activity',
      date: '2025-01-25',
      startTime: '07:00',
      endTime: '17:00',
      location: 'Sân trường',
      responsibleId: 'gv028',
      responsibleName: 'Nguyễn Văn Hùng',
      status: 'upcoming',
    },
  ]);

  const [eventForm, setEventForm] = useState({
    classId: '',
    subjectId: '',
    teacherId: '',
    roomId: '',
    dayOfWeek: '',
    startTime: '',
    endTime: '',
    note: '',
  });

  const dayOptions = [
    { value: '2', label: 'Thứ 2' },
    { value: '3', label: 'Thứ 3' },
    { value: '4', label: 'Thứ 4' },
    { value: '5', label: 'Thứ 5' },
    { value: '6', label: 'Thứ 6' },
    { value: '7', label: 'Thứ 7' },
    { value: '8', label: 'Chủ nhật' },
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

  const handleEventClick = (event) => {
    toast(`Đã chọn: ${event.title}`, { variant: 'info' });
  };

  const handleDateChange = (date) => {
    setCurrentDate(date);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  const handleEventFormChange = (field, value) => {
    setEventForm(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'subjectId' ? { teacherId: '' } : {}),
    }));
  };

  const handleCreateEvent = async () => {
    const selectedSubject = mockSubjects.find(s => s.id === eventForm.subjectId);
    const selectedTeacher = mockTeachers.find(t => t.id === eventForm.teacherId);
    const selectedRoom = mockRooms.find(r => r.id === eventForm.roomId);
    const selectedClass = mockClasses.find(c => c.id === eventForm.classId);
    const selectedDay = dayOptions.find(d => d.value === eventForm.dayOfWeek);

    const subjectColors = {
      toan: '#3b82f6',
      van: '#8b5cf6',
      anh: '#10b981',
      ly: '#f59e0b',
      hoa: '#ef4444',
      sinh: '#06b6d4',
    };

    const newSchedule = {
      id: `SCH${Date.now()}`,
      title: selectedSubject?.subjectName || 'Untitled',
      subjectName: selectedSubject?.subjectName || '',
      subjectId: eventForm.subjectId,
      classId: eventForm.classId,
      className: selectedClass?.className || '',
      teacherId: eventForm.teacherId,
      teacherName: selectedTeacher?.fullName || '',
      roomId: eventForm.roomId,
      roomName: selectedRoom ? `${selectedRoom.roomCode} - ${selectedRoom.roomName}` : '',
      dayOfWeek: parseInt(eventForm.dayOfWeek),
      dayName: selectedDay?.label || '',
      startTime: eventForm.startTime,
      endTime: eventForm.endTime,
      color: subjectColors[eventForm.subjectId] || '#64748b',
      status: 'active',
    };

    setSchedules(prev => [...prev, newSchedule]);
    toast('Đã thêm lịch học thành công', { variant: 'success' });
    setIsEventModalOpen(false);
    setEventForm({
      classId: '',
      subjectId: '',
      teacherId: '',
      roomId: '',
      dayOfWeek: '',
      startTime: '',
      endTime: '',
      note: '',
    });
  };

  const isFormValid = eventForm.classId && eventForm.subjectId && eventForm.teacherId &&
    eventForm.dayOfWeek && eventForm.startTime && eventForm.endTime;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Lịch giảng dạy</h1>
          <p className={styles.breadcrumb}>
            Trang chủ / Quản trị / Thời khóa biểu / Lịch
          </p>
        </div>
        <Button
          variant="primary"
          icon={PlusIcon}
          onClick={() => setIsEventModalOpen(true)}
        >
          Thêm lịch học
        </Button>
      </div>

      <div className={styles.content}>
        <CalendarView
          schedules={schedules}
          events={events}
          onEventClick={handleEventClick}
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
          currentDate={currentDate}
          onDateChange={handleDateChange}
        />
      </div>

      <Modal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        title="Thêm lịch học mới"
        size="lg"
        centered
      >
        <div className={styles.eventForm}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Lớp học <span className={styles.required}>*</span></label>
              <Select
                options={[{ value: '', label: 'Chọn lớp học' }, ...classOptions]}
                value={eventForm.classId}
                onChange={(val) => handleEventFormChange('classId', val)}
                placeholder="Chọn lớp học"
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Môn học <span className={styles.required}>*</span></label>
              <Select
                options={[{ value: '', label: 'Chọn môn học' }, ...subjectOptions]}
                value={eventForm.subjectId}
                onChange={(val) => handleEventFormChange('subjectId', val)}
                placeholder="Chọn môn học"
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Giáo viên <span className={styles.required}>*</span></label>
              <Select
                options={[{ value: '', label: 'Chọn giáo viên' }, ...teacherOptions]}
                value={eventForm.teacherId}
                onChange={(val) => handleEventFormChange('teacherId', val)}
                placeholder="Chọn giáo viên"
                disabled={!eventForm.subjectId}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Phòng học <span className={styles.required}>*</span></label>
              <Select
                options={[{ value: '', label: 'Chọn phòng học' }, ...roomOptions]}
                value={eventForm.roomId}
                onChange={(val) => handleEventFormChange('roomId', val)}
                placeholder="Chọn phòng học"
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Ngày trong tuần <span className={styles.required}>*</span></label>
              <Select
                options={[{ value: '', label: 'Chọn ngày' }, ...dayOptions]}
                value={eventForm.dayOfWeek}
                onChange={(val) => handleEventFormChange('dayOfWeek', val)}
                placeholder="Chọn ngày"
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Giờ bắt đầu <span className={styles.required}>*</span></label>
              <Input
                type="time"
                value={eventForm.startTime}
                onChange={(e) => handleEventFormChange('startTime', e.target.value)}
                placeholder="VD: 07:00"
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Giờ kết thúc <span className={styles.required}>*</span></label>
              <Input
                type="time"
                value={eventForm.endTime}
                onChange={(e) => handleEventFormChange('endTime', e.target.value)}
                placeholder="VD: 08:45"
              />
            </div>
            <div className={styles.formGroup}></div>
          </div>
        </div>

        <div className={styles.eventModalFooter}>
          <Button variant="secondary" onClick={() => setIsEventModalOpen(false)}>
            Hủy
          </Button>
          <Button
            variant="primary"
            onClick={handleCreateEvent}
            disabled={!isFormValid}
          >
            Thêm lịch học
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CalendarPage;
