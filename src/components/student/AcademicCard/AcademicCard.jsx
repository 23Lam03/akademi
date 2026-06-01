import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import Badge from '../../ui/Badge';
import styles from './AcademicCard.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AcademicCard = ({ scores = [], student }) => {
  const academicStats = useMemo(() => {
    if (!scores.length) {
      return {
        averageScore: 0,
        rank: '-',
        conduct: '-',
        subjects: [],
        semesterAverages: [],
      };
    }

    const avgScore = scores.reduce((sum, s) => sum + s.averageScore, 0) / scores.length;
    
    const getRank = (avg) => {
      if (avg >= 9) return { label: 'Xuat sac', variant: 'success' };
      if (avg >= 8) return { label: 'Kha', variant: 'primary' };
      if (avg >= 6.5) return { label: 'Trung binh kha', variant: 'info' };
      if (avg >= 5) return { label: 'Trung binh', variant: 'warning' };
      return { label: 'Yeu', variant: 'danger' };
    };

    const semesterAverages = scores.reduce((acc, score) => {
      const sem = score.semester;
      if (!acc[sem]) {
        acc[sem] = { total: 0, count: 0 };
      }
      acc[sem].total += score.averageScore;
      acc[sem].count += 1;
      return acc;
    }, {});

    const semesterAvgList = Object.entries(semesterAverages)
      .map(([sem, data]) => ({
        semester: sem,
        average: data.total / data.count,
      }))
      .sort((a, b) => a.semester.localeCompare(b.semester));

    const subjects = scores.reduce((acc, score) => {
      if (!acc[score.subjectName]) {
        acc[score.subjectName] = {
          scores: [],
          average: 0,
        };
      }
      acc[score.subjectName].scores.push(score);
      return acc;
    }, {});

    const subjectList = Object.entries(subjects).map(([name, data]) => ({
      name,
      average: data.scores.reduce((sum, s) => sum + s.averageScore, 0) / data.scores.length,
    }));

    return {
      averageScore: avgScore,
      rank: getRank(avgScore),
      conduct: student?.conduct || '-',
      subjects: subjectList,
      semesterAverages: semesterAvgList,
    };
  }, [scores, student]);

  const chartData = {
    labels: academicStats.semesterAverages.map((s) => s.semester),
    datasets: [
      {
        label: 'Diem trung binh',
        data: academicStats.semesterAverages.map((s) => s.average.toFixed(1)),
        borderColor: '#6366F1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#6366F1',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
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
        borderRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          label: (context) => `Diem: ${context.parsed.y}`,
        },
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

  const getScoreColor = (score) => {
    if (score >= 8.5) return styles.excellent;
    if (score >= 7.0) return styles.good;
    if (score >= 5.5) return styles.average;
    return styles.poor;
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconWrapper}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <h3 className={styles.title}>Hoc luc</h3>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.statsGrid}>
          <div className={styles.mainStat}>
            <span className={`${styles.bigScore} ${getScoreColor(academicStats.averageScore)}`}>
              {academicStats.averageScore.toFixed(1)}
            </span>
            <span className={styles.statLabel}>Diem trung binh</span>
          </div>
          <div className={styles.sideStats}>
            <div className={styles.statItem}>
              <Badge variant={academicStats.rank.variant} size="lg">
                {academicStats.rank.label}
              </Badge>
              <span className={styles.statItemLabel}>Xep loai hoc luc</span>
            </div>
            <div className={styles.statItem}>
              <Badge variant={academicStats.conduct === 'Tot' ? 'success' : 'warning'} size="lg">
                {academicStats.conduct}
              </Badge>
              <span className={styles.statItemLabel}>Hanh kiem</span>
            </div>
          </div>
        </div>

        {academicStats.semesterAverages.length > 0 && (
          <div className={styles.chartSection}>
            <h4 className={styles.chartTitle}>Bieu do diem theo hoc ky</h4>
            <div className={styles.chartContainer}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        )}

        {academicStats.subjects.length > 0 && (
          <div className={styles.tableSection}>
            <h4 className={styles.tableTitle}>Bang diem mon hoc</h4>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Mon hoc</th>
                    <th>Diem mieng</th>
                    <th>15 phut</th>
                    <th>1 tiet</th>
                    <th>Cuoi ky</th>
                    <th>Trung binh</th>
                  </tr>
                </thead>
                <tbody>
                  {academicStats.subjects.map((subject, idx) => {
                    const latestScore = scores.find(
                      (s) => s.subjectName === subject.name
                    );
                    return (
                      <tr key={idx}>
                        <td className={styles.subjectName}>{subject.name}</td>
                        <td>{latestScore?.oralScore?.toFixed(1) || '-'}</td>
                        <td>{latestScore?.test15Min?.toFixed(1) || '-'}</td>
                        <td>{latestScore?.test1Period?.toFixed(1) || '-'}</td>
                        <td>{latestScore?.finalExam?.toFixed(1) || '-'}</td>
                        <td>
                          <span className={`${styles.subjectAvg} ${getScoreColor(subject.average)}`}>
                            {subject.average.toFixed(1)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AcademicCard;
