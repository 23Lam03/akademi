import { useState, useMemo, useCallback } from 'react';
import styles from './DragDropScheduler.module.css';

const PERIODS = [
  { period: 1, startTime: '07:00', endTime: '07:45', label: 'Tiết 1' },
  { period: 2, startTime: '07:50', endTime: '08:35', label: 'Tiết 2' },
  { period: 3, startTime: '08:40', endTime: '09:25', label: 'Tiết 3' },
  { period: 4, startTime: '09:45', endTime: '10:30', label: 'Tiết 4' },
  { period: 5, startTime: '10:35', endTime: '11:20', label: 'Tiết 5' },
  { period: 6, startTime: '11:25', endTime: '12:10', label: 'Tiết 6' },
];

const DAYS = [
  { dayOfWeek: 2, label: 'Thứ 2', short: 'T2' },
  { dayOfWeek: 3, label: 'Thứ 3', short: 'T3' },
  { dayOfWeek: 4, label: 'Thứ 4', short: 'T4' },
  { dayOfWeek: 5, label: 'Thứ 5', short: 'T5' },
  { dayOfWeek: 6, label: 'Thứ 6', short: 'T6' },
  { dayOfWeek: 7, label: 'Thứ 7', short: 'T7' },
];

const SUBJECT_COLORS = {
  toan: '#3b82f6',
  van: '#10b981',
  anh: '#f59e0b',
  ly: '#8b5cf6',
  hoa: '#ef4444',
  sinh: '#06b6d4',
  su: '#f97316',
  dia: '#84cc16',
  gdcd: '#ec4899',
  cn: '#6366f1',
  tin: '#14b8a6',
  td: '#a855f7',
  amnhac: '#f43f5e',
  mythuat: '#d946ef',
  qd: '#0ea5e9',
};

