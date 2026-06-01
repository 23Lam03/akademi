import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import Breadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import TeacherForm from '../../../../components/teacher/TeacherForm';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import styles from './TeacherCreate.module.css';

const generateTeacherId = () => {
  const maxId = mockTeachers.reduce((max, teacher) => {
    const num = parseInt(teacher.id.replace('gv', ''), 10);
    return num > max ? num : max;
  }, 0);
  return `gv${String(maxId + 1).padStart(3, '0')}`;
};

const generateTeacherCode = () => {
  const timestamp = Date.now().toString();
  const suffix = timestamp.slice(-6);
  return `GV${suffix}`;
};

const TeacherCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData, addAnother = false) => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newTeacher = {
        id: generateTeacherId(),
        teacherCode: formData.teacherCode || generateTeacherCode(),
        fullName: formData.fullName,
        gender: formData.gender,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        subjectId: formData.subjectId,
        subjectName: formData.subjectName,
        qualification: formData.qualification,
        experienceYears: parseInt(formData.experienceYears),
        salary: parseFloat(formData.salary),
        joinDate: formData.joinDate,
        status: formData.status,
        avatar: formData.avatar,
      };
      
      mockTeachers.push(newTeacher);
      
      toast('Thêm giáo viên thành công!', { variant: 'success' });
      
      if (addAnother) {
        toast('Form đã được reset, vui lòng nhập thông tin giáo viên mới', { variant: 'info' });
      } else {
        navigate('/admin/teachers');
      }
    } catch (error) {
      toast('Có lỗi xảy ra khi thêm giáo viên', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/admin/teachers');
  };

  const breadcrumbItems = [
    { label: 'Trang chủ', path: '/' },
    { label: 'Quản trị', path: '/admin' },
    { label: 'Giáo viên', path: '/admin/teachers' },
    { label: 'Thêm mới' },
  ];

  return (
    <AdminLayout>
      <div className={styles.page}>
        <div className={styles.header}>
          <Breadcrumb items={breadcrumbItems} separator="chevron" />
          <h1 className={styles.title}>Thêm giáo viên mới</h1>
          <p className={styles.subtitle}>
            Điền thông tin bên dưới để thêm giáo viên mới vào hệ thống
          </p>
        </div>

        <TeacherForm
          mode="create"
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={loading}
        />
      </div>
    </AdminLayout>
  );
};

export default TeacherCreate;
