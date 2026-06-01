import styles from './TeacherTimeline.module.css';

const TeacherTimeline = ({ teacher, activities = [] }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'recruitment':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
          </svg>
        );
      case 'promotion':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        );
      case 'contract_renewal':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <line x1="9" y1="15" x2="15" y2="15" />
          </svg>
        );
      case 'assignment':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        );
      case 'performance_review':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        );
      case 'training':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        );
      default:
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        );
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'recruitment':
        return 'var(--color-primary)';
      case 'promotion':
        return 'var(--color-success)';
      case 'contract_renewal':
        return 'var(--color-info)';
      case 'assignment':
        return 'var(--color-warning)';
      case 'performance_review':
        return 'var(--color-purple)';
      case 'training':
        return 'var(--color-cyan)';
      default:
        return 'var(--color-gray)';
    }
  };

  const getActivityLabel = (type) => {
    switch (type) {
      case 'recruitment':
        return 'Ngày tuyển dụng';
      case 'promotion':
        return 'Thăng chức';
      case 'contract_renewal':
        return 'Gia hạn hợp đồng';
      case 'assignment':
        return 'Phân công mới';
      case 'performance_review':
        return 'Đánh giá hiệu suất';
      case 'training':
        return 'Đào tạo';
      default:
        return 'Hoạt động';
    }
  };

  const sortedActivities = [...activities].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          Lịch sử hoạt động
        </h3>
        {teacher && (
          <span className={styles.teacherName}>{teacher.fullName}</span>
        )}
      </div>

      <div className={styles.content}>
        {sortedActivities.length > 0 ? (
          <div className={styles.timeline}>
            {sortedActivities.map((activity, index) => (
              <div key={index} className={styles.timelineItem}>
                <div
                  className={styles.timelineDot}
                  style={{ backgroundColor: getActivityColor(activity.type) }}
                >
                  {getActivityIcon(activity.type)}
                </div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <span className={styles.timelineDate}>
                      {formatDate(activity.date)}
                    </span>
                    <span
                      className={styles.timelineBadge}
                      style={{ backgroundColor: `${getActivityColor(activity.type)}20`, color: getActivityColor(activity.type) }}
                    >
                      {getActivityLabel(activity.type)}
                    </span>
                  </div>
                  <h4 className={styles.timelineTitle}>{activity.title}</h4>
                  {activity.description && (
                    <p className={styles.timelineDescription}>{activity.description}</p>
                  )}
                  {activity.details && (
                    <div className={styles.timelineDetails}>
                      {Object.entries(activity.details).map(([key, value]) => (
                        <div key={key} className={styles.detailItem}>
                          <span className={styles.detailKey}>{key}:</span>
                          <span className={styles.detailValue}>{value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <p>Chưa có hoạt động nào</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherTimeline;
