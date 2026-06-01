import { useState, useMemo } from 'react';
import StudentLayout from '../../../components/layout/StudentLayout/StudentLayout';
import { Card, Badge, Button } from '../../../components/ui';
import { mockClubs } from '../../../data/mock/mockClubs';
import ClubDetailModal from './ClubDetailModal';
import styles from './StudentClubs.module.css';

const StudentClubs = () => {
  const studentId = 'stu001';
  const [clubs, setClubs] = useState(mockClubs);
  const [memberClubIds, setMemberClubIds] = useState(['club001', 'club003']);
  const [selectedClub, setSelectedClub] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredClubs = useMemo(() => {
    if (filter === 'all') return clubs;
    return clubs.filter(c => c.type === filter);
  }, [clubs, filter]);

  const myClubs = useMemo(() => {
    return clubs.filter(c => memberClubIds.includes(c.id));
  }, [clubs, memberClubIds]);

  const kpis = useMemo(() => {
    const total = clubs.length;
    const active = clubs.filter(c => c.status === 'active').length;
    const myClubsCount = memberClubIds.length;
    const totalMembers = clubs.reduce((sum, c) => sum + c.currentMembers, 0);
    return { total, active, myClubs: myClubsCount, members: totalMembers };
  }, [clubs, memberClubIds]);

  const getTypeConfig = (type) => {
    const configs = {
      academic: { label: 'Học thuật', color: '#3b82f6' },
      tech: { label: 'Công nghệ', color: '#8b5cf6' },
      sports: { label: 'Thể thao', color: '#10b981' },
      arts: { label: 'Nghệ thuật', color: '#f59e0b' }
    };
    return configs[type] || { label: 'Khác', color: '#6b7280' };
  };

  const getClubIcon = (type) => {
    switch (type) {
      case 'academic':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        );
      case 'tech':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        );
      case 'sports':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            <line x1="2" y1="12" x2="22" y2="12" />
          </svg>
        );
      case 'arts':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
          </svg>
        );
      default:
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
    }
  };

  const handleJoin = (clubId) => {
    setClubs(prev => prev.map(c => 
      c.id === clubId ? { ...c, currentMembers: c.currentMembers + 1 } : c
    ));
    setMemberClubIds(prev => [...prev, clubId]);
  };

  const handleLeave = (clubId) => {
    setClubs(prev => prev.map(c => 
      c.id === clubId ? { ...c, currentMembers: Math.max(0, c.currentMembers - 1) } : c
    ));
    setMemberClubIds(prev => prev.filter(id => id !== clubId));
    setSelectedClub(null);
  };

  const isMember = (clubId) => memberClubIds.includes(clubId);

  const handleViewDetails = (club) => {
    const updatedClub = clubs.find(c => c.id === club.id);
    setSelectedClub(updatedClub);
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
            <span className={styles.current}>Câu lạc bộ</span>
          </div>
          <h1 className={styles.title}>Câu lạc bộ</h1>
        </div>

        <div className={styles.kpiRow}>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#3b82f620' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.total}</span>
                <span className={styles.kpiLabel}>Tổng CLB</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#10b98120' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.active}</span>
                <span className={styles.kpiLabel}>Đang hoạt động</span>
              </div>
            </Card.Body>
          </Card>
          <Card className={styles.kpiCard}>
            <Card.Body>
              <div className={styles.kpiIcon} style={{ backgroundColor: '#8b5cf620' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <div className={styles.kpiContent}>
                <span className={styles.kpiValue}>{kpis.myClubs}</span>
                <span className={styles.kpiLabel}>CLB của tôi</span>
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
                <span className={styles.kpiValue}>{kpis.members}</span>
                <span className={styles.kpiLabel}>Thành viên</span>
              </div>
            </Card.Body>
          </Card>
        </div>

        {myClubs.length > 0 && (
          <div className={styles.myClubsSection}>
            <div className={styles.sectionHeader}>
              <h2>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
                Câu lạc bộ của tôi
              </h2>
              <Badge variant="primary">{myClubs.length}</Badge>
            </div>
            <div className={styles.myClubsGrid}>
              {myClubs.map(club => {
                const typeConfig = getTypeConfig(club.type);
                return (
                  <Card key={club.id} className={styles.myClubCard}>
                    <Card.Body>
                      <div className={styles.myClubContent}>
                        <div className={styles.myClubIcon} style={{ backgroundColor: `${typeConfig.color}15`, color: typeConfig.color }}>
                          {getClubIcon(club.type)}
                        </div>
                        <div className={styles.myClubInfo}>
                          <h3>{club.name}</h3>
                          <p>{club.meetingSchedule} - {club.location}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleViewDetails(club)}>
                          Chi tiết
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
                className={`${styles.filterTab} ${filter === 'tech' ? styles.active : ''}`}
                onClick={() => setFilter('tech')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                Công nghệ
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
                  <path d="M12 19l7-7 3 3-7 7-3-3z" />
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                </svg>
                Nghệ thuật
              </button>
            </div>
          </Card.Body>
        </Card>

        <div className={styles.clubGrid}>
          {filteredClubs.map(club => {
            const typeConfig = getTypeConfig(club.type);
            const member = isMember(club.id);
            const isFull = club.currentMembers >= club.maxMembers;
            
            return (
              <Card key={club.id} className={styles.clubCard}>
                <Card.Body>
                  <div className={styles.clubImage} style={{ backgroundColor: `${typeConfig.color}10` }}>
                    <div className={styles.clubIcon} style={{ color: typeConfig.color }}>
                      {getClubIcon(club.type)}
                    </div>
                  </div>
                  
                  <div className={styles.clubContent}>
                    <div className={styles.clubHeader}>
                      <Badge style={{ backgroundColor: `${typeConfig.color}15`, color: typeConfig.color }} size="sm">
                        {typeConfig.label}
                      </Badge>
                      {member && (
                        <Badge variant="success" size="sm">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          Đã tham gia
                        </Badge>
                      )}
                    </div>
                    
                    <h3 className={styles.clubName}>{club.name}</h3>
                    
                    <p className={styles.clubDescription}>{club.description}</p>
                    
                    <div className={styles.clubMeta}>
                      <div className={styles.metaItem}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                        <span>Cố vấn: {club.advisor}</span>
                      </div>
                      <div className={styles.metaItem}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        <span>{club.currentMembers} / {club.maxMembers} thành viên</span>
                      </div>
                      <div className={styles.metaItem}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        <span>{club.meetingSchedule}</span>
                      </div>
                    </div>
                    
                    <div className={styles.clubFooter}>
                      <Button variant="outline" size="sm" onClick={() => handleViewDetails(club)}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                        Xem chi tiết
                      </Button>
                      {member ? (
                        <Button variant="danger" size="sm" onClick={() => handleLeave(club.id)}>
                          Rời CLB
                        </Button>
                      ) : (
                        <Button 
                          size="sm" 
                          onClick={() => handleJoin(club.id)}
                          disabled={isFull}
                        >
                          {isFull ? 'Đã đầy' : 'Tham gia'}
                        </Button>
                      )}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            );
          })}
        </div>

        {filteredClubs.length === 0 && (
          <Card className={styles.emptyCard}>
            <Card.Body>
              <div className={styles.emptyState}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <h3>Không có câu lạc bộ nào</h3>
                <p>Không tìm thấy câu lạc bộ nào phù hợp với bộ lọc</p>
              </div>
            </Card.Body>
          </Card>
        )}

        <ClubDetailModal
          club={selectedClub}
          isOpen={!!selectedClub}
          onClose={() => setSelectedClub(null)}
          onJoin={handleJoin}
          onLeave={handleLeave}
          isMember={selectedClub ? isMember(selectedClub.id) : false}
        />
      </div>
    </StudentLayout>
  );
};

export default StudentClubs;
