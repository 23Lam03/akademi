import { Badge } from '../../ui';
import styles from './SubjectTeachers.module.css';

const UserIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const SubjectTeachers = ({ subjectId, teachers = [] }) => {
  const getExperienceBadge = (years) => {
    if (years >= 10) return { color: 'success', label: `${years} năm` };
    if (years >= 5) return { color: 'info', label: `${years} năm` };
    if (years >= 2) return { color: 'warning', label: `${years} năm` };
    return { color: 'secondary', label: `${years} năm` };
  };

  if (teachers.length === 0) {
    return (
      <div className={styles.emptyState}>
        <UserIcon />
        <h3>Chưa có giáo viên</h3>
        <p>Không có giáo viên nào được phân công giảng dạy môn học này</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Giáo viên giảng dạy</h3>
        <Badge variant="primary" size="sm">{teachers.length} giáo viên</Badge>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Avatar</th>
              <th>Mã GV</th>
              <th>Họ tên</th>
              <th>Kinh nghiệm</th>
              <th>Trình độ</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => {
              const expBadge = getExperienceBadge(teacher.experienceYears || 0);
              const initial = teacher.fullName?.charAt(0) || '?';
              const isMale = teacher.gender === 'Nam';

              return (
                <tr key={teacher.id} className={styles.row}>
                  <td>
                    <div className={`${styles.avatar} ${isMale ? styles.male : styles.female}`}>
                      {initial}
                    </div>
                  </td>
                  <td className={styles.code}>{teacher.teacherCode}</td>
                  <td className={styles.name}>{teacher.fullName}</td>
                  <td>
                    <Badge variant={expBadge.color} size="sm">
                      {expBadge.label}
                    </Badge>
                  </td>
                  <td>{teacher.qualification || '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubjectTeachers;
