import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { mockAssets } from '../../../data/mock/mockAssets';
import ChartCard from '../../common/ChartCard/ChartCard';
import styles from './AssetChart.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AssetChart = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const getAssetsByCategory = () => {
    const categoryCounts = {};

    mockAssets.forEach((asset) => {
      if (asset.category) {
        categoryCounts[asset.category] = (categoryCounts[asset.category] || 0) + 1;
      }
    });

    const labels = Object.keys(categoryCounts);
    const data = Object.values(categoryCounts);

    return { labels, data };
  };

  const { labels, data: assetCounts } = getAssetsByCategory();

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Số lượng',
        data: assetCounts,
        backgroundColor: [
          'rgba(139, 92, 246, 0.8)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(167, 139, 250, 0.8)',
          'rgba(167, 139, 250, 0.7)',
        ],
        borderColor: [
          'rgba(139, 92, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(167, 139, 250, 1)',
          'rgba(167, 139, 250, 1)',
        ],
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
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
            const value = context.parsed.y;
            return `Số lượng: ${value}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'var(--text-muted)',
          font: {
            size: 11,
          },
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'var(--border-color)',
        },
        ticks: {
          color: 'var(--text-muted)',
          font: {
            size: 12,
          },
          stepSize: 1,
        },
      },
    },
  };

  const totalAssets = mockAssets.length;
  const maxCategory = labels.reduce((max, label) => {
    return assetCounts[labels.indexOf(label)] > assetCounts[labels.indexOf(max)]
      ? label
      : max;
  }, labels[0]);

  return (
    <ChartCard
      title="Tài sản theo danh mục"
      subtitle="Phân bố tài sản trường học"
      loading={loading}
      className={styles.chartCard}
    >
      <div className={styles.chartContainer}>
        {!loading && (
          <Bar data={chartData} options={chartOptions} />
        )}
      </div>
      {!loading && (
        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Tổng tài sản</span>
            <span className={styles.statValue}>{totalAssets}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Danh mục nhiều nhất</span>
            <span className={styles.statValue}>{maxCategory}</span>
          </div>
        </div>
      )}
    </ChartCard>
  );
};

export default AssetChart;
