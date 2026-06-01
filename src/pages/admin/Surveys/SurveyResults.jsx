import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui';
import { mockSurveys } from '../../../data/mock/mockSurveys';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import styles from './SurveyResults.module.css';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SurveyResults = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [survey, setSurvey] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockSurveys.find(s => s.id === id);
      setSurvey(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (!survey) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Không tìm thấy khảo sát</h2>
          <Button onClick={() => navigate('/admin/surveys')}>
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  if (!survey.results) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <Button 
            variant="ghost"
            onClick={() => navigate('/admin/surveys')}
            icon={<ArrowLeftIcon />}
          >
            Quay lại
          </Button>
        </div>
        <div className={styles.noResults}>
          <h2>Khảo sát chưa có kết quả</h2>
          <p>Khảo sát này chưa được phát hành hoặc chưa có phản hồi.</p>
        </div>
      </div>
    );
  }

  const ratingData = survey.results.q1;
  const choiceData = survey.results.q2;

  const pieData = {
    labels: Object.keys(ratingData.distribution).map(k => `${k} sao`),
    datasets: [{
      data: Object.values(ratingData.distribution),
      backgroundColor: ['#ef4444', '#f59e0b', '#eab308', '#84cc16', '#22c55e'],
      borderWidth: 0,
    }]
  };

  const barData = {
    labels: Object.keys(choiceData),
    datasets: [{
      label: 'Số lượt chọn',
      data: Object.values(choiceData),
      backgroundColor: '#3b82f6',
      borderRadius: 8,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { boxWidth: 12, padding: 8 } },
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button 
          variant="ghost"
          onClick={() => navigate('/admin/surveys')}
          icon={<ArrowLeftIcon />}
        >
          Quay lại
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/surveys')}>Khảo sát</span>
        <span className={styles.separator}>/</span>
        <span>Kết quả</span>
      </div>

      <div className={styles.content}>
        <div className={styles.surveyInfo}>
          <h1 className={styles.title}>{survey.title}</h1>
          <p className={styles.description}>{survey.description}</p>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{survey.responseCount}</span>
              <span className={styles.statLabel}>Lượt phản hồi</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{survey.targetCount}</span>
              <span className={styles.statLabel}>Mục tiêu</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>
                {Math.round((survey.responseCount / survey.targetCount) * 100)}%
              </span>
              <span className={styles.statLabel}>Tỷ lệ</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{ratingData.average}</span>
              <span className={styles.statLabel}>Điểm TB</span>
            </div>
          </div>
        </div>

        <div className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Phân bố đánh giá</h3>
            <div className={styles.chartContainer}>
              <Pie data={pieData} options={chartOptions} />
            </div>
          </div>

          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Phân bố lựa chọn</h3>
            <div className={styles.chartContainer}>
              <Bar data={barData} options={barOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyResults;
