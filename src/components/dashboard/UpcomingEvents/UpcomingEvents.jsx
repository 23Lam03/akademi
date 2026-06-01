import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockActivities } from '../../../data/mock/mockActivities';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './UpcomingEvents.module.css';

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const FlagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const getEventTypeBadge = (type) => {
  const types = {
    'holiday': { label: 'Ngày lễ', className: styles.typeHoliday },
    'exam': { label: 'Kỳ thi', className: styles.typeExam },
    'meeting': { label: 'Họp', className: styles.typeMeeting },
    'activity': { label: 'Hoạt động', className: styles.typeActivity },
    'sports': { label: 'Thể thao', className: styles.typeSports },
  };
  return types[type] || { label: type, className: styles.typeDefault };
};

const detectEventType = (title) => {
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('thi') || lowerTitle.includes('olympic') || lowerTitle.includes('kiểm tra')) return 'exam';
  if (lowerTitle.includes('họp') || lowerTitle.includes('hội thảo')) return 'meeting';
  if (lowerTitle.includes('thể thao') || lowerTitle.includes('bóng đá') || lowerTitle.includes('cầu lông')) return 'sports';
  if (lowerTitle.includes('lễ') || lowerTitle.includes('giáng sinh') || lowerTitle.includes('noel')) return 'holiday';
  return 'activity';
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const getDaysUntil = (dateStr) => {
  if (!dateStr) return null;
  const eventDate = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  eventDate.setHours(0, 0, 0, 0);
  const diffTime = eventDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

const UpcomingEvents = () => {
  const [loading] = useState(false);
  const navigate = useNavigate();

  const upcomingEvents = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return mockActivities
      .filter(activity => {
        const eventDate = new Date(activity.startDate);
        return eventDate >= today;
      })
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
      .slice(0, 5)
      .map(activity => ({
        ...activity,
        detectedType: detectEventType(activity.title),
        daysUntil: getDaysUntil(activity.startDate)
      }));
  }, []);

  const getEventStatus = (daysUntil) => {
    if (daysUntil === 0) return { label: 'Đang diễn ra', className: styles.statusNow };
    if (daysUntil === 1) return { label: 'Ngày mai', className: styles.statusTomorrow };
    if (daysUntil <= 7) return { label: `${daysUntil} ngày nữa`, className: styles.statusSoon };
    return { label: `${daysUntil} ngày nữa`, className: styles.statusLater };
  };

  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Sự kiện sắp tới</h3>
        </div>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={styles.skeletonItem}>
              <div className={styles.skeletonContent}>
                <div className={styles.skeletonLine} style={{ width: '70%' }} />
                <div className={styles.skeletonLine} style={{ width: '50%' }} />
                <div className={styles.skeletonLine} style={{ width: '40%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <CalendarIcon />
          <h3 className={styles.title}>Sự kiện sắp tới</h3>
        </div>
      </div>

      <div className={styles.list}>
        {upcomingEvents.length === 0 ? (
          <EmptyState
            icon={FlagIcon}
            title="Không có sự kiện sắp tới"
            description="Hiện tại không có sự kiện nào được lên kế hoạch"
            variant="compact"
          />
        ) : (
          upcomingEvents.map((event) => {
            const eventType = getEventTypeBadge(event.detectedType);
            const status = getEventStatus(event.daysUntil);
            
            return (
              <div key={event.id} className={styles.item}>
                <div className={styles.dateBlock}>
                  <div className={styles.dateBox}>
                    <span className={styles.day}>
                      {new Date(event.startDate).getDate()}
                    </span>
                    <span className={styles.month}>
                      Tháng {new Date(event.startDate).getMonth() + 1}
                    </span>
                  </div>
                </div>
                <div className={styles.content}>
                  <div className={styles.titleRow}>
                    <h4 className={styles.eventTitle}>{event.title}</h4>
                    <span className={`${styles.status} ${status.className}`}>
                      {status.label}
                    </span>
                  </div>
                  <p className={styles.description}>{event.description}</p>
                  <div className={styles.meta}>
                    <span className={`${styles.typeBadge} ${eventType.className}`}>
                      {eventType.label}
                    </span>
                    <span className={styles.location}>
                      <MapPinIcon />
                      {event.location}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className={styles.footer}>
        <button 
          className={styles.viewAllBtn}
          onClick={() => navigate('/admin/activities')}
        >
          Xem tất cả sự kiện
        </button>
      </div>
    </div>
  );
};

export default UpcomingEvents;
