import { useState, useEffect, useMemo } from 'react';
import styles from './ScheduleForm.module.css';

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const WarningIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 7V11M10 14H10.01M3.07 16H16.93C18.07 16 18.77 14.76 18.18 13.78L11.28 2.52C10.69 1.54 9.31 1.54 8.72 2.52L1.82 13.78C1.23 14.76 1.93 16 3.07 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M7 10L9 12L13 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ScheduleForm = ({
  initialData = null,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
  classes = [],
  subjects = [],
  teachers = [],
  rooms = [],
  existingSchedules = [],
}) => {
  const [formData, setFormData] = useState({
    classId: '',
    subjectId: '',
    teacherId: '',
    roomId: '',
    dayOfWeek: '2',
    period: 1,
    startTime: '07:00',
    endTime: '07:45',
    semester: 'HK1',
    academicYear: '2025-2026',
    status: 'active',
  });

  const [errors, setErrors] = useState({});
  const [conflicts, setConflicts] = useState([]);

  useEffect(() => {
    if (initialData) {
      setFormData({
        classId: initialData.classId || '',
        subjectId: initialData.subjectId || '',
        teacherId: initialData.teacherId || '',
        roomId: initialData.roomId || '',
        dayOfWeek: String(initialData.dayOfWeek || '2'),
        period: initialData.period || 1,
        startTime: initialData.startTime || '07:00',
        endTime: initialData.endTime || '07:45',
        semester: initialData.semester || 'HK1',
        academicYear: initialData.academicYear || '2025-2026',
        status: initialData.status || 'active',
      });
    }
  }, [initialData]);

  const grades = useMemo(() => {
    const uniqueGrades = [...new Set(classes.map((c) => c.grade))].sort((a, b) => a - b);
    return uniqueGrades;
  }, [classes]);

  const classesByGrade = useMemo(() => {
    const grouped = {};
    classes.forEach((cls) => {
      if (!grouped[cls.grade]) {
        grouped[cls.grade] = [];
      }
      grouped[cls.grade].push(cls);
    });
    return grouped;
  }, [classes]);

  const filteredTeachers = useMemo(() => {
    if (!formData.subjectId) return teachers;
    return teachers.filter((t) => t.subjectId === formData.subjectId);
  }, [teachers, formData.subjectId]);

  useEffect(() => {
    if (formData.teacherId) {
      setFormData((prev) => ({ ...prev, teacherId: '' }));
    }
  }, [formData.subjectId]);

  const checkConflicts = useMemo(() => {
    if (!formData.teacherId && !formData.roomId) {
      setConflicts([]);
      return;
    }

    const newConflicts = [];

    existingSchedules.forEach((schedule) => {
      if (initialData?.id && schedule.id === initialData.id) return;

      if (schedule.dayOfWeek !== parseInt(formData.dayOfWeek)) return;

      const existingStart = schedule.startTime;
      const existingEnd = schedule.endTime;
      const newStart = formData.startTime;
      const newEnd = formData.endTime;

      const overlaps =
        (newStart >= existingStart && newStart < existingEnd) ||
        (newEnd > existingStart && newEnd <= existingEnd) ||
        (newStart <= existingStart && newEnd >= existingEnd);

      if (overlaps) {
        if (formData.teacherId && schedule.teacherId === formData.teacherId) {
          newConflicts.push({
            type: 'teacher',
            message: `Giáo viên đã có lịch dạy lớp ${schedule.className} (${schedule.subjectName}) vào ${schedule.dayName} ${schedule.startTime} - ${schedule.endTime}`,
            schedule,
          });
        }

        if (formData.roomId && schedule.roomId === formData.roomId) {
          newConflicts.push({
            type: 'room',
            message: `Phòng đã được sử dụng cho lớp ${schedule.className} (${schedule.subjectName}) vào ${schedule.dayName} ${schedule.startTime} - ${schedule.endTime}`,
            schedule,
          });
        }
      }
    });

    setConflicts(newConflicts);
  }, [formData, existingSchedules, initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.classId) newErrors.classId = 'Vui lòng chọn lớp học';
    if (!formData.subjectId) newErrors.subjectId = 'Vui lòng chọn môn học';
    if (!formData.teacherId) newErrors.teacherId = 'Vui lòng chọn giáo viên';
    if (!formData.roomId) newErrors.roomId = 'Vui lòng chọn phòng học';
    if (!formData.semester) newErrors.semester = 'Vui lòng chọn học kỳ';
    if (!formData.academicYear) newErrors.academicYear = 'Vui lòng chọn năm học';

    if (formData.startTime >= formData.endTime) {
      newErrors.endTime = 'Giờ kết thúc phải lớn hơn giờ bắt đầu';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: null }));
    }
  };

  const handleSubmit = (saveAndAddNew = false) => {
    if (!validate()) return;

    const selectedClass = classes.find((c) => c.id === formData.classId);
    const selectedSubject = subjects.find((s) => s.id === formData.subjectId);
    const selectedTeacher = teachers.find((t) => t.id === formData.teacherId);

    const submitData = {
      ...formData,
      className: selectedClass?.className || '',
      subjectName: selectedSubject?.subjectName || '',
      teacherName: selectedTeacher?.fullName || '',
      room: rooms.find((r) => r.id === formData.roomId)?.roomCode || formData.roomId,
      dayName: ['', 'Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][parseInt(formData.dayOfWeek)],
    };

    if (initialData?.id) {
      submitData.id = initialData.id;
    }

    onSubmit?.(submitData, saveAndAddNew);
  };

  const handleSaveAndAddNew = () => {
    handleSubmit(true);
  };

  return (
    <div className={styles.formWrapper}>
      <div className={styles.formHeader}>
        <h3 className={styles.formTitle}>
          {mode === 'create' ? 'Thêm lịch học mới' : 'Chỉnh sửa lịch học'}
        </h3>
      </div>

      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Lớp học <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={`${styles.select} ${errors.classId ? styles.selectError : ''}`}
              value={formData.classId}
              onChange={(e) => handleChange('classId', e.target.value)}
            >
              <option value="">Chọn lớp học</option>
              {grades.map((grade) => (
                <optgroup key={grade} label={`Khối ${grade}`}>
                  {classesByGrade[grade]?.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.className}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
          {errors.classId && <span className={styles.errorText}>{errors.classId}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Môn học <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={`${styles.select} ${errors.subjectId ? styles.selectError : ''}`}
              value={formData.subjectId}
              onChange={(e) => handleChange('subjectId', e.target.value)}
            >
              <option value="">Chọn môn học</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.subjectName}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
          {errors.subjectId && <span className={styles.errorText}>{errors.subjectId}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Giáo viên <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={`${styles.select} ${errors.teacherId ? styles.selectError : ''}`}
              value={formData.teacherId}
              onChange={(e) => handleChange('teacherId', e.target.value)}
              disabled={!formData.subjectId}
            >
              <option value="">Chọn giáo viên</option>
              {filteredTeachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.fullName}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
          {errors.teacherId && <span className={styles.errorText}>{errors.teacherId}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Phòng học <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={`${styles.select} ${errors.roomId ? styles.selectError : ''}`}
              value={formData.roomId}
              onChange={(e) => handleChange('roomId', e.target.value)}
            >
              <option value="">Chọn phòng học</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.roomCode} - {room.roomName}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
          {errors.roomId && <span className={styles.errorText}>{errors.roomId}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Ngày trong tuần <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={formData.dayOfWeek}
              onChange={(e) => handleChange('dayOfWeek', e.target.value)}
            >
              <option value="2">Thứ 2</option>
              <option value="3">Thứ 3</option>
              <option value="4">Thứ 4</option>
              <option value="5">Thứ 5</option>
              <option value="6">Thứ 6</option>
              <option value="7">Thứ 7</option>
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Tiết <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={formData.period}
              onChange={(e) => handleChange('period', parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6].map((period) => (
                <option key={period} value={period}>
                  Tiết {period}
                </option>
              ))}
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Giờ bắt đầu <span className={styles.required}>*</span></label>
          <input
            type="time"
            className={styles.input}
            value={formData.startTime}
            onChange={(e) => handleChange('startTime', e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Giờ kết thúc <span className={styles.required}>*</span></label>
          <input
            type="time"
            className={`${styles.input} ${errors.endTime ? styles.inputError : ''}`}
            value={formData.endTime}
            onChange={(e) => handleChange('endTime', e.target.value)}
          />
          {errors.endTime && <span className={styles.errorText}>{errors.endTime}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Học kỳ <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={`${styles.select} ${errors.semester ? styles.selectError : ''}`}
              value={formData.semester}
              onChange={(e) => handleChange('semester', e.target.value)}
            >
              <option value="HK1">Học kỳ 1</option>
              <option value="HK2">Học kỳ 2</option>
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
          {errors.semester && <span className={styles.errorText}>{errors.semester}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Năm học <span className={styles.required}>*</span></label>
          <div className={styles.selectWrapper}>
            <select
              className={`${styles.select} ${errors.academicYear ? styles.selectError : ''}`}
              value={formData.academicYear}
              onChange={(e) => handleChange('academicYear', e.target.value)}
            >
              <option value="2025-2026">2025-2026</option>
              <option value="2024-2025">2024-2025</option>
              <option value="2026-2027">2026-2027</option>
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
          {errors.academicYear && <span className={styles.errorText}>{errors.academicYear}</span>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Trạng thái</label>
          <div className={styles.selectWrapper}>
            <select
              className={styles.select}
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              <option value="active">Hoạt động</option>
              <option value="inactive">Không hoạt động</option>
              <option value="pending">Chờ duyệt</option>
            </select>
            <span className={styles.selectIcon}><ChevronDownIcon /></span>
          </div>
        </div>
      </div>

      {conflicts.length > 0 && (
        <div className={styles.conflictWarning}>
          <div className={styles.conflictHeader}>
            <WarningIcon />
            <span>Cảnh báo xung đột lịch</span>
          </div>
          <ul className={styles.conflictList}>
            {conflicts.map((conflict, index) => (
              <li key={index} className={`${styles.conflictItem} ${styles[conflict.type]}`}>
                <span className={styles.conflictType}>
                  {conflict.type === 'teacher' ? 'Giáo viên' : 'Phòng học'}
                </span>
                {conflict.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {conflicts.length === 0 && formData.teacherId && formData.roomId && (
        <div className={styles.noConflict}>
          <CheckIcon />
          <span>Không có xung đột lịch</span>
        </div>
      )}

      <div className={styles.formActions}>
        <button
          type="button"
          className={styles.cancelBtn}
          onClick={onCancel}
          disabled={isLoading}
        >
          Hủy
        </button>
        {mode === 'create' && (
          <button
            type="button"
            className={styles.saveAddBtn}
            onClick={handleSaveAndAddNew}
            disabled={isLoading}
          >
            {isLoading ? 'Đang lưu...' : 'Lưu & Thêm mới'}
          </button>
        )}
        <button
          type="button"
          className={styles.submitBtn}
          onClick={() => handleSubmit(false)}
          disabled={isLoading}
        >
          {isLoading ? 'Đang lưu...' : 'Lưu'}
        </button>
      </div>
    </div>
  );
};

export default ScheduleForm;
