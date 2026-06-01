import { useParams, useNavigate } from 'react-router-dom';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import TeacherPerformance from '../TeacherDetails/TeacherPerformance';
import styles from './TeacherPerformance.module.css';

const TeacherPerformancePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const teacher = mockTeachers.find(t => t.id === id);

  if (!teacher) {
    return (
      <AdminLayout>
        <div className={styles.performancePage}>
          <Breadcrumb
            items={[
              { label: 'Trang chủ', path: '/' },
              { label: 'Quản trị', path: '/admin' },
              { label: 'Giáo viên', path: '/admin/teachers' },
              { label: 'Không tìm thấy' }
            ]}
          />
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
            </div>
            <h2>Không tìm thấy giáo viên</h2>
            <p>Giáo viên với mã "{id}" không tồn tại trong hệ thống.</p>
            <button
              className={styles.backButton}
              onClick={() => navigate('/admin/teachers')}
            >
              Quay lại danh sách
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.performancePage}>
        <Breadcrumb
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Giáo viên', path: '/admin/teachers' },
            { label: teacher.fullName, path: `/admin/teachers/${id}` },
            { label: 'Hiệu suất' }
          ]}
        />
        <TeacherPerformance teacherId={id} teacherName={teacher.fullName} />
      </div>
    </AdminLayout>
  );
};

export default TeacherPerformancePage;
