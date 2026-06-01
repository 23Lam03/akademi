import styles from './ClubDetail.module.css';

const typeColors = {
  academic: styles.typeAcademic,
  tech: styles.typeTech,
  sports: styles.typeSports,
  arts: styles.typeArts,
};

const typeLabels = {
  academic: 'Học thuật',
  tech: 'Công nghệ',
  sports: 'Thể thao',
  arts: 'Nghệ thuật',
};

const statusColors = {
  active: styles.statusActive,
  inactive: styles.statusInactive,
};

const statusLabels = {
  active: 'Hoạt động',
  inactive: 'Không hoạt động',
};

function ClubDetail({ club, onEdit, onJoin, onLeave, currentUserId }) {
  if (!club) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p>Không tìm thấy thông tin câu lạc bộ</p>
        </div>
      </div>
    );
  }

  const isMember = currentUserId && club.members?.some(m => m.id === currentUserId);
  const isFull = club.currentMembers >= club.maxMembers;

  const handleJoinLeave = () => {
    if (isMember) {
      onLeave?.(club);
    } else {
      onJoin?.(club);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.titleRow}>
            <h2 className={styles.title}>{club.name}</h2>
            <span className={`${styles.badge} ${typeColors[club.type] || ''}`}>
              {typeLabels[club.type] || club.type}
            </span>
            <span className={`${styles.badge} ${statusColors[club.status] || ''}`}>
              {statusLabels[club.status] || club.status}
            </span>
          </div>
          <p className={styles.advisor}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Giáo viên chủ nhiệm: <strong>{club.advisor}</strong>
          </p>
        </div>
        <div className={styles.headerActions}>
          <button onClick={() => onEdit?.(club)} className={styles.editBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Chỉnh sửa
          </button>
          {club.status === 'active' && (
            <button
              onClick={handleJoinLeave}
              className={`${styles.joinBtn} ${isMember ? styles.leaveBtn : ''}`}
              disabled={!isMember && isFull}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {isMember ? (
                  <>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <line x1="18" y1="8" x2="23" y2="13" />
                    <line x1="23" y1="8" x2="18" y2="13" />
                  </>
                ) : (
                  <>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <line x1="20" y1="8" x2="20" y2="14" />
                    <line x1="23" y1="11" x2="17" y2="11" />
                  </>
                )}
              </svg>
              {isMember ? 'Rời CLB' : isFull ? 'Đã đầy' : 'Tham gia'}
            </button>
          )}
        </div>
      </div>

      {/* Description */}
      {club.description && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            Mô tả
          </h3>
          <p className={styles.description}>{club.description}</p>
        </div>
      )}

      {/* Info Grid */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          Thông tin câu lạc bộ
        </h3>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Năm thành lập</span>
            <span className={styles.infoValue}>{club.foundedYear || 'N/A'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Số thành viên</span>
            <span className={styles.infoValue}>
              {club.currentMembers || 0} / {club.maxMembers || '∞'}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Lịch họp</span>
            <span className={styles.infoValue}>{club.meetingSchedule || 'Chưa có'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Giờ họp</span>
            <span className={styles.infoValue}>{club.meetingTime || 'Chưa có'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Địa điểm</span>
            <span className={styles.infoValue}>{club.location || 'Chưa có'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Trạng thái</span>
            <span className={styles.infoValue}>
              <span className={`${styles.badge} ${statusColors[club.status] || ''}`} style={{ padding: '2px 8px' }}>
                {statusLabels[club.status] || club.status}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Members List */}
      {club.members && club.members.length > 0 && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Danh sách thành viên ({club.members.length})
          </h3>
          <div className={styles.membersList}>
            {club.members.map((member) => (
              <div key={member.id} className={styles.memberItem}>
                <div className={styles.memberAvatar}>
                  {member.avatar ? (
                    <img src={member.avatar} alt={member.name} />
                  ) : (
                    <span>{member.name?.charAt(0) || '?'}</span>
                  )}
                </div>
                <div className={styles.memberInfo}>
                  <span className={styles.memberName}>{member.name}</span>
                  <span className={styles.memberClass}>{member.class}</span>
                </div>
                <span className={styles.memberRole}>
                  {member.role === 'Chủ nhiệm' || member.role === 'Đội trưởng' ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ) : null}
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Member Progress */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
          Tỷ lệ thành viên
        </h3>
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${Math.min((club.currentMembers / club.maxMembers) * 100, 100)}%` }}
            />
          </div>
          <span className={styles.progressText}>
            {Math.round((club.currentMembers / club.maxMembers) * 100)}% đầy
          </span>
        </div>
      </div>
    </div>
  );
}

export default ClubDetail;
