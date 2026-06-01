import TeacherContractCard from '../../../../components/teacher/TeacherContractCard';
import styles from './TeacherContracts.module.css';

const TeacherContracts = ({ teacherId, teacherName }) => {
  return (
    <div className={styles.contractsContainer}>
      <TeacherContractCard teacherId={teacherId} teacherName={teacherName} />
    </div>
  );
};

export default TeacherContracts;
