import { useState } from 'react';
import TeacherLayout from '../../../components/layout/TeacherLayout/TeacherLayout';
import { Card, Button, Badge } from '../../../components/ui';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import styles from './Tests.module.css';

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);

const tests = [
  {
    id: 1,
    name: 'Kiểm tra chương Hàm số bậc nhất',
    subject: 'Toán học',
    class: '10A1',
    date: '25/05/2026',
    duration: '45 phút',
    status: 'published',
    questionCount: 20,
  },
  {
    id: 2,
    name: 'Kiểm tra giữa kỳ - Học kỳ II',
    subject: 'Toán học',
    class: '10A2',
    date: '20/05/2026',
    duration: '90 phút',
    status: 'graded',
    questionCount: 40,
  },
  {
    id: 3,
    name: 'Bài kiểm tra 15 phút - Chương 3',
    subject: 'Toán học',
    class: '11A1',
    date: '18/05/2026',
    duration: '15 phút',
    status: 'graded',
    questionCount: 10,
  },
  {
    id: 4,
    name: 'Kiểm tra hình học không gian',
    subject: 'Toán học',
    class: '11A2',
    date: '15/05/2026',
    duration: '45 phút',
    status: 'draft',
    questionCount: 25,
  },
  {
    id: 5,
    name: 'Ôn tập thi tốt nghiệp',
    subject: 'Toán học',
    class: '12A1',
    date: '10/05/2026',
    duration: '60 phút',
    status: 'published',
    questionCount: 50,
  },
];

const getStatusBadge = (status) => {
  switch (status) {
    case 'draft':
      return <Badge variant="secondary" size="sm">Nháp</Badge>;
    case 'published':
      return <Badge variant="primary" size="sm">Đã đăng</Badge>;
    case 'graded':
      return <Badge variant="success" size="sm">Đã chấm</Badge>;
    default:
      return <Badge variant="secondary" size="sm">{status}</Badge>;
  }
};

const Tests = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const handleCreateTest = () => {
    alert('Chức năng tạo bài kiểm tra mới');
  };

  const handleEdit = (id) => {
    alert(`Chỉnh sửa bài kiểm tra ID: ${id}`);
  };

  const handleDelete = (id) => {
    if (confirm('Bạn có chắc chắn muốn xóa bài kiểm tra này?')) {
      alert(`Đã xóa bài kiểm tra ID: ${id}`);
    }
  };

  const handleDuplicate = (id) => {
    alert(`Sao chép bài kiểm tra ID: ${id}`);
  };

  const columns = [
    {
      key: 'index',
      title: 'STT',
      width: '60px',
      render: (_, __, index) => (currentPage - 1) * pageSize + index + 1,
    },
    {
      key: 'name',
      title: 'Tên bài kiểm tra',
      render: (value) => <span className={styles.testName}>{value}</span>,
    },
    { key: 'subject', title: 'Môn học' },
    { key: 'class', title: 'Lớp' },
    { key: 'date', title: 'Ngày' },
    { key: 'duration', title: 'Thời gian' },
    { key: 'questionCount', title: 'Câu hỏi' },
    {
      key: 'status',
      title: 'Trạng thái',
      render: (value) => getStatusBadge(value),
    },
    {
      key: 'actions',
      title: '',
      width: '120px',
      render: (_, row) => (
        <div className={styles.actionButtons}>
          <button
            className={styles.actionButton}
            onClick={() => handleEdit(row.id)}
            title="Chỉnh sửa"
          >
            <EditIcon />
          </button>
          <button
            className={styles.actionButton}
            onClick={() => handleDuplicate(row.id)}
            title="Sao chép"
          >
            <CopyIcon />
          </button>
          <button
            className={`${styles.actionButton} ${styles.deleteButton}`}
            onClick={() => handleDelete(row.id)}
            title="Xóa"
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ];

  return (
    <TeacherLayout
      title="Bài kiểm tra"
      description="Quản lý bài kiểm tra và đề thi"
      actions={
        <Button variant="primary" icon={PlusIcon} onClick={handleCreateTest}>
          Tạo bài kiểm tra
        </Button>
      }
    >
      {/* Stats */}
      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <span className={styles.statNumber}>{tests.length}</span>
            <span className={styles.statLabel}>Tổng bài kiểm tra</span>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <span className={styles.statNumber}>
              {tests.filter((t) => t.status === 'draft').length}
            </span>
            <span className={styles.statLabel}>Bài nháp</span>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <span className={styles.statNumber}>
              {tests.filter((t) => t.status === 'published').length}
            </span>
            <span className={styles.statLabel}>Đã đăng</span>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body className={styles.statBody}>
            <span className={styles.statNumber}>
              {tests.filter((t) => t.status === 'graded').length}
            </span>
            <span className={styles.statLabel}>Đã chấm</span>
          </Card.Body>
        </Card>
      </div>

      {/* Table */}
      <Card className={styles.tableCard}>
        <Table
          columns={columns}
          data={tests}
          emptyText="Không có bài kiểm tra nào"
        />
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(tests.length / pageSize)}
            pageSize={pageSize}
            totalItems={tests.length}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>
    </TeacherLayout>
  );
};

export default Tests;
