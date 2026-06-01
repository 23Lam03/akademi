import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { mockLibrary } from '../../../data/mock/mockLibrary';
import ChartCard from '../../common/ChartCard/ChartCard';
import styles from './LibraryChart.module.css';

ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const LibraryChart = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const getLibraryStats = () => {
    let totalBooks = 0;
    let availableBooks = 0;
    let borrowedBooks = 0;

    mockLibrary.forEach((book) => {
      totalBooks += book.quantity;
      availableBooks += book.available;
      borrowedBooks += book.quantity - book.available;
    });

    return { totalBooks, availableBooks, borrowedBooks };
  };

  const { totalBooks, availableBooks, borrowedBooks } = getLibraryStats();

  const chartData = {
    labels: ['Sách còn', 'Sách đã mượn'],
    datasets: [
      {
        data: [availableBooks, borrowedBooks],
        backgroundColor: [
          'rgba(20, 184, 166, 0.85)',
          'rgba(234, 179, 8, 0.85)',
        ],
        borderColor: [
          'rgba(20, 184, 166, 1)',
          'rgba(234, 179, 8, 1)',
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
            const percentage = ((value / totalBooks) * 100).toFixed(1);
            return `${context.label}: ${value} cuốn (${percentage}%)`;
          },
        },
      },
    },
    cutout: '40%',
  };

  const availablePercentage = ((availableBooks / totalBooks) * 100).toFixed(1);
  const borrowedPercentage = ((borrowedBooks / totalBooks) * 100).toFixed(1);

  return (
    <ChartCard
      title="Thống kê thư viện"
      subtitle="Số lượng sách trong thư viện"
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
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <div className={`${styles.statDot} ${styles.available}`} />
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Sách còn</span>
              <span className={styles.statValue}>{availableBooks}</span>
              <span className={styles.statPercentage}>{availablePercentage}%</span>
            </div>
          </div>
          <div className={styles.statItem}>
            <div className={`${styles.statDot} ${styles.borrowed}`} />
            <div className={styles.statContent}>
              <span className={styles.statLabel}>Sách đã mượn</span>
              <span className={styles.statValue}>{borrowedBooks}</span>
              <span className={styles.statPercentage}>{borrowedPercentage}%</span>
            </div>
          </div>
        </div>
      )}
    </ChartCard>
  );
};

export default LibraryChart;
