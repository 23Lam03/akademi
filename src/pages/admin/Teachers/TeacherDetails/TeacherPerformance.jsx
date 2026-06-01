import TeacherPerformanceCard from '../../../../components/teacher/TeacherPerformanceCard';
import styles from './TeacherPerformance.module.css';

const TeacherPerformance = ({ teacherId, teacherName }) => {
  return (
    <div className={styles.performanceContainer}>
      <TeacherPerformanceCard teacherId={teacherId} teacherName={teacherName} />
    </div>
  );
};

export default TeacherPerformance;
