import ClassStatistics from '../../../../components/class/ClassStatistics/ClassStatistics';
import styles from './TabStyles.module.css';

const ClassStatisticsTab = ({ classId, statistics }) => {
  return (
    <div className={styles.container}>
      <ClassStatistics statistics={statistics} classId={classId} />
    </div>
  );
};

export default ClassStatisticsTab;
