import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ClassForm from '../../../../components/class/ClassForm/ClassForm';
import { mockClasses } from '../../../../data/mock/mockClasses';
import styles from './ClassCreate.module.css';

const ClassCreate = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState(mockClasses);

  const handleSubmit = (formData, saveAndAddNew = false) => {
    const maxId = Math.max(
      ...classes.map(c => {
        const num = parseInt(c.id.replace(/\D/g, ''));
        return isNaN(num) ? 0 : num;
      })
    );
    
    const newClass = {
      id: `lop${maxId + 1}`,
      ...formData,
      studentCount: 0,
    };

    setClasses(prev => [...prev, newClass]);
    
    if (saveAndAddNew) {
      alert('Đã thêm lớp học mới!');
    } else {
      navigate('/admin/classes');
    }
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <Breadcrumb
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Lớp học', path: '/admin/classes' },
            { label: 'Thêm lớp học' }
          ]}
        />

        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Thêm lớp học mới</h1>
          <p className={styles.subtitle}>Điền thông tin để tạo lớp học mới</p>
        </div>

        <div className={styles.formCard}>
          <ClassForm onSubmit={handleSubmit} isEdit={false} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default ClassCreate;
