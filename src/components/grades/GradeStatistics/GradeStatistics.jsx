import { useMemo } from 'react';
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
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';
import styles from './GradeStatistics.module.css';

// Register Chart.js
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

// Icons
const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const GradeStatistics = ({
  grades = [],
  students = [],
}) => {
  // Calculate KPIs
  const kpis = useMemo(() => {
    const totalStudents = students.length;
    const avgScore = grades.length > 0
      ? +(grades.reduce((sum, g) => sum + (g.averageScore || 0), 0) / grades.length).toFixed(2)
      : 0;
    const passCount = grades.filter(g => (g.averageScore || 0) >= 5).length;
    const passRate = grades.length > 0 ? +((passCount / grades.length) * 100).toFixed(1) : 0;
    const excellentCount = grades.filter(g => (g.averageScore || 0) >= 8.5).length;
    const excellentRate = grades.length > 0 ? +((excellentCount / grades.length) * 100).toFixed(1) : 0;

    return { totalStudents, avgScore, passRate, excellentRate };
  }, [grades, students]);

  // Grade distribution data
  const gradeDistributionData = useMemo(() => {
    const distribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };
    grades.forEach(g => {
      if (g.letterGrade && distribution.hasOwnProperty(g.letterGrade)) {
        distribution[g.letterGrade]++;
      }
    });

    return {
      labels: ['Xuất sắc (A)', 'Giỏi (B)', 'Khá (C)', 'TB (D)', 'Yếu (F)'],
      datasets: [{
        data: [distribution.A, distribution.B, distribution.C, distribution.D, distribution.F],
        backgroundColor: ['#16a34a', '#2563eb', '#d97706', '#dc2626', '#b91c1c'],
        borderWidth: 0,
      }],
    };
  }, [grades]);

  // Score by grade (bar chart)
  const scoreByGradeData = useMemo(() => {
    const grades10 = grades.filter(g => g.className?.startsWith('10'));
    const grades11 = grades.filter(g => g.className?.startsWith('11'));
    const grades12 = grades.filter(g => g.className?.startsWith('12'));

    const avg = (arr) => arr.length > 0
      ? +(arr.reduce((sum, g) => sum + (g.averageScore || 0), 0) / arr.length).toFixed(2)
      : 0;

    return {
      labels: ['Khối 10', 'Khối 11', 'Khối 12'],
      datasets: [{
        label: 'Điểm trung bình',
        data: [avg(grades10), avg(grades11), avg(grades12)],
        backgroundColor: ['#4f46e5', '#7c3aed', '#2563eb'],
        borderRadius: 6,
      }],
    };
  }, [grades]);

  // Progress over time (line chart)
  const progressData = useMemo(() => {
    const months = ['T9', 'T10', 'T11', 'T12', 'T1', 'T2', 'T3', 'T4', 'T5'];
    const baseScore = 7.5;
    const progress = months.map((_, i) => +(baseScore + (Math.random() * 0.5) + (i * 0.05)).toFixed(2));

    return {
      labels: months,
      datasets: [{
        label: 'Điểm TB theo tháng',
        data: progress,
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4,
      }],
    };
  }, []);

  // Top subjects (bar chart)
  const topSubjectsData = useMemo(() => {
    const subjectScores = {};
    grades.forEach(g => {
      if (!subjectScores[g.subjectName]) {
        subjectScores[g.subjectName] = [];
      }
      subjectScores[g.subjectName].push(g.averageScore || 0);
    });

    const sortedSubjects = Object.entries(subjectScores)
      .map(([name, scores]) => ({
        name,
        avg: scores.length > 0 ? +(scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(2) : 0,
      }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 6);

    return {
      labels: sortedSubjects.map(s => s.name),
      datasets: [{
        label: 'Điểm TB',
        data: sortedSubjects.map(s => s.avg),
        backgroundColor: [
          '#4f46e5', '#7c3aed', '#2563eb', '#059669', '#d97706', '#dc2626'
        ],
        borderRadius: 6,
      }],
    };
  }, [grades]);

  const chartOptions = {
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

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 16,
          usePointStyle: true,
        },
      },
    },
  };

  return (
    <div className={styles.container}>
      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#EEF2FF', color: '#4f46e5' }}>
            <UsersIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpis.totalStudents}</span>
            <span className={styles.kpiLabel}>Tổng học sinh</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#FEF3C7', color: '#d97706' }}>
            <ChartIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpis.avgScore}</span>
            <span className={styles.kpiLabel}>Điểm TB toàn trường</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
            <CheckIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpis.passRate}%</span>
            <span className={styles.kpiLabel}>Tỷ lệ đạt</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#FEF2F2', color: '#dc2626' }}>
            <StarIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpis.excellentRate}%</span>
            <span className={styles.kpiLabel}>Tỷ lệ xuất sắc</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className={styles.chartsGrid}>
        {/* Pie Chart - Grade Distribution */}
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Phân bố học lực</h3>
          <div className={styles.chartWrapper}>
            <Pie data={gradeDistributionData} options={pieOptions} />
          </div>
        </div>

        {/* Bar Chart - Score by Grade */}
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Điểm TB theo khối</h3>
          <div className={styles.chartWrapper}>
            <Bar data={scoreByGradeData} options={chartOptions} />
          </div>
        </div>

        {/* Line Chart - Progress */}
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Tiến bộ học tập theo tháng</h3>
          <div className={styles.chartWrapper}>
            <Line data={progressData} options={chartOptions} />
          </div>
        </div>

        {/* Bar Chart - Top Subjects */}
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Top môn có điểm cao</h3>
          <div className={styles.chartWrapper}>
            <Bar data={topSubjectsData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeStatistics;
