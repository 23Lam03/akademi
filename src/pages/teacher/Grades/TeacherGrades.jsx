import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import TeacherLayout from '../../../components/layout/TeacherLayout/TeacherLayout';
import { Card, Button, Badge } from '../../../components/ui';
import Table from '../../../components/common/Table';
import Pagination from '../../../components/common/Pagination';
import { mockAcademicRecords } from '../../../data/mock/mockAcademicRecords';
import { mockTeacherAssignments } from '../../../data/mock/mockTeacherAssignments';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockSubjects } from '../../../data/mock/mockSubjects';
import styles from './TeacherGrades.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const ExportIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const ImportIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const StudentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const SubjectIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const ClassIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const GradeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

// Mock current teacher ID
const CURRENT_TEACHER_ID = 'gv001';

// Get teacher's classes
const teacherAssignments = mockTeacherAssignments.filter(a => a.teacherId === CURRENT_TEACHER_ID && a.status === 'active');
const teacherClassIds = [...new Set(teacherAssignments.map(a => a.classId))];
const teacherSubjectIds = [...new Set(teacherAssignments.map(a => a.subjectId))];
const teacherClasses = mockClasses.filter(c => teacherClassIds.includes(c.id));
const teacherSubjects = mockSubjects.filter(s => teacherSubjectIds.includes(s.id));

// Get grades for teacher's classes and subjects
const teacherGrades = mockAcademicRecords.filter(g => 
  teacherClassIds.includes(g.classId) && 
  teacherSubjectIds.includes(g.subjectId)
);

const getScoreColor = (avg) => {
  if (avg >= 9) return styles.gradeA;
  if (avg >= 8) return styles.gradeB;
  if (avg >= 6.5) return styles.gradeC;
  if (avg >= 5) return styles.gradeD;
  return styles.gradeF;
};

const getStatusBadge = (record) => {
  const hasScores = record.oralScore && record.fifteenMinScore1 && record.midtermScore && record.finalScore;
  if (hasScores) return { variant: 'success', label: 'Đã nhập' };
  if (record.oralScore || record.fifteenMinScore1) return { variant: 'warning', label: 'Cần duyệt' };
  return { variant: 'secondary', label: 'Chưa nhập' };
};

