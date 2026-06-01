import styles from './CurriculumTimeline.module.css';

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const ArchiveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="21 8 21 21 3 21 3 8"/>
    <rect x="1" y="3" width="22" height="5"/>
    <line x1="10" y1="12" x2="14" y2="12"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const getActivityIcon = (type) => {
  switch (type) {
    case 'created':
      return <PlusIcon />;
    case 'updated':
      return <EditIcon />;
    case 'archived':
      return <ArchiveIcon />;
    default:
      return <CalendarIcon />;
  }
};

const getActivityColor = (type) => {
  switch (type) {
    case 'created':
      return 'success';
    case 'updated':
      return 'info';
    case 'archived':
      return 'warning';
    default:
      return 'secondary';
  }
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const CurriculumTimeline = ({
  curriculumId,
  activities = []
}) => {
  if (activities.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <CalendarIcon />
        </div>
        <p className={styles.emptyText}>Chưa có hoạt động nào</p>
        <p className={styles.emptyDescription}>
          Lịch sử hoạt động sẽ được hiển thị khi có thay đổi
        </p>
      </div>
    );
  }

  return (
    <div className={styles.timeline}>
      <div className={styles.timelineList}>
        {activities.map((activity, index) => (
          <div key={activity.id || index} className={styles.timelineItem}>
            <div className={styles.timelineLine}>
              <div className={`${styles.timelineDot} ${styles[getActivityColor(activity.type)]}`}>
                {getActivityIcon(activity.type)}
              </div>
              {index < activities.length - 1 && <div className={styles.lineConnector} />}
            </div>
            <div className={styles.timelineContent}>
              <div className={styles.activityHeader}>
                <h4 className={styles.activityTitle}>{activity.title}</h4>
                <span className={styles.activityTime}>{formatDate(activity.createdAt)}</span>
              </div>
              {activity.description && (
                <p className={styles.activityDescription}>{activity.description}</p>
              )}
              {activity.user && (
                <div className={styles.activityMeta}>
                  <span className={styles.activityUser}>
                    <span className={styles.userLabel}>Người thực hiện:</span> {activity.user}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurriculumTimeline;
