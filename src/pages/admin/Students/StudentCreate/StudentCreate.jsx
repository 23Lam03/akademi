import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import StudentForm from '../../../../components/student/StudentForm';
import { mockStudents } from '../../../../data/mock/mockStudents';
import styles from './StudentCreate.module.css';

const generateStudentId = () => {
  const maxId = mockStudents.reduce((max, student) => {
    const num = parseInt(student.id.replace('hs', ''), 10);
    return num > max ? num : max;
  }, 0);
  return `hs${String(maxId + 1).padStart(3, '0')}`;
};

const generateStudentCode = () => {
  const timestamp = Date.now().toString();
  const suffix = timestamp.slice(-6);
  return `HS${suffix}`;
};

const StudentCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newStudent = {
        id: generateStudentId(),
        studentCode: formData.studentCode || generateStudentCode(),
        fullName: formData.fullName,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        classId: formData.classId,
        className: formData.className,
        parentName: formData.parentName,
        parentPhone: formData.parentPhone,
        enrollmentDate: formData.enrollmentDate,
        status: formData.status,
        avatar: formData.avatar,
        averageScore: null,
        conduct: null,
        tuitionStatus: 'unpaid',
      };
      
      mockStudents.push(newStudent);
      
      toast('Thêm học sinh thành công!', { variant: 'success' });
      navigate('/admin/students');
    } catch (error) {
      toast('Có lỗi xảy ra khi thêm học sinh', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/admin/students');
  };

  const breadcrumbItems = [
    { label: 'Trang chủ', path: '/' },
    { label: 'Quản trị', path: '/admin' },
    { label: 'Học sinh', path: '/admin/students' },
    { label: 'Thêm mới' },
  ];

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <Breadcrumb items={breadcrumbItems} separator="chevron" />
          <h1 className={styles.title}>Thêm học sinh mới</h1>
          <p className={styles.subtitle}>
            Điền thông tin bên dưới để thêm học sinh mới vào hệ thống
          </p>
        </div>

        <StudentForm
          mode="create"
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
        />
      </div>
    </AdminLayout>
  );
};

export default StudentCreate;