const TeacherGrades = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedSemester, setSelectedSemester] = useState('HK1');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // KPI Stats
  const stats = useMemo(() => {
    const totalStudents = new Set(teacherGrades.map(g => g.studentId)).size;
    return {
      totalStudents,
      totalSubjects: teacherSubjects.length,
      totalClasses: teacherClasses.length,
      enteredGrades: teacherGrades.filter(g => g.oralScore && g.fifteenMinScore1 && g.midtermScore && g.finalScore).length,
    };
  }, []);

  // Filter grades
  const filteredGrades = useMemo(() => {
    return teacherGrades.filter(grade => {
      const matchesSearch = searchTerm === '' || 
        grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        grade.studentCode.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesClass = selectedClass === 'all' || grade.classId === selectedClass;
      const matchesSubject = selectedSubject === 'all' || grade.subjectId === selectedSubject;
      const matchesSemester = grade.semester === selectedSemester;
      return matchesSearch && matchesClass && matchesSubject && matchesSemester;
    });
  }, [searchTerm, selectedClass, selectedSubject, selectedSemester]);

  // Pagination
  const paginatedGrades = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredGrades.slice(start, start + pageSize);
  }, [filteredGrades, currentPage]);

  const handleExport = () => {
    alert('Đang xuất báo cáo điểm...');
  };

  const handleImport = () => {
    alert('Mở giao diện import điểm...');
  };

  const columns = [
    {
      key: 'studentCode',
      title: 'Mã HS',
      width: '100px',
      render: (value) => <span className={styles.studentCode}>{value}</span>,
    },
    {
      key: 'studentName',
      title: 'Họ tên',
      render: (value) => <span className={styles.studentName}>{value}</span>,
    },
    {
      key: 'className',
      title: 'Lớp',
      width: '80px',
      render: (value) => <span className={styles.className}>{value}</span>,
    },
    {
      key: 'subjectName',
      title: 'Môn',
      render: (value) => <span className={styles.subjectName}>{value}</span>,
    },
    {
      key: 'averageScore',
      title: 'Điểm TB',
      width: '100px',
      sortable: true,
      render: (value) => (
        <span className={`${styles.averageScore} ${getScoreColor(value)}`}>
          {value?.toFixed(1) || '-'}
        </span>
      ),
    },
    {
      key: 'letterGrade',
      title: 'Xếp loại',
      width: '80px',
      render: (value, row) => (
        <span className={`${styles.letterGrade} ${getScoreColor(row.averageScore)}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Trạng thái',
      width: '120px',
      render: (_, row) => {
        const status = getStatusBadge(row);
        return <Badge variant={status.variant} size="sm">{status.label}</Badge>;
      },
    },
    {
      key: 'actions',
      title: 'Thao tác',
      width: '80px',
      render: (_, row) => (
        <button className={styles.viewBtn} title="Xem chi tiết">
          <EyeIcon />
        </button>
      ),
    },
  ];

  return (
    <TeacherLayout
      title="Quản lý điểm"
      description="Trang chủ / Giáo viên / Quản lý điểm"
    >
      {/* KPI Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <Card className={styles.statCardInner}>
            <div className={styles.statIcon} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5' }}>
              <StudentIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.totalStudents}</span>
              <span className={styles.statLabel}>Tổng học sinh</span>
            </div>
          </Card>
        </div>

        <div className={styles.statCard}>
          <Card className={styles.statCardInner}>
            <div className={styles.statIcon} style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
              <SubjectIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.totalSubjects}</span>
              <span className={styles.statLabel}>Môn giảng dạy</span>
            </div>
          </Card>
        </div>

        <div className={styles.statCard}>
          <Card className={styles.statCardInner}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
              <ClassIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.totalClasses}</span>
              <span className={styles.statLabel}>Lớp giảng dạy</span>
            </div>
          </Card>
        </div>

        <div className={styles.statCard}>
          <Card className={styles.statCardInner}>
            <div className={styles.statIcon} style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
              <GradeIcon />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.enteredGrades}</span>
              <span className={styles.statLabel}>Điểm đã nhập</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Filters */}
      <Card className={styles.filterCard}>
        <Card.Body className={styles.filterBody}>
          <div className={styles.filterGroup}>
            {/* Search */}
            <div className={styles.searchBox}>
              <SearchIcon />
              <input
                type="text"
                placeholder="Tìm theo tên, mã học sinh..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            {/* Class Filter */}
            <select
              className={styles.filterSelect}
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="all">Tất cả lớp</option>
              {teacherClasses.map(cls => (
                <option key={cls.id} value={cls.id}>{cls.className}</option>
              ))}
            </select>

            {/* Subject Filter */}
            <select
              className={styles.filterSelect}
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="all">Tất cả môn</option>
              {teacherSubjects.map(sub => (
                <option key={sub.id} value={sub.id}>{sub.subjectName}</option>
              ))}
            </select>

            {/* Semester Filter */}
            <select
              className={styles.filterSelect}
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
            >
              <option value="HK1">Học kỳ 1</option>
              <option value="HK2">Học kỳ 2</option>
            </select>
          </div>

          <div className={styles.filterActions}>
            <Button variant="outline" icon={ExportIcon} onClick={handleExport}>
              Xuất báo cáo
            </Button>
            <Button variant="outline" icon={ImportIcon} onClick={handleImport}>
              Import điểm
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* Grade Table */}
      <Card className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <span className={styles.tableTitle}>Danh sách điểm ({filteredGrades.length})</span>
        </div>
        <Table
          columns={columns}
          data={paginatedGrades}
          emptyText="Không có dữ liệu điểm"
          rowKey="id"
        />
        {filteredGrades.length > pageSize && (
          <div className={styles.paginationWrapper}>
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(filteredGrades.length / pageSize)}
              pageSize={pageSize}
              totalItems={filteredGrades.length}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </Card>
    </TeacherLayout>
  );
};

export default TeacherGrades;
