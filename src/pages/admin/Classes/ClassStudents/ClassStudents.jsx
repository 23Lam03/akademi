import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ClassStudents from '../../../../components/class/ClassStudents/ClassStudents';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockStudents } from '../../../../data/mock/mockStudents';
import styles from './ClassStudents.module.css';

const ClassStudentsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const classData = useMemo(() => {
    return mockClasses.find(c => c.id === id);
  }, [id]);

  const classStudents = useMemo(() => {
    return mockStudents.filter(s => s.classId === id);
  }, [id]);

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
            <h2>Không tìm thấy lớp học</h2>
            <p>Lớp học với mã "{id}" không tồn tại trong hệ thống.</p>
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
            { label: 'Danh sách học sinh' }
          ]}
        />

        <div className={styles.pageHeader}>
          <div className={styles.headerInfo}>
            <h1 className={styles.title}>Danh sách học sinh</h1>
            <p className={styles.subtitle}>
              Lớp {classData.className} - {classStudents.length} học sinh
            </p>
          </div>
        </div>

        <div className={styles.content}>
          <ClassStudents students={classStudents} classId={id} className={classData.className} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default ClassStudentsPage;
