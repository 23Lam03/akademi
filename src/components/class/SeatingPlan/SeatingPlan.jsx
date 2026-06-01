import { useMemo, useState } from 'react';
import EmptyState from '../../common/EmptyState/EmptyState';
import styles from './SeatingPlan.module.css';

const SeatingPlan = ({ classId, seatingPlan = {}, students = [] }) => {
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const rows = 8;
  const cols = 10;

  const seatMap = useMemo(() => {
    const map = {};
    students.forEach((student, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;
      if (row < rows) {
        const seatId = `${row}-${col}`;
        map[seatId] = student;
      }
    });
    return map;
  }, [students]);

  const getInitialsColor = (name) => {
    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const getSeatType = (row, col) => {
    const isWindow = col === 0 || col === cols - 1;
    const isAisle = col === 4 || col === 5;
    if (isWindow) return 'window';
    if (isAisle) return 'aisle';
    return 'middle';
  };

  const getInitials = (name) => {
    if (!name) return '';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  const filledSeats = Object.keys(seatMap).length;
  const totalSeats = rows * cols;
  const occupancyRate = totalSeats > 0 ? ((filledSeats / totalSeats) * 100).toFixed(0) : 0;

  if (students.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <EmptyState
          variant="search"
          title="Chua co ho so ghe"
          description="Lop nay chua co hoc sinh nao de sap xep cho ngoi."
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.info}>
          <span className={styles.label}>Lop hoc:</span>
          <span className={styles.value}>{classId}</span>
          <span className={styles.divider}>|</span>
          <span className={styles.label}>So cho:</span>
          <span className={styles.value}>{filledSeats}/{totalSeats}</span>
          <span className={styles.divider}>|</span>
          <span className={styles.label}>Ty le:</span>
          <span className={styles.value}>{occupancyRate}%</span>
        </div>
      </div>

      <div className={styles.classroomWrapper}>
        <div className={styles.teacherDesk}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
          </svg>
          <span>Giao vien</span>
        </div>

        <div className={styles.grid}>
          {Array.from({ length: rows }, (_, rowIndex) => (
            <div key={rowIndex} className={styles.row}>
              <span className={styles.rowLabel}>{String.fromCharCode(65 + rowIndex)}</span>
              {Array.from({ length: cols }, (_, colIndex) => {
                const seatId = `${rowIndex}-${colIndex}`;
                const student = seatMap[seatId];
                const seatType = getSeatType(rowIndex, colIndex);
                const isHovered = hoveredSeat === seatId;

                return (
                  <div
                    key={colIndex}
                    className={`${styles.seat} ${styles[seatType]} ${student ? styles.filled : styles.empty}`}
                    onMouseEnter={() => setHoveredSeat(seatId)}
                    onMouseLeave={() => setHoveredSeat(null)}
                  >
                    {student ? (
                      <>
                        <div
                          className={styles.seatContent}
                          style={{ backgroundColor: getInitialsColor(student.fullName) }}
                        >
                          {getInitials(student.fullName)}
                        </div>
                        {isHovered && (
                          <div className={styles.tooltip}>
                            <span className={styles.tooltipName}>{student.fullName}</span>
                            <span className={styles.tooltipCode}>{student.studentCode}</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className={styles.emptySeat} />
                    )}
                  </div>
                );
              })}
              <span className={styles.rowLabel}>{String.fromCharCode(65 + rowIndex)}</span>
            </div>
          ))}
        </div>

        <div className={styles.aisleLabel}>
          <span>Duong di giua lop</span>
        </div>
      </div>

      <div className={styles.legend}>
        <span className={styles.legendTitle}>Chu thich:</span>
        <div className={styles.legendItems}>
          <div className={styles.legendItem}>
            <span className={`${styles.legendColor} ${styles.window}`} />
            <span className={styles.legendLabel}>Goc cua</span>
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.legendColor} ${styles.aisle}`} />
            <span className={styles.legendLabel}>Gan duong di</span>
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.legendColor} ${styles.middle}`} />
            <span className={styles.legendLabel}>Giua lop</span>
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.legendColor} ${styles.empty}`} />
            <span className={styles.legendLabel}>Trong</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatingPlan;
