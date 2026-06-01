import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStudents } from '../../../data/mock/mockStudents';
import styles from './TopStudents.module.css';

const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

const getScoreColor = (score) => {
  if (score >= 8) return styles.scoreGreen;
  if (score >= 7) return styles.scoreBlue;
  if (score >= 5) return styles.scoreYellow;
  return styles.scoreRed;
};

const getRankStyle = (rank) => {
  switch (rank) {
    case 1: return styles.rankGold;
    case 2: return styles.rankSilver;
    case 3: return styles.rankBronze;
    default: return styles.rankDefault;
  }
};

const TopStudents = () => {
  const [loading] = useState(false);
  const navigate = useNavigate();

  const topStudents = useMemo(() => {
    return [...mockStudents]
      .filter(s => s.status === 'active')
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 10)
      .map((student, index) => ({
        ...student,
        rank: index + 1
      }));
  }, []);

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  };

  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Top học sinh</h3>
        </div>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={styles.skeletonRow}>
              <div className={styles.skeletonAvatar} />
              <div className={styles.skeletonContent}>
                <div className={styles.skeletonLine} style={{ width: '60%' }} />
                <div className={styles.skeletonLine} style={{ width: '40%' }} />
              </div>
              <div className={styles.skeletonScore} />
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
          <TrophyIcon />
          <h3 className={styles.title}>Top học sinh</h3>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.thRank}>Hạng</th>
              <th className={styles.thInfo}>Học sinh</th>
              <th className={styles.thClass}>Lớp</th>
              <th className={styles.thScore}>Điểm TB</th>
            </tr>
          </thead>
          <tbody>
            {topStudents.map((student) => (
              <tr key={student.id} className={styles.row}>
                <td className={styles.tdRank}>
                  <span className={`${styles.rankBadge} ${getRankStyle(student.rank)}`}>
                    {student.rank <= 3 ? (
                      <span className={styles.rankNumber}>{student.rank}</span>
                    ) : (
                      student.rank
                    )}
                  </span>
                </td>
                <td className={styles.tdInfo}>
                  <div className={styles.studentInfo}>
                    <div className={styles.avatar}>
                      {student.avatar ? (
                        <img src={student.avatar} alt={student.fullName} />
                      ) : (
                        <span className={styles.initials}>{getInitials(student.fullName)}</span>
                      )}
                    </div>
                    <span className={styles.studentName}>{student.fullName}</span>
                  </div>
                </td>
                <td className={styles.tdClass}>{student.className}</td>
                <td className={styles.tdScore}>
                  <span className={`${styles.score} ${getScoreColor(student.averageScore)}`}>
                    {student.averageScore.toFixed(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.footer}>
        <button 
          className={styles.viewAllBtn}
          onClick={() => navigate('/admin/students')}
        >
          Xem tất cả
        </button>
      </div>
    </div>
  );
};

export default TopStudents;
