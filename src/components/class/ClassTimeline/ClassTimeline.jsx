import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './ClassTimeline.module.css';

const ClassTimeline = ({ classId, activities = [] }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'create':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        );
      case 'teacher_change':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'student_transfer':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
        );
      case 'room_change':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        );
      case 'schedule_change':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        );
      default:
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        );
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'create':
        return '#10B981';
      case 'teacher_change':
        return '#3B82F6';
      case 'student_transfer':
        return '#F59E0B';
      case 'room_change':
        return '#8B5CF6';
      case 'schedule_change':
        return '#EC4899';
      default:
        return '#6B7280';
    }
  };

  const getActivityLabel = (type) => {
    switch (type) {
      case 'create':
        return 'Tao lop';
      case 'teacher_change':
        return 'Thay doi GVCN';
      case 'student_transfer':
        return 'Chuyen hoc sinh';
      case 'room_change':
        return 'Thay doi phong';
      case 'schedule_change':
        return 'Thay doi lich hoc';
      default:
        return 'Hoat dong';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  if (activities.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Chua co lich su"
          description="Lop nay chua co hoat dong nao."
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.timeline}>
        {activities.map((activity, index) => (
          <div key={activity.id || index} className={styles.item}>
            <div className={styles.connector}>
              <div
                className={styles.iconWrapper}
                style={{ backgroundColor: `${getActivityColor(activity.type)}15`, color: getActivityColor(activity.type) }}
              >
                {getActivityIcon(activity.type)}
              </div>
              {index < activities.length - 1 && <div className={styles.line} />}
            </div>
            <div className={styles.content}>
              <div className={styles.header}>
                <span
                  className={styles.badge}
                  style={{ backgroundColor: `${getActivityColor(activity.type)}15`, color: getActivityColor(activity.type) }}
                >
                  {getActivityLabel(activity.type)}
                </span>
                <span className={styles.date}>{formatDate(activity.date)}</span>
              </div>
              <h4 className={styles.title}>{activity.title}</h4>
              {activity.description && (
                <p className={styles.description}>{activity.description}</p>
              )}
              {activity.details && (
                <div className={styles.details}>
                  {Object.entries(activity.details).map(([key, value]) => (
                    <div key={key} className={styles.detailItem}>
                      <span className={styles.detailLabel}>{key}:</span>
                      <span className={styles.detailValue}>{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassTimeline;
