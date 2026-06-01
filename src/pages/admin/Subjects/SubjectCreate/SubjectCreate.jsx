import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../..//components/ui';
import SubjectForm from '../../../..//components/subject/SubjectForm';
import { useToast } from '../../../..//components/common/Toast/ToastContext';
import styles from './SubjectCreate.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const SubjectCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data, shouldReset = false) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    toast(`Đã thêm môn học "${data.subjectName}"`, { variant: 'success' });
    setIsLoading(false);
    
    if (shouldReset) {
      // Reset form by navigating back and forth
      navigate('/admin/subjects');
      setTimeout(() => navigate('/admin/subjects/create'), 100);
    } else {
      navigate('/admin/subjects');
    }
  };

  const handleCancel = () => {
    navigate('/admin/subjects');
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Button
          variant="ghost"
          icon={ArrowLeftIcon}
          onClick={handleCancel}
        >
          Quay lại
        </Button>
      </div>

      <div className={styles.content}>
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Thêm môn học mới</h1>
          <p className={styles.subtitle}>Điền thông tin để thêm môn học mới vào hệ thống</p>
        </div>

        <div className={styles.formCard}>
          <SubjectForm
            mode="create"
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default SubjectCreate;
