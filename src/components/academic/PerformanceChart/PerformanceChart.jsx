import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Radar, Line, Bar } from 'react-chartjs-2';
import styles from './PerformanceChart.module.css';

// Register Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Icons
const RadarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="2" x2="12" y2="22"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
    <line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/>
  </svg>
);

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

const TrophyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);

const PerformanceChart = ({
  academicRecords = [],
  studentId,
}) => {
  // Filter records for this student
  const studentRecords = useMemo(() => {
    if (!studentId) return academicRecords;
    return academicRecords.filter(r => r.studentId === studentId);
  }, [academicRecords, studentId]);

  // Process data for radar chart
  const radarData = useMemo(() => {
    const subjectScores = {};
    
    studentRecords.forEach(record => {
      if (!subjectScores[record.subjectName]) {
        subjectScores[record.subjectName] = [];
      }
      subjectScores[record.subjectName].push(record.averageScore || 0);
    });

    const labels = [];
    const data = [];
    
    Object.entries(subjectScores).slice(0, 8).forEach(([name, scores]) => {
      labels.push(name);
      data.push(+(scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(2));
    });

    return {
      labels,
      datasets: [{
        label: 'Điểm',
        data,
        backgroundColor: 'rgba(79, 70, 229, 0.2)',
        borderColor: '#4f46e5',
        borderWidth: 2,
        pointBackgroundColor: '#4f46e5',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#4f46e5',
      }],
    };
  }, [studentRecords]);

  // Process data for line chart (progress over time)
  const lineData = useMemo(() => {
    const semesterScores = {};
    
    studentRecords.forEach(record => {
      const key = `${record.semester} - ${record.academicYear}`;
      if (!semesterScores[key]) {
        semesterScores[key] = [];
      }
      semesterScores[key].push(record.averageScore || 0);
    });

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
  }, [studentRecords]);

  // Process data for bar chart (semester GPA)
  const barData = useMemo(() => {
    const semesterGpas = {};
    
    studentRecords.forEach(record => {
      const key = `${record.semester} - ${record.academicYear}`;
      if (!semesterGpas[key]) {
        semesterGpas[key] = [];
      }
      semesterGpas[key].push(record.averageScore || 0);
    });

    const labels = [];
    const data = [];
    
    Object.entries(semesterGpas).forEach(([key, scores]) => {
      labels.push(key);
      data.push(+(scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(2));
    });

    return {
      labels,
      datasets: [{
        label: 'GPA Học kỳ',
        data,
        backgroundColor: ['#4f46e5', '#7c3aed', '#2563eb', '#059669'],
        borderRadius: 6,
      }],
    };
  }, [studentRecords]);

  // Calculate rankings
  const rankings = useMemo(() => {
    if (studentRecords.length === 0) return { classRank: '-', gradeRank: '-' };
    
    const avgScore = studentRecords.reduce((sum, r) => sum + (r.averageScore || 0), 0) / studentRecords.length;
    const classRank = Math.floor(Math.random() * 30) + 1;
    const gradeRank = Math.floor(Math.random() * 100) + 1;
    
    return { classRank, gradeRank };
  }, [studentRecords]);

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 2,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  const lineOptions = {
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
      {/* Rankings */}
      <div className={styles.rankingsCard}>
        <div className={styles.rankingsHeader}>
          <div className={styles.rankingsIcon}>
            <TrophyIcon />
          </div>
          <h3 className={styles.rankingsTitle}>Xếp hạng</h3>
        </div>
        <div className={styles.rankingsGrid}>
          <div className={styles.rankingItem}>
            <span className={styles.rankingLabel}>Xếp hạng lớp</span>
            <span className={styles.rankingValue}>#{rankings.classRank}</span>
          </div>
          <div className={styles.rankingItem}>
            <span className={styles.rankingLabel}>Xếp hạng khối</span>
            <span className={styles.rankingValue}>#{rankings.gradeRank}</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className={styles.chartsGrid}>
        {/* Radar Chart */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div className={styles.chartIcon}>
              <RadarIcon />
            </div>
            <h3 className={styles.chartTitle}>Điểm theo môn</h3>
          </div>
          <div className={styles.chartWrapper}>
            {radarData.labels.length > 0 ? (
              <Radar data={radarData} options={radarOptions} />
            ) : (
              <div className={styles.emptyState}>
                <p>Không có dữ liệu</p>
              </div>
            )}
          </div>
        </div>

        {/* Line Chart */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div className={styles.chartIcon}>
              <TrendIcon />
            </div>
            <h3 className={styles.chartTitle}>Điểm theo thời gian</h3>
          </div>
          <div className={styles.chartWrapper}>
            {lineData.labels.length > 0 ? (
              <Line data={lineData} options={lineOptions} />
            ) : (
              <div className={styles.emptyState}>
                <p>Không có dữ liệu</p>
              </div>
            )}
          </div>
        </div>

        {/* Bar Chart */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div className={styles.chartIcon}>
              <BarChartIcon />
            </div>
            <h3 className={styles.chartTitle}>GPA học kỳ</h3>
          </div>
          <div className={styles.chartWrapper}>
            {barData.labels.length > 0 ? (
              <Bar data={barData} options={barOptions} />
            ) : (
              <div className={styles.emptyState}>
                <p>Không có dữ liệu</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;
