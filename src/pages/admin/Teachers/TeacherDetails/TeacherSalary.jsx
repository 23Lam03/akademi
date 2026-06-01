import TeacherSalaryCard from '../../../../components/teacher/TeacherSalaryCard';
import styles from './TeacherSalary.module.css';

const TeacherSalary = ({ teacherId, teacherName }) => {
  return (
    <div className={styles.salaryContainer}>
      <TeacherSalaryCard teacherId={teacherId} teacherName={teacherName} />
    </div>
  );
};

export default TeacherSalary;
