import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Radar, Line, Bar } from 'react-chartjs-2';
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
import styles from './PerformancePage.module.css';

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

// Mock data
const mockStudent = {
  id: 'hs001',
  fullName: 'Nguyễn Văn Minh',
  className: '10A1',
};

const subjects = [
  { id: 'toan', name: 'Toán', score: 8.5 },
  { id: 'van', name: 'Ngữ văn', score: 8.2 },
  { id: 'anh', name: 'Tiếng Anh', score: 8.8 },
  { id: 'ly', name: 'Vật lý', score: 7.9 },
  { id: 'hoa', name: 'Hóa học', score: 8.1 },
  { id: 'sinh', name: 'Sinh học', score: 7.5 },
  { id: 'su', name: 'Lịch sử', score: 7.2 },
  { id: 'dia', name: 'Địa lý', score: 7.8 },
];

const classAverageScores = {
  toan: 7.2,
  van: 7.5,
  anh: 7.8,
  ly: 7.0,
  hoa: 7.3,
  sinh: 7.1,
  su: 7.4,
  dia: 7.2,
};

const semesterGPAs = [
  { semester: 'HK1 2024-2025', gpa: 7.8 },
  { semester: 'HK2 2024-2025', gpa: 8.1 },
  { semester: 'HK1 2025-2026', gpa: 8.5 },
  { semester: 'HK2 2025-2026', gpa: null },
];

