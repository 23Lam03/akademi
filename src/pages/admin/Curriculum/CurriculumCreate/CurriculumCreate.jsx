import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import CurriculumForm from '../../../../components/curriculum/CurriculumForm/CurriculumForm';
import { mockCurriculum } from '../../../../data/mock/mockCurriculum';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import styles from './CurriculumCreate.module.css';

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const CurriculumCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (formData, shouldReset = false) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const newCurriculum = {
        id: `ct${Date.now()}`,
        ...formData,
        totalSubjects: formData.subjects.length,
        totalCredits: formData.subjects.reduce((sum, s) => {
          const subject = mockSubjects.find(sub => sub.id === s.subjectId);
          return sum + (subject?.credits || 0);
        }, 0),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        activities: [
          {
            id: `act${Date.now()}`,
            type: 'created',
            title: 'Tạo chương trình',
            description: 'Tạo mới chương trình giảng dạy',
            createdAt: new Date().toISOString(),
            user: 'Admin'
          }
        ]
      };

      mockCurriculum.push(newCurriculum);
      
      setIsLoading(false);
      toast(`Đã tạo chương trình "${formData.name}"`, { variant: 'success' });
      
      if (shouldReset) {
        // Reset form is handled by parent
      } else {
        navigate('/admin/curriculum');
      }
    }, 500);
  };

  const handleCancel = () => {
    navigate('/admin/curriculum');
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <nav className={styles.breadcrumb}>
            <Link to="/admin/curriculum" className={styles.breadcrumbLink}>
              Chương trình giảng dạy
            </Link>
            <ChevronRightIcon />
            <span>Tạo mới</span>
          </nav>
          <h1 className={styles.title}>Tạo chương trình giảng dạy</h1>
          <p className={styles.subtitle}>
            Điền thông tin chi tiết để tạo mới chương trình giảng dạy
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <CurriculumForm
          mode="create"
          subjects={mockSubjects}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default CurriculumCreate;
