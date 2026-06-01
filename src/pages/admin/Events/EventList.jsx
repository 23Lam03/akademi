import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge } from '../../../components/ui';
import { mockEvents } from '../../../data/mock/mockEvents';
import styles from './EventList.module.css';

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const EventList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const kpiData = useMemo(() => ({
    total: events.length,
    upcoming: events.filter(e => e.status === 'upcoming').length,
    ongoing: events.filter(e => e.status === 'ongoing').length,
    completed: events.filter(e => e.status === 'completed').length,
  }), [events]);

  const getStatusBadge = (status) => {
    const badges = {
      upcoming: { label: 'Sắp tới', color: 'blue' },
      ongoing: { label: 'Đang diễn ra', color: 'green' },
      completed: { label: 'Đã kết thúc', color: 'gray' }
    };
    return badges[status] || badges.upcoming;
  };

  const getTypeBadge = (type) => {
    const badges = {
      academic: { label: 'Học thuật', color: 'blue' },
      sports: { label: 'Thể thao', color: 'green' },
      cultural: { label: 'Văn hóa', color: 'purple' },
      career: { label: 'Hướng nghiệp', color: 'orange' },
      volunteer: { label: 'Tình nguyện', color: 'cyan' },
      celebration: { label: 'Kỷ niệm', color: 'pink' }
    };
    return badges[type] || { label: type, color: 'gray' };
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
        <h1 className={styles.title}>Quản lý sự kiện</h1>
        <p className={styles.subtitle}>Theo dõi và quản lý các sự kiện của trường</p>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span>Quản trị</span>
        <span className={styles.separator}>/</span>
        <span>Sự kiện</span>
      </div>

      <div className={styles.kpiRow}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#eff6ff' }}>
            <CalendarIcon />
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.total}</span>
            <span className={styles.kpiLabel}>Tổng sự kiện</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f0fdf4' }}>
            <span style={{ color: '#22c55e', fontWeight: 'bold', fontSize: '24px' }}>↑</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.upcoming}</span>
            <span className={styles.kpiLabel}>Sắp tới</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#fef3c7' }}>
            <span style={{ color: '#f59e0b', fontWeight: 'bold', fontSize: '24px' }}>●</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.ongoing}</span>
            <span className={styles.kpiLabel}>Đang diễn ra</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon} style={{ backgroundColor: '#f3f4f6' }}>
            <span style={{ color: '#6b7280', fontWeight: 'bold', fontSize: '24px' }}>✓</span>
          </div>
          <div className={styles.kpiContent}>
            <span className={styles.kpiValue}>{kpiData.completed}</span>
            <span className={styles.kpiLabel}>Đã kết thúc</span>
          </div>
        </div>
      </div>

      <div className={styles.eventsGrid}>
        {events.map(event => {
          const statusBadge = getStatusBadge(event.status);
          const typeBadge = getTypeBadge(event.type);
          return (
            <div key={event.id} className={styles.eventCard}>
              <div className={styles.eventHeader}>
                <Badge color={typeBadge.color}>{typeBadge.label}</Badge>
                <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
              </div>
              <h3 className={styles.eventTitle}>{event.title}</h3>
              <p className={styles.eventDescription}>{event.description}</p>
              <div className={styles.eventMeta}>
                <div className={styles.eventMetaItem}>
                  <span className={styles.eventMetaLabel}>Thời gian</span>
                  <span className={styles.eventMetaValue}>
                    {event.startDate} - {event.endDate}
                  </span>
                </div>
                <div className={styles.eventMetaItem}>
                  <span className={styles.eventMetaLabel}>Địa điểm</span>
                  <span className={styles.eventMetaValue}>{event.location}</span>
                </div>
                <div className={styles.eventMetaItem}>
                  <span className={styles.eventMetaLabel}>Đối tượng</span>
                  <span className={styles.eventMetaValue}>{event.participants}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventList;
