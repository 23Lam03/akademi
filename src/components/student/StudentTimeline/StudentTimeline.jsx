import { useMemo } from 'react';
import { formatDate } from '../../../utils/helpers';
import styles from './StudentTimeline.module.css';

const StudentTimeline = ({ student, activities = [] }) => {
  const timelineItems = useMemo(() => {
    const items = [];

    if (student?.enrollmentDate) {
      items.push({
        id: 'enrollment',
        date: student.enrollmentDate,
        title: 'Nhap hoc',
        description: `Hoc sinh nhap hoc tai truong`,
        type: 'enrollment',
        icon: 'school',
      });
    }

    if (student?.classId && student?.className) {
      items.push({
        id: 'class-assignment',
        date: student.enrollmentDate,
        title: 'Xep lop',
        description: `Duoc xep vao lop ${student.className}`,
        type: 'class',
        icon: 'book',
      });
    }

    if (activities && activities.length > 0) {
      activities.forEach((activity) => {
        items.push({
          id: activity.id || `activity-${Math.random()}`,
          date: activity.date,
          title: activity.title,
          description: activity.description,
          type: activity.type || 'activity',
          icon: activity.icon || 'activity',
        });
      });
    }

    return items.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [student, activities]);

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'school':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        );
      case 'book':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        );
      case 'payment':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
        );
      case 'score':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      case 'attendance':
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
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'enrollment':
        return styles.enrollment;
      case 'class':
        return styles.classType;
      case 'payment':
        return styles.payment;
      case 'score':
        return styles.score;
      case 'attendance':
        return styles.attendance;
      default:
        return styles.default;
    }
  };

  if (timelineItems.length === 0) {
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrapper}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className={styles.title}>Lich su hoat dong</h3>
          </div>
        </div>
        <div className={styles.empty}>
          <p>Chua co lich su hoat dong</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconWrapper}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h3 className={styles.title}>Lich su hoat dong</h3>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.timeline}>
          {timelineItems.map((item, index) => (
            <div key={item.id} className={styles.timelineItem}>
              <div className={styles.timelineLeft}>
                <div className={`${styles.iconCircle} ${getTypeColor(item.type)}`}>
                  {getIcon(item.icon)}
                </div>
                {index < timelineItems.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.timelineRight}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemDate}>
                    {item.date ? formatDate(item.date) : '-'}
                  </span>
                </div>
                <h4 className={styles.itemTitle}>{item.title}</h4>
                {item.description && (
                  <p className={styles.itemDescription}>{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentTimeline;
