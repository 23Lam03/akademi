import { useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import styles from './SurveyResults.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const statusColors = {
  draft: styles.statusDraft,
  active: styles.statusActive,
  closed: styles.statusClosed,
};

const statusLabels = {
  draft: 'Nháp',
  active: 'Đang mở',
  closed: 'Đã đóng',
};

function SurveyResults({ survey, results }) {
  if (!survey) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
          <p>Không có dữ liệu khảo sát</p>
        </div>
      </div>
    );
  }

  const totalResponses = results?.totalResponses || 0;
  const completionRate = results?.completionRate || 0;
  const averageTime = results?.averageTime || 0;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const renderQuestionResults = (question, questionResults) => {
    if (!questionResults) return null;

    const chartColors = [
      'rgba(59, 130, 246, 0.8)',
      'rgba(16, 185, 129, 0.8)',
      'rgba(245, 158, 11, 0.8)',
      'rgba(239, 68, 68, 0.8)',
      'rgba(139, 92, 246, 0.8)',
      'rgba(236, 72, 153, 0.8)',
    ];

    if (question.type === 'multiple_choice' || question.type === 'checkbox') {
      const labels = question.options || [];
      const data = questionResults.answers || [];
      const total = data.reduce((sum, count) => sum + count, 0);

      const chartData = {
        labels,
        datasets: [
          {
            data,
            backgroundColor: chartColors.slice(0, labels.length),
            borderColor: chartColors.slice(0, labels.length).map(c => c.replace('0.8', '1')),
            borderWidth: 2,
          },
        ],
      };

      const barData = {
        labels,
        datasets: [
          {
            label: 'Số lượng',
            data,
            backgroundColor: chartColors.slice(0, labels.length),
            borderColor: chartColors.slice(0, labels.length).map(c => c.replace('0.8', '1')),
            borderWidth: 1,
          },
        ],
      };

      return (
        <div className={styles.questionResult}>
          <div className={styles.questionInfo}>
            <span className={styles.questionType}>
              {question.type === 'multiple_choice' ? 'Một lựa chọn' : 'Nhiều lựa chọn'}
            </span>
            {question.required && <span className={styles.required}>Bắt buộc</span>}
          </div>
          <div className={styles.chartsGrid}>
            <div className={styles.chartContainer}>
              <h4>Biểu đồ tròn</h4>
              <div className={styles.chartWrapper}>
                <Pie data={chartData} options={{ responsive: true, maintainAspectRatio: true }} />
              </div>
            </div>
            <div className={styles.chartContainer}>
              <h4>Biểu đồ cột</h4>
              <div className={styles.chartWrapper}>
                <Bar data={barData} options={{ responsive: true, maintainAspectRatio: true }} />
              </div>
            </div>
          </div>
          <div className={styles.answerList}>
            {labels.map((label, index) => {
              const count = data[index] || 0;
              const percentage = total > 0 ? ((count / total) * 100).toFixed(1) : 0;
              return (
                <div key={index} className={styles.answerItem}>
                  <span className={styles.answerLabel}>{label}</span>
                  <div className={styles.answerBar}>
                    <div
                      className={styles.answerFill}
                      style={{ width: `${percentage}%`, backgroundColor: chartColors[index % chartColors.length] }}
                    />
                  </div>
                  <span className={styles.answerCount}>{count} ({percentage}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (question.type === 'rating') {
      const average = questionResults.average || 0;
      const data = questionResults.distribution || [0, 0, 0, 0, 0];

      const barData = {
        labels: ['1 sao', '2 sao', '3 sao', '4 sao', '5 sao'],
        datasets: [
          {
            label: 'Số lượng',
            data,
            backgroundColor: 'rgba(245, 158, 11, 0.8)',
            borderColor: 'rgba(245, 158, 11, 1)',
            borderWidth: 1,
          },
        ],
      };

      return (
        <div className={styles.questionResult}>
          <div className={styles.questionInfo}>
            <span className={styles.questionType}>Đánh giá</span>
            {question.required && <span className={styles.required}>Bắt buộc</span>}
          </div>
          <div className={styles.ratingSummary}>
            <div className={styles.averageRating}>
              <span className={styles.averageNumber}>{average.toFixed(1)}</span>
              <span className={styles.averageLabel}>trên 5</span>
            </div>
            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill={star <= Math.round(average) ? '#f59e0b' : 'none'}
                  stroke={star <= Math.round(average) ? '#f59e0b' : '#d1d5db'}
                  strokeWidth="2"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
          </div>
          <div className={styles.chartContainer}>
            <h4>Phân bố đánh giá</h4>
            <div className={styles.chartWrapper}>
              <Bar data={barData} options={{ responsive: true, maintainAspectRatio: true }} />
            </div>
          </div>
        </div>
      );
    }

    if (question.type === 'text') {
      const responses = questionResults.responses || [];
      return (
        <div className={styles.questionResult}>
          <div className={styles.questionInfo}>
            <span className={styles.questionType}>Văn bản</span>
            {question.required && <span className={styles.required}>Bắt buộc</span>}
          </div>
          <p className={styles.responseCount}>{responses.length} phản hồi</p>
          <div className={styles.textResponses}>
            {responses.slice(0, 10).map((response, index) => (
              <div key={index} className={styles.textResponse}>
                {response}
              </div>
            ))}
            {responses.length > 10 && (
              <p className={styles.moreResponses}>... và {responses.length - 10} phản hồi khác</p>
            )}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className={styles.container}>
      {/* Survey Header */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <h2 className={styles.title}>{survey.title}</h2>
            <p className={styles.description}>{survey.description}</p>
          </div>
          <button className={styles.exportBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Xuất kết quả
          </button>
        </div>
        <div className={styles.surveyMeta}>
          <span className={`${styles.statusBadge} ${statusColors[survey.status] || ''}`}>
            {statusLabels[survey.status] || survey.status}
          </span>
          <span className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {formatDate(survey.startDate)} - {formatDate(survey.endDate)}
          </span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className={styles.summarySection}>
        <h3 className={styles.sectionTitle}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
          Tổng quan
        </h3>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{totalResponses}</span>
            <span className={styles.statLabel}>Tổng phản hồi</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{completionRate}%</span>
            <span className={styles.statLabel}>Tỷ lệ hoàn thành</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{averageTime}</span>
            <span className={styles.statLabel}>Phút trung bình</span>
          </div>
        </div>
      </div>

      {/* Question Results */}
      <div className={styles.questionsSection}>
        <h3 className={styles.sectionTitle}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          Kết quả theo câu hỏi
        </h3>
        <div className={styles.questionsList}>
          {survey.questions?.map((question, index) => (
            <div key={question.id} className={styles.questionCard}>
              <div className={styles.questionHeader}>
                <span className={styles.questionNumber}>Câu {index + 1}</span>
                <p className={styles.questionText}>{question.text}</p>
              </div>
              {renderQuestionResults(question, results?.questionResults?.[index])}
            </div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {!survey.questions || survey.questions.length === 0 ? (
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
          <p>Chưa có kết quả khảo sát</p>
        </div>
      ) : null}
    </div>
  );
}

export default SurveyResults;