const DragDropScheduler = ({
  schedules = [],
  classes = [],
  subjects = [],
  teachers = [],
  rooms = [],
  onScheduleCreate,
  onScheduleUpdate,
  onScheduleDelete,
}) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverCell, setDragOverCell] = useState(null);
  const [selectedSidebarItem, setSelectedSidebarItem] = useState(null);
  const [conflictWarning, setConflictWarning] = useState(null);
  const [activeTab, setActiveTab] = useState('teachers');

  const currentDate = new Date();
  const weekDates = useMemo(() => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    return DAYS.map((d, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);
      return { ...d, date };
    });
  }, []);

  const getSchedulesForCell = useCallback((dayOfWeek, period) => {
    return schedules.filter(schedule => {
      const schedulePeriod = PERIODS.find(p => 
        p.startTime === schedule.startTime && p.endTime === schedule.endTime
      );
      return schedule.dayOfWeek === dayOfWeek && schedulePeriod?.period === period;
    });
  }, [schedules]);

  const checkConflict = useCallback((dayOfWeek, period, teacherId, room, excludeScheduleId = null) => {
    const periodInfo = PERIODS.find(p => p.period === period);
    if (!periodInfo) return null;

    const conflictingSchedules = schedules.filter(schedule => {
      if (excludeScheduleId && schedule.id === excludeScheduleId) return false;
      if (schedule.dayOfWeek !== dayOfWeek) return false;
      if (schedule.startTime !== periodInfo.startTime) return false;
      
      return schedule.teacherId === teacherId || schedule.room === room;
    });

    if (conflictingSchedules.length > 0) {
      const conflict = conflictingSchedules[0];
      if (conflict.teacherId === teacherId) {
        return { type: 'teacher', schedule: conflict };
      }
      if (conflict.room === room) {
        return { type: 'room', schedule: conflict };
      }
    }
    return null;
  }, [schedules]);

  const getSubjectColor = (subjectId) => {
    return SUBJECT_COLORS[subjectId] || '#6b7280';
  };

  const handleDragStart = (e, item, type) => {
    setDraggedItem({ ...item, type });
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify({ ...item, type }));
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverCell(null);
    setConflictWarning(null);
  };

  const handleDragOver = (e, dayOfWeek, period) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverCell({ dayOfWeek, period });
  };

  const handleDragLeave = () => {
    setDragOverCell(null);
  };

  const handleDrop = (e, dayOfWeek, period) => {
    e.preventDefault();
    
    if (!draggedItem) return;

    const periodInfo = PERIODS.find(p => p.period === period);
    if (!periodInfo) return;

    if (draggedItem.type === 'schedule') {
      const conflict = checkConflict(
        dayOfWeek,
        period,
        draggedItem.teacherId,
        draggedItem.room,
        draggedItem.id
      );

      if (conflict) {
        setConflictWarning({
          type: conflict.type,
          existing: conflict.schedule,
          moved: draggedItem,
          dayOfWeek,
          period,
        });
        return;
      }

      if (onScheduleUpdate) {
        onScheduleUpdate(draggedItem.id, {
          dayOfWeek,
          period,
          startTime: periodInfo.startTime,
          endTime: periodInfo.endTime,
        });
      }
    } else if (draggedItem.type === 'sidebar' && selectedSidebarItem) {
      const conflict = checkConflict(dayOfWeek, period, selectedSidebarItem.teacherId, selectedSidebarItem.room);

      if (conflict) {
        setConflictWarning({
          type: conflict.type,
          existing: conflict.schedule,
          sidebar: selectedSidebarItem,
          dayOfWeek,
          period,
        });
        return;
      }

      if (onScheduleCreate) {
        onScheduleCreate({
          ...selectedSidebarItem,
          dayOfWeek,
          period,
          startTime: periodInfo.startTime,
          endTime: periodInfo.endTime,
        });
      }
    }

    setDraggedItem(null);
    setDragOverCell(null);
  };

  const handleConfirmConflict = () => {
    if (!conflictWarning || !onScheduleUpdate) return;

    const periodInfo = PERIODS.find(p => p.period === conflictWarning.period);

    if (conflictWarning.moved && onScheduleUpdate) {
      onScheduleUpdate(conflictWarning.moved.id, {
        dayOfWeek: conflictWarning.dayOfWeek,
        period: conflictWarning.period,
        startTime: periodInfo.startTime,
        endTime: periodInfo.endTime,
      });
    } else if (conflictWarning.sidebar && onScheduleCreate) {
      onScheduleCreate({
        ...conflictWarning.sidebar,
        dayOfWeek: conflictWarning.dayOfWeek,
        period: conflictWarning.period,
        startTime: periodInfo.startTime,
        endTime: periodInfo.endTime,
      });
    }

    setConflictWarning(null);
    setDraggedItem(null);
    setDragOverCell(null);
  };

  const handleCancelConflict = () => {
    setConflictWarning(null);
  };

  const availableTeachers = useMemo(() => {
    const assignedTeacherIds = new Set(schedules.map(s => s.teacherId));
    return teachers.filter(t => !assignedTeacherIds.has(t.id) && t.status === 'active');
  }, [teachers, schedules]);

  const availableRooms = useMemo(() => {
    const assignedRooms = new Set(schedules.map(s => s.room));
    return rooms.filter(r => !assignedRooms.has(r.roomCode) && r.status === 'active');
  }, [rooms, schedules]);

  const sidebarTabs = [
    { id: 'teachers', label: 'Giáo viên', icon: 'teacher' },
    { id: 'subjects', label: 'Môn học', icon: 'book' },
    { id: 'rooms', label: 'Phòng học', icon: 'room' },
  ];

  const renderSidebarIcon = (icon) => {
    switch (icon) {
      case 'teacher':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'book':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        );
      case 'room':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        );
      default:
        return null;
    }
  };

  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className={styles.schedulerContainer}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h3 className={styles.sidebarTitle}>Thêm lịch</h3>
        </div>

        <div className={styles.sidebarTabs}>
          {sidebarTabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.sidebarTab} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {renderSidebarIcon(tab.icon)}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className={styles.sidebarContent}>
          {activeTab === 'teachers' && (
            <div className={styles.sidebarList}>
              <h4 className={styles.listTitle}>Giáo viên khả dụng</h4>
              {availableTeachers.length > 0 ? (
                availableTeachers.map((teacher) => (
                  <div
                    key={teacher.id}
                    className={`${styles.sidebarItem} ${selectedSidebarItem?.id === teacher.id ? styles.selected : ''}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, teacher, 'sidebar')}
                    onDragEnd={handleDragEnd}
                    onClick={() => setSelectedSidebarItem(teacher)}
                  >
                    <div className={styles.itemAvatar}>
                      {teacher.fullName.charAt(0)}
                    </div>
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>{teacher.fullName}</span>
                      <span className={styles.itemMeta}>{teacher.subjectName}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className={styles.emptyText}>Tất cả giáo viên đã được phân công</p>
              )}
            </div>
          )}

          {activeTab === 'subjects' && (
            <div className={styles.sidebarList}>
              <h4 className={styles.listTitle}>Môn học</h4>
              {subjects.filter(s => s.status === 'active').map((subject) => (
                <div
                  key={subject.id}
                  className={`${styles.sidebarItem} ${selectedSidebarItem?.id === subject.id ? styles.selected : ''}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, subject, 'sidebar')}
                  onDragEnd={handleDragEnd}
                  onClick={() => setSelectedSidebarItem(subject)}
                >
                  <div
                    className={styles.itemColor}
                    style={{ backgroundColor: getSubjectColor(subject.id) }}
                  />
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{subject.subjectName}</span>
                    <span className={styles.itemMeta}>{subject.subjectCode}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'rooms' && (
            <div className={styles.sidebarList}>
              <h4 className={styles.listTitle}>Phòng học khả dụng</h4>
              {availableRooms.length > 0 ? (
                availableRooms.map((room) => (
                  <div
                    key={room.id}
                    className={`${styles.sidebarItem} ${selectedSidebarItem?.id === room.id ? styles.selected : ''}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, room, 'sidebar')}
                    onDragEnd={handleDragEnd}
                    onClick={() => setSelectedSidebarItem(room)}
                  >
                    <div className={styles.itemIcon}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                      </svg>
                    </div>
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>{room.roomCode}</span>
                      <span className={styles.itemMeta}>{room.roomType}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className={styles.emptyText}>Tất cả phòng học đã được sử dụng</p>
              )}
            </div>
          )}
        </div>

        <div className={styles.sidebarHelp}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>Kéo và thả để tạo lịch</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className={styles.mainContent}>
        <div className={styles.gridHeader}>
          <h3 className={styles.gridTitle}>Lịch giảng dạy tuần</h3>
          <div className={styles.weekNav}>
            <button className={styles.navBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <span className={styles.weekLabel}>
              {weekDates[0].toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' })} -{' '}
              {weekDates[5].toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric' })}
            </span>
            <button className={styles.navBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.gridContainer}>
          <div className={styles.grid}>
            {/* Header Row */}
            <div className={styles.gridHeaderRow}>
              <div className={styles.periodCell}></div>
              {weekDates.map(({ dayOfWeek, label, date }) => (
                <div
                  key={dayOfWeek}
                  className={`${styles.dayHeader} ${isToday(date) ? styles.today : ''}`}
                >
                  <span className={styles.dayLabel}>{label}</span>
                  <span className={styles.dayDate}>{date.getDate()}</span>
                </div>
              ))}
            </div>

            {/* Period Rows */}
            {PERIODS.map((period) => (
              <div key={period.period} className={styles.periodRow}>
                <div className={styles.periodCell}>
                  <span className={styles.periodLabel}>{period.label}</span>
                  <span className={styles.periodTime}>{period.startTime}</span>
                </div>
                {weekDates.map(({ dayOfWeek }) => {
                  const cellSchedules = getSchedulesForCell(dayOfWeek, period.period);
                  const isOver = dragOverCell?.dayOfWeek === dayOfWeek && dragOverCell?.period === period.period;

                  return (
                    <div
                      key={`${dayOfWeek}-${period.period}`}
                      className={`${styles.gridCell} ${isOver ? styles.dragOver : ''}`}
                      onDragOver={(e) => handleDragOver(e, dayOfWeek, period.period)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, dayOfWeek, period.period)}
                    >
                      {cellSchedules.map((schedule) => (
                        <div
                          key={schedule.id}
                          className={styles.scheduleBlock}
                          style={{ backgroundColor: getSubjectColor(schedule.subjectId) }}
                          draggable
                          onDragStart={(e) => handleDragStart(e, schedule, 'schedule')}
                          onDragEnd={handleDragEnd}
                        >
                          <span className={styles.blockSubject}>{schedule.subjectName}</span>
                          <span className={styles.blockClass}>{schedule.className}</span>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conflict Warning Modal */}
      {conflictWarning && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalIcon}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h3 className={styles.modalTitle}>Phát hiện xung đột</h3>
            <p className={styles.modalMessage}>
              {conflictWarning.type === 'teacher' 
                ? `Giáo viên ${conflictWarning.existing.teacherName} đã có lịch dạy "${conflictWarning.existing.subjectName}" lớp ${conflictWarning.existing.className} tại ${conflictWarning.existing.room}.`
                : `Phòng ${conflictWarning.existing.room} đã được sử dụng cho lớp ${conflictWarning.existing.className}.`
              }
            </p>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={handleCancelConflict}>
                Hủy bỏ
              </button>
              <button className={styles.confirmBtn} onClick={handleConfirmConflict}>
                Xác nhận ghi đè
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DragDropScheduler;
