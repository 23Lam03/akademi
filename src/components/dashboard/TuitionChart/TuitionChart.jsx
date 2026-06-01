import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { mockTuition } from '../../../data/mock/mockTuition';
import ChartCard from '../../common/ChartCard/ChartCard';
import styles from './TuitionChart.module.css';

ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const TuitionChart = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const getTuitionDistribution = () => {
    let paid = 0;
    let unpaid = 0;
    let partial = 0;

    mockTuition.forEach((item) => {
      if (item.status === 'paid') {
        paid++;
      } else if (item.status === 'unpaid') {
        unpaid++;
      } else if (item.status === 'partial') {
        partial++;
      }
    });

    return { paid, unpaid, partial };
  };

  const { paid, unpaid, partial } = getTuitionDistribution();
  const total = paid + unpaid + partial;

  const chartData = {
    labels: ['Đã đóng', 'Chưa đóng', 'Đóng một phần'],
    datasets: [
      {
        data: [paid, unpaid, partial],
        backgroundColor: [
          'rgba(34, 197, 94, 0.85)',
          'rgba(239, 68, 68, 0.85)',
          'rgba(245, 158, 11, 0.85)',
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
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
            const percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
    cutout: '55%',
  };

  const paidPercentage = ((paid / total) * 100).toFixed(1);
  const unpaidPercentage = ((unpaid / total) * 100).toFixed(1);
  const partialPercentage = ((partial / total) * 100).toFixed(1);

  return (
    <ChartCard
      title="Tỷ lệ học phí đã đóng"
      subtitle="Tình trạng thanh toán học phí"
      loading={loading}
      className={styles.chartCard}
    >
      <div className={styles.chartContainer}>
        {!loading && (
          <div className={styles.chartWrapper}>
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        )}
      </div>
      {!loading && (
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <div className={`${styles.statDot} ${styles.paid}`} />
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Đã đóng</span>
              <span className={styles.statValue}>{paid}</span>
              <span className={styles.statPercentage}>{paidPercentage}%</span>
            </div>
          </div>
          <div className={styles.statItem}>
            <div className={`${styles.statDot} ${styles.unpaid}`} />
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Chưa đóng</span>
              <span className={styles.statValue}>{unpaid}</span>
              <span className={styles.statPercentage}>{unpaidPercentage}%</span>
            </div>
          </div>
          <div className={styles.statItem}>
            <div className={`${styles.statDot} ${styles.partial}`} />
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Đóng một phần</span>
              <span className={styles.statValue}>{partial}</span>
              <span className={styles.statPercentage}>{partialPercentage}%</span>
            </div>
          </div>
        </div>
      )}
    </ChartCard>
  );
};

export default TuitionChart;
