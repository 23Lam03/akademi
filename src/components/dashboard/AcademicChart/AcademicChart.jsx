import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { mockStudents } from '../../../data/mock/mockStudents';
import ChartCard from '../../common/ChartCard/ChartCard';
import styles from './AcademicChart.module.css';

ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AcademicChart = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const getAcademicDistribution = () => {
    const distribution = {
      'Xuất sắc': 0,
      'Giỏi': 0,
      'Khá': 0,
      'Trung bình': 0,
      'Yếu': 0,
    };

    mockStudents.forEach((student) => {
      const score = student.averageScore;
      if (score >= 9) {
        distribution['Xuất sắc']++;
      } else if (score >= 8) {
        distribution['Giỏi']++;
      } else if (score >= 7) {
        distribution['Khá']++;
      } else if (score >= 5) {
        distribution['Trung bình']++;
      } else {
        distribution['Yếu']++;
      }
    });

    return distribution;
  };

  const distribution = getAcademicDistribution();
  const labels = Object.keys(distribution);
  const data = Object.values(distribution);

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          'rgba(34, 197, 94, 0.85)',
          'rgba(59, 130, 246, 0.85)',
          'rgba(245, 158, 11, 0.85)',
          'rgba(249, 115, 22, 0.85)',
          'rgba(239, 68, 68, 0.85)',
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(249, 115, 22, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: 12,
          },
          color: 'var(--text-secondary)',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14,
          weight: '600',
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          label: (context) => {
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} học sinh (${percentage}%)`;
          },
        },
      },
    },
    cutout: '40%',
  };

  const totalStudents = mockStudents.length;
  const excellentCount = distribution['Xuất sắc'];
  const excellentPercentage = ((excellentCount / totalStudents) * 100).toFixed(1);

  return (
    <ChartCard
      title="Tỷ lệ học lực"
      subtitle="Phân bố theo điểm trung bình"
      loading={loading}
      className={styles.chartCard}
    >
      <div className={styles.chartContainer}>
        {!loading && (
          <div className={styles.chartWrapper}>
            <Pie data={chartData} options={chartOptions} />
          </div>
        )}
      </div>
      {!loading && (
        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Tổng học sinh</span>
            <span className={styles.statValue}>{totalStudents}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Xuất sắc (≥9)</span>
            <span className={styles.statValue}>{excellentCount} ({excellentPercentage}%)</span>
          </div>
        </div>
      )}
    </ChartCard>
  );
};

export default AcademicChart;
