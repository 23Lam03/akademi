import TeacherLayout from '../../../components/layout/TeacherLayout/TeacherLayout';
import { Card, Badge } from '../../../components/ui';
import styles from './Schedule.module.css';

const MapPinIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
const periods = [
  { number: 1, time: '07:00 - 07:45' },
  { number: 2, time: '07:50 - 08:35' },
  { number: 3, time: '08:40 - 09:25' },
  { number: 4, time: '09:45 - 10:30' },
  { number: 5, time: '10:35 - 11:20' },
  { number: 6, time: '11:25 - 12:10' },
];

const scheduleData = {
  'Thứ 2': [
    { id: 1, subject: 'Toán học', class: '10A1', room: 'Phòng 201', period: 1 },
    { id: 2, subject: 'Toán học', class: '10A2', room: 'Phòng 202', period: 2 },
    { id: 3, subject: 'Toán học', class: '11A1', room: 'Phòng 301', period: 3 },
  ],
  'Thứ 3': [
    { id: 4, subject: 'Toán học', class: '11A2', room: 'Phòng 302', period: 1 },
    { id: 5, subject: 'Toán học', class: '12A1', room: 'Phòng 401', period: 2 },
  ],
  'Thứ 4': [
    { id: 6, subject: 'Toán học', class: '10A1', room: 'Phòng 201', period: 1 },
    { id: 7, subject: 'Toán học', class: '11A1', room: 'Phòng 301', period: 2 },
    { id: 8, subject: 'Toán học', class: '12A1', room: 'Phòng 401', period: 3 },
  ],
  'Thứ 5': [
    { id: 9, subject: 'Toán học', class: '10A2', room: 'Phòng 202', period: 2 },
    { id: 10, subject: 'Toán học', class: '11A2', room: 'Phòng 302', period: 3 },
  ],
  'Thứ 6': [
    { id: 11, subject: 'Toán học', class: '10A1', room: 'Phòng 201', period: 1 },
    { id: 12, subject: 'Toán học', class: '11A1', room: 'Phòng 301', period: 2 },
    { id: 13, subject: 'Toán học', class: '12A1', room: 'Phòng 401', period: 4 },
  ],
};

const today = 'Thứ 6';

const Schedule = () => {
  const getScheduleForCell = (day, period) => {
    const daySchedule = scheduleData[day] || [];
    return daySchedule.find((item) => item.period === period);
  };

  const isToday = (day) => day === today;

  return (
    <TeacherLayout
      title="Lịch giảng dạy"
      description="Xem lịch dạy theo tuần"
    >
      {/* Legend */}
      <Card className={styles.legendCard}>
        <Card.Body className={styles.legendBody}>
          <div className={styles.legend}>
            <span className={styles.legendItem}>
              <span className={`${styles.legendDot} ${styles.todayDot}`} />
              Hôm nay ({today})
            </span>
            <span className={styles.legendItem}>
              <span className={styles.legendDot} />
              Lịch dạy
            </span>
          </div>
          <div className={styles.summary}>
            <span>Tổng số tiết: <strong>{Object.values(scheduleData).flat().length}</strong></span>
            <span>Lớp dạy: <strong>5 lớp</strong></span>
          </div>
        </Card.Body>
      </Card>

      {/* Schedule Grid */}
      <Card className={styles.scheduleCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.periodHeader}>Tiết</th>
                <th className={styles.timeHeader}>Giờ</th>
                {days.map((day) => (
                  <th
                    key={day}
                    className={`${styles.dayHeader} ${isToday(day) ? styles.todayHeader : ''}`}
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periods.map((period) => (
                <tr key={period.number} className={styles.periodRow}>
                  <td className={styles.periodCell}>
                    <span className={styles.periodNumber}>{period.number}</span>
                  </td>
                  <td className={styles.timeCell}>
                    <span className={styles.timeText}>{period.time}</span>
                  </td>
                  {days.map((day) => {
                    const schedule = getScheduleForCell(day, period.number);
                    return (
                      <td
                        key={`${day}-${period.number}`}
                        className={`${styles.scheduleCell} ${isToday(day) ? styles.todayCell : ''}`}
                      >
                        {schedule ? (
                          <div className={styles.classCard}>
                            <span className={styles.classSubject}>{schedule.subject}</span>
                            <span className={styles.className}>{schedule.class}</span>
                            <span className={styles.classRoom}>
                              <MapPinIcon /> {schedule.room}
                            </span>
                          </div>
                        ) : (
                          <span className={styles.emptyCell}>-</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </TeacherLayout>
  );
};

export default Schedule;
