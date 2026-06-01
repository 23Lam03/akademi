import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale,
} from 'chart.js';
import StudentLayout from '../../../components/layout/StudentLayout/StudentLayout';
import styles from './AcademicResultPage.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale
);

// Mock data - in real app this would come from API
const mockStudent = {
  id: 'hs001',
  studentCode: 'SV001',
  fullName: 'Nguyễn Văn Minh',
  className: '10A1',
  dateOfBirth: '2010-03-15',
  gender: 'Nam',
};

const semesters = [
  { value: 'HK1_2024-2025', label: 'HK1 2024-2025' },
  { value: 'HK2_2024-2025', label: 'HK2 2024-2025' },
  { value: 'HK1_2025-2026', label: 'HK1 2025-2026' },
  { value: 'HK2_2025-2026', label: 'HK2 2025-2026' },
];

const subjects = [
  { id: 'toan', name: 'Toán học', credits: 4 },
  { id: 'van', name: 'Ngữ văn', credits: 4 },
  { id: 'anh', name: 'Tiếng Anh', credits: 3 },
  { id: 'ly', name: 'Vật lý', credits: 4 },
  { id: 'hoa', name: 'Hóa học', credits: 4 },
  { id: 'sinh', name: 'Sinh học', credits: 3 },
  { id: 'su', name: 'Lịch sử', credits: 2 },
  { id: 'dia', name: 'Địa lý', credits: 2 },
  { id: 'gdcd', name: 'Giáo dục công dân', credits: 1 },
  { id: 'tin', name: 'Tin học', credits: 2 },
  { id: 'td', name: 'Thể dục', credits: 1 },
  { id: 'amnhac', name: 'Âm nhạc', credits: 1 },
];

const generateMockScores = (semester) => {
  return subjects.map(subject => {
    const baseScore = 5 + Math.random() * 5;
    return {
      ...subject,
      oralScore: +(baseScore + Math.random() * 2).toFixed(1),
      fifteenMinScore1: +(baseScore + Math.random() * 2).toFixed(1),
      fifteenMinScore2: +(baseScore + Math.random() * 2).toFixed(1),
      onePeriodScore1: +(baseScore + Math.random() * 2).toFixed(1),
      onePeriodScore2: +(baseScore + Math.random() * 2).toFixed(1),
      midtermScore: +(baseScore + Math.random() * 2).toFixed(1),
      finalScore: +(baseScore + Math.random() * 2).toFixed(1),
    };
  });
};

const calculateAverage = (scores) => {
  const total = scores.oralScore + scores.fifteenMinScore1 + scores.fifteenMinScore2 +
    scores.onePeriodScore1 + (scores.onePeriodScore2 * 2) + (scores.midtermScore * 2) +
    (scores.finalScore * 3);
  return +(total / 9).toFixed(2);
};

const getLetterGrade = (avg) => {
  if (avg >= 9) return { grade: 'A', color: 'var(--color-success)' };
  if (avg >= 8) return { grade: 'B', color: 'var(--color-primary)' };
  if (avg >= 6.5) return { grade: 'C', color: 'var(--color-info)' };
  if (avg >= 5) return { grade: 'D', color: 'var(--color-warning)' };
  return { grade: 'F', color: 'var(--color-danger)' };
};

const getConductLabel = (gpa) => {
  if (gpa >= 8.5) return { label: 'Tốt', color: 'success' };
  if (gpa >= 7.5) return { label: 'Khá', color: 'primary' };
  if (gpa >= 6.5) return { label: 'Trung bình', color: 'info' };
  return { label: 'Yếu', color: 'warning' };
};

