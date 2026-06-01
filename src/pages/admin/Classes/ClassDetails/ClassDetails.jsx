import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNavigate as useNav } from 'react-router-dom';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockSchedules } from '../../../../data/mock/mockSchedules';
import { mockClassStatistics } from '../../../../data/mock/mockClassStatistics';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ConfirmDialog from '../../../../components/common/ConfirmDialog/ConfirmDialog';
import { Button, Badge } from '../../../../components/ui';
import ClassInfo from './ClassInfo';
import ClassStudentsTab from './ClassStudentsTab';
import ClassTeachersTab from './ClassTeachersTab';
import ClassScheduleTab from './ClassScheduleTab';
import ClassStatisticsTab from './ClassStatisticsTab';
import styles from './ClassDetails.module.css';

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const MaleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="10" cy="14" r="5"/>
    <path d="M19 5l-5.4 5.4"/>
    <path d="M15 5h4v4"/>
  </svg>
);

const FemaleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="5"/>
    <path d="M12 13v8"/>
    <path d="M9 18h6"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const InfoIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

const TABS = [
  { id: 'info', label: 'Thông tin', icon: InfoIcon },
  { id: 'students', label: 'Học sinh', icon: UsersIcon },
  { id: 'teachers', label: 'Giáo viên', icon: BookIcon },
  { id: 'schedule', label: 'Lịch học', icon: CalendarIcon },
  { id: 'statistics', label: 'Thống kê', icon: ChartIcon },
];

const ClassDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('info');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const classData = useMemo(() => {
    return mockClasses.find(c => c.id === id);
  }, [id]);

  const classStudents = useMemo(() => {
    return mockStudents.filter(s => s.classId === id);
  }, [id]);

  const classSchedules = useMemo(() => {
    return mockSchedules.filter(s => s.classId === id);
  }, [id]);

  const classStatistics = useMemo(() => {
    return mockClassStatistics.find(s => s.classId === id);
  }, [id]);

  const classTeachers = useMemo(() => {
    const teacherIds = [...new Set(classSchedules.map(s => s.teacherId))];
    return teacherIds.map(tid => {
      const teacher = mockTeachers.find(t => t.id === tid);
      const schedule = classSchedules.find(s => s.teacherId === tid);
      return {
        teacherId: tid,
        teacherName: teacher?.fullName || schedule?.teacherName || '',
        teacherCode: teacher?.teacherCode || '',
        subjectName: schedule?.subjectName || teacher?.subjectName || '',
        status: teacher?.status || 'active',
      };
    });
  }, [classSchedules]);

  const getInitials = (name) => {
    if (!name) return 'LHP';
    const parts = name.split(' ');
    return parts.length > 1
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };

  const getAvatarColor = (name) => {
    if (!name) return '#6366f1';
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const handleEdit = () => {
    navigate(`/admin/classes/${id}/edit`);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setShowDeleteDialog(false);
      navigate('/admin/classes');
    }, 1000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'info':
        return <ClassInfo classId={id} classData={classData} />;
      case 'students':
        return <ClassStudentsTab classId={id} students={classStudents} className={classData?.className} />;
      case 'teachers':
        return <ClassTeachersTab classId={id} teachers={classTeachers} />;
      case 'schedule':
        return <ClassScheduleTab classId={id} schedules={classSchedules} />;
      case 'statistics':
        return <ClassStatisticsTab classId={id} statistics={classStatistics} />;
      default:
        return null;
    }
  };

  if (!classData) {
    return (
      <AdminLayout>
        <div className={styles.container}>
          <Breadcrumb
            items={[
              { label: 'Trang chủ', path: '/' },
              { label: 'Quản trị', path: '/admin' },
              { label: 'Lớp học', path: '/admin/classes' },
              { label: 'Không tìm thấy' }
            ]}
          />
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <path d="M16 16s-1.5-2-4-2-4 2-4 2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>
            <h2>Không tìm thấy lớp học</h2>
            <p>Lớp học với mã "{id}" không tồn tại trong hệ thống.</p>
            <Button variant="primary" onClick={() => navigate('/admin/classes')}>
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const maleCount = classStudents.filter(s => s.gender === 'Nam').length;
  const femaleCount = classStudents.filter(s => s.gender === 'Nữ').length;
  const avgScore = classStudents.length > 0
    ? (classStudents.reduce((sum, s) => sum + (s.averageScore || 0), 0) / classStudents.length).toFixed(1)
    : '0.0';

  return (
    <AdminLayout>
      <div className={styles.container}>
        <Breadcrumb
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Lớp học', path: '/admin/classes' },
            { label: classData.className }
          ]}
        />

        <div className={styles.header}>
          <div className={styles.headerCard}>
            <div className={styles.avatarSection}>
              <div
                className={styles.avatarPlaceholder}
                style={{ backgroundColor: getAvatarColor(classData.className) }}
              >
                <span className={styles.avatarInitials}>{getInitials(classData.className)}</span>
              </div>
            </div>
            <div className={styles.headerInfo}>
              <div className={styles.headerTop}>
                <h1 className={styles.className}>{classData.className}</h1>
                <Badge variant={classData.status === 'active' ? 'success' : 'secondary'}>
                  {classData.status === 'active' ? 'Đang hoạt động' : 'Không hoạt động'}
                </Badge>
              </div>
              <div className={styles.headerMeta}>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Mã lớp:</span>
                  <span className={styles.metaValue}>{classData.classCode}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Khối:</span>
                  <span className={styles.metaValue}>{classData.grade}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Phòng:</span>
                  <span className={styles.metaValue}>{classData.room}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>GVCN:</span>
                  <span className={styles.metaValue}>{classData.homeroomTeacherName}</span>
                </span>
              </div>
            </div>
            <div className={styles.headerActions}>
              <Button variant="outline" onClick={handleEdit}>
                <EditIcon />
                <span>Chỉnh sửa</span>
              </Button>
              <Button variant="danger" onClick={() => setShowDeleteDialog(true)}>
                <TrashIcon />
                <span>Xóa</span>
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.kpiRow}>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
              <UsersIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiValue}>{classStudents.length}</span>
              <span className={styles.kpiLabel}>Tổng HS</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
              <MaleIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiValue}>{maleCount}</span>
              <span className={styles.kpiLabel}>Nam</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#FDF2F8', color: '#DB2777' }}>
              <FemaleIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiValue}>{femaleCount}</span>
              <span className={styles.kpiLabel}>Nữ</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
              <ChartIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiValue}>{avgScore}</span>
              <span className={styles.kpiLabel}>Điểm TB</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiIcon} style={{ backgroundColor: '#F0FDF4', color: '#16A34A' }}>
              <CheckIcon />
            </div>
            <div className={styles.kpiInfo}>
              <span className={styles.kpiValue}>{classStatistics?.statistics?.attendanceRate || 0}%</span>
              <span className={styles.kpiLabel}>Chuyên cần</span>
            </div>
          </div>
        </div>

        <div className={styles.tabNavigation}>
          <div className={styles.tabList} role="tablist">
            {TABS.map(tab => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`${styles.tabButton} ${activeTab === tab.id ? styles.active : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <IconComponent />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.tabContent}>
          {renderTabContent()}
        </div>

        <ConfirmDialog
          isOpen={showDeleteDialog}
          onClose={() => setShowDeleteDialog(false)}
          onConfirm={handleDelete}
          title="Xóa lớp học"
          message={`Bạn có chắc chắn muốn xóa lớp học "${classData.className}"? Hành động này không thể hoàn tác.`}
          confirmText="Xóa"
          cancelText="Hủy"
          variant="danger"
          loading={isDeleting}
        />
      </div>
    </AdminLayout>
  );
};

export default ClassDetails;
