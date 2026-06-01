import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import ClassSchedule from '../../../../components/class/ClassSchedule/ClassSchedule';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockSchedules } from '../../../../data/mock/mockSchedules';
import styles from './ClassSchedule.module.css';

const ClassSchedulePage = () => {
  const { id } = useParams();

  const classData = useMemo(() => {
    return mockClasses.find(c => c.id === id);
  }, [id]);

  const classSchedules = useMemo(() => {
    return mockSchedules.filter(s => s.classId === id);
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
            { label: 'Lịch học' }
          ]}
        />

        <div className={styles.pageHeader}>
          <div className={styles.headerInfo}>
            <h1 className={styles.title}>Lịch học</h1>
            <p className={styles.subtitle}>
              Lớp {classData.className} - Phòng {classData.room}
            </p>
          </div>
        </div>

        <div className={styles.content}>
          <ClassSchedule schedules={classSchedules} classId={id} className={classData.className} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default ClassSchedulePage;
