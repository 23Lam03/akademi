import SubjectClasses from '../../../..//components/subject/SubjectClasses';
import styles from './SubjectClassesTab.module.css';

const SubjectClassesTab = ({ classes }) => {
  return (
    <div className={styles.container}>
      <SubjectClasses classes={classes} />
    </div>
  );
};

export default SubjectClassesTab;
