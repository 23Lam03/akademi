import { Badge } from '../../ui';
import styles from './SubjectClasses.module.css';

const ClassIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const SubjectClasses = ({ subjectId, classes = [] }) => {
  const getGradeLabel = (grade) => {
    return `Khối ${grade}`;
  };

  if (classes.length === 0) {
    return (
      <div className={styles.emptyState}>
        <ClassIcon />
        <h3>Chưa có lớp học</h3>
        <p>Không có lớp học nào được phân công giảng dạy môn học này</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Lớp học</h3>
        <Badge variant="primary" size="sm">{classes.length} lớp</Badge>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Mã lớp</th>
              <th>Tên lớp</th>
              <th>Khối</th>
              <th>Sĩ số</th>
              <th>GVCN</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls.id} className={styles.row}>
                <td className={styles.code}>{cls.classCode}</td>
                <td className={styles.name}>{cls.className}</td>
                <td>
                  <Badge variant="secondary" size="sm">
                    {getGradeLabel(cls.grade)}
                  </Badge>
                </td>
                <td>{cls.studentCount || 0}</td>
                <td>{cls.homeroomTeacherName || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubjectClasses;
