import { useState } from 'react';
import TeacherLayout from '../../../components/layout/TeacherLayout/TeacherLayout';
import { Card, Button, Badge } from '../../../components/ui';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import styles from './Students.module.css';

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

const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const classes = [
  { id: 'all', name: 'Tất cả các lớp' },
  { id: '10A1', name: 'Lớp 10A1' },
  { id: '10A2', name: 'Lớp 10A2' },
  { id: '11A1', name: 'Lớp 11A1' },
  { id: '11A2', name: 'Lớp 11A2' },
  { id: '12A1', name: 'Lớp 12A1' },
];

const students = [
  { id: 1, studentId: 'SV001', fullName: 'Nguyễn Thị Lan', dateOfBirth: '15/03/2008', gender: 'Nữ', class: '10A1', averageScore: 8.5 },
  { id: 2, studentId: 'SV002', fullName: 'Trần Văn Minh', dateOfBirth: '22/07/2008', gender: 'Nam', class: '10A1', averageScore: 7.8 },
  { id: 3, studentId: 'SV003', fullName: 'Lê Hoàng Anh', dateOfBirth: '10/11/2008', gender: 'Nữ', class: '10A1', averageScore: 9.2 },
  { id: 4, studentId: 'SV004', fullName: 'Phạm Quốc Huy', dateOfBirth: '05/04/2008', gender: 'Nam', class: '10A2', averageScore: 6.5 },
  { id: 5, studentId: 'SV005', fullName: 'Hoàng Mai Linh', dateOfBirth: '18/09/2008', gender: 'Nữ', class: '10A2', averageScore: 8.0 },
  { id: 6, studentId: 'SV006', fullName: 'Đặng Thế Vinh', dateOfBirth: '25/12/2007', gender: 'Nam', class: '11A1', averageScore: 7.3 },
  { id: 7, studentId: 'SV007', fullName: 'Vũ Thị Hương', dateOfBirth: '08/06/2007', gender: 'Nữ', class: '11A1', averageScore: 8.9 },
  { id: 8, studentId: 'SV008', fullName: 'Bùi Đình Nam', dateOfBirth: '30/01/2007', gender: 'Nam', class: '11A2', averageScore: 7.1 },
  { id: 9, studentId: 'SV009', fullName: 'Ngô Minh Thy', dateOfBirth: '12/08/2007', gender: 'Nữ', class: '11A2', averageScore: 8.4 },
  { id: 10, studentId: 'SV010', fullName: 'Đỗ Trung Dũng', dateOfBirth: '03/05/2006', gender: 'Nam', class: '12A1', averageScore: 6.8 },
  { id: 11, studentId: 'SV011', fullName: 'Trịnh Thu Hà', dateOfBirth: '19/10/2006', gender: 'Nữ', class: '12A1', averageScore: 9.0 },
  { id: 12, studentId: 'SV012', fullName: 'Cao Hoàng Long', dateOfBirth: '27/02/2006', gender: 'Nam', class: '12A1', averageScore: 7.6 },
];

const getScoreBadgeVariant = (score) => {
  if (score >= 8.5) return 'success';
  if (score >= 7.0) return 'primary';
  if (score >= 5.5) return 'warning';
  return 'danger';
};

const Students = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredStudents = selectedClass === 'all'
    ? students
    : students.filter((s) => s.class === selectedClass);

  const columns = [
    {
      key: 'index',
      title: 'STT',
      width: '60px',
      render: (_, __, index) => (currentPage - 1) * pageSize + index + 1,
    },
    {
      key: 'fullName',
      title: 'Họ tên',
      render: (value) => <span className={styles.studentName}>{value}</span>,
    },
    { key: 'studentId', title: 'Mã SV' },
    { key: 'dateOfBirth', title: 'Ngày sinh' },
    { key: 'gender', title: 'Giới tính' },
    {
      key: 'averageScore',
      title: 'Điểm TB',
      render: (value) => (
        <Badge variant={getScoreBadgeVariant(value)} size="sm">
          {value.toFixed(1)}
        </Badge>
      ),
    },
    {
      key: 'actions',
      title: '',
      width: '80px',
      render: (_, row) => (
        <button className={styles.viewButton} title="Xem chi tiết">
          <EyeIcon />
        </button>
      ),
    },
  ];

  return (
    <TeacherLayout
      title="Danh sách học sinh"
      description={`Danh sách học sinh - Tổng: ${filteredStudents.length} học sinh`}
      actions={
        <Button variant="outline" icon={DownloadIcon}>
          Xuất Excel
        </Button>
      }
    >
      {/* Filters */}
      <Card className={styles.filterCard}>
        <Card.Body className={styles.filterBody}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Lọc theo lớp:</label>
            <select
              className={styles.filterSelect}
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.filterStats}>
            <span className={styles.statItem}>
              Tổng: <strong>{filteredStudents.length}</strong> học sinh
            </span>
          </div>
        </Card.Body>
      </Card>

      {/* Table */}
      <Card className={styles.tableCard}>
        <Table
          columns={columns}
          data={filteredStudents}
          emptyText="Không có học sinh nào"
        />
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(filteredStudents.length / pageSize)}
            pageSize={pageSize}
            totalItems={filteredStudents.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />
        </div>
      </Card>
    </TeacherLayout>
  );
};

export default Students;
