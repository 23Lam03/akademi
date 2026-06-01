import CurriculumTimeline from '../../../../components/curriculum/CurriculumTimeline/CurriculumTimeline';
import styles from './CurriculumHistory.module.css';

const CurriculumHistory = ({ curriculum }) => {
  return (
    <div className={styles.history}>
      <CurriculumTimeline
        curriculumId={curriculum?.id}
        activities={curriculum?.activities || []}
      />
    </div>
  );
};

export default CurriculumHistory;
