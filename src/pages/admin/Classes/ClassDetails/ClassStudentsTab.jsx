import ClassStudents from '../../../../components/class/ClassStudents/ClassStudents';
import styles from './TabStyles.module.css';

const ClassStudentsTab = ({ classId, students, className }) => {
  return (
    <div className={styles.container}>
      <ClassStudents students={students} classId={classId} className={className} />
    </div>
  );
};

export default ClassStudentsTab;
