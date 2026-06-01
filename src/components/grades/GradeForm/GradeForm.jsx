import { useState, useEffect } from 'react';
import { Button, Select } from '../../ui';
import styles from './GradeForm.module.css';

// Icons
const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

const GradeForm = ({
  initialData = null,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = 'create', // 'create' | 'edit'
  students = [],
  subjects = [],
  semesters = ['HK1', 'HK2'],
  academicYears = ['2024-2025', '2025-2026'],
}) => {
  const [formData, setFormData] = useState({
    studentId: '',
    subjectId: '',
    semester: 'HK1',
    academicYear: '2025-2026',
    oralScore: '',
    fifteenMinScore1: '',
    fifteenMinScore2: '',
    onePeriodScore1: '',
    onePeriodScore2: '',
    midtermScore: '',
    finalScore: '',
  });

  const [errors, setErrors] = useState({});

  // Load initial data
  useEffect(() => {
    if (initialData) {
      setFormData({
        studentId: initialData.studentId || '',
        subjectId: initialData.subjectId || '',
        semester: initialData.semester || 'HK1',
        academicYear: initialData.academicYear || '2025-2026',
        oralScore: initialData.oralScore ?? '',
        fifteenMinScore1: initialData.fifteenMinScore1 ?? '',
        fifteenMinScore2: initialData.fifteenMinScore2 ?? '',
        onePeriodScore1: initialData.onePeriodScore1 ?? '',
        onePeriodScore2: initialData.onePeriodScore2 ?? '',
        midtermScore: initialData.midtermScore ?? '',
        finalScore: initialData.finalScore ?? '',
      });
    }
  }, [initialData]);

  // Calculate average score
  const calculateAverage = () => {
    const { oralScore, fifteenMinScore1, fifteenMinScore2, onePeriodScore1, onePeriodScore2, midtermScore, finalScore } = formData;
    
    const M = parseFloat(oralScore) || 0;
    const P1 = parseFloat(fifteenMinScore1) || 0;
    const P2 = parseFloat(fifteenMinScore2) || 0;
    const T1 = parseFloat(onePeriodScore1) || 0;
    const T2 = parseFloat(onePeriodScore2) || 0;
    const G = parseFloat(midtermScore) || 0;
    const F = parseFloat(finalScore) || 0;

    // Công thức: (M + P1 + P2 + T1 + T2*2 + G*2 + F*3) / 9
    if (M || P1 || P2 || T1 || T2 || G || F) {
      return +((M + P1 + P2 + T1 + (T2 * 2) + (G * 2) + (F * 3)) / 9).toFixed(2);
    }
    return 0;
  };

  // Get letter grade
  const getLetterGrade = (avg) => {
    if (avg >= 9) return 'A';
    if (avg >= 8) return 'B';
    if (avg >= 6.5) return 'C';
    if (avg >= 5) return 'D';
    return 'F';
  };

  // Handle input change
  const handleChange = (field, value) => {
    // Validate score range
    if (['oralScore', 'fifteenMinScore1', 'fifteenMinScore2', 'onePeriodScore1', 'onePeriodScore2', 'midtermScore', 'finalScore'].includes(field)) {
      const numValue = parseFloat(value);
      if (value !== '' && (isNaN(numValue) || numValue < 0 || numValue > 10)) {
        setErrors(prev => ({ ...prev, [field]: 'Điểm phải từ 0 đến 10' }));
      } else {
        setErrors(prev => ({ ...prev, [field]: null }));
      }
    }
    
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    const newErrors = {};
    if (!formData.studentId) newErrors.studentId = 'Vui lòng chọn học sinh';
    if (!formData.subjectId) newErrors.subjectId = 'Vui lòng chọn môn học';

    // Validate scores
    const scoreFields = ['oralScore', 'fifteenMinScore1', 'fifteenMinScore2', 'onePeriodScore1', 'onePeriodScore2', 'midtermScore', 'finalScore'];
    scoreFields.forEach(field => {
      const value = parseFloat(formData[field]);
      if (formData[field] !== '' && (isNaN(value) || value < 0 || value > 10)) {
        newErrors[field] = 'Điểm phải từ 0 đến 10';
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const averageScore = calculateAverage();
    const letterGrade = getLetterGrade(averageScore);

    onSubmit?.({
      ...formData,
      averageScore,
      letterGrade,
      rank: initialData?.rank || 1,
    });
  };

  // Student options
  const studentOptions = [
    { value: '', label: 'Chọn học sinh' },
    ...students.map(s => ({ value: s.id, label: `${s.fullName} - ${s.studentCode}` })),
  ];

  // Subject options
  const subjectOptions = [
    { value: '', label: 'Chọn môn học' },
    ...subjects.map(s => ({ value: s.id, label: s.subjectName })),
  ];

  // Semester options
  const semesterOptions = [
    { value: 'HK1', label: 'Học kỳ 1' },
    { value: 'HK2', label: 'Học kỳ 2' },
  ];

  // Year options
  const yearOptions = academicYears.map(y => ({ value: y, label: y }));

  const averageScore = calculateAverage();
  const letterGrade = getLetterGrade(averageScore);

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        {/* Student */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Học sinh <span className={styles.required}>*</span>
          </label>
          <Select
            value={formData.studentId}
            onChange={(value) => handleChange('studentId', value)}
            options={studentOptions}
            placeholder="Chọn học sinh"
            disabled={mode === 'edit' || isLoading}
            error={errors.studentId}
          />
          {errors.studentId && <span className={styles.error}>{errors.studentId}</span>}
        </div>

        {/* Subject */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Môn học <span className={styles.required}>*</span>
          </label>
          <Select
            value={formData.subjectId}
            onChange={(value) => handleChange('subjectId', value)}
            options={subjectOptions}
            placeholder="Chọn môn học"
            disabled={mode === 'edit' || isLoading}
            error={errors.subjectId}
          />
          {errors.subjectId && <span className={styles.error}>{errors.subjectId}</span>}
        </div>

        {/* Semester */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Học kỳ</label>
          <Select
            value={formData.semester}
            onChange={(value) => handleChange('semester', value)}
            options={semesterOptions}
            disabled={isLoading}
          />
        </div>

        {/* Academic Year */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Năm học</label>
          <Select
            value={formData.academicYear}
            onChange={(value) => handleChange('academicYear', value)}
            options={yearOptions}
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Score inputs */}
      <div className={styles.scoresSection}>
        <h3 className={styles.sectionTitle}>Điểm số</h3>
        <div className={styles.scoresGrid}>
          {/* Oral Score */}
          <div className={styles.scoreGroup}>
            <label className={styles.scoreLabel}>Miệng</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.oralScore}
              onChange={(e) => handleChange('oralScore', e.target.value)}
              className={`${styles.scoreInput} ${errors.oralScore ? styles.inputError : ''}`}
              placeholder="0-10"
              disabled={isLoading}
            />
            {errors.oralScore && <span className={styles.error}>{errors.oralScore}</span>}
          </div>

          {/* 15 Min Score 1 */}
          <div className={styles.scoreGroup}>
            <label className={styles.scoreLabel}>15 phút 1</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.fifteenMinScore1}
              onChange={(e) => handleChange('fifteenMinScore1', e.target.value)}
              className={`${styles.scoreInput} ${errors.fifteenMinScore1 ? styles.inputError : ''}`}
              placeholder="0-10"
              disabled={isLoading}
            />
            {errors.fifteenMinScore1 && <span className={styles.error}>{errors.fifteenMinScore1}</span>}
          </div>

          {/* 15 Min Score 2 */}
          <div className={styles.scoreGroup}>
            <label className={styles.scoreLabel}>15 phút 2</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.fifteenMinScore2}
              onChange={(e) => handleChange('fifteenMinScore2', e.target.value)}
              className={`${styles.scoreInput} ${errors.fifteenMinScore2 ? styles.inputError : ''}`}
              placeholder="0-10"
              disabled={isLoading}
            />
            {errors.fifteenMinScore2 && <span className={styles.error}>{errors.fifteenMinScore2}</span>}
          </div>

          {/* 1 Period Score 1 */}
          <div className={styles.scoreGroup}>
            <label className={styles.scoreLabel}>1 tiết 1</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.onePeriodScore1}
              onChange={(e) => handleChange('onePeriodScore1', e.target.value)}
              className={`${styles.scoreInput} ${errors.onePeriodScore1 ? styles.inputError : ''}`}
              placeholder="0-10"
              disabled={isLoading}
            />
            {errors.onePeriodScore1 && <span className={styles.error}>{errors.onePeriodScore1}</span>}
          </div>

          {/* 1 Period Score 2 */}
          <div className={styles.scoreGroup}>
            <label className={styles.scoreLabel}>1 tiết 2</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.onePeriodScore2}
              onChange={(e) => handleChange('onePeriodScore2', e.target.value)}
              className={`${styles.scoreInput} ${errors.onePeriodScore2 ? styles.inputError : ''}`}
              placeholder="0-10"
              disabled={isLoading}
            />
            {errors.onePeriodScore2 && <span className={styles.error}>{errors.onePeriodScore2}</span>}
          </div>

          {/* Midterm Score */}
          <div className={styles.scoreGroup}>
            <label className={styles.scoreLabel}>Giữa kỳ</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.midtermScore}
              onChange={(e) => handleChange('midtermScore', e.target.value)}
              className={`${styles.scoreInput} ${errors.midtermScore ? styles.inputError : ''}`}
              placeholder="0-10"
              disabled={isLoading}
            />
            {errors.midtermScore && <span className={styles.error}>{errors.midtermScore}</span>}
          </div>

          {/* Final Score */}
          <div className={styles.scoreGroup}>
            <label className={styles.scoreLabel}>Cuối kỳ</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.finalScore}
              onChange={(e) => handleChange('finalScore', e.target.value)}
              className={`${styles.scoreInput} ${errors.finalScore ? styles.inputError : ''}`}
              placeholder="0-10"
              disabled={isLoading}
            />
            {errors.finalScore && <span className={styles.error}>{errors.finalScore}</span>}
          </div>
        </div>
      </div>

      {/* Average Score Display */}
      <div className={styles.averageSection}>
        <div className={styles.averageInfo}>
          <InfoIcon />
          <span>Công thức tính: (M + P1 + P2 + T1 + T2×2 + G×2 + F×3) / 9</span>
        </div>
        <div className={styles.averageResult}>
          <div className={styles.averageItem}>
            <span className={styles.averageLabel}>Điểm trung bình:</span>
            <span className={styles.averageValue}>{averageScore.toFixed(2)}</span>
          </div>
          <div className={styles.averageItem}>
            <span className={styles.averageLabel}>Xếp loại:</span>
            <span className={`${styles.gradeBadge} ${styles[`grade${letterGrade}`]}`}>
              {letterGrade}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className={styles.formActions}>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          <CloseIcon />
          <span>Hủy</span>
        </Button>
        <Button type="submit" variant="primary" loading={isLoading}>
          <SaveIcon />
          <span>{mode === 'create' ? 'Lưu' : 'Cập nhật'}</span>
        </Button>
      </div>
    </form>
  );
};

export default GradeForm;
