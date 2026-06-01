import styles from './EventCard.module.css';

const typeColors = {
  ceremony: styles.typeCeremony,
  academic: styles.typeAcademic,
  cultural: styles.typeCultural,
  sports: styles.typeSports,
  career: styles.typeCareer,
  stem: styles.typeStem,
};

const typeLabels = {
  ceremony: 'Lễ仪式',
  academic: 'Học thuật',
  cultural: 'Văn hóa',
  sports: 'Thể thao',
  career: 'Nghề nghiệp',
  stem: 'STEM',
};

const statusLabels = {
  upcoming: 'Sắp diễn ra',
  ongoing: 'Đang diễn ra',
  completed: 'Đã kết thúc',
};

function EventCard({ event, onView, onRegister }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const isMultiDay = event.startDate !== event.endDate;
  const isUpcoming = event.status === 'upcoming';

  return (
    <div className={styles.card} onClick={() => onView?.(event)}>
      {/* Image / Placeholder */}
      <div className={styles.imageContainer}>
        {event.imageUrl ? (
          <img src={event.imageUrl} alt={event.title} className={styles.image} />
        ) : (
          <div className={styles.placeholder}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
        )}

        {/* Status overlay */}
        {event.status && (
          <span className={`${styles.statusOverlay} ${event.status === 'completed' ? styles.completed : event.status === 'ongoing' ? styles.ongoing : styles.upcoming}`}>
            {statusLabels[event.status] || event.status}
          </span>
        )}

        {/* Type badge */}
        <span className={`${styles.typeBadge} ${typeColors[event.type] || ''}`}>
          {typeLabels[event.type] || event.type}
        </span>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{event.title}</h3>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>
              {isMultiDay
                ? `${formatDate(event.startDate)} - ${formatDate(event.endDate)}`
                : formatDate(event.startDate)}
            </span>
          </div>

          <div className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{event.location}</span>
          </div>

          <div className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>{event.attendees || 0}/{event.maxAttendees || '∞'} người</span>
          </div>
        </div>

        <p className={styles.description}>
          {event.description?.length > 100
            ? `${event.description.substring(0, 100)}...`
            : event.description}
        </p>

        {isUpcoming && (
          <div className={styles.actions}>
            <button
              className={styles.registerBtn}
              onClick={(e) => {
                e.stopPropagation();
                onRegister?.(event);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              Đăng ký tham gia
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventCard;
