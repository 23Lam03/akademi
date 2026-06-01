import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import TeacherForm from '../../../../components/teacher/TeacherForm';
import Skeleton from '../../../../components/common/Skeleton/Skeleton';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import styles from './TeacherEdit.module.css';

const TeacherEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [teacher, setTeacher] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchTeacher = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 300));
        const foundTeacher = mockTeachers.find(t => t.id === id);
        
        if (foundTeacher) {
          setTeacher(foundTeacher);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        toast('Có lỗi xảy ra khi tải dữ liệu', { variant: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchTeacher();
  }, [id, toast]);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const teacherIndex = mockTeachers.findIndex(t => t.id === id);
      
      if (teacherIndex !== -1) {
        const updatedTeacher = {
          ...mockTeachers[teacherIndex],
          ...formData,
        };
        
        mockTeachers[teacherIndex] = updatedTeacher;
        
        toast('Cập nhật hồ sơ giáo viên thành công!', { variant: 'success' });
        navigate(`/admin/teachers/${id}`);
      }
    } catch (error) {
      toast('Có lỗi xảy ra khi cập nhật hồ sơ', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(`/admin/teachers/${id}`);
  };

  const breadcrumbItems = [
    { label: 'Trang chủ', path: '/' },
    { label: 'Quản trị', path: '/admin' },
    { label: 'Giáo viên', path: '/admin/teachers' },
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
            <h2 className={styles.notFoundTitle}>Không tìm thấy giáo viên</h2>
            <p className={styles.notFoundText}>
              Giáo viên với ID "{id}" không tồn tại trong hệ thống.
            </p>
            <button 
              className={styles.backButton}
              onClick={() => navigate('/admin/teachers')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Quay lại danh sách giáo viên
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
          <h1 className={styles.title}>Chỉnh sửa hồ sơ giáo viên</h1>
          <p className={styles.subtitle}>
            Cập nhật thông tin hồ sơ giáo viên "{teacher?.fullName}"
          </p>
        </div>

        <TeacherForm
          mode="edit"
          initialData={teacher}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={submitting}
        />
      </div>
    </AdminLayout>
  );
};

export default TeacherEdit;
