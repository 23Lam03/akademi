import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ClassForm from '../../../../components/class/ClassForm/ClassForm';
import { Button } from '../../../../components/ui';
import { mockClasses } from '../../../../data/mock/mockClasses';
import styles from './ClassEdit.module.css';

const ClassEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [classData, setClassData] = useState(() => {
    return mockClasses.find(c => c.id === id);
  });

  const handleSubmit = (formData) => {
    setClassData(prev => ({
      ...prev,
      ...formData,
    }));
    navigate('/admin/classes');
  };

  if (!classData) {
    return (
      <AdminLayout>
        <div className={styles.container}>
          <Breadcrumb
            items={[
              { label: 'Trang chủ', path: '/' },
              { label: 'Quản trị', path: '/admin' },
              { label: 'Lớp học', path: '/admin/classes' },
              { label: 'Không tìm thấy' }
            ]}
          />
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <path d="M16 16s-1.5-2-4-2-4 2-4 2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>
            <h2>Không tìm thấy lớp học</h2>
            <p>Lớp học với mã "{id}" không tồn tại trong hệ thống.</p>
            <Button variant="primary" onClick={() => navigate('/admin/classes')}>
              Quay lại danh sách
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.container}>
        <Breadcrumb
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Lớp học', path: '/admin/classes' },
            { label: classData.className, path: `/admin/classes/${id}` },
            { label: 'Chỉnh sửa' }
          ]}
        />

        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Chỉnh sửa lớp học</h1>
          <p className={styles.subtitle}>Cập nhật thông tin lớp học {classData.className}</p>
        </div>

        <div className={styles.formCard}>
          <ClassForm classData={classData} onSubmit={handleSubmit} isEdit={true} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default ClassEdit;
