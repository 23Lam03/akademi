import { useState, useMemo } from 'react';
import { Line, Bar, Pie } from 'react-chartjs-2';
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
  Filler
} from 'chart.js';
import { Card, Badge, Select } from '../../../../components/ui';
import { mockScores } from '../../../../data/mock/mockScores';
import styles from './StudentAcademic.module.css';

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
  Filler
);

const TrendingUpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const AwardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

const StudentAcademic = ({ studentId, studentName }) => {
  const [selectedSemester, setSelectedSemester] = useState('all');

  const studentScores = useMemo(() => {
    return mockScores.filter(score => score.studentId === studentId);
  }, [studentId]);

  const semesters = useMemo(() => {
    const unique = [...new Set(studentScores.map(s => s.semester))];
    return unique.sort();
  }, [studentScores]);

  const filteredScores = useMemo(() => {
    if (selectedSemester === 'all') return studentScores;
    return studentScores.filter(score => score.semester === selectedSemester);
  }, [studentScores, selectedSemester]);

  const averageBySemester = useMemo(() => {
    const bySem = {};
    semesters.forEach(sem => {
      const semScores = studentScores.filter(s => s.semester === sem);
      if (semScores.length > 0) {
        const avg = semScores.reduce((sum, s) => sum + s.averageScore, 0) / semScores.length;
        bySem[sem] = +avg.toFixed(1);
      }
    });
    return bySem;
  }, [studentScores, semesters]);

  const averageBySubject = useMemo(() => {
    const bySubject = {};
    filteredScores.forEach(score => {
      if (!bySubject[score.subjectName]) {
        bySubject[score.subjectName] = [];
      }
      bySubject[score.subjectName].push(score.averageScore);
    });

    const result = {};
    Object.keys(bySubject).forEach(subject => {
      const scores = bySubject[subject];
      result[subject] = +(scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
    });
    return result;
  }, [filteredScores]);

  const ratingDistribution = useMemo(() => {
    const distribution = { 'Giỏi': 0, 'Khá': 0, 'Trung bình khá': 0, 'Trung bình': 0, 'Yếu': 0 };
    studentScores.forEach(score => {
      if (distribution.hasOwnProperty(score.rank)) {
        distribution[score.rank]++;
      }
    });
    return distribution;
  }, [studentScores]);

  const overallAverage = useMemo(() => {
    if (studentScores.length === 0) return 0;
    return +(studentScores.reduce((sum, s) => sum + s.averageScore, 0) / studentScores.length).toFixed(1);
  }, [studentScores]);

  const getRatingVariant = (rank) => {
    switch (rank) {
      case 'Giỏi': return 'success';
      case 'Khá': return 'info';
      case 'Trung bình khá': return 'warning';
      case 'Trung bình': return 'secondary';
      case 'Yếu': return 'danger';
      default: return 'default';
    }
  };

  const progressChartData = {
    labels: semesters.map(sem => `Học kỳ ${sem.replace('HK', 'HK ')}`),
    datasets: [
      {
        label: 'Điểm trung bình',
        data: semesters.map(sem => averageBySemester[sem] || 0),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const progressChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: { size: 14, weight: '600' },
        bodyFont: { size: 13 },
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            return `Điểm TB: ${context.raw}`;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 5,
        max: 10,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          stepSize: 1,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const subjectChartData = {
    labels: Object.keys(averageBySubject),
    datasets: [
      {
        label: 'Điểm trung bình',
        data: Object.values(averageBySubject),
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(244, 63, 94, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(234, 179, 8, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(20, 184, 166, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(14, 165, 233, 0.8)',
        ],
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const subjectChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            return `Điểm: ${context.raw}`;
          }
        }
      },
    },
    scales: {
      x: {
        beginAtZero: false,
        min: 5,
        max: 10,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
  };

  const ratingChartData = {
    labels: Object.keys(ratingDistribution),
    datasets: [
      {
        data: Object.values(ratingDistribution),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(156, 163, 175, 0.8)',
          'rgba(244, 63, 94, 0.8)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const ratingChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.raw / total) * 100).toFixed(1);
            return `${context.label}: ${context.raw} (${percentage}%)`;
          }
        }
      },
    },
  };

  return (
    <div className={styles.academicContainer}>
      <div className={styles.statsRow}>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
              <TrendingUpIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Điểm trung bình</span>
              <span className={styles.statValue}>{overallAverage}</span>
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
              <BookIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Số môn học</span>
              <span className={styles.statValue}>{Object.keys(averageBySubject).length}</span>
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <div className={styles.statIcon} style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
              <AwardIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Xếp loại học lực</span>
              <span className={styles.statValue}>
                {overallAverage >= 9 ? 'Giỏi' : overallAverage >= 8 ? 'Khá' : overallAverage >= 6.5 ? 'Trung bình khá' : overallAverage >= 5 ? 'Trung bình' : 'Yếu'}
              </span>
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className={styles.chartsRow}>
        <Card className={styles.chartCard}>
          <Card.Header className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>Điểm trung bình theo học kỳ</h3>
          </Card.Header>
          <Card.Body className={styles.chartBody}>
            <div className={styles.chartWrapper}>
              <Line data={progressChartData} options={progressChartOptions} />
            </div>
          </Card.Body>
        </Card>
        <Card className={styles.chartCard}>
          <Card.Header className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>Phân bố xếp loại học lực</h3>
          </Card.Header>
          <Card.Body className={styles.chartBody}>
            <div className={styles.chartWrapper}>
              <Pie data={ratingChartData} options={ratingChartOptions} />
            </div>
          </Card.Body>
        </Card>
      </div>

      <Card className={styles.tableCard}>
        <Card.Header className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Bảng điểm chi tiết</h3>
          <div className={styles.tableControls}>
            <Select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className={styles.semesterSelect}
            >
              <option value="all">Tất cả học kỳ</option>
              {semesters.map(sem => (
                <option key={sem} value={sem}>Học kỳ {sem.replace('HK', 'HK ')}</option>
              ))}
            </Select>
          </div>
        </Card.Header>
        <Card.Body className={styles.tableBody}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Môn học</th>
                  <th>Miệng</th>
                  <th>15 phút</th>
                  <th>1 tiết</th>
                  <th>Giữa kỳ</th>
                  <th>Cuối kỳ</th>
                  <th>Trung bình</th>
                  <th>Xếp loại</th>
                </tr>
              </thead>
              <tbody>
                {filteredScores.length > 0 ? (
                  filteredScores.map((score, index) => (
                    <tr key={`${score.id}-${index}`}>
                      <td>
                        <div className={styles.subjectCell}>
                          <span className={styles.subjectName}>{score.subjectName}</span>
                          <span className={styles.semesterBadge}>{score.semester}</span>
                        </div>
                      </td>
                      <td>{score.oralScore?.toFixed(1)}</td>
                      <td>{score.test15Min?.toFixed(1)}</td>
                      <td>{score.test1Period?.toFixed(1)}</td>
                      <td>{score.midtermExam?.toFixed(1)}</td>
                      <td>{score.finalExam?.toFixed(1)}</td>
                      <td className={styles.avgScore}>{score.averageScore?.toFixed(1)}</td>
                      <td>
                        <Badge variant={getRatingVariant(score.rank)}>{score.rank}</Badge>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className={styles.emptyCell}>
                      Không có dữ liệu điểm
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>

      <Card className={styles.chartCardFull}>
        <Card.Header className={styles.chartHeader}>
          <h3 className={styles.chartTitle}>Điểm trung bình theo môn học</h3>
        </Card.Header>
        <Card.Body className={styles.chartBody}>
          <div className={styles.chartWrapperBar}>
            <Bar data={subjectChartData} options={subjectChartOptions} />
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default StudentAcademic;
