import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '../../../../components/ui';
import CurriculumForm from '../../../../components/curriculum/CurriculumForm/CurriculumForm';
import { mockCurriculum } from '../../../../data/mock/mockCurriculum';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import styles from './CurriculumEdit.module.css';

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const FileXIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="9" y1="15" x2="15" y2="9"/>
  </svg>
);

const CurriculumEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [curriculum, setCurriculum] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const found = mockCurriculum.find(c => c.id === id);
    setCurriculum(found || null);
  }, [id]);

  const handleSubmit = (formData) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const index = mockCurriculum.findIndex(c => c.id === id);
      if (index !== -1) {
        const updatedCurriculum = {
          ...mockCurriculum[index],
          ...formData,
          totalSubjects: formData.subjects.length,
          totalCredits: formData.subjects.reduce((sum, s) => {
            const subject = mockSubjects.find(sub => sub.id === s.subjectId);
            return sum + (subject?.credits || 0);
          }, 0),
          updatedAt: new Date().toISOString(),
          activities: [
            ...(mockCurriculum[index].activities || []),
            {
              id: `act${Date.now()}`,
              type: 'updated',
              title: 'Cập nhật chương trình',
              description: 'Cập nhật thông tin chương trình giảng dạy',
              createdAt: new Date().toISOString(),
              user: 'Admin'
            }
          ]
        };
        mockCurriculum[index] = updatedCurriculum;
        
        setIsLoading(false);
        toast(`Đã cập nhật chương trình "${formData.name}"`, { variant: 'success' });
        navigate(`/admin/curriculum/${id}`);
      }
    }, 500);
  };

  const handleCancel = () => {
    navigate(`/admin/curriculum/${id}`);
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
              Chương trình giảng dạy bạn đang chỉnh sửa không tồn tại hoặc đã bị xóa.
            </p>
            <Button onClick={() => navigate('/admin/curriculum')}>
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <nav className={styles.breadcrumb}>
            <Link to="/admin/curriculum" className={styles.breadcrumbLink}>
              Chương trình giảng dạy
            </Link>
            <ChevronRightIcon />
            <Link to={`/admin/curriculum/${id}`} className={styles.breadcrumbLink}>
              {curriculum.code}
            </Link>
            <ChevronRightIcon />
            <span>Chỉnh sửa</span>
          </nav>
          <h1 className={styles.title}>Chỉnh sửa chương trình giảng dạy</h1>
          <p className={styles.subtitle}>
            Cập nhật thông tin chi tiết của chương trình giảng dạy
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <CurriculumForm
          mode="edit"
          initialData={curriculum}
          subjects={mockSubjects}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default CurriculumEdit;
