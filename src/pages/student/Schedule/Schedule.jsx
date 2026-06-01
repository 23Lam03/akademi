import { StudentLayout } from '../../../components/layout';
import { Card, Badge } from '../../../components/ui';
import styles from './Schedule.module.css';

const Schedule = () => {
  const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
  const periods = [
    { number: 1, time: '7:00 - 7:45' },
    { number: 2, time: '7:50 - 8:35' },
    { number: 3, time: '8:40 - 9:25' },
    { number: 4, time: '9:45 - 10:30' },
    { number: 5, time: '10:35 - 11:20' },
    { number: 6, time: '11:25 - 12:10' },
  ];

  const schedule = [
    { day: 0, period: 1, subject: 'Toán học', teacher: 'Nguyễn Văn A', room: '301' },
    { day: 1, period: 1, subject: 'Ngữ văn', teacher: 'Trần Thị B', room: '201' },
    { day: 2, period: 1, subject: 'Tiếng Anh', teacher: 'Lê Văn C', room: '105' },
    { day: 3, period: 1, subject: 'Vật lý', teacher: 'Phạm Thị D', room: '302' },
    { day: 4, period: 1, subject: 'Hóa học', teacher: 'Ngô Văn E', room: '303' },
    { day: 0, period: 2, subject: 'Vật lý', teacher: 'Phạm Thị D', room: '302' },
    { day: 1, period: 2, subject: 'Toán học', teacher: 'Nguyễn Văn A', room: '301' },
    { day: 2, period: 2, subject: 'Sinh học', teacher: 'Hoàng Thị F', room: '304' },
    { day: 3, period: 2, subject: 'Ngữ văn', teacher: 'Trần Thị B', room: '201' },
    { day: 4, period: 2, subject: 'Lịch sử', teacher: 'Vũ Văn G', room: '401' },
    { day: 0, period: 3, subject: 'Tiếng Anh', teacher: 'Lê Văn C', room: '105' },
    { day: 1, period: 3, subject: 'Địa lý', teacher: 'Đặng Thị H', room: '402' },
    { day: 2, period: 3, subject: 'Công nghệ', teacher: 'Bùi Văn I', room: '501' },
    { day: 3, period: 3, subject: 'Hóa học', teacher: 'Ngô Văn E', room: '303' },
    { day: 4, period: 3, subject: 'GDCD', teacher: 'Trịnh Thị J', room: '403' },
    { day: 0, period: 4, subject: 'Sinh học', teacher: 'Hoàng Thị F', room: '304' },
    { day: 1, period: 4, subject: 'Công nghệ', teacher: 'Bùi Văn I', room: '501' },
    { day: 2, period: 4, subject: 'Vật lý', teacher: 'Phạm Thị D', room: '302' },
    { day: 3, period: 4, subject: 'Toán học', teacher: 'Nguyễn Văn A', room: '301' },
    { day: 4, period: 4, subject: 'Tiếng Anh', teacher: 'Lê Văn C', room: '105' },
    { day: 0, period: 5, subject: 'Ngữ văn', teacher: 'Trần Thị B', room: '201' },
    { day: 1, period: 5, subject: 'GDCD', teacher: 'Trịnh Thị J', room: '403' },
    { day: 2, period: 5, subject: 'Hóa học', teacher: 'Ngô Văn E', room: '303' },
    { day: 3, period: 5, subject: 'Lịch sử', teacher: 'Vũ Văn G', room: '401' },
    { day: 4, period: 5, subject: 'Thể dục', teacher: 'Phan Văn K', room: 'Sân bãi' },
    { day: 0, period: 6, subject: 'Âm nhạc', teacher: 'Nguyễn Thị L', room: '601' },
    { day: 1, period: 6, subject: 'Mỹ thuật', teacher: 'Trương Văn M', room: '602' },
  ];

  const today = 2;

  const getClassForSlot = (day, period) => {
    return schedule.find((s) => s.day === day && s.period === period);
  };

  const getSubjectColor = (subject) => {
    const colors = {
      'Toán học': '#3b82f6',
      'Ngữ văn': '#8b5cf6',
      'Tiếng Anh': '#10b981',
      'Vật lý': '#f59e0b',
      'Hóa học': '#ef4444',
      'Sinh học': '#06b6d4',
      'Lịch sử': '#84cc16',
      'Địa lý': '#f97316',
      'GDCD': '#14b8a6',
      'Công nghệ': '#a855f7',
      'Thể dục': '#22c55e',
      'Âm nhạc': '#ec4899',
      'Mỹ thuật': '#f43f5e',
    };
    return colors[subject] || '#6b7280';
  };

  return (
    <StudentLayout title="Thời khóa biểu">
      <div className={styles.schedule}>
        <Card className={styles.scheduleCard}>
          <Card.Body>
            <div className={styles.scheduleInfo}>
              <Badge variant="primary">Lớp 10A1</Badge>
              <span className={styles.weekLabel}>Tuần: 30/05/2024 - 03/06/2024</span>
            </div>
            <div className={styles.tableWrapper}>
              <table className={styles.scheduleTable}>
                <thead>
                  <tr>
                    <th className={styles.periodHeader}>Tiết</th>
                    {days.map((day, index) => (
                      <th
                        key={day}
                        className={`${styles.dayHeader} ${index === today ? styles.today : ''}`}
                      >
                        {day}
                        {index === today && <span className={styles.todayDot} />}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {periods.map((period) => (
                    <tr key={period.number}>
                      <td className={styles.periodCell}>
                        <div className={styles.periodInfo}>
                          <span className={styles.periodNumber}>{period.number}</span>
                          <span className={styles.periodTime}>{period.time}</span>
                        </div>
                      </td>
                      {days.map((day, dayIndex) => {
                        const classInfo = getClassForSlot(dayIndex, period.number);
                        return (
                          <td
                            key={`${day}-${period.number}`}
                            className={`${styles.classCell} ${dayIndex === today ? styles.todayCell : ''}`}
                          >
                            {classInfo ? (
                              <div
                                className={styles.classItem}
                                style={{ borderLeftColor: getSubjectColor(classInfo.subject) }}
                              >
                                <span className={styles.subject}>{classInfo.subject}</span>
                                <span className={styles.teacher}>{classInfo.teacher}</span>
                                <span className={styles.room}>Phòng {classInfo.room}</span>
                              </div>
                            ) : (
                              <div className={styles.emptySlot}>-</div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card.Body>
        </Card>
      </div>
    </StudentLayout>
  );
};

export default Schedule;
