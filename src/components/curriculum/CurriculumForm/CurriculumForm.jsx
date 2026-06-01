import { useState, useEffect } from 'react';
import { Button, Input, Select, Textarea } from '../../ui';
import styles from './CurriculumForm.module.css';

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);

const PlusCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="16"/>
    <line x1="8" y1="12" x2="16" y2="12"/>
  </svg>
);

const CurriculumForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create',
  subjects = []
}) => {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    grade: '',
    academicYear: '',
    status: 'draft',
    subjects: []
  });

  const [errors, setErrors] = useState({});
  const [currentSubject, setCurrentSubject] = useState({
    subjectId: '',
    semester: 1,
    periodsPerWeek: '',
    isRequired: true
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        code: initialData.code || '',
        name: initialData.name || '',
        description: initialData.description || '',
        grade: initialData.grade || '',
        academicYear: initialData.academicYear || '',
        status: initialData.status || 'draft',
        subjects: initialData.subjects || []
      });
    }
  }, [initialData]);

  const gradeOptions = [
    { value: 10, label: 'Khối 10' },
    { value: 11, label: 'Khối 11' },
    { value: 12, label: 'Khối 12' },
  ];

  const yearOptions = [
    { value: '2025-2026', label: '2025-2026' },
    { value: '2024-2025', label: '2024-2025' },
    { value: '2023-2024', label: '2023-2024' },
  ];

  const statusOptions = [
    { value: 'draft', label: 'Bản nháp' },
    { value: 'active', label: 'Đang áp dụng' },
    { value: 'archived', label: 'Đã lưu trữ' },
  ];

  const semesterOptions = [
    { value: 1, label: 'Học kỳ 1' },
    { value: 2, label: 'Học kỳ 2' },
  ];

  const subjectOptions = subjects.map(s => ({
    value: s.id,
    label: `${s.subjectName} (${s.subjectCode})`
  }));

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubjectChange = (field, value) => {
    setCurrentSubject(prev => ({ ...prev, [field]: value }));
  };

  const handleAddSubject = () => {
    if (!currentSubject.subjectId || !currentSubject.periodsPerWeek) {
      return;
    }

    const exists = formData.subjects.some(
      s => s.subjectId === currentSubject.subjectId && s.semester === currentSubject.semester
    );

    if (exists) {
      setErrors(prev => ({ ...prev, subject: 'Môn học đã tồn tại trong học kỳ này' }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      subjects: [...prev.subjects, { ...currentSubject, periodsPerWeek: parseInt(currentSubject.periodsPerWeek) }]
    }));
    setCurrentSubject({ subjectId: '', semester: 1, periodsPerWeek: '', isRequired: true });
    setErrors(prev => ({ ...prev, subject: '' }));
  };

  const handleRemoveSubject = (index) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.filter((_, i) => i !== index)
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.code.trim()) newErrors.code = 'Mã chương trình là bắt buộc';
    if (!formData.name.trim()) newErrors.name = 'Tên chương trình là bắt buộc';
    if (!formData.grade) newErrors.grade = 'Khối là bắt buộc';
    if (!formData.academicYear) newErrors.academicYear = 'Năm học là bắt buộc';
    if (formData.subjects.length === 0) newErrors.subjects = 'Phải có ít nhất một môn học';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit?.(formData);
  };

  const handleSaveAndAdd = () => {
    if (!validate()) return;
    onSubmit?.(formData, true);
  };

  const getSubjectName = (subjectId) => {
    const subject = subjects.find(s => s.id === subjectId);
    return subject ? subject.subjectName : subjectId;
  };

  const groupedSubjects = formData.subjects.reduce((acc, subject) => {
    const semester = subject.semester;
    if (!acc[semester]) acc[semester] = [];
    acc[semester].push(subject);
    return acc;
  }, {});

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Mã chương trình <span className={styles.required}>*</span></label>
          <Input
            placeholder="VD: CT10-2025"
            value={formData.code}
            onChange={(e) => handleChange('code', e.target.value)}
            error={errors.code}
            disabled={mode === 'edit'}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Khối <span className={styles.required}>*</span></label>
          <Select
            placeholder="Chọn khối"
            options={gradeOptions}
            value={formData.grade}
            onChange={(val) => handleChange('grade', val)}
            error={errors.grade}
          />
        </div>

        <div className={styles.formGroupFull}>
          <label className={styles.label}>Tên chương trình <span className={styles.required}>*</span></label>
          <Input
            placeholder="VD: Chương trình Giáo dục Phổ thông 2018 - Khối 10"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={errors.name}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Năm học <span className={styles.required}>*</span></label>
          <Select
            placeholder="Chọn năm học"
            options={yearOptions}
            value={formData.academicYear}
            onChange={(val) => handleChange('academicYear', val)}
            error={errors.academicYear}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Trạng thái</label>
          <Select
            placeholder="Chọn trạng thái"
            options={statusOptions}
            value={formData.status}
            onChange={(val) => handleChange('status', val)}
          />
        </div>

        <div className={styles.formGroupFull}>
          <label className={styles.label}>Mô tả</label>
          <Textarea
            placeholder="Nhập mô tả chi tiết về chương trình giảng dạy..."
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
          />
        </div>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.subjectsSection}>
        <h3 className={styles.sectionTitle}>Danh sách môn học</h3>
        
        <div className={styles.addSubjectForm}>
          <div className={styles.addSubjectRow}>
            <div className={styles.addSubjectField}>
              <Select
                placeholder="Chọn môn học"
                options={subjectOptions}
                value={currentSubject.subjectId}
                onChange={(val) => handleSubjectChange('subjectId', val)}
              />
            </div>
            <div className={styles.addSubjectField}>
              <Select
                placeholder="Học kỳ"
                options={semesterOptions}
                value={currentSubject.semester}
                onChange={(val) => handleSubjectChange('semester', val)}
              />
            </div>
            <div className={styles.addSubjectField}>
              <Input
                type="number"
                placeholder="Số tiết/tuần"
                value={currentSubject.periodsPerWeek}
                onChange={(e) => handleSubjectChange('periodsPerWeek', e.target.value)}
                min={1}
                max={10}
              />
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              icon={PlusCircleIcon}
              onClick={handleAddSubject}
            >
              Thêm
            </Button>
          </div>
          {errors.subject && <span className={styles.error}>{errors.subject}</span>}
        </div>

        {formData.subjects.length > 0 ? (
          <div className={styles.subjectsList}>
            {Object.entries(groupedSubjects).map(([semester, semSubjects]) => (
              <div key={semester} className={styles.semesterGroup}>
                <h4 className={styles.semesterTitle}>Học kỳ {semester}</h4>
                <div className={styles.subjectsTable}>
                  <div className={styles.tableHeader}>
                    <span className={styles.colStt}>STT</span>
                    <span className={styles.colSubject}>Môn học</span>
                    <span className={styles.colPeriods}>Số tiết/tuần</span>
                    <span className={styles.colRequired}>Bắt buộc</span>
                    <span className={styles.colActions}></span>
                  </div>
                  {semSubjects.map((subject, idx) => {
                    const globalIndex = formData.subjects.findIndex(
                      s => s.subjectId === subject.subjectId && s.semester === subject.semester
                    );
                    return (
                      <div key={`${subject.subjectId}-${subject.semester}`} className={styles.tableRow}>
                        <span className={styles.colStt}>{idx + 1}</span>
                        <span className={styles.colSubject}>{getSubjectName(subject.subjectId)}</span>
                        <span className={styles.colPeriods}>{subject.periodsPerWeek} tiết</span>
                        <span className={styles.colRequired}>
                          {subject.isRequired ? 'Có' : 'Không'}
                        </span>
                        <span className={styles.colActions}>
                          <button
                            type="button"
                            className={styles.removeBtn}
                            onClick={() => handleRemoveSubject(globalIndex)}
                          >
                            <TrashIcon />
                          </button>
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className={styles.semesterSummary}>
                  <span>Tổng: {semSubjects.length} môn, {semSubjects.reduce((sum, s) => sum + s.periodsPerWeek, 0)} tiết/tuần</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptySubjects}>
            <p>Chưa có môn học nào. Thêm môn học vào danh sách.</p>
          </div>
        )}
        {errors.subjects && <span className={styles.error}>{errors.subjects}</span>}
      </div>

      <div className={styles.formActions}>
        <Button variant="secondary" onClick={onCancel} disabled={isLoading}>
          Hủy
        </Button>
        {mode === 'create' && (
          <Button
            type="button"
            variant="secondary"
            onClick={handleSaveAndAdd}
            disabled={isLoading}
            loading={isLoading}
            icon={SaveIcon}
          >
            Lưu & Thêm mới
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading}
          loading={isLoading}
          icon={SaveIcon}
        >
          Lưu
        </Button>
      </div>
    </form>
  );
};

export default CurriculumForm;
