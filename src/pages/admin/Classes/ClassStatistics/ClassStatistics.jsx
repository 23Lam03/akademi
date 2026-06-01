import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ClassStatistics from '../../../../components/class/ClassStatistics/ClassStatistics';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockClassStatistics } from '../../../../data/mock/mockClassStatistics';
import styles from './ClassStatistics.module.css';

const ClassStatisticsPage = () => {
  const { id } = useParams();

  const classData = useMemo(() => {
    return mockClasses.find(c => c.id === id);
  }, [id]);

  const classStatistics = useMemo(() => {
    return mockClassStatistics.find(s => s.classId === id);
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
            { label: 'Thống kê' }
          ]}
        />

        <div className={styles.pageHeader}>
          <div className={styles.headerInfo}>
            <h1 className={styles.title}>Thống kê lớp học</h1>
            <p className={styles.subtitle}>
              Lớp {classData.className} - Khối {classData.grade}
            </p>
          </div>
        </div>

        <div className={styles.content}>
          <ClassStatistics statistics={classStatistics} classId={id} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default ClassStatisticsPage;
