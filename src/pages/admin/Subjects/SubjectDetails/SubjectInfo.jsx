import { useNavigate } from 'react-router-dom';
import { Button } from '../../../..//components/ui';
import styles from './SubjectInfo.module.css';

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const SubjectInfo = ({ subject, onEdit }) => {
  if (!subject) return null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Thông tin môn học</h2>
        <Button
          variant="secondary"
          size="sm"
          icon={EditIcon}
          onClick={onEdit}
        >
          Sửa thông tin
        </Button>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <BookIcon />
            <h3>Thông tin cơ bản</h3>
          </div>
          <div className={styles.cardContent}>
            <div className={styles.field}>
              <span className={styles.label}>Mã môn học</span>
              <span className={styles.value}>{subject.subjectCode}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>Tên môn học</span>
              <span className={styles.value}>{subject.subjectName}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>Số tín chỉ</span>
              <span className={styles.value}>{subject.credits}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>Loại môn học</span>
              <span className={styles.value}>
                {subject.type === 'required' ? 'Bắt buộc' : 'Tự chọn'}
              </span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>Trạng thái</span>
              <span className={styles.value}>
                {subject.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <BookIcon />
            <h3>Mô tả</h3>
          </div>
          <div className={styles.cardContent}>
            <p className={styles.description}>
              {subject.description || 'Không có mô tả'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectInfo;
