import { useMemo } from 'react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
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
import { Badge } from '../../ui';
import styles from './SubjectStatistics.module.css';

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

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const TrendUpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const SubjectStatistics = ({
  subjectId,
  subject,
  scores = [],
  students = [],
  teachers = []
}) => {
  const stats = useMemo(() => {
    const subjectScores = scores.filter(s => s.subjectId === subjectId);
    const totalStudents = new Set(subjectScores.map(s => s.studentId)).size;
    const averageScore = subjectScores.length > 0
      ? (subjectScores.reduce((sum, s) => sum + s.averageScore, 0) / subjectScores.length).toFixed(1)
      : 0;
    const passingScore = subjectScores.filter(s => s.averageScore >= 5).length;
    const passRate = subjectScores.length > 0
      ? ((passingScore / subjectScores.length) * 100).toFixed(1)
      : 0;

    return {
      totalStudents,
      averageScore: Number(averageScore),
      passRate: Number(passRate),
      teacherCount: teachers.length
    };
  }, [subjectId, scores, teachers]);

  const semesterChartData = useMemo(() => {
    const semesters = ['HK1', 'HK2'];
    const avgBySemester = semesters.map(sem => {
      const semScores = scores.filter(s => s.subjectId === subjectId && s.semester === sem);
      if (semScores.length === 0) return 0;
      return +(semScores.reduce((sum, s) => sum + s.averageScore, 0) / semScores.length).toFixed(1);
    });

    return {
      labels: ['Học kỳ 1', 'Học kỳ 2'],
      datasets: [
        {
          label: 'Điểm trung bình',
          data: avgBySemester,
          borderColor: 'rgb(99, 102, 241)',
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: 'rgb(99, 102, 241)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
        }
      ]
    };
  }, [subjectId, scores]);

  const passRateChartData = useMemo(() => {
    const subjectScores = scores.filter(s => s.subjectId === subjectId);
    const passing = subjectScores.filter(s => s.averageScore >= 5).length;
    const failing = subjectScores.length - passing;

    return {
      labels: ['Đạt (>=5)', 'Không đạt (<5)'],
      datasets: [
        {
          data: [passing || 1, failing || 0],
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)',
            'rgba(239, 68, 68, 0.8)'
          ],
          borderColor: [
            'rgb(34, 197, 94)',
            'rgb(239, 68, 68)'
          ],
          borderWidth: 2,
        }
      ]
    };
  }, [subjectId, scores]);

  const studentCountChartData = useMemo(() => {
    const classStudentCounts = {};
    scores
      .filter(s => s.subjectId === subjectId)
      .forEach(s => {
        if (!classStudentCounts[s.className]) {
          classStudentCounts[s.className] = 0;
        }
        classStudentCounts[s.className]++;
      });

    const labels = Object.keys(classStudentCounts).slice(0, 8);
    const data = labels.map(cls => classStudentCounts[cls]);

    return {
      labels,
      datasets: [
        {
          label: 'Số học sinh',
          data,
          backgroundColor: 'rgba(99, 102, 241, 0.8)',
          borderColor: 'rgb(99, 102, 241)',
          borderWidth: 1,
          borderRadius: 4,
        }
      ]
    };
  }, [subjectId, scores]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: 'var(--text-secondary)'
        }
      },
      y: {
        beginAtZero: true,
        max: 10,
        grid: {
          color: 'var(--color-border)'
        },
        ticks: {
          color: 'var(--text-secondary)',
          stepSize: 2
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          color: 'var(--text-secondary)'
        }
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
      }
    },
    cutout: '65%'
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: 'var(--text-secondary)'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'var(--color-border)'
        },
        ticks: {
          color: 'var(--text-secondary)',
          stepSize: 5
        }
      }
    }
  };

  return (
    <div className={styles.statistics}>
      <div className={styles.header}>
        <h3 className={styles.title}>Thống kê môn học</h3>
        {subject && (
          <Badge variant="primary" size="sm">
            {subject.subjectName}
          </Badge>
        )}
      </div>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon}>
            <UsersIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.totalStudents}</span>
            <span className={styles.kpiLabel}>Tổng học sinh</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon}>
            <ChartIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.averageScore}</span>
            <span className={styles.kpiLabel}>Điểm trung bình</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon}>
            <CheckCircleIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.passRate}%</span>
            <span className={styles.kpiLabel}>Tỷ lệ đạt</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon}>
            <TrendUpIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{stats.teacherCount}</span>
            <span className={styles.kpiLabel}>Giáo viên</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h4 className={styles.chartTitle}>Điểm TB theo học kỳ</h4>
          <div className={styles.chartContainer}>
            <Line data={semesterChartData} options={chartOptions} />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h4 className={styles.chartTitle}>Tỷ lệ đạt (≥ 5 điểm)</h4>
          <div className={styles.chartContainer}>
            <Doughnut data={passRateChartData} options={doughnutOptions} />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h4 className={styles.chartTitle}>Học sinh theo lớp</h4>
          <div className={styles.chartContainer}>
            <Bar data={studentCountChartData} options={barOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectStatistics;
