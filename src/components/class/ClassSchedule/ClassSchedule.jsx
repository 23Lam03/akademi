import { useMemo } from 'react';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './ClassSchedule.module.css';

const ClassSchedule = ({ classId, schedules = [] }) => {
  const days = [
    { id: 2, name: 'Thu 2' },
    { id: 3, name: 'Thu 3' },
    { id: 4, name: 'Thu 4' },
    { id: 5, name: 'Thu 5' },
    { id: 6, name: 'Thu 6' },
  ];

  const periods = [
    { id: 1, time: '07:00 - 07:45' },
    { id: 2, time: '07:50 - 08:35' },
    { id: 3, time: '08:40 - 09:25' },
    { id: 4, time: '09:45 - 10:30' },
    { id: 5, time: '10:35 - 11:20' },
    { id: 6, time: '11:25 - 12:10' },
  ];

  const scheduleGrid = useMemo(() => {
    const grid = {};
    days.forEach((day) => {
      grid[day.id] = {};
      periods.forEach((period) => {
        grid[day.id][period.id] = null;
      });
    });

    schedules.forEach((schedule) => {
      const periodIndex = periods.findIndex(
        (p) => p.time.startsWith(schedule.startTime)
      );
      if (periodIndex !== -1 && grid[schedule.dayOfWeek]) {
        grid[schedule.dayOfWeek][periodIndex + 1] = schedule;
      }
    });

    return grid;
  }, [schedules, days, periods]);

  const getSubjectColor = (subjectId) => {
    const subjectColors = {
      toan: '#3B82F6',
      van: '#10B981',
      anh: '#F59E0B',
      ly: '#EF4444',
      hoa: '#8B5CF6',
      sinh: '#EC4899',
      su: '#06B6D4',
      dia: '#84CC16',
      gdcd: '#F97316',
      tin: '#6366F1',
      td: '#14B8A6',
      amnhac: '#D946EF',
      mythuat: '#F472B6',
      cn: '#A78BFA',
      qd: '#FB923C',
    };
    return subjectColors[subjectId] || '#6B7280';
  };

  if (schedules.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Chua co lich hoc"
          description="Lop nay chua co thoi khoa bieu."
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.periodHeader}>
                <div className={styles.periodLabel}>Tiet</div>
              </th>
              {days.map((day) => (
                <th key={day.id} className={styles.dayHeader}>
                  {day.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {periods.map((period) => (
              <tr key={period.id}>
                <td className={styles.periodCell}>
                  <div className={styles.periodInfo}>
                    <span className={styles.periodNumber}>{period.id}</span>
                    <span className={styles.periodTime}>{period.time}</span>
                  </div>
                </td>
                {days.map((day) => {
                  const lesson = scheduleGrid[day.id]?.[period.id];
                  return (
                    <td
                      key={`${day.id}-${period.id}`}
                      className={`${styles.cell} ${lesson ? styles.hasLesson : styles.empty}`}
                    >
                      {lesson ? (
                        <div
                          className={styles.lessonCard}
                          style={{
                            backgroundColor: `${getSubjectColor(lesson.subjectId)}15`,
                            borderLeftColor: getSubjectColor(lesson.subjectId),
                          }}
                          title={`${lesson.subjectName} - ${lesson.teacherName}\nPhong: ${lesson.room}\n${lesson.startTime} - ${lesson.endTime}`}
                        >
                          <span
                            className={styles.subjectName}
                            style={{ color: getSubjectColor(lesson.subjectId) }}
                          >
                            {lesson.subjectName}
                          </span>
                          <span className={styles.teacherName}>{lesson.teacherName}</span>
                          <span className={styles.room}>{lesson.room}</span>
                        </div>
                      ) : (
                        <div className={styles.breakCell}>
                          <span className={styles.breakText}>Gio nghi</span>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.legend}>
        <span className={styles.legendTitle}>Mon hoc:</span>
        <div className={styles.legendItems}>
          {[
            { id: 'toan', name: 'Toan' },
            { id: 'van', name: 'Van' },
            { id: 'anh', name: 'Anh' },
            { id: 'ly', name: 'Ly' },
            { id: 'hoa', name: 'Hoa' },
            { id: 'sinh', name: 'Sinh' },
            { id: 'su', name: 'Su' },
            { id: 'dia', name: 'Dia' },
          ].map((subject) => (
            <div key={subject.id} className={styles.legendItem}>
              <span
                className={styles.legendColor}
                style={{ backgroundColor: getSubjectColor(subject.id) }}
              />
              <span className={styles.legendLabel}>{subject.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassSchedule;
