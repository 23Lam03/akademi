import SubjectStatistics from '../../../..//components/subject/SubjectStatistics';
import styles from './SubjectStatsTab.module.css';

const SubjectStatsTab = ({ subjectId, subject, scores, students, teachers }) => {
  return (
    <div className={styles.container}>
      <SubjectStatistics
        subjectId={subjectId}
        subject={subject}
        scores={scores}
        students={students}
        teachers={teachers}
      />
    </div>
  );
};

export default SubjectStatsTab;
