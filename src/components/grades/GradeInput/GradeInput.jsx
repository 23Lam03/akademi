import { useState, useMemo } from 'react';
import { Button } from '../../ui';
import styles from './GradeInput.module.css';

// Icons
const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const GradeInput = ({
  students = [],
  subjectId,
  classId,
  onSubmit,
  isLoading = false,
}) => {
  // Initialize scores state for all students
  const [scores, setScores] = useState(() => {
    const initial = {};
    students.forEach(student => {
      initial[student.id] = {
        oralScore: '',
        fifteenMinScore1: '',
        fifteenMinScore2: '',
        onePeriodScore1: '',
        onePeriodScore2: '',
        midtermScore: '',
        finalScore: '',
      };
    });
    return initial;
  });

  // Calculate average for a student
  const calculateAverage = (studentId) => {
    const s = scores[studentId];
    if (!s) return 0;

    const M = parseFloat(s.oralScore) || 0;
    const P1 = parseFloat(s.fifteenMinScore1) || 0;
    const P2 = parseFloat(s.fifteenMinScore2) || 0;
    const T1 = parseFloat(s.onePeriodScore1) || 0;
    const T2 = parseFloat(s.onePeriodScore2) || 0;
    const G = parseFloat(s.midtermScore) || 0;
    const F = parseFloat(s.finalScore) || 0;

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

  // Handle score change
  const handleScoreChange = (studentId, field, value) => {
    // Validate score range
    if (value !== '') {
      const numValue = parseFloat(value);
      if (isNaN(numValue) || numValue < 0 || numValue > 10) {
        return;
      }
    }

    setScores(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value,
      },
    }));
  };

  // Count filled rows
  const filledCount = useMemo(() => {
    return students.filter(student => {
      const s = scores[student.id];
      return s && (
        s.oralScore !== '' ||
        s.fifteenMinScore1 !== '' ||
        s.fifteenMinScore2 !== '' ||
        s.onePeriodScore1 !== '' ||
        s.onePeriodScore2 !== '' ||
        s.midtermScore !== '' ||
        s.finalScore !== ''
      );
    }).length;
  }, [scores, students]);

  // Handle submit
  const handleSubmit = () => {
    const data = students.map(student => ({
      studentId: student.id,
      subjectId,
      classId: student.classId,
      ...scores[student.id],
      averageScore: calculateAverage(student.id),
      letterGrade: getLetterGrade(calculateAverage(student.id)),
    }));

    onSubmit?.(data);
  };

  // Get grade badge class
  const getGradeBadgeClass = (letterGrade) => {
    switch (letterGrade) {
      case 'A': return styles.gradeA;
      case 'B': return styles.gradeB;
      case 'C': return styles.gradeC;
      case 'D': return styles.gradeD;
      case 'F': return styles.gradeF;
      default: return '';
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h3 className={styles.title}>Nhập điểm hàng loạt</h3>
          <span className={styles.rowCount}>
            Đã nhập {filledCount} / {students.length} học sinh
          </span>
        </div>
        <div className={styles.headerRight}>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={filledCount === 0 || isLoading}
            loading={isLoading}
          >
            <SaveIcon />
            <span>Lưu tất cả</span>
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.sttCell}>STT</th>
              <th className={styles.studentCell}>Họ tên</th>
              <th className={styles.scoreCell}>Miệng</th>
              <th className={styles.scoreCell}>15p 1</th>
              <th className={styles.scoreCell}>15p 2</th>
              <th className={styles.scoreCell}>1 tiết 1</th>
              <th className={styles.scoreCell}>1 tiết 2</th>
              <th className={styles.scoreCell}>Giữa kỳ</th>
              <th className={styles.scoreCell}>Cuối kỳ</th>
              <th className={styles.avgCell}>TB</th>
              <th className={styles.gradeCell}>Loại</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => {
              const avg = calculateAverage(student.id);
              const grade = getLetterGrade(avg);

              return (
                <tr key={student.id}>
                  <td className={styles.sttCell}>{index + 1}</td>
                  <td className={styles.studentCell}>
                    <div className={styles.studentInfo}>
                      <span className={styles.studentName}>{student.fullName}</span>
                      <span className={styles.studentCode}>{student.studentCode}</span>
                    </div>
                  </td>
                  <td className={styles.scoreCell}>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={scores[student.id]?.oralScore || ''}
                      onChange={(e) => handleScoreChange(student.id, 'oralScore', e.target.value)}
                      className={styles.scoreInput}
                      placeholder="0-10"
                    />
                  </td>
                  <td className={styles.scoreCell}>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={scores[student.id]?.fifteenMinScore1 || ''}
                      onChange={(e) => handleScoreChange(student.id, 'fifteenMinScore1', e.target.value)}
                      className={styles.scoreInput}
                      placeholder="0-10"
                    />
                  </td>
                  <td className={styles.scoreCell}>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={scores[student.id]?.fifteenMinScore2 || ''}
                      onChange={(e) => handleScoreChange(student.id, 'fifteenMinScore2', e.target.value)}
                      className={styles.scoreInput}
                      placeholder="0-10"
                    />
                  </td>
                  <td className={styles.scoreCell}>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={scores[student.id]?.onePeriodScore1 || ''}
                      onChange={(e) => handleScoreChange(student.id, 'onePeriodScore1', e.target.value)}
                      className={styles.scoreInput}
                      placeholder="0-10"
                    />
                  </td>
                  <td className={styles.scoreCell}>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={scores[student.id]?.onePeriodScore2 || ''}
                      onChange={(e) => handleScoreChange(student.id, 'onePeriodScore2', e.target.value)}
                      className={styles.scoreInput}
                      placeholder="0-10"
                    />
                  </td>
                  <td className={styles.scoreCell}>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={scores[student.id]?.midtermScore || ''}
                      onChange={(e) => handleScoreChange(student.id, 'midtermScore', e.target.value)}
                      className={styles.scoreInput}
                      placeholder="0-10"
                    />
                  </td>
                  <td className={styles.scoreCell}>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={scores[student.id]?.finalScore || ''}
                      onChange={(e) => handleScoreChange(student.id, 'finalScore', e.target.value)}
                      className={styles.scoreInput}
                      placeholder="0-10"
                    />
                  </td>
                  <td className={styles.avgCell}>
                    <span className={styles.avgValue}>{avg > 0 ? avg.toFixed(1) : '-'}</span>
                  </td>
                  <td className={styles.gradeCell}>
                    {avg > 0 && (
                      <span className={`${styles.gradeBadge} ${getGradeBadgeClass(grade)}`}>
                        {grade}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {students.length === 0 && (
        <div className={styles.emptyState}>
          <p>Không có học sinh nào trong lớp</p>
        </div>
      )}
    </div>
  );
};

export default GradeInput;
