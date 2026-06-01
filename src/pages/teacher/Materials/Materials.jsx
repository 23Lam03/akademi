import { useState } from 'react';
import TeacherLayout from '../../../components/layout/TeacherLayout/TeacherLayout';
import { Card, Button, Badge } from '../../../components/ui';
import styles from './Materials.module.css';

const UploadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const FileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    <line x1="10" y1="11" x2="10" y2="17"/>
    <line x1="14" y1="11" x2="14" y2="17"/>
  </svg>
);

const materials = [
  {
    id: 1,
    title: 'Bài giảng Chương Hàm số bậc nhất',
    subject: 'Toán học',
    class: '10A1',
    uploadDate: '28/05/2026',
    fileType: 'pdf',
    size: '2.5 MB',
  },
  {
    id: 2,
    title: 'Đề cương ôn tập giữa kỳ',
    subject: 'Toán học',
    class: '10A2',
    uploadDate: '27/05/2026',
    fileType: 'docx',
    size: '1.2 MB',
  },
  {
    id: 3,
    title: 'Bài tập nâng cao - Phương trình',
    subject: 'Toán học',
    class: '11A1',
    uploadDate: '26/05/2026',
    fileType: 'pdf',
    size: '3.1 MB',
  },
  {
    id: 4,
    title: 'Tài liệu ôn thi tốt nghiệp',
    subject: 'Toán học',
    class: '12A1',
    uploadDate: '25/05/2026',
    fileType: 'pdf',
    size: '5.8 MB',
  },
  {
    id: 5,
    title: 'Bài giảng Hình học không gian',
    subject: 'Toán học',
    class: '11A2',
    uploadDate: '24/05/2026',
    fileType: 'pptx',
    size: '8.2 MB',
  },
  {
    id: 6,
    title: 'Đề kiểm tra 15 phút - Chương 3',
    subject: 'Toán học',
    class: '10A1',
    uploadDate: '23/05/2026',
    fileType: 'pdf',
    size: '0.8 MB',
  },
];

const getFileIcon = (fileType) => {
  return <FileIcon />;
};

const Materials = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');

  const handleUpload = () => {
    alert('Chức năng tải lên tài liệu');
  };

  const handleDownload = (id) => {
    alert(`Tải tài liệu ID: ${id}`);
  };

  const handleView = (id) => {
    alert(`Xem tài liệu ID: ${id}`);
  };

  const handleDelete = (id) => {
    if (confirm('Bạn có chắc chắn muốn xóa tài liệu này?')) {
      alert(`Đã xóa tài liệu ID: ${id}`);
    }
  };

  return (
    <TeacherLayout
      title="Tài liệu giảng dạy"
      description="Quản lý tài liệu giảng dạy của bạn"
      actions={
        <Button variant="primary" icon={UploadIcon} onClick={handleUpload}>
          Tải lên
        </Button>
      }
    >
      {/* Filters */}
      <Card className={styles.filterCard}>
        <Card.Body className={styles.filterBody}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Môn học:</label>
            <select
              className={styles.filterSelect}
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="all">Tất cả môn</option>
              <option value="math">Toán học</option>
              <option value="physics">Vật lý</option>
              <option value="chemistry">Hóa học</option>
            </select>
          </div>
          <div className={styles.filterStats}>
            <span>Tổng: <strong>{materials.length}</strong> tài liệu</span>
          </div>
        </Card.Body>
      </Card>

      {/* Materials Grid */}
      <div className={styles.materialsGrid}>
        {materials.map((material) => (
          <Card key={material.id} className={styles.materialCard}>
            <Card.Body className={styles.materialBody}>
              <div className={styles.materialIcon}>
                {getFileIcon(material.fileType)}
                <span className={styles.fileType}>{material.fileType.toUpperCase()}</span>
              </div>
              <h3 className={styles.materialTitle}>{material.title}</h3>
              <div className={styles.materialMeta}>
                <Badge variant="secondary" size="sm">{material.subject}</Badge>
                <Badge variant="outline" size="sm">{material.class}</Badge>
              </div>
              <div className={styles.materialInfo}>
                <span className={styles.materialDate}>Ngày đăng: {material.uploadDate}</span>
                <span className={styles.materialSize}>{material.size}</span>
              </div>
              <div className={styles.materialActions}>
                <button
                  className={styles.actionButton}
                  onClick={() => handleView(material.id)}
                  title="Xem"
                >
                  <EyeIcon />
                </button>
                <button
                  className={styles.actionButton}
                  onClick={() => handleDownload(material.id)}
                  title="Tải xuống"
                >
                  <DownloadIcon />
                </button>
                <button
                  className={`${styles.actionButton} ${styles.deleteButton}`}
                  onClick={() => handleDelete(material.id)}
                  title="Xóa"
                >
                  <TrashIcon />
                </button>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>
    </TeacherLayout>
  );
};

export default Materials;
