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
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockClasses } from '../../../data/mock/mockClasses';
import ChartCard from '../../common/ChartCard/ChartCard';
import styles from './StudentChart.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const StudentChart = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const getStudentsPerClass = () => {
    const classCounts = {};
    
    mockStudents.forEach((student) => {
      if (student.className) {
        classCounts[student.className] = (classCounts[student.className] || 0) + 1;
      }
    });

    const classNames = Object.keys(classCounts).sort((a, b) => {
      const gradeA = parseInt(a) || 0;
      const gradeB = parseInt(b) || 0;
      if (gradeA !== gradeB) return gradeA - gradeB;
      return a.localeCompare(b);
    });

    return {
      labels: classNames,
      data: classNames.map((name) => classCounts[name]),
    };
  };

  const { labels, data: studentCounts } = getStudentsPerClass();

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Số học sinh',
        data: studentCounts,
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(99, 102, 241, 0.7)',
          'rgba(99, 102, 241, 0.6)',
          'rgba(99, 102, 241, 0.8)',
          'rgba(99, 102, 241, 0.7)',
          'rgba(99, 102, 241, 0.6)',
          'rgba(129, 140, 248, 0.8)',
          'rgba(129, 140, 248, 0.7)',
          'rgba(129, 140, 248, 0.6)',
          'rgba(129, 140, 248, 0.8)',
          'rgba(129, 140, 248, 0.7)',
          'rgba(129, 140, 248, 0.6)',
          'rgba(165, 180, 252, 0.8)',
          'rgba(165, 180, 252, 0.7)',
          'rgba(165, 180, 252, 0.6)',
          'rgba(165, 180, 252, 0.8)',
          'rgba(165, 180, 252, 0.7)',
          'rgba(165, 180, 252, 0.6)',
          'rgba(196, 181, 253, 0.8)',
          'rgba(196, 181, 253, 0.7)',
        ],
        borderColor: [
          'rgba(99, 102, 241, 1)',
          'rgba(99, 102, 241, 1)',
          'rgba(99, 102, 241, 1)',
          'rgba(99, 102, 241, 1)',
          'rgba(99, 102, 241, 1)',
          'rgba(99, 102, 241, 1)',
          'rgba(129, 140, 248, 1)',
          'rgba(129, 140, 248, 1)',
          'rgba(129, 140, 248, 1)',
          'rgba(129, 140, 248, 1)',
          'rgba(129, 140, 248, 1)',
          'rgba(129, 140, 248, 1)',
          'rgba(165, 180, 252, 1)',
          'rgba(165, 180, 252, 1)',
          'rgba(165, 180, 252, 1)',
          'rgba(165, 180, 252, 1)',
          'rgba(165, 180, 252, 1)',
          'rgba(165, 180, 252, 1)',
          'rgba(196, 181, 253, 1)',
          'rgba(196, 181, 253, 1)',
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
            return `Số học sinh: ${value}`;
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

  return (
    <ChartCard
      title="Số lượng học sinh theo lớp"
      subtitle="Năm học 2025-2026"
      loading={loading}
      className={styles.chartCard}
    >
      <div className={styles.chartContainer}>
        {!loading && (
          <Bar data={chartData} options={chartOptions} />
        )}
      </div>
    </ChartCard>
  );
};

export default StudentChart;
