import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import styles from './TopTeachers.module.css';

const BriefcaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const getExperienceColor = (years) => {
  if (years >= 10) return styles.expGreen;
  if (years >= 5) return styles.expBlue;
  if (years >= 2) return styles.expYellow;
  return styles.expGray;
};

const getSubjectBadgeColor = (subject) => {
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
  };
  return colors[subject] || styles.subjectDefault;
};

const TopTeachers = () => {
  const [loading] = useState(false);
  const navigate = useNavigate();

  const teachers = useMemo(() => {
    return [...mockTeachers]
      .filter(t => t.status === 'active')
      .sort((a, b) => b.experienceYears - a.experienceYears)
      .slice(0, 10);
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
          <h3 className={styles.title}>Top giáo viên</h3>
        </div>
        <div className={styles.skeleton}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={styles.skeletonRow}>
              <div className={styles.skeletonAvatar} />
              <div className={styles.skeletonContent}>
                <div className={styles.skeletonLine} style={{ width: '60%' }} />
                <div className={styles.skeletonLine} style={{ width: '40%' }} />
              </div>
              <div className={styles.skeletonExp} />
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
          <BriefcaseIcon />
          <h3 className={styles.title}>Top giáo viên</h3>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.thAvatar}></th>
              <th className={styles.thInfo}>Giáo viên</th>
              <th className={styles.thSubject}>Môn học</th>
              <th className={styles.thExp}>Kinh nghiệm</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher, index) => (
              <tr key={teacher.id} className={styles.row}>
                <td className={styles.tdAvatar}>
                  <div className={styles.avatar}>
                    {teacher.avatar ? (
                      <img src={teacher.avatar} alt={teacher.fullName} />
                    ) : (
                      <span className={styles.initials}>{getInitials(teacher.fullName)}</span>
                    )}
                  </div>
                </td>
                <td className={styles.tdInfo}>
                  <div className={styles.teacherInfo}>
                    <span className={styles.teacherName}>{teacher.fullName}</span>
                    {index < 3 && (
                      <span className={`${styles.topBadge} ${styles[`topBadge${index + 1}`]}`}>
                        Top {index + 1}
                      </span>
                    )}
                  </div>
                </td>
                <td className={styles.tdSubject}>
                  <span className={`${styles.subjectBadge} ${getSubjectBadgeColor(teacher.subjectName)}`}>
                    {teacher.subjectName}
                  </span>
                </td>
                <td className={styles.tdExp}>
                  <span className={`${styles.expBadge} ${getExperienceColor(teacher.experienceYears)}`}>
                    {teacher.experienceYears} năm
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
          onClick={() => navigate('/admin/teachers')}
        >
          Xem tất cả
        </button>
      </div>
    </div>
  );
};

export default TopTeachers;
