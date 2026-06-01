import ClassSchedule from '../../../../components/class/ClassSchedule/ClassSchedule';
import styles from './TabStyles.module.css';

const ClassScheduleTab = ({ classId, schedules }) => {
  return (
    <div className={styles.container}>
      <ClassSchedule schedules={schedules} classId={classId} />
    </div>
  );
};

export default ClassScheduleTab;
