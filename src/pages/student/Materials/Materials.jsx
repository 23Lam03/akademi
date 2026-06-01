import { useState } from 'react';
import { StudentLayout } from '../../../components/layout';
import { Card, Badge, Input } from '../../../components/ui';
import styles from './Materials.module.css';

const Materials = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = [
    { id: 'all', label: 'Tất cả môn' },
    { id: 'math', label: 'Toán học' },
    { id: 'literature', label: 'Ngữ văn' },
    { id: 'english', label: 'Tiếng Anh' },
    { id: 'physics', label: 'Vật lý' },
    { id: 'chemistry', label: 'Hóa học' },
    { id: 'biology', label: 'Sinh học' },
    { id: 'history', label: 'Lịch sử' },
  ];

  const materials = [
    { id: 1, subject: 'Toán học', title: 'Chuyên đề: Phương trình bậc hai', type: 'PDF', date: '28/05/2024', size: '2.5 MB' },
    { id: 2, subject: 'Toán học', title: 'Bài tập ôn tập chương 4', type: 'DOC', date: '25/05/2024', size: '1.2 MB' },
    { id: 3, subject: 'Ngữ văn', title: 'Tác phẩm: Truyện ngắn Việt Nam', type: 'PDF', date: '27/05/2024', size: '5.8 MB' },
    { id: 4, subject: 'Ngữ văn', title: 'Bài giảng: Văn học hiện đại', type: 'Video', date: '20/05/2024', size: '156 MB' },
    { id: 5, subject: 'Tiếng Anh', title: 'Ngữ pháp: Thì hiện tại hoàn thành', type: 'PDF', date: '26/05/2024', size: '890 KB' },
    { id: 6, subject: 'Tiếng Anh', title: 'Bài nghe IELTS Practice', type: 'Video', date: '24/05/2024', size: '245 MB' },
    { id: 7, subject: 'Vật lý', title: 'Công thức Vật lý lớp 10', type: 'PDF', date: '28/05/2024', size: '1.1 MB' },
    { id: 8, subject: 'Hóa học', title: 'Bảng tuần hoàn các nguyên tố', type: 'PDF', date: '22/05/2024', size: '3.2 MB' },
  ];

  const filteredMaterials = selectedSubject === 'all'
    ? materials
    : materials.filter((m) => m.subject === selectedSubject);

  const getTypeBadge = (type) => {
    const variants = {
      PDF: 'danger',
      DOC: 'primary',
      Video: 'success',
    };
    return variants[type] || 'default';
  };

  const getTypeIcon = (type) => {
    if (type === 'PDF') return '📄';
    if (type === 'DOC') return '📝';
    if (type === 'Video') return '🎬';
    return '📎';
  };

  return (
    <StudentLayout title="Tài liệu học tập">
      <div className={styles.materials}>
        <Card className={styles.filterCard}>
          <Card.Body>
            <div className={styles.filterRow}>
              <div className={styles.searchWrapper}>
                <Input
                  placeholder="Tìm kiếm tài liệu..."
                  icon={() => <span>🔍</span>}
                />
              </div>
              <div className={styles.subjectFilter}>
                <label className={styles.filterLabel}>Lọc theo môn:</label>
                <select
                  className={styles.select}
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                >
                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>
                      {subject.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Card.Body>
        </Card>

        <div className={styles.materialsGrid}>
          {filteredMaterials.map((material) => (
            <Card key={material.id} className={styles.materialCard}>
              <Card.Body>
                <div className={styles.materialContent}>
                  <div className={styles.materialIcon}>
                    {getTypeIcon(material.type)}
                  </div>
                  <div className={styles.materialInfo}>
                    <div className={styles.materialHeader}>
                      <Badge variant="primary" size="sm">{material.subject}</Badge>
                      <Badge variant={getTypeBadge(material.type)} size="sm">{material.type}</Badge>
                    </div>
                    <h4 className={styles.materialTitle}>{material.title}</h4>
                    <div className={styles.materialMeta}>
                      <span className={styles.materialDate}>{material.date}</span>
                      <span className={styles.materialSize}>{material.size}</span>
                    </div>
                  </div>
                </div>
                <div className={styles.materialActions}>
                  <button className={styles.downloadBtn}>
                    <span>⬇️</span>
                    Tải xuống
                  </button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <Card className={styles.emptyCard}>
            <Card.Body>
              <div className={styles.emptyState}>
                <span className={styles.emptyIcon}>📭</span>
                <p>Không có tài liệu nào cho môn học này</p>
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
    </StudentLayout>
  );
};

export default Materials;
