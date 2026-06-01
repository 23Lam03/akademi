import { useState, useMemo } from 'react';
import StudentLayout from '../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge, Button } from '../../../components/ui';
import { mockActivities } from '../../../data/mock/mockActivities';
import styles from './StudentActivities.module.css';

const StudentActivities = () => {
  const studentId = 'stu001';
  const [activities] = useState(mockActivities);
  const [registeredIds, setRegisteredIds] = useState(['act001', 'act004', 'act010']);
  const [filter, setFilter] = useState('all');

  const getActivityType = (title, description) => {
    const text = (title + ' ' + description).toLowerCase();
    if (text.includes('thể thao') || text.includes('bóng') || text.includes('cầu lông') || text.includes('chạy')) return 'sports';
    if (text.includes('văn nghệ') || text.includes('âm nhạc') || text.includes('hùng biện')) return 'arts';
    if (text.includes('olympic') || text.includes('học thuật') || text.includes('toán') || text.includes('stem')) return 'academic';
    if (text.includes('tình nguyện') || text.includes('hiến máu') || text.includes('xanh')) return 'volunteer';
    return 'softskill';
  };

  const filteredActivities = useMemo(() => {
    if (filter === 'all') return activities;
    return activities.filter(a => getActivityType(a.title, a.description) === filter);
  }, [activities, filter]);

  const registeredActivities = useMemo(() => {
    return activities.filter(a => registeredIds.includes(a.id));
  }, [activities, registeredIds]);

  const kpis = useMemo(() => {
    const total = activities.length;
    const today = new Date().toISOString().split('T')[0];
    const upcoming = activities.filter(a => a.startDate >= today && a.status === 'upcoming').length;
    const ongoing = activities.filter(a => a.status === 'active').length;
    const participated = registeredIds.length;
    return { total, upcoming, ongoing, participated };
  }, [activities, registeredIds]);

  const getStatusConfig = (status) => {
    const configs = {
      completed: { label: 'Đã kết thúc', variant: 'default', bgColor: '#6b728015' },
      upcoming: { label: 'Sắp tới', variant: 'info', bgColor: '#3b82f615' },
      active: { label: 'Đang diễn ra', variant: 'success', bgColor: '#10b98115' }
    };
    return configs[status] || configs.upcoming;
  };

  const getTypeConfig = (type) => {
    const configs = {
      sports: { label: 'Thể thao', color: '#10b981' },
      arts: { label: 'Văn nghệ', color: '#8b5cf6' },
      academic: { label: 'Học thuật', color: '#3b82f6' },
      volunteer: { label: 'Tình nguyện', color: '#f59e0b' },
      softskill: { label: 'Kỹ năng mềm', color: '#06b6d4' }
    };
    return configs[type] || configs.softskill;
  };

  const handleRegister = (activityId) => {
    setRegisteredIds(prev => [...prev, activityId]);
  };

  const handleCancel = (activityId) => {
    setRegisteredIds(prev => prev.filter(id => id !== activityId));
  };

  const isRegistered = (activityId) => registeredIds.includes(activityId);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'sports':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            <line x1="2" y1="12" x2="22" y2="12" />
          </svg>
        );
      case 'arts':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
          </svg>
        );
      case 'academic':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        );
      case 'volunteer':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        );
      default:
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
    }
  };

  return (
    <StudentLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.breadcrumb}>
            <span>Trang chủ</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span>Học sinh</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span className={styles.current}>Hoạt động ngoại khóa</span>
          </div>
          <h1 className={styles.title}>Hoạt động ngoại khóa</h1>
        </div>

        <div className={styles.kpiRow}>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#3b82f620' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.total}</span>
                <span className={styles.kpiLabel}>Tổng hoạt động</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#8b5cf620' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.upcoming}</span>
                <span className={styles.kpiLabel}>Sắp tới</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#10b98120' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.ongoing}</span>
                <span className={styles.kpiLabel}>Đang diễn ra</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#f59e0b20' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.participated}</span>
                <span className={styles.kpiLabel}>Đã tham gia</span>
              </div>
            </Card.Body>
          </Card>
        </div>

        {registeredActivities.length > 0 && (
          <div className={styles.registeredSection}>
            <div className={styles.sectionHeader}>
              <h2>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
                Hoạt động đã đăng ký
              </h2>
              <Badge variant="primary">{registeredActivities.length}</Badge>
            </div>
            <div className={styles.registeredScroll}>
              {registeredActivities.map(activity => {
                const statusConfig = getStatusConfig(activity.status);
                const typeConfig = getTypeConfig(getActivityType(activity.title, activity.description));
                return (
                  <Card key={activity.id} className={styles.registeredCard}>
                    <Card.Body>
                      <div className={styles.registeredContent}>
                        <div className={styles.registeredIcon} style={{ backgroundColor: `${typeConfig.color}15`, color: typeConfig.color }}>
                          {getActivityIcon(getActivityType(activity.title, activity.description))}
                        </div>
                        <div className={styles.registeredInfo}>
                          <h3>{activity.title}</h3>
                          <div className={styles.registeredMeta}>
                            <span>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                              </svg>
                              {formatDate(activity.startDate)}
                            </span>
                            <Badge size="sm" variant={statusConfig.variant}>{statusConfig.label}</Badge>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleCancel(activity.id)}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                          Hủy
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        <Card className={styles.filterCard}>
          <Card.Body>
            <div className={styles.filterTabs}>
              <button
                className={`${styles.filterTab} ${filter === 'all' ? styles.active : ''}`}
                onClick={() => setFilter('all')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
                Tất cả
              </button>
              <button
                className={`${styles.filterTab} ${filter === 'sports' ? styles.active : ''}`}
                onClick={() => setFilter('sports')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                </svg>
                Thể thao
              </button>
              <button
                className={`${styles.filterTab} ${filter === 'arts' ? styles.active : ''}`}
                onClick={() => setFilter('arts')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
                Văn nghệ
              </button>
              <button
                className={`${styles.filterTab} ${filter === 'academic' ? styles.active : ''}`}
                onClick={() => setFilter('academic')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                Học thuật
              </button>
              <button
                className={`${styles.filterTab} ${filter === 'volunteer' ? styles.active : ''}`}
                onClick={() => setFilter('volunteer')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                Tình nguyện
              </button>
              <button
                className={`${styles.filterTab} ${filter === 'softskill' ? styles.active : ''}`}
                onClick={() => setFilter('softskill')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                Kỹ năng mềm
              </button>
            </div>
          </Card.Body>
        </Card>

        <div className={styles.activityGrid}>
          {filteredActivities.map(activity => {
            const statusConfig = getStatusConfig(activity.status);
            const type = getActivityType(activity.title, activity.description);
            const typeConfig = getTypeConfig(type);
            const registered = isRegistered(activity.id);
            
            return (
              <Card key={activity.id} className={styles.activityCard}>
                <Card.Body>
                  <div className={styles.cardHeader}>
                    <Badge style={{ backgroundColor: `${typeConfig.color}15`, color: typeConfig.color }} size="sm">
                      {typeConfig.label}
                    </Badge>
                    <Badge variant={statusConfig.variant} size="sm">{statusConfig.label}</Badge>
                  </div>
                  
                  <div className={styles.activityImage} style={{ backgroundColor: `${typeConfig.color}10` }}>
                    <div className={styles.activityIcon} style={{ color: typeConfig.color }}>
                      {getActivityIcon(type)}
                    </div>
                  </div>
                  
                  <h3 className={styles.activityTitle}>{activity.title}</h3>
                  <p className={styles.activityDescription}>{activity.description}</p>
                  
                  <div className={styles.activityMeta}>
                    <div className={styles.metaItem}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      <span>{formatDate(activity.startDate)} - {formatDate(activity.endDate)}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>{activity.location}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                      <span>{activity.participants}</span>
                    </div>
                  </div>
                  
                  <div className={styles.cardFooter}>
                    {registered ? (
                      <div className={styles.registeredBadge}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>Đã đăng ký</span>
                      </div>
                    ) : null}
                    {registered ? (
                      <Button variant="outline" size="sm" onClick={() => handleCancel(activity.id)}>
                        Hủy đăng ký
                      </Button>
                    ) : (
                      <Button 
                        size="sm" 
                        onClick={() => handleRegister(activity.id)}
                        disabled={activity.status === 'completed'}
                      >
                        {activity.status === 'completed' ? 'Đã kết thúc' : 'Đăng ký'}
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            );
          })}
        </div>

        {filteredActivities.length === 0 && (
          <Card className={styles.emptyCard}>
            <Card.Body>
              <div className={styles.emptyState}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <h3>Không có hoạt động nào</h3>
                <p>Không tìm thấy hoạt động nào phù hợp với bộ lọc</p>
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
    </StudentLayout>
  );
};

export default StudentActivities;
