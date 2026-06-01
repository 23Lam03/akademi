import TeacherAssignmentCard from '../../../../components/teacher/TeacherAssignmentCard';
import styles from './TeacherAssignments.module.css';

const TeacherAssignments = ({ teacherId, teacherName }) => {
  return (
    <div className={styles.assignmentsContainer}>
      <TeacherAssignmentCard teacherId={teacherId} teacherName={teacherName} />
    </div>
  );
};

export default TeacherAssignments;
