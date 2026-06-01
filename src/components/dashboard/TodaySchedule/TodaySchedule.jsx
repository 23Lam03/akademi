import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockSchedules } from '../../../data/mock/mockSchedules';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './TodaySchedule.module.css';

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const getDayOfWeek = () => {
  const days = [0, 1, 2, 3, 4, 5, 6];
  const dayIndex = days[new Date().getDay()];
  return dayIndex === 0 ? 8 : dayIndex + 1;
};

const getSubjectColor = (subjectName) => {
  const colors = {
    'Toán học': styles.subjectMath,
    'Ngữ văn': styles.subjectLiterature,
    'Tiếng Anh': styles.subjectEnglish,
    'Vật lý': styles.subjectPhysics,
    'Hóa học': styles.subjectChemistry,
    'Sinh học': styles.subjectBiology,
    'Lịch sử': styles.subjectHistory,
    'Địa lý': styles.subjectGeography,
    'Giáo dục công dân': styles.subjectCivic,
    'Tin học': styles.subjectIT,
    'Thể dục': styles.subjectPE,
    'Âm nhạc': styles.subjectMusic,
    'Mỹ thuật': styles.subjectArt,
    'Công nghệ': styles.subjectTech,
    'Quốc phòng': styles.subjectDefense,
  };
  return colors[subjectName] || styles.subjectDefault;
};

const formatTime = (time) => {
  if (!time) return '';
  return time.substring(0, 5);
};

const TodaySchedule = () => {
  const [loading] = useState(false);
  const navigate = useNavigate();
  const today = new Date();
  const currentDayOfWeek = getDayOfWeek();

  const todaySchedules = useMemo(() => {
    const filtered = mockSchedules.filter(schedule => {
      const scheduleDay = schedule.dayOfWeek === 0 ? 7 : schedule.dayOfWeek;
      return scheduleDay === currentDayOfWeek;
    });
    return filtered.sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [currentDayOfWeek]);

  const getCurrentTimePosition = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    let lastEndTime = 0;
    todaySchedules.forEach(schedule => {
      const [startH, startM] = schedule.startTime.split(':').map(Number);
      const [endH, endM] = schedule.endTime.split(':').map(Number);
      const startTime = startH * 60 + startM;
      const endTime = endH * 60 + endM;
      
      if (currentTime >= startTime && currentTime < endTime) {
        lastEndTime = endTime;
      }
    });
    
    return lastEndTime > 0;
  };

  const isCurrentClass = (schedule) => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    const [startH, startM] = schedule.startTime.split(':').map(Number);
    const [endH, endM] = schedule.endTime.split(':').map(Number);
    const startTime = startH * 60 + startM;
    const endTime = endH * 60 + endM;
    
    return currentTime >= startTime && currentTime < endTime;
  };

  const isUpcomingClass = (schedule) => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    const [startH, startM] = schedule.startTime.split(':').map(Number);
    const startTime = startH * 60 + startM;
    
    return currentTime < startTime;
  };

  const dayNames = {
    2: 'Thứ 2',
    3: 'Thứ 3',
    4: 'Thứ 4',
    5: 'Thứ 5',
    6: 'Thứ 6',
    7: 'Thứ 7',
    8: 'Chủ nhật',
  };

  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Lịch hôm nay</h3>
        </div>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={styles.skeletonItem}>
              <div className={styles.skeletonTime} />
              <div className={styles.skeletonContent}>
                <div className={styles.skeletonLine} style={{ width: '70%' }} />
                <div className={styles.skeletonLine} style={{ width: '50%' }} />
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
          <h3 className={styles.title}>Lịch hôm nay</h3>
        </div>
        <div className={styles.dateInfo}>
          <span className={styles.dayName}>{dayNames[currentDayOfWeek]}</span>
          <span className={styles.dateStr}>
            {today.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
          </span>
        </div>
      </div>

      <div className={styles.list}>
        {todaySchedules.length === 0 ? (
          <EmptyState
            icon={CalendarIcon}
            title="Không có lịch học"
            description="Hôm nay không có tiết học nào"
            variant="compact"
          />
        ) : (
          todaySchedules.map((schedule, index) => {
            const isCurrent = isCurrentClass(schedule);
            const isUpcoming = isUpcomingClass(schedule);
            
            return (
              <div 
                key={schedule.id} 
                className={`${styles.item} ${isCurrent ? styles.current : ''} ${isUpcoming ? styles.upcoming : ''}`}
              >
                <div className={styles.timeBlock}>
                  <div className={styles.time}>
                    <ClockIcon />
                    <span>{formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}</span>
                  </div>
                </div>
                <div className={styles.content}>
                  <div className={styles.subjectRow}>
                    <span className={`${styles.subjectBadge} ${getSubjectColor(schedule.subjectName)}`}>
                      {schedule.subjectName}
                    </span>
                    {isCurrent && <span className={styles.currentBadge}>Đang diễn ra</span>}
                    {isUpcoming && !isCurrent && <span className={styles.upcomingBadge}>Sắp tới</span>}
                  </div>
                  <div className={styles.details}>
                    <div className={styles.detail}>
                      <UserIcon />
                      <span>{schedule.teacherName}</span>
                    </div>
                    <div className={styles.detail}>
                      <MapPinIcon />
                      <span>{schedule.className} - {schedule.room}</span>
                    </div>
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
          onClick={() => navigate('/admin/schedules')}
        >
          Xem lịch tuần
        </button>
      </div>
    </div>
  );
};

export default TodaySchedule;
