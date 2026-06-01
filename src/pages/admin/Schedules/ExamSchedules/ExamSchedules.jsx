import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../../../../components/ui';
import Pagination from '../../../../components/common/Pagination/Pagination';
import Modal from '../../../../components/common/Modal/Modal';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import ExamTable from '../../../../components/schedule/ExamTable/ExamTable';
import ExamFormModal from './ExamFormModal';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import { mockRooms } from '../../../../data/mock/mockRooms';
import styles from './ExamSchedules.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const FileTextIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const ExamSchedules = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    subjectId: '',
    classId: '',
    status: '',
    dateFrom: '',
    dateTo: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isExamModalOpen, setIsExamModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState(null);

  const [exams, setExams] = useState([
    {
      id: 'EX001',
      examName: 'Kiểm tra giữa kỳ - Toán',
      subjectId: 'toan',
      subjectName: 'Toán học',
      classId: 'lop10a1',
      className: '10A1',
      teacherId: 'gv001',
      teacherName: 'Nguyễn Thị Mai',
      roomId: 'room001',
      roomName: 'Phòng 101',
      date: '2025-01-20',
      startTime: '07:00',
      endTime: '09:00',
      duration: 120,
      semester: 'HK1',
      academicYear: '2025-2026',
      status: 'upcoming',
      notes: 'Bài kiểm tra 45 phút',
    },
    {
      id: 'EX002',
      examName: 'Kiểm tra giữa kỳ - Vật lý',
      subjectId: 'ly',
      subjectName: 'Vật lý',
      classId: 'lop11a1',
      className: '11A1',
      teacherId: 'gv011',
      teacherName: 'Lê Thị Chi',
      roomId: 'room004',
      roomName: 'Phòng 201',
      date: '2025-01-22',
      startTime: '10:00',
      endTime: '11:30',
      duration: 90,
      semester: 'HK1',
      academicYear: '2025-2026',
      status: 'upcoming',
      notes: 'Bài kiểm tra 90 phút',
    },
    {
      id: 'EX003',
      examName: 'Kiểm tra học kỳ - Ngữ văn',
      subjectId: 'van',
      subjectName: 'Ngữ văn',
      classId: 'lop10a1',
      className: '10A1',
      teacherId: 'gv005',
      teacherName: 'Hoàng Thị Lan',
      roomId: 'room002',
      roomName: 'Phòng 102',
      date: '2025-01-10',
      startTime: '07:00',
      endTime: '10:00',
      duration: 180,
      semester: 'HK1',
      academicYear: '2025-2026',
      status: 'completed',
      notes: 'Bài kiểm tra học kỳ',
    },
    {
      id: 'EX004',
      examName: 'Kiểm tra học kỳ - Tiếng Anh',
      subjectId: 'anh',
      subjectName: 'Tiếng Anh',
      classId: 'lop12a1',
      className: '12A1',
      teacherId: 'gv008',
      teacherName: 'Bùi Công Tâm',
      roomId: 'room007',
      roomName: 'Phòng 301',
      date: '2025-01-12',
      startTime: '13:00',
      endTime: '15:00',
      duration: 120,
      semester: 'HK1',
      academicYear: '2025-2026',
      status: 'completed',
      notes: 'Bài thi học kỳ',
    },
    {
      id: 'EX005',
      examName: 'Kiểm tra tháng - Hóa học',
      subjectId: 'hoa',
      subjectName: 'Hóa học',
      classId: 'lop11a2',
      className: '11A2',
      teacherId: 'gv014',
      teacherName: 'Phạm Văn Dũng',
      roomId: 'room005',
      roomName: 'Phòng 202',
      date: '2025-02-05',
      startTime: '07:00',
      endTime: '08:30',
      duration: 90,
      semester: 'HK1',
      academicYear: '2025-2026',
      status: 'upcoming',
      notes: 'Bài kiểm tra 1 tiết',
    },
  ]);

  const stats = useMemo(() => {
    const total = exams.length;
    const upcoming = exams.filter(e => e.status === 'upcoming').length;
    const completed = exams.filter(e => e.status === 'completed').length;
    return { total, upcoming, completed };
  }, [exams]);

  const filteredExams = useMemo(() => {
    let result = [...exams];

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(e =>
        e.examName.toLowerCase().includes(search) ||
        e.subjectName.toLowerCase().includes(search) ||
        e.className.toLowerCase().includes(search)
      );
    }

    if (filters.subjectId) {
      result = result.filter(e => e.subjectId === filters.subjectId);
    }

    if (filters.classId) {
      result = result.filter(e => e.classId === filters.classId);
    }

    if (filters.status) {
      result = result.filter(e => e.status === filters.status);
    }

    if (filters.dateFrom) {
      result = result.filter(e => e.date >= filters.dateFrom);
    }

    if (filters.dateTo) {
      result = result.filter(e => e.date <= filters.dateTo);
    }

    return result.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [exams, searchTerm, filters]);

  const paginatedExams = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredExams.slice(start, start + pageSize);
  }, [filteredExams, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredExams.length / pageSize);

  const handleCreateExam = (examData) => {
    const newExam = {
      id: `EX${Date.now()}`,
      ...examData,
      status: 'upcoming',
    };
    setExams(prev => [...prev, newExam]);
    toast('Đã tạo lịch thi thành công', { variant: 'success' });
    setIsExamModalOpen(false);
  };

  const handleEditExam = (examData) => {
    setExams(prev => prev.map(e =>
      e.id === editingExam.id ? { ...e, ...examData } : e
    ));
    toast('Đã cập nhật lịch thi thành công', { variant: 'success' });
    setIsExamModalOpen(false);
    setEditingExam(null);
  };

  const handleDeleteExam = (exam) => {
    setExams(prev => prev.filter(e => e.id !== exam.id));
    toast('Đã xóa lịch thi thành công', { variant: 'success' });
  };

  const handleExport = () => {
    const headers = ['Tên kỳ thi', 'Môn học', 'Lớp', 'Ngày', 'Giờ', 'Phòng', 'Giám thị', 'Trạng thái'];
    const rows = filteredExams.map(e => [
      e.examName,
      e.subjectName,
      e.className,
      e.date,
      `${e.startTime} - ${e.endTime}`,
      e.roomName,
      e.teacherName,
      e.status === 'upcoming' ? 'Sắp diễn ra' : 'Đã hoàn thành',
    ]);

    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `lich_thi_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();

    toast('Đã xuất file CSV thành công', { variant: 'success' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Quản lý lịch thi</h1>
          <p className={styles.breadcrumb}>
            Trang chủ / Quản trị / Thời khóa biểu / Lịch thi
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="secondary" icon={DownloadIcon} onClick={handleExport}>
            Xuất Excel
          </Button>
          <Button variant="primary" icon={PlusIcon} onClick={() => setIsExamModalOpen(true)}>
            Tạo lịch thi
          </Button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.total}</span>
            <span className={styles.statLabel}>Tổng kỳ thi</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.upcoming}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.upcoming}</span>
            <span className={styles.statLabel}>Sắp diễn ra</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.completed}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.completed}</span>
            <span className={styles.statLabel}>Đã hoàn thành</span>
          </div>
        </div>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên kỳ thi, môn học, lớp..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filters}>
          <select
            value={filters.subjectId}
            onChange={(e) => setFilters(prev => ({ ...prev, subjectId: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả môn học</option>
            {mockSubjects.map(s => (
              <option key={s.id} value={s.id}>{s.subjectName}</option>
            ))}
          </select>

          <select
            value={filters.classId}
            onChange={(e) => setFilters(prev => ({ ...prev, classId: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả lớp</option>
            {mockClasses.map(c => (
              <option key={c.id} value={c.id}>{c.className}</option>
            ))}
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="upcoming">Sắp diễn ra</option>
            <option value="completed">Đã hoàn thành</option>
          </select>

          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
            className={styles.filterInput}
            placeholder="Từ ngày"
          />

          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
            className={styles.filterInput}
            placeholder="Đến ngày"
          />
        </div>
      </div>

      <div className={styles.tableSection}>
        <ExamTable
          exams={paginatedExams}
          onEdit={(exam) => {
            setEditingExam(exam);
            setIsExamModalOpen(true);
          }}
          onDelete={handleDeleteExam}
        />
      </div>

      <div className={styles.paginationSection}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          totalItems={filteredExams.length}
        />
      </div>

      <ExamFormModal
        isOpen={isExamModalOpen}
        onClose={() => {
          setIsExamModalOpen(false);
          setEditingExam(null);
        }}
        onSubmit={editingExam ? handleEditExam : handleCreateExam}
        exam={editingExam}
      />
    </div>
  );
};

export default ExamSchedules;
