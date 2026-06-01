import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Badge } from '../../../components/ui';
import { mockClubs } from '../../../data/mock/mockClubs';
import styles from './ClubDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3 15C3 12.2386 5.68629 10 9 10C12.3137 10 15 12.2386 15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ClubDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockClubs.find(c => c.id === id);
      setClub(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const getTypeBadge = (type) => {
    const badges = {
      academic: { label: 'Học thuật', color: 'blue' },
      sports: { label: 'Thể thao', color: 'green' },
      tech: { label: 'Công nghệ', color: 'purple' },
      arts: { label: 'Nghệ thuật', color: 'pink' }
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

  if (!club) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Không tìm thấy câu lạc bộ</h2>
          <Button onClick={() => navigate('/admin/clubs')}>
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  const typeBadge = getTypeBadge(club.type);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button 
          variant="ghost"
          onClick={() => navigate('/admin/clubs')}
          icon={<ArrowLeftIcon />}
        >
          Quay lại
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/clubs')}>Câu lạc bộ</span>
        <span className={styles.separator}>/</span>
        <span>Chi tiết</span>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.clubAvatar}>
                {club.name.charAt(0)}
              </div>
              <div className={styles.clubInfo}>
                <h1 className={styles.title}>{club.name}</h1>
                <Badge color={typeBadge.color}>{typeBadge.label}</Badge>
              </div>
            </div>

            <p className={styles.description}>{club.description}</p>

            <div className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Năm thành lập</span>
                <span className={styles.metaValue}>{club.foundedYear}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Cố vấn</span>
                <span className={styles.metaValue}>{club.advisor}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Lịch họp</span>
                <span className={styles.metaValue}>{club.meetingSchedule}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Giờ họp</span>
                <span className={styles.metaValue}>{club.meetingTime}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Thông tin thành viên</h3>
            <div className={styles.memberStats}>
              <span className={styles.memberCurrent}>{club.currentMembers}</span>
              <span className={styles.memberSeparator}>/</span>
              <span className={styles.memberMax}>{club.maxMembers}</span>
            </div>
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${(club.currentMembers / club.maxMembers) * 100}%` }}
              />
            </div>
          </div>

          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Danh sách thành viên</h3>
            <div className={styles.memberList}>
              {club.members.map(member => (
                <div key={member.id} className={styles.memberItem}>
                  <div className={styles.memberAvatar}>
                    <UserIcon />
                  </div>
                  <div className={styles.memberInfo}>
                    <span className={styles.memberName}>{member.name}</span>
                    <span className={styles.memberClass}>{member.class}</span>
                  </div>
                  <Badge color="gray">{member.role}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClubDetail;
