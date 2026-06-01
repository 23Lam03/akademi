import { useParams } from 'react-router-dom';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockClasses } from '../../../../data/mock/mockClasses';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import StudentProfile from '../StudentDetails/StudentProfile';
import styles from './StudentProfile.module.css';

const StudentProfilePage = () => {
  const { id } = useParams();
  const student = mockStudents.find(s => s.id === id);
  const classData = student ? mockClasses.find(c => c.id === student.classId) : null;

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
      <div className={styles.profilePage}>
        <Breadcrumb 
          items={[
            { label: 'Trang chủ', path: '/' },
            { label: 'Quản trị', path: '/admin' },
            { label: 'Học sinh', path: '/admin/students' },
            { label: student.fullName, path: `/admin/students/${id}` },
            { label: 'Thông tin cá nhân' }
          ]} 
        />
        <StudentProfile student={student} classData={classData} />
      </div>
    </AdminLayout>
  );
};

export default StudentProfilePage;
