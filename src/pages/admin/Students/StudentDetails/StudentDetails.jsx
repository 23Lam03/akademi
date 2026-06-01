import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockClasses } from '../../../../data/mock/mockClasses';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ConfirmDialog from '../../../../components/common/ConfirmDialog/ConfirmDialog';
import { Card, Button, Badge, Avatar } from '../../../../components/ui';
import StudentProfile from './StudentProfile';
import StudentAcademic from './StudentAcademic';
import StudentAttendance from './StudentAttendance';
import StudentTuition from './StudentTuition';
import styles from './StudentDetails.module.css';

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const MoneyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const TABS = [
  { id: 'profile', label: 'Thông tin cá nhân', icon: UserIcon },
  { id: 'academic', label: 'Kết quả học tập', icon: BookIcon },
  { id: 'attendance', label: 'Chuyên cần', icon: CalendarIcon },
  { id: 'tuition', label: 'Học phí', icon: MoneyIcon },
];

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const student = mockStudents.find(s => s.id === id);
  const classData = student ? mockClasses.find(c => c.id === student.classId) : null;

  const getInitials = (name) => {
    if (!name) return 'HS';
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

  const getTuitionStatusLabel = (status) => {
    switch (status) {
      case 'paid': return 'Đã đóng';
      case 'partial': return 'Còn nợ';
      case 'unpaid': return 'Chưa đóng';
      default: return status;
    }
  };

  const getTuitionStatusVariant = (status) => {
    switch (status) {
      case 'paid': return 'success';
      case 'partial': return 'warning';
      case 'unpaid': return 'danger';
      default: return 'default';
    }
  };

  const handleEdit = () => {
    navigate(`/admin/students/${id}/edit`);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setShowDeleteDialog(false);
      navigate('/admin/students');
    }, 1000);
  };

  const renderTabContent = () => {
    if (!student) return null;

    switch (activeTab) {
      case 'profile':
        return <StudentProfile student={student} classData={classData} />;
      case 'academic':
        return <StudentAcademic studentId={id} studentName={student.fullName} />;
      case 'attendance':
        return <StudentAttendance studentId={id} studentName={student.fullName} />;
      case 'tuition':
        return <StudentTuition studentId={id} studentName={student.fullName} />;
      default:
        return null;
    }
  };

  if (!student) {
    return (
      <AdminLayout>
        <div className={styles.notFound}>
          <div className={styles.notFoundIcon}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
              <line x1="9" y1="9" x2="9.01" y2="9" />
              <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
          </div>
          <h2>Không tìm thấy học sinh</h2>
          <p>Học sinh với mã "{id}" không tồn tại trong hệ thống.</p>
          <Button variant="primary" onClick={() => navigate('/admin/students')}>
            Quay lại danh sách
          </Button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.studentDetails}>
        <Breadcrumb 
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Học sinh', path: '/admin/students' },
            { label: student.fullName }
          ]} 
        />

        <div className={styles.header}>
          <div className={styles.headerCard}>
            <div className={styles.avatarSection}>
              {student.avatar ? (
                <Avatar src={student.avatar} alt={student.fullName} size="xl" />
              ) : (
                <div 
                  className={styles.avatarPlaceholder}
                  style={{ backgroundColor: getAvatarColor(student.fullName) }}
                >
                  <span className={styles.avatarInitials}>{getInitials(student.fullName)}</span>
                </div>
              )}
            </div>
            <div className={styles.headerInfo}>
              <div className={styles.headerTop}>
                <h1 className={styles.studentName}>{student.fullName}</h1>
                <Badge variant={student.status === 'active' ? 'success' : 'secondary'}>
                  {student.status === 'active' ? 'Đang học' : 'Đã nghỉ'}
                </Badge>
              </div>
              <div className={styles.headerMeta}>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Mã HS:</span>
                  <span className={styles.metaValue}>{student.studentCode}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Lớp:</span>
                  <span className={styles.metaValue}>{student.className || classData?.className || 'Chưa phân lớp'}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Giới tính:</span>
                  <span className={styles.metaValue}>{student.gender}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Ngày sinh:</span>
                  <span className={styles.metaValue}>
                    {new Date(student.dateOfBirth).toLocaleDateString('vi-VN')}
                  </span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Học phí:</span>
                  <Badge variant={getTuitionStatusVariant(student.tuitionStatus)}>
                    {getTuitionStatusLabel(student.tuitionStatus)}
                  </Badge>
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
          title="Xóa học sinh"
          message={`Bạn có chắc chắn muốn xóa học sinh "${student.fullName}"? Hành động này không thể hoàn tác.`}
          confirmText="Xóa"
          cancelText="Hủy"
          variant="danger"
          loading={isDeleting}
        />
      </div>
    </AdminLayout>
  );
};

export default StudentDetails;
