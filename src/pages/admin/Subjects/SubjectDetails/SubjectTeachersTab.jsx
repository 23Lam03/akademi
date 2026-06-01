import SubjectTeachers from '../../../..//components/subject/SubjectTeachers';
import styles from './SubjectTeachersTab.module.css';

const SubjectTeachersTab = ({ teachers }) => {
  return (
    <div className={styles.container}>
      <SubjectTeachers teachers={teachers} />
    </div>
  );
};

export default SubjectTeachersTab;