const AcademicResultPage = () => {
  const [selectedSemester, setSelectedSemester] = useState(semesters[2].value);
  const [scores, setScores] = useState(() => generateMockScores(semesters[2].value));

  const handleSemesterChange = (e) => {
    const value = e.target.value;
    setSelectedSemester(value);
    setScores(generateMockScores(value));
  };

  const scoresWithAverage = useMemo(() => {
    return scores.map(score => ({
      ...score,
      averageScore: calculateAverage(score),
      letterGrade: getLetterGrade(calculateAverage(score)),
    }));
  }, [scores]);

  const semesterGPA = useMemo(() => {
    const totalCredits = scoresWithAverage.reduce((sum, s) => sum + s.credits, 0);
    const weightedSum = scoresWithAverage.reduce((sum, s) => sum + s.averageScore * s.credits, 0);
    return (weightedSum / totalCredits).toFixed(2);
  }, [scoresWithAverage]);

  const semesterLetterGrade = getLetterGrade(parseFloat(semesterGPA));
  const semesterConduct = getConductLabel(parseFloat(semesterGPA));

  // GPA over semesters data for line chart
  const gpaTrendData = {
    labels: ['HK1 2024-2025', 'HK2 2024-2025', 'HK1 2025-2026', 'HK2 2025-2026'],
    datasets: [
      {
        label: 'GPA',
        data: [7.8, 8.1, 8.5, null],
        borderColor: '#6366F1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#6366F1',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const gpaChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderRadius: 8,
        callbacks: {
          label: (context) => `GPA: ${context.parsed.y}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 5,
        max: 10,
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
        ticks: { stepSize: 1 },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  // Subject scores data for bar chart
  const subjectScoresData = {
    labels: scoresWithAverage.map(s => s.name),
    datasets: [
      {
        label: 'Điểm TB',
        data: scoresWithAverage.map(s => s.averageScore),
        backgroundColor: scoresWithAverage.map(s => s.letterGrade.color),
        borderColor: scoresWithAverage.map(s => s.letterGrade.color),
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const subjectChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderRadius: 8,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 0,
        max: 10,
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
      },
      x: {
        grid: { display: false },
        ticks: { maxRotation: 45, minRotation: 45 },
      },
    },
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <StudentLayout>
      <div className={styles.page}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link to="/student/dashboard">Trang chủ</Link>
          <span className={styles.separator}>/</span>
          <Link to="/student/academic-result">Học sinh</Link>
          <span className={styles.separator}>/</span>
          <span className={styles.current}>Kết quả học tập</span>
        </nav>

        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Kết quả học tập</h1>
          <button className={styles.printButton} onClick={handlePrint}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            In báo cáo
          </button>
        </div>

        {/* KPI Row */}
        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Điểm TB học kỳ</span>
              <span className={styles.kpiValue}>{semesterGPA}</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                <line x1="12" y1="20" x2="12" y2="10" />
                <line x1="18" y1="20" x2="18" y2="4" />
                <line x1="6" y1="20" x2="6" y2="16" />
              </svg>
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Điểm TB năm</span>
              <span className={styles.kpiValue}>8.13</span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Xếp loại</span>
              <span className={styles.kpiValue} style={{ color: semesterLetterGrade.color }}>
                {semesterLetterGrade.grade}
              </span>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiLabel}>Hạnh kiểm</span>
              <span className={`${styles.kpiValue} ${styles[semesterConduct.color]}`}>
                {semesterConduct.label}
              </span>
            </div>
          </div>
        </div>

        {/* Semester Selector */}
        <div className={styles.semesterSelector}>
          <label htmlFor="semester">Chọn học kỳ:</label>
          <select
            id="semester"
            value={selectedSemester}
            onChange={handleSemesterChange}
            className={styles.select}
          >
            {semesters.map(sem => (
              <option key={sem.value} value={sem.value}>{sem.label}</option>
            ))}
          </select>
        </div>

        {/* Report Card Section */}
        <div className={styles.reportCard}>
          <div className={styles.reportCardHeader}>
            <h2>Bảng điểm học kỳ</h2>
            <span className={styles.semesterBadge}>{semesters.find(s => s.value === selectedSemester)?.label}</span>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Môn học</th>
                  <th>Điểm miệng</th>
                  <th>15 phút</th>
                  <th>1 tiết</th>
                  <th>Giữa kỳ</th>
                  <th>Cuối kỳ</th>
                  <th>Điểm TB</th>
                  <th>Xếp loại</th>
                </tr>
              </thead>
              <tbody>
                {scoresWithAverage.map((score, index) => (
                  <tr key={score.id}>
                    <td>{index + 1}</td>
                    <td className={styles.subjectName}>{score.name}</td>
                    <td>{score.oralScore}</td>
                    <td>{Math.max(score.fifteenMinScore1, score.fifteenMinScore2).toFixed(1)}</td>
                    <td>{Math.max(score.onePeriodScore1, score.onePeriodScore2).toFixed(1)}</td>
                    <td>{score.midtermScore}</td>
                    <td>{score.finalScore}</td>
                    <td className={styles.averageScore}>{score.averageScore}</td>
                    <td>
                      <span
                        className={styles.gradeBadge}
                        style={{ backgroundColor: score.letterGrade.color }}
                      >
                        {score.letterGrade.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="2" className={styles.footerLabel}>Tổng kết</td>
                  <td colSpan="5"></td>
                  <td className={styles.footerGPA}>{semesterGPA}</td>
                  <td>
                    <span
                      className={styles.gradeBadge}
                      style={{ backgroundColor: semesterLetterGrade.color }}
                    >
                      {semesterLetterGrade.grade}
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Charts Section */}
        <div className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Tiến bộ học tập</h3>
            <p className={styles.chartSubtitle}>GPA qua các học kỳ</p>
            <div className={styles.chartContainer}>
              <Line data={gpaTrendData} options={gpaChartOptions} />
            </div>
          </div>

          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Điểm từng môn</h3>
            <p className={styles.chartSubtitle}>So sánh điểm trung bình các môn học</p>
            <div className={styles.chartContainerBar}>
              <Bar data={subjectScoresData} options={subjectChartOptions} />
            </div>
          </div>
        </div>

        {/* GPA Widget */}
        <div className={styles.gpaWidget}>
          <div className={styles.gpaMain}>
            <span className={styles.gpaLabel}>GPA Học kỳ</span>
            <span className={styles.gpaValue}>{semesterGPA}</span>
            <span
              className={styles.gpaGrade}
              style={{ color: semesterLetterGrade.color }}
            >
              {semesterLetterGrade.grade}
            </span>
          </div>
          <div className={styles.gpaStats}>
            <div className={styles.gpaStat}>
              <span className={styles.gpaStatValue}>36</span>
              <span className={styles.gpaStatLabel}>Tín chỉ tích lũy</span>
            </div>
            <div className={styles.gpaStat}>
              <span className={styles.gpaStatValue}>#5/40</span>
              <span className={styles.gpaStatLabel}>Xếp hạng lớp</span>
            </div>
            <div className={styles.gpaStat}>
              <span className={styles.gpaStatValue}>Top 15%</span>
              <span className={styles.gpaStatLabel}>Xếp hạng khối</span>
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default AcademicResultPage;
