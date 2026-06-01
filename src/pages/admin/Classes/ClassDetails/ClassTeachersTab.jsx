import ClassTeachers from '../../../../components/class/ClassTeachers/ClassTeachers';
import styles from './TabStyles.module.css';

const ClassTeachersTab = ({ classId, teachers }) => {
  return (
    <div className={styles.container}>
      <ClassTeachers teachers={teachers} classId={classId} />
    </div>
  );
};

export default ClassTeachersTab;
