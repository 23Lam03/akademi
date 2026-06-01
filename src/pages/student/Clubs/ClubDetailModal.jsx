import { useState } from 'react';
import { Card, Badge, Button } from '../../../components/ui';
import styles from './ClubDetailModal.module.css';

const ClubDetailModal = ({ club, isOpen, onClose, onJoin, onLeave, isMember }) => {
  const [activeTab, setActiveTab] = useState('info');

  if (!isOpen || !club) return null;

  const getTypeConfig = (type) => {
    const configs = {
      academic: { label: 'Học thuật', color: '#3b82f6' },
      tech: { label: 'Công nghệ', color: '#8b5cf6' },
      sports: { label: 'Thể thao', color: '#10b981' },
      arts: { label: 'Nghệ thuật', color: '#f59e0b' }
    };
    return configs[type] || { label: 'Khác', color: '#6b7280' };
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.clubAvatar} style={{ backgroundColor: `${getTypeConfig(club.type).color}15` }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={getTypeConfig(club.type).color} strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div className={styles.headerInfo}>
              <h2>{club.name}</h2>
              <Badge style={{ backgroundColor: `${getTypeConfig(club.type).color}15`, color: getTypeConfig(club.type).color }}>
                {getTypeConfig(club.type).label}
              </Badge>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'info' ? styles.active : ''}`}
            onClick={() => setActiveTab('info')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            Thông tin
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'members' ? styles.active : ''}`}
            onClick={() => setActiveTab('members')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Thành viên
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'schedule' ? styles.active : ''}`}
            onClick={() => setActiveTab('schedule')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Lịch hoạt động
          </button>
        </div>

        <div className={styles.body}>
          {activeTab === 'info' && (
            <div className={styles.infoTab}>
              <div className={styles.section}>
                <h3>Mô tả</h3>
                <p>{club.description}</p>
              </div>

              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Cố vấn</span>
                    <span className={styles.infoValue}>{club.advisor}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Năm thành lập</span>
                    <span className={styles.infoValue}>{club.foundedYear}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Thành viên</span>
                    <span className={styles.infoValue}>{club.currentMembers} / {club.maxMembers}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Địa điểm</span>
                    <span className={styles.infoValue}>{club.location}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'members' && (
            <div className={styles.membersTab}>
              <div className={styles.memberCount}>
                <Badge variant="primary">{club.members.length} thành viên</Badge>
              </div>
              <div className={styles.memberList}>
                {club.members.map((member, index) => (
                  <div key={member.id || index} className={styles.memberItem}>
                    <div className={styles.memberAvatar}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <div className={styles.memberInfo}>
                      <span className={styles.memberName}>{member.name}</span>
                      <span className={styles.memberClass}>{member.class}</span>
                    </div>
                    <Badge size="sm" variant={member.role === 'Chủ nhiệm' || member.role === 'Đội trưởng' ? 'primary' : 'default'}>
                      {member.role}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className={styles.scheduleTab}>
              <div className={styles.scheduleItem}>
                <div className={styles.scheduleIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div className={styles.scheduleContent}>
                  <span className={styles.scheduleLabel}>Lịch họp</span>
                  <span className={styles.scheduleValue}>{club.meetingSchedule}</span>
                </div>
              </div>

              <div className={styles.scheduleItem}>
                <div className={styles.scheduleIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className={styles.scheduleContent}>
                  <span className={styles.scheduleLabel}>Giờ họp</span>
                  <span className={styles.scheduleValue}>{club.meetingTime}</span>
                </div>
              </div>

              <div className={styles.scheduleItem}>
                <div className={styles.scheduleIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className={styles.scheduleContent}>
                  <span className={styles.scheduleLabel}>Địa điểm</span>
                  <span className={styles.scheduleValue}>{club.location}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          {isMember ? (
            <Button variant="outline" onClick={() => onLeave(club.id)} fullWidth>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Rời câu lạc bộ
            </Button>
          ) : club.currentMembers < club.maxMembers ? (
            <Button onClick={() => onJoin(club.id)} fullWidth>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              Tham gia câu lạc bộ
            </Button>
          ) : (
            <Button disabled fullWidth>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              </svg>
              Đã đầy thành viên
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClubDetailModal;
