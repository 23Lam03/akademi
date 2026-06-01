import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStudents } from '../../../../data/mock/mockStudents';
import SeatingPlan from '../../../../components/class/SeatingPlan/SeatingPlan';
import ClassTimeline from '../../../../components/class/ClassTimeline/ClassTimeline';
import { Button } from '../../../../components/ui';
import styles from './ClassInfo.module.css';

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const ClassInfo = ({ classId, classData }) => {
  const navigate = useNavigate();

  const classStudents = useMemo(() => {
    return mockStudents.filter(s => s.classId === classId);
  }, [classId]);

  if (!classData) {
    return (
      <div className={styles.container}>
        <p className={styles.error}>Không tìm thấy thông tin lớp học</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Thông tin lớp học</h3>
          <Button
            variant="outline"
            size="small"
            onClick={() => navigate(`/admin/classes/${classId}/edit`)}
          >
            <EditIcon />
            <span>Chỉnh sửa</span>
          </Button>
        </div>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Mã lớp</span>
            <span className={styles.infoValue}>{classData.classCode}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Tên lớp</span>
            <span className={styles.infoValue}>{classData.className}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Khối</span>
            <span className={styles.infoValue}>Khối {classData.grade}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Phòng học</span>
            <span className={styles.infoValue}>{classData.room}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Năm học</span>
            <span className={styles.infoValue}>{classData.academicYear}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Giáo viên chủ nhiệm</span>
            <span className={styles.infoValue}>{classData.homeroomTeacherName}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Sĩ số</span>
            <span className={styles.infoValue}>{classStudents.length} học sinh</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Trạng thái</span>
            <span className={styles.infoValue}>
              {classData.status === 'active' ? 'Đang hoạt động' : 'Không hoạt động'}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Sơ đồ chỗ ngồi</h3>
        </div>
        <SeatingPlan students={classStudents} />
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Lịch sử lớp học</h3>
        </div>
        <ClassTimeline />
      </div>
    </div>
  );
};

export default ClassInfo;
