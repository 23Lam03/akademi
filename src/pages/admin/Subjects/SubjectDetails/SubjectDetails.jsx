import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../..//components/ui';
import Modal from '../../../..//components/common/Modal/Modal';
import { useToast } from '../../../..//components/common/Toast/ToastContext';
import { mockSubjects } from '../../../..//data/mock/mockSubjects';
import { mockTeachers } from '../../../..//data/mock/mockTeachers';
import { mockClasses } from '../../../..//data/mock/mockClasses';
import { mockScores } from '../../../..//data/mock/mockScores';
import { mockStudents } from '../../../..//data/mock/mockStudents';
import SubjectInfo from './SubjectInfo';
import SubjectTeachersTab from './SubjectTeachersTab';
import SubjectClassesTab from './SubjectClassesTab';
import SubjectStatsTab from './SubjectStatsTab';
import styles from './SubjectDetails.module.css';

// Icons
const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const InfoIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ClassIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const tabs = [
  { id: 'info', label: 'Thông tin', icon: InfoIcon },
  { id: 'teachers', label: 'Giáo viên', icon: UsersIcon },
  { id: 'classes', label: 'Lớp học', icon: ClassIcon },
  { id: 'stats', label: 'Thống kê', icon: ChartIcon },
];

const SubjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [subject, setSubject] = useState(null);
  const [activeTab, setActiveTab] = useState('info');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundSubject = mockSubjects.find(s => s.id === id);
    setSubject(foundSubject || null);
    setLoading(false);
  }, [id]);

  const subjectTeachers = useMemo(() => {
    if (!subject) return [];
    return mockTeachers.filter(t => t.subjectId === subject.id);
  }, [subject]);

  const subjectClasses = useMemo(() => {
    if (!subject) return [];
    return mockClasses.filter(c => c.status === 'active');
  }, [subject]);

  const subjectScores = useMemo(() => {
    if (!subject) return [];
    return mockScores.filter(s => s.subjectId === subject.id);
  }, [subject]);

  const subjectStudents = useMemo(() => {
    if (!subject) return [];
    const studentIds = [...new Set(subjectScores.map(s => s.studentId))];
    return mockStudents.filter(st => studentIds.includes(st.id));
  }, [subject, subjectScores]);

  const handleDelete = () => {
    toast(`Đã xóa môn học ${subject?.subjectName}`, { variant: 'success' });
    navigate('/admin/subjects');
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  if (!subject) {
    return (
      <div className={styles.notFound}>
        <h2>Không tìm thấy môn học</h2>
        <p>Môn học bạn đang tìm kiếm không tồn tại.</p>
        <Button onClick={() => navigate('/admin/subjects')}>
          Quay lại danh sách
        </Button>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const variants = {
      active: 'success',
      inactive: 'warning',
      archived: 'secondary'
    };
    const labels = {
      active: 'Hoạt động',
      inactive: 'Không hoạt động',
      archived: 'Lưu trữ'
    };
    return <Badge variant={variants[status] || 'secondary'}>{labels[status] || status}</Badge>;
  };

  const getTypeBadge = (type) => {
    const variants = {
      required: 'primary',
      optional: 'info'
    };
    const labels = {
      required: 'Bắt buộc',
      optional: 'Tự chọn'
    };
    return <Badge variant={variants[type] || 'secondary'}>{labels[type] || type}</Badge>;
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <Button
            variant="ghost"
            icon={ArrowLeftIcon}
            onClick={() => navigate('/admin/subjects')}
          >
            Quay lại
          </Button>
          <div className={styles.headerActions}>
            <Button
              variant="secondary"
              icon={EditIcon}
              onClick={() => navigate(`/admin/subjects/${id}/edit`)}
            >
              Sửa
            </Button>
            <Button
              variant="danger"
              icon={TrashIcon}
              onClick={() => setDeleteModalOpen(true)}
            >
              Xóa
            </Button>
          </div>
        </div>

        <div className={styles.headerContent}>
          <div className={styles.headerInfo}>
            <div className={styles.subjectCode}>{subject.subjectCode}</div>
            <h1 className={styles.subjectName}>{subject.subjectName}</h1>
            <div className={styles.badges}>
              {getTypeBadge(subject.type || 'required')}
              {getStatusBadge(subject.status)}
            </div>
          </div>
          <div className={styles.headerMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Số tín chỉ</span>
              <span className={styles.metaValue}>{subject.credits}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Giáo viên</span>
              <span className={styles.metaValue}>{subjectTeachers.length}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Lớp học</span>
              <span className={styles.metaValue}>{subjectClasses.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.tabs}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className={styles.content}>
        {activeTab === 'info' && (
          <SubjectInfo
            subject={subject}
            onEdit={() => navigate(`/admin/subjects/${id}/edit`)}
          />
        )}
        {activeTab === 'teachers' && (
          <SubjectTeachersTab teachers={subjectTeachers} />
        )}
        {activeTab === 'classes' && (
          <SubjectClassesTab classes={subjectClasses} />
        )}
        {activeTab === 'stats' && (
          <SubjectStatsTab
            subjectId={id}
            subject={subject}
            scores={subjectScores}
            students={subjectStudents}
            teachers={subjectTeachers}
          />
        )}
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Xác nhận xóa"
        size="sm"
      >
        <div className={styles.deleteModal}>
          <p>
            Bạn có chắc chắn muốn xóa môn học <strong>{subject.subjectName}</strong>?
          </p>
          <p className={styles.warning}>Hành động này không thể hoàn tác.</p>
          <div className={styles.deleteActions}>
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
              Hủy
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Xóa
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SubjectDetails;
