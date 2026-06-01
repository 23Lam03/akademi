import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../..//components/ui';
import SubjectForm from '../../../..//components/subject/SubjectForm';
import { useToast } from '../../../..//components/common/Toast/ToastContext';
import { mockSubjects } from '../../../..//data/mock/mockSubjects';
import styles from './SubjectEdit.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const SubjectEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [subject, setSubject] = useState(null);

  useEffect(() => {
    const foundSubject = mockSubjects.find(s => s.id === id);
    setSubject(foundSubject || null);
    setIsLoading(false);
  }, [id]);

  const handleSubmit = async (data) => {
    setSubmitLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    toast(`Đã cập nhật môn học "${data.subjectName}"`, { variant: 'success' });
    setSubmitLoading(false);
    
    navigate('/admin/subjects');
  };

  const handleCancel = () => {
    navigate(`/admin/subjects/${id}`);
  };

  if (isLoading) {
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
          <h1 className={styles.title}>Chỉnh sửa môn học</h1>
          <p className={styles.subtitle}>
            Cập nhật thông tin môn học: <strong>{subject.subjectName}</strong>
          </p>
        </div>

        <div className={styles.formCard}>
          <SubjectForm
            mode="edit"
            initialData={subject}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={submitLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default SubjectEdit;
