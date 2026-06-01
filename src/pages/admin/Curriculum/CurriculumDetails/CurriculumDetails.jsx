import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '../../../../components/ui';
import DeleteConfirmationModal from '../DeleteConfirmationModal';
import CurriculumInfo from './CurriculumInfo';
import CurriculumStructure from './CurriculumStructure';
import CurriculumHistory from './CurriculumHistory';
import { mockCurriculum } from '../../../../data/mock/mockCurriculum';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import styles from './CurriculumDetails.module.css';

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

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

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const HistoryIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const FileXIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="9" y1="15" x2="15" y2="9"/>
  </svg>
);

const CurriculumDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [curriculum, setCurriculum] = useState(null);
  const [activeTab, setActiveTab] = useState('info');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false });

  useEffect(() => {
    const found = mockCurriculum.find(c => c.id === id);
    setCurriculum(found || null);
  }, [id]);

  const handleDelete = () => {
    setDeleteModal({ isOpen: true });
  };

  const confirmDelete = () => {
    toast(`Đã xóa chương trình "${curriculum?.name}"`, { variant: 'success' });
    setDeleteModal({ isOpen: false });
    navigate('/admin/curriculum');
  };

  if (!curriculum) {
    return (
      <div className={styles.page}>
        <div className={styles.content}>
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>
              <FileXIcon />
            </div>
            <h2 className={styles.notFoundTitle}>Không tìm thấy chương trình</h2>
            <p className={styles.notFoundDescription}>
              Chương trình giảng dạy bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
            </p>
            <Button onClick={() => navigate('/admin/curriculum')}>
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'info', label: 'Thông tin', icon: InfoIcon },
    { id: 'structure', label: 'Cấu trúc môn học', icon: BookIcon },
    { id: 'history', label: 'Lịch sử', icon: HistoryIcon },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <nav className={styles.breadcrumb}>
            <Link to="/admin/curriculum" className={styles.breadcrumbLink}>
              Chương trình giảng dạy
            </Link>
            <ChevronRightIcon />
            <span>{curriculum.code}</span>
          </nav>
        </div>
        <div className={styles.headerActions}>
          <Button
            variant="secondary"
            icon={EditIcon}
            onClick={() => navigate(`/admin/curriculum/${id}/edit`)}
          >
            Sửa
          </Button>
          <Button
            variant="danger"
            icon={TrashIcon}
            onClick={handleDelete}
          >
            Xóa
          </Button>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.tabs}>
          {tabs.map(tab => {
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
        <div className={styles.tabContent}>
          {activeTab === 'info' && <CurriculumInfo curriculum={curriculum} />}
          {activeTab === 'structure' && <CurriculumStructure curriculum={curriculum} />}
          {activeTab === 'history' && <CurriculumHistory curriculum={curriculum} />}
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false })}
        onConfirm={confirmDelete}
        curriculumName={curriculum?.name}
      />
    </div>
  );
};

export default CurriculumDetails;
