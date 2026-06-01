import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import styles from './AcademicChart.module.css';

// Register Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Icons
const TrendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
);

const BarChartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const AcademicChart = ({
  academicRecords = [],
  semesters = [],
}) => {
  // Process data for line chart (progress over semesters)
  const progressData = useMemo(() => {
    // Group records by semester
    const semesterScores = {};
    
    academicRecords.forEach(record => {
      const key = `${record.semester} - ${record.academicYear}`;
      if (!semesterScores[key]) {
        semesterScores[key] = [];
      }
      semesterScores[key].push(record.averageScore || 0);
    });

    // Calculate average for each semester
    const labels = [];
    const data = [];
    
    Object.entries(semesterScores).forEach(([key, scores]) => {
      labels.push(key);
      data.push(+(scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(2));
    });

    return {
      labels,
      datasets: [{
        label: 'Điểm TB theo học kỳ',
        data,
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      }],
    };
  }, [academicRecords]);

  // Process data for bar chart (score by subject)
  const subjectScoreData = useMemo(() => {
    const subjectScores = {};
    
    academicRecords.forEach(record => {
      if (!subjectScores[record.subjectName]) {
        subjectScores[record.subjectName] = [];
      }
      subjectScores[record.subjectName].push(record.averageScore || 0);
    });

    const sortedSubjects = Object.entries(subjectScores)
      .map(([name, scores]) => ({
        name,
        avg: +(scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(2),
      }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 8);

    return {
      labels: sortedSubjects.map(s => s.name),
      datasets: [{
        label: 'Điểm TB',
        data: sortedSubjects.map(s => s.avg),
        backgroundColor: [
          '#4f46e5', '#7c3aed', '#2563eb', '#059669', '#d97706', '#dc2626', '#ec4899', '#8b5cf6'
        ],
        borderRadius: 6,
      }],
    };
  }, [academicRecords]);

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className={styles.container}>
      {/* Line Chart - Progress */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div className={styles.chartIcon}>
            <TrendIcon />
          </div>
          <h3 className={styles.chartTitle}>Tiến bộ học tập</h3>
        </div>
        <div className={styles.chartWrapper}>
          {progressData.labels.length > 0 ? (
            <Line data={progressData} options={lineOptions} />
          ) : (
            <div className={styles.emptyState}>
              <p>Không có dữ liệu</p>
            </div>
          )}
        </div>
      </div>

      {/* Bar Chart - Subject Scores */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div className={styles.chartIcon}>
            <BarChartIcon />
          </div>
          <h3 className={styles.chartTitle}>Điểm từng môn học</h3>
        </div>
        <div className={styles.chartWrapper}>
          {subjectScoreData.labels.length > 0 ? (
            <Bar data={subjectScoreData} options={barOptions} />
          ) : (
            <div className={styles.emptyState}>
              <p>Không có dữ liệu</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AcademicChart;
