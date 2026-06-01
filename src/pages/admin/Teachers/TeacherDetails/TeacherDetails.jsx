import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ConfirmDialog from '../../../../components/common/ConfirmDialog/ConfirmDialog';
import { Button, Badge } from '../../../../components/ui';
import TeacherProfile from './TeacherProfile';
import TeacherSalary from './TeacherSalary';
import TeacherAssignments from './TeacherAssignments';
import TeacherPerformance from './TeacherPerformance';
import TeacherContracts from './TeacherContracts';
import styles from './TeacherDetails.module.css';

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
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MoneyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ChartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const FileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const TABS = [
  { id: 'profile', label: 'Thông tin', icon: UserIcon },
  { id: 'salary', label: 'Lương', icon: MoneyIcon },
  { id: 'assignments', label: 'Phân công', icon: BookIcon },
  { id: 'performance', label: 'Hiệu suất', icon: ChartIcon },
  { id: 'contracts', label: 'Hợp đồng', icon: FileIcon },
];

const TeacherDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const teacher = mockTeachers.find(t => t.id === id);

  const getInitials = (name) => {
    if (!name) return 'GV';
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
    navigate(`/admin/teachers/${id}/edit`);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setShowDeleteDialog(false);
      navigate('/admin/teachers');
    }, 1000);
  };

  const renderTabContent = () => {
    if (!teacher) return null;

    switch (activeTab) {
      case 'profile':
        return <TeacherProfile teacherId={id} teacher={teacher} />;
      case 'salary':
        return <TeacherSalary teacherId={id} teacherName={teacher.fullName} />;
      case 'assignments':
        return <TeacherAssignments teacherId={id} teacherName={teacher.fullName} />;
      case 'performance':
        return <TeacherPerformance teacherId={id} teacherName={teacher.fullName} />;
      case 'contracts':
        return <TeacherContracts teacherId={id} teacherName={teacher.fullName} />;
      default:
        return null;
    }
  };

  if (!teacher) {
    return (
      <AdminLayout>
        <div className={styles.teacherDetails}>
          <Breadcrumb
            items={[
              { label: 'Trang chủ', path: '/' },
              { label: 'Quản trị', path: '/admin' },
              { label: 'Giáo viên', path: '/admin/teachers' },
              { label: 'Không tìm thấy' }
            ]}
          />
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
            </div>
            <h2>Không tìm thấy giáo viên</h2>
            <p>Giáo viên với mã "{id}" không tồn tại trong hệ thống.</p>
            <Button variant="primary" onClick={() => navigate('/admin/teachers')}>
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.teacherDetails}>
        <Breadcrumb
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Giáo viên', path: '/admin/teachers' },
            { label: teacher.fullName }
          ]}
        />

        <div className={styles.header}>
          <div className={styles.headerCard}>
            <div className={styles.avatarSection}>
              <div
                className={styles.avatarPlaceholder}
                style={{ backgroundColor: getAvatarColor(teacher.fullName) }}
              >
                <span className={styles.avatarInitials}>{getInitials(teacher.fullName)}</span>
              </div>
            </div>
            <div className={styles.headerInfo}>
              <div className={styles.headerTop}>
                <h1 className={styles.teacherName}>{teacher.fullName}</h1>
                <Badge variant={teacher.status === 'active' ? 'success' : 'secondary'}>
                  {teacher.status === 'active' ? 'Đang công tác' : 'Đã nghỉ'}
                </Badge>
              </div>
              <div className={styles.headerMeta}>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Mã GV:</span>
                  <span className={styles.metaValue}>{teacher.teacherCode}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Bộ môn:</span>
                  <span className={styles.metaValue}>{teacher.subjectName}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Giới tính:</span>
                  <span className={styles.metaValue}>{teacher.gender}</span>
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaLabel}>Học vấn:</span>
                  <span className={styles.metaValue}>{teacher.qualification}</span>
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
          title="Xóa giáo viên"
          message={`Bạn có chắc chắn muốn xóa giáo viên "${teacher.fullName}"? Hành động này không thể hoàn tác.`}
          confirmText="Xóa"
          cancelText="Hủy"
          variant="danger"
          loading={isDeleting}
        />
      </div>
    </AdminLayout>
  );
};

export default TeacherDetails;
