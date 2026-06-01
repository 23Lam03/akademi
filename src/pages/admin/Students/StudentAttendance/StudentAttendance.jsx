import { useParams } from 'react-router-dom';
import { mockStudents } from '../../../../data/mock/mockStudents';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import StudentAttendance from '../StudentDetails/StudentAttendance';
import styles from './StudentAttendance.module.css';

const StudentAttendancePage = () => {
  const { id } = useParams();
  const student = mockStudents.find(s => s.id === id);

  if (!student) {
    return (
      <AdminLayout>
        <div className={styles.notFound}>
          <h2>Không tìm thấy học sinh</h2>
          <p>Học sinh với mã "{id}" không tồn tại trong hệ thống.</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className={styles.attendancePage}>
        <Breadcrumb 
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Học sinh', path: '/admin/students' },
            { label: student.fullName, path: `/admin/students/${id}` },
            { label: 'Chuyên cần' }
          ]} 
        />
        <StudentAttendance studentId={id} studentName={student.fullName} />
      </div>
    </AdminLayout>
  );
};

export default StudentAttendancePage;
