import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import StudentForm from '../../../../components/student/StudentForm';
import Skeleton from '../../../../components/common/Skeleton/Skeleton';
import { mockStudents } from '../../../../data/mock/mockStudents';
import styles from './StudentEdit.module.css';

const StudentEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [student, setStudent] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 300));
        const foundStudent = mockStudents.find(s => s.id === id);
        
        if (foundStudent) {
          setStudent(foundStudent);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        toast('Có lỗi xảy ra khi tải dữ liệu', { variant: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id, toast]);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const studentIndex = mockStudents.findIndex(s => s.id === id);
      
      if (studentIndex !== -1) {
        const updatedStudent = {
          ...mockStudents[studentIndex],
          ...formData,
        };
        
        mockStudents[studentIndex] = updatedStudent;
        
        toast('Cập nhật hồ sơ học sinh thành công!', { variant: 'success' });
        navigate(`/admin/students/${id}`);
      }
    } catch (error) {
      toast('Có lỗi xảy ra khi cập nhật hồ sơ', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(`/admin/students/${id}`);
  };

  const breadcrumbItems = [
    { label: 'Trang chủ', path: '/' },
    { label: 'Quản trị', path: '/admin' },
    { label: 'Học sinh', path: '/admin/students' },
    { label: 'Chỉnh sửa' },
  ];

  if (loading) {
    return (
      <AdminLayout>
        <div className={styles.page}>
          <div className={styles.header}>
            <Breadcrumb items={breadcrumbItems} separator="chevron" />
            <Skeleton height={40} width={300} className={styles.skeletonTitle} />
            <Skeleton height={20} width={400} className={styles.skeletonSubtitle} />
          </div>
          <div className={styles.skeletonForm}>
            <div className={styles.skeletonSection}>
              <Skeleton height={24} width={200} />
              <div className={styles.skeletonGrid}>
                <Skeleton height={60} />
                <Skeleton height={60} />
              </div>
              <div className={styles.skeletonGrid}>
                <Skeleton height={60} />
                <Skeleton height={60} />
              </div>
            </div>
            <div className={styles.skeletonSection}>
              <Skeleton height={24} width={200} />
              <div className={styles.skeletonGrid}>
                <Skeleton height={60} />
                <Skeleton height={60} />
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (notFound) {
    return (
      <AdminLayout>
        <div className={styles.page}>
          <div className={styles.header}>
            <Breadcrumb items={breadcrumbItems} separator="chevron" />
          </div>
          <div className={styles.notFound}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.notFoundIcon}>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <h2 className={styles.notFoundTitle}>Không tìm thấy học sinh</h2>
            <p className={styles.notFoundText}>
              Học sinh với ID "{id}" không tồn tại trong hệ thống.
            </p>
            <button 
              className={styles.backButton}
              onClick={() => navigate('/admin/students')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Quay lại danh sách học sinh
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <Breadcrumb items={breadcrumbItems} separator="chevron" />
          <h1 className={styles.title}>Chỉnh sửa hồ sơ học sinh</h1>
          <p className={styles.subtitle}>
            Cập nhật thông tin hồ sơ học sinh "{student?.fullName}"
          </p>
        </div>

        <StudentForm
          mode="edit"
          initialData={student}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={submitting}
        />
      </div>
    </AdminLayout>
  );
};

export default StudentEdit;
