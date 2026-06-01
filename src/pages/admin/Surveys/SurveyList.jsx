import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../components/ui';
import { mockSurveys } from '../../../data/mock/mockSurveys';
import styles from './SurveyList.module.css';

const SurveyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 11L11 13L15 9M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 5V15M5 10H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 8C1 8 3.5 3 8 3C12.5 3 15 8 15 8C15 8 12.5 13 8 13C3.5 13 1 8 1 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SurveyList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [surveys, setSurveys] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSurveys(mockSurveys);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      draft: { label: 'Nháp', color: 'gray' },
      scheduled: { label: 'Sắp diễn ra', color: 'blue' },
      active: { label: 'Đang hoạt động', color: 'green' },
      closed: { label: 'Đã đóng', color: 'red' },
      completed: { label: 'Hoàn thành', color: 'purple' }
    };
    return badges[status] || badges.draft;
  };

  const getAudienceLabel = (audience) => {
    const labels = {
      all: 'Tất cả',
      student: 'Học sinh',
      teacher: 'Giáo viên',
      parent: 'Phụ huynh'
    };
    return labels[audience] || audience;
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Quản lý khảo sát</h1>
          <p className={styles.subtitle}>Tạo và quản lý các cuộc khảo sát</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => navigate('/admin/surveys/create')}
          icon={<PlusIcon />}
        >
          Tạo khảo sát
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Quản trị</span>
        <span className={styles.separator}>/</span>
        <span>Khảo sát</span>
      </div>

      <div className={styles.surveyGrid}>
        {surveys.map(survey => {
          const statusBadge = getStatusBadge(survey.status);
          const progress = survey.responseCount && survey.targetCount 
            ? Math.round((survey.responseCount / survey.targetCount) * 100) 
            : 0;
          
          return (
            <div key={survey.id} className={styles.surveyCard}>
              <div className={styles.surveyHeader}>
                <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
                <span className={styles.surveyAudience}>{getAudienceLabel(survey.audience)}</span>
              </div>
              
              <h3 className={styles.surveyTitle}>{survey.title}</h3>
              <p className={styles.surveyDescription}>{survey.description}</p>
              
              <div className={styles.surveyMeta}>
                <div className={styles.surveyMetaItem}>
                  <span className={styles.surveyMetaLabel}>Thời gian</span>
                  <span className={styles.surveyMetaValue}>
                    {survey.startDate} - {survey.endDate}
                  </span>
                </div>
                <div className={styles.surveyMetaItem}>
                  <span className={styles.surveyMetaLabel}>Phản hồi</span>
                  <span className={styles.surveyMetaValue}>
                    {survey.responseCount} / {survey.targetCount}
                  </span>
                </div>
              </div>

              <div className={styles.progressContainer}>
                <div className={styles.progressBar}>
                  <div 
                    className={styles.progressFill} 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className={styles.progressText}>{progress}%</span>
              </div>

              <div className={styles.surveyActions}>
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={() => navigate(`/admin/surveys/${survey.id}/results`)}
                  icon={<EyeIcon />}
                >
                  Xem kết quả
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SurveyList;