const PerformancePage = () => {
  const currentGPA = semesterGPAs[2].gpa;
  const classRank = 5;
  const gradeRank = 45;
  const totalStudents = 400;
  const passedSubjects = 12;
  const totalSubjects = 12;

  const { topSubjects, bottomSubjects, improvements } = useMemo(() => {
    const sorted = [...subjects].sort((a, b) => b.score - a.score);
    return {
      topSubjects: sorted.slice(0, 3),
      bottomSubjects: sorted.slice(-3).reverse(),
      improvements: sorted.filter(s => s.score < 7.5).map(s => s.name),
    };
  }, []);

  const overallGrade = useMemo(() => {
    if (currentGPA >= 9) return { grade: 'A', color: 'var(--color-success)', label: 'Xuất sắc' };
    if (currentGPA >= 8) return { grade: 'B', color: 'var(--color-primary)', label: 'Giỏi' };
    if (currentGPA >= 6.5) return { grade: 'C', color: 'var(--color-info)', label: 'Khá' };
    if (currentGPA >= 5) return { grade: 'D', color: 'var(--color-warning)', label: 'Trung bình' };
    return { grade: 'F', color: 'var(--color-danger)', label: 'Yếu' };
  }, [currentGPA]);

  // Radar chart data for 8 subjects
  const radarData = {
    labels: subjects.map(s => s.name),
    datasets: [
      {
        label: 'Điểm của bạn',
        data: subjects.map(s => s.score),
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        borderColor: '#6366F1',
        borderWidth: 2,
        pointBackgroundColor: '#6366F1',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      },
      {
        label: 'Trung bình lớp',
        data: subjects.map(s => classAverageScores[s.id]),
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderColor: '#10B981',
        borderWidth: 2,
        pointBackgroundColor: '#10B981',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      },
    ],
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 10,
        min: 0,
        ticks: {
          stepSize: 2,
          backdropColor: 'transparent',
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        pointLabels: {
          font: {
            size: 12,
          },
        },
      },
    },
  };

  // Line chart data for GPA trend
  const lineData = {
    labels: semesterGPAs.map(s => s.semester),
    datasets: [
      {
        label: 'GPA',
        data: semesterGPAs.map(s => s.gpa),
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

  const lineOptions = {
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
        min: 5,
        max: 10,
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  // Bar chart data for semester comparison
  const barData = {
    labels: subjects.map(s => s.name),
    datasets: [
      {
        label: 'HK1 2024-2025',
        data: subjects.map(s => +(s.score - 0.3 + Math.random() * 0.5).toFixed(1)),
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderColor: '#6366F1',
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: 'HK2 2024-2025',
        data: subjects.map(s => +(s.score - 0.1 + Math.random() * 0.3).toFixed(1)),
        backgroundColor: 'rgba(16, 185, 129, 0.7)',
        borderColor: '#10B981',
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: 'HK1 2025-2026',
        data: subjects.map(s => s.score),
        backgroundColor: 'rgba(245, 158, 11, 0.7)',
        borderColor: '#F59E0B',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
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

  const handleExport = () => {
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
          <span className={styles.current}>Xếp loại học tập</span>
        </nav>

        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Phân tích học tập</h1>
          <button className={styles.exportButton} onClick={handleExport}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Xuất báo cáo
          </button>
        </div>

        {/* Ranking Section */}
        <div className={styles.rankingSection}>
          <div className={styles.rankCard}>
            <div className={styles.rankIcon} style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2">
                <path d="M12 15l-2 5l9-13h-6l2-5l-9 13h6z" />
              </svg>
            </div>
            <div className={styles.rankContent}>
              <span className={styles.rankLabel}>Xếp hạng lớp</span>
              <span className={styles.rankValue}>#{classRank}/40</span>
            </div>
          </div>

          <div className={styles.rankCard}>
            <div className={styles.rankIcon} style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div className={styles.rankContent}>
              <span className={styles.rankLabel}>Xếp hạng khối</span>
              <span className={styles.rankValue}>#{gradeRank}/{totalStudents}</span>
            </div>
          </div>

          <div className={styles.rankCard}>
            <div className={styles.rankIcon} style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div className={styles.rankContent}>
              <span className={styles.rankLabel}>Điểm TB</span>
              <span className={styles.rankValue}>{currentGPA}</span>
            </div>
          </div>

          <div className={styles.rankCard}>
            <div className={styles.rankIcon} style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div className={styles.rankContent}>
              <span className={styles.rankLabel}>Số môn đạt</span>
              <span className={styles.rankValue}>{passedSubjects}/{totalSubjects}</span>
            </div>
          </div>

          <div className={styles.gradeBadge}>
            <span className={styles.gradeLetter} style={{ color: overallGrade.color }}>
              {overallGrade.grade}
            </span>
            <span className={styles.gradeLabel}>{overallGrade.label}</span>
          </div>
        </div>

        {/* Charts Grid */}
        <div className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Biểu đồ Radar</h3>
            <p className={styles.chartSubtitle}>So sánh điểm các môn với trung bình lớp</p>
            <div className={styles.chartContainer}>
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>

          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Tiến bộ theo thời gian</h3>
            <p className={styles.chartSubtitle}>GPA qua các học kỳ</p>
            <div className={styles.chartContainerLine}>
              <Line data={lineData} options={lineOptions} />
            </div>
          </div>

          <div className={styles.chartCardWide}>
            <h3 className={styles.chartTitle}>So sánh theo học kỳ</h3>
            <p className={styles.chartSubtitle}>Điểm từng môn qua các học kỳ</p>
            <div className={styles.chartContainerBar}>
              <Bar data={barData} options={barOptions} />
            </div>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className={styles.analysisSection}>
          <div className={styles.analysisCard}>
            <div className={styles.analysisHeader}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <h3>Môn học xuất sắc</h3>
            </div>
            <div className={styles.subjectList}>
              {topSubjects.map((subject, index) => (
                <div key={subject.id} className={styles.subjectItem}>
                  <span className={styles.subjectRank}>#{index + 1}</span>
                  <span className={styles.subjectName}>{subject.name}</span>
                  <span className={styles.subjectScore} style={{ color: 'var(--color-success)' }}>
                    {subject.score}
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.classCompare}>
              <span className={styles.compareLabel}>So với TB lớp:</span>
              <span className={styles.compareValue} style={{ color: 'var(--color-success)' }}>
                +{(topSubjects[0].score - classAverageScores[topSubjects[0].id]).toFixed(1)} điểm
              </span>
            </div>
          </div>

          <div className={styles.analysisCard}>
            <div className={styles.analysisHeader}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <h3>Cần cải thiện</h3>
            </div>
            <div className={styles.subjectList}>
              {bottomSubjects.map((subject, index) => (
                <div key={subject.id} className={styles.subjectItem}>
                  <span className={styles.subjectRank}>#{subjects.length - index}</span>
                  <span className={styles.subjectName}>{subject.name}</span>
                  <span className={styles.subjectScore} style={{ color: 'var(--color-warning)' }}>
                    {subject.score}
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.classCompare}>
              <span className={styles.compareLabel}>So với TB lớp:</span>
              <span className={styles.compareValue} style={{ color: 'var(--color-warning)' }}>
                {(bottomSubjects[bottomSubjects.length - 1].score - classAverageScores[bottomSubjects[bottomSubjects.length - 1].id]).toFixed(1)} điểm
              </span>
            </div>
          </div>
        </div>

        {/* Progress Over Time */}
        <div className={styles.progressSection}>
          <h3 className={styles.sectionTitle}>Tiến bộ qua các học kỳ</h3>
          <div className={styles.progressGrid}>
            {semesterGPAs.slice(0, 3).map((semester, index) => (
              <div key={semester.semester} className={styles.progressCard}>
                <div className={styles.progressHeader}>
                  <span className={styles.progressSemester}>{semester.semester}</span>
                  <span
                    className={`${styles.progressTrend} ${
                      index > 0 && semester.gpa > semesterGPAs[index - 1].gpa
                        ? styles.trendUp
                        : index > 0 && semester.gpa < semesterGPAs[index - 1].gpa
                        ? styles.trendDown
                        : ''
                    }`}
                  >
                    {index > 0 && semester.gpa > semesterGPAs[index - 1].gpa && (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="18 15 12 9 6 15" />
                        </svg>
                        +{(semester.gpa - semesterGPAs[index - 1].gpa).toFixed(1)}
                      </>
                    )}
                    {index > 0 && semester.gpa < semesterGPAs[index - 1].gpa && (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                        {(semester.gpa - semesterGPAs[index - 1].gpa).toFixed(1)}
                      </>
                    )}
                    {index === 0 && <span className={styles.progressBaseline}>-</span>}
                  </span>
                </div>
                <div className={styles.progressGPA}>{semester.gpa}</div>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${semester.gpa * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className={styles.recommendationsSection}>
          <h3 className={styles.sectionTitle}>Đề xuất cải thiện</h3>
          <div className={styles.recommendationsGrid}>
            {improvements.length > 0 && (
              <div className={styles.recommendationCard}>
                <div className={styles.recommendationIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                </div>
                <div className={styles.recommendationContent}>
                  <h4>Cải thiện: {improvements.join(', ')}</h4>
                  <p>
                    Nên dành thêm thời gian ôn tập các môn này. Hãy chú ý đến việc nắm vững lý thuyết
                    và làm bài tập thường xuyên để cải thiện điểm số.
                  </p>
                </div>
              </div>
            )}

            <div className={styles.recommendationCard}>
              <div className={styles.recommendationIcon} style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className={styles.recommendationContent}>
                <h4>Duy trì phong độ</h4>
                <p>
                  Bạn đang có kết quả học tập tốt ở các môn {topSubjects.map(s => s.name).join(', ')}.
                  Hãy tiếp tục duy trì và phát huy những thế mạnh này.
                </p>
              </div>
            </div>

            <div className={styles.recommendationCard}>
              <div className={styles.recommendationIcon} style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div className={styles.recommendationContent}>
                <h4>Lên kế hoạch học tập</h4>
                <p>
                  Hãy lập kế hoạch ôn tập hợp lý, phân bổ thời gian đều cho các môn.
                  Đặc biệt chú trọng ôn tập trước các kỳ thi giữa kỳ và cuối kỳ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default PerformancePage;
