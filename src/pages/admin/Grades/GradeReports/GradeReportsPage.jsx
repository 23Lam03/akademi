import { useState, useMemo, useCallback } from 'react';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import { Card, Button, Badge, Select, Input } from '../../../../components/ui';
import Table from '../../../../components/common/Table/Table';
import StatsCard from '../../../../components/common/StatsCard/StatsCard';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { mockAcademicRecords } from '../../../../data/mock/mockAcademicRecords';
import { mockSemesterResults } from '../../../../data/mock/mockSemesterResults';
import { mockStudents } from '../../../../data/mock/mockStudents';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { exportGradesExcel, exportGradesCSV, exportGradesPDF } from '../../../../utils/gradeExport';
import styles from './GradeReportsPage.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const ReportIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const PrintIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const GradeReportsPage = () => {
  const [activeTab, setActiveTab] = useState('class');
  const [filters, setFilters] = useState({
    classId: '',
    grade: '',
    subjectId: '',
    semester: '',
    academicYear: '2025-2026',
    classification: ''
  });
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { key: 'class', label: 'Theo lớp' },
    { key: 'grade', label: 'Theo khối' },
    { key: 'subject', label: 'Theo môn học' },
    { key: 'semester', label: 'Theo học kỳ' }
  ];

  const academicYears = ['2025-2026', '2024-2025', '2023-2024'];
  const semesters = ['HK1', 'HK2'];
  const classifications = [
    { value: '', label: 'Tất cả' },
    { value: 'excellent', label: 'Xuất sắc' },
    { value: 'good', label: 'Giỏi' },
    { value: 'fair', label: 'Khá' },
    { value: 'average', label: 'Trung bình' },
    { value: 'weak', label: 'Yếu' }
  ];

  const grades = useMemo(() => {
    return [...new Set(mockClasses.map(c => c.grade))].sort((a, b) => a - b);
  }, []);

  const classOptions = useMemo(() => {
    let filtered = mockClasses;
    if (filters.grade) {
      filtered = filtered.filter(c => c.grade === parseInt(filters.grade));
    }
    return filtered.map(c => ({ value: c.id, label: c.className }));
  }, [filters.grade]);

  const subjectOptions = useMemo(() => {
    return mockSubjects.slice(0, 12).map(s => ({ value: s.id, label: s.subjectName }));
  }, []);

  const getGradeName = (grade) => {
    const map = { 10: 'Khối 10', 11: 'Khối 11', 12: 'Khối 12' };
    return map[grade] || `Khối ${grade}`;
  };

  const getClassificationLabel = (classification) => {
    const map = {
      excellent: 'Xuất sắc',
      good: 'Giỏi',
      fair: 'Khá',
      average: 'Trung bình',
      weak: 'Yếu'
    };
    return map[classification] || classification;
  };

  const getClassificationFromScore = (avg) => {
    if (avg >= 9) return 'excellent';
    if (avg >= 8) return 'good';
    if (avg >= 6.5) return 'fair';
    if (avg >= 5) return 'average';
    return 'weak';
  };

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      ...(key === 'grade' ? { classId: '' } : {})
    }));
  }, []);

  const handleExportExcel = useCallback(() => {
    exportGradesExcel(mockAcademicRecords, mockStudents, mockSubjects);
  }, []);

  const handleExportCSV = useCallback(() => {
    exportGradesCSV(mockAcademicRecords, mockStudents, mockSubjects);
  }, []);

  const handleExportPDF = useCallback(() => {
    exportGradesPDF(mockAcademicRecords, mockStudents, mockSubjects);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const getStatusBadge = (avg) => {
    const variant = avg >= 8 ? 'success' : avg >= 6.5 ? 'primary' : avg >= 5 ? 'warning' : 'danger';
    const label = avg >= 8 ? 'Đạt' : avg >= 5 ? 'Cải thiện' : 'Không đạt';
    return <Badge variant={variant} size="sm">{label}</Badge>;
  };

  const stats = useMemo(() => {
    const records = mockAcademicRecords.filter(r => 
      r.academicYear === filters.academicYear || !filters.academicYear
    );
    const total = records.length;
    const passCount = records.filter(r => r.averageScore >= 5).length;
    const excellentCount = records.filter(r => r.averageScore >= 9).length;
    const averageScore = total > 0 
      ? +(records.reduce((sum, r) => sum + r.averageScore, 0) / total).toFixed(2)
      : 0;
    
    return {
      total,
      passRate: total > 0 ? +((passCount / total) * 100).toFixed(1) : 0,
      excellentRate: total > 0 ? +((excellentCount / total) * 100).toFixed(1) : 0,
      averageScore
    };
  }, [filters.academicYear]);

  const classReportData = useMemo(() => {
    let data = mockSemesterResults.filter(r => 
      r.academicYear === filters.academicYear
    );

    if (filters.semester) {
      data = data.filter(r => r.semester === filters.semester);
    }

    const classStats = {};
    data.forEach(r => {
      if (!classStats[r.className]) {
        classStats[r.className] = {
          className: r.className,
          totalStudents: 0,
          totalScore: 0,
          passCount: 0,
          excellentCount: 0
        };
      }
      classStats[r.className].totalStudents++;
      classStats[r.className].totalScore += r.averageScore;
      if (r.averageScore >= 5) classStats[r.className].passCount++;
      if (r.averageScore >= 9) classStats[r.className].excellentCount++;
    });

    return Object.values(classStats).map(c => ({
      ...c,
      averageScore: c.totalStudents > 0 
        ? +(c.totalScore / c.totalStudents).toFixed(2)
        : 0,
      passRate: c.totalStudents > 0 
        ? +((c.passCount / c.totalStudents) * 100).toFixed(1)
        : 0,
      classification: getClassificationFromScore(c.totalStudents > 0 
        ? c.totalScore / c.totalStudents 
        : 0)
    }));
  }, [filters.academicYear, filters.semester]);

  const gradeReportData = useMemo(() => {
    let data = mockSemesterResults.filter(r => 
      r.academicYear === filters.academicYear
    );

    if (filters.semester) {
      data = data.filter(r => r.semester === filters.semester);
    }

    const gradeStats = {};
    data.forEach(r => {
      const grade = parseInt(r.className);
      if (!gradeStats[grade]) {
        gradeStats[grade] = {
          grade,
          gradeName: getGradeName(grade),
          totalStudents: 0,
          totalScore: 0,
          passCount: 0
        };
      }
      gradeStats[grade].totalStudents++;
      gradeStats[grade].totalScore += r.averageScore;
      if (r.averageScore >= 5) gradeStats[grade].passCount++;
    });

    return Object.values(gradeStats)
      .sort((a, b) => a.grade - b.grade)
      .map(g => ({
        ...g,
        averageScore: g.totalStudents > 0 
          ? +(g.totalScore / g.totalStudents).toFixed(2)
          : 0,
        passRate: g.totalStudents > 0 
          ? +((g.passCount / g.totalStudents) * 100).toFixed(1)
          : 0
      }));
  }, [filters.academicYear, filters.semester]);

  const subjectReportData = useMemo(() => {
    let data = mockAcademicRecords.filter(r => 
      r.academicYear === filters.academicYear
    );

    if (filters.semester) {
      data = data.filter(r => r.semester === filters.semester);
    }

    const subjectStats = {};
    data.forEach(r => {
      if (!subjectStats[r.subjectId]) {
        subjectStats[r.subjectId] = {
          subjectId: r.subjectId,
          subjectName: r.subjectName,
          totalRecords: 0,
          totalScore: 0,
          passCount: 0
        };
      }
      subjectStats[r.subjectId].totalRecords++;
      subjectStats[r.subjectId].totalScore += r.averageScore;
      if (r.averageScore >= 5) subjectStats[r.subjectId].passCount++;
    });

    return Object.values(subjectStats)
      .sort((a, b) => b.totalScore / b.totalRecords - a.totalScore / a.totalRecords)
      .map(s => ({
        ...s,
        averageScore: s.totalRecords > 0 
          ? +(s.totalScore / s.totalRecords).toFixed(2)
          : 0,
        passRate: s.totalRecords > 0 
          ? +((s.passCount / s.totalRecords) * 100).toFixed(1)
          : 0
      }));
  }, [filters.academicYear, filters.semester]);

  const semesterReportData = useMemo(() => {
    const semesters = ['HK1', 'HK2'];
    const years = ['2024-2025', '2025-2026'];
    
    const semesterStats = [];
    
    years.forEach(year => {
      semesters.forEach(sem => {
        const data = mockSemesterResults.filter(r => 
          r.academicYear === year && r.semester === sem
        );
        
        if (data.length > 0) {
          const totalScore = data.reduce((sum, r) => sum + r.averageScore, 0);
          const passCount = data.filter(r => r.averageScore >= 5).length;
          
          semesterStats.push({
            label: `${sem} ${year}`,
            semester: sem,
            academicYear: year,
            totalStudents: data.length,
            averageScore: +(totalScore / data.length).toFixed(2),
            passRate: +((passCount / data.length) * 100).toFixed(1)
          });
        }
      });
    });

    return semesterStats;
  }, []);

  const classChartData = useMemo(() => ({
    labels: classReportData.map(d => d.className),
    datasets: [
      {
        label: 'Điểm trung bình',
        data: classReportData.map(d => d.averageScore),
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        borderRadius: 6
      }
    ]
  }), [classReportData]);

  const gradeChartData = useMemo(() => ({
    labels: gradeReportData.map(d => d.gradeName),
    datasets: [
      {
        label: 'Điểm TB theo khối',
        data: gradeReportData.map(d => d.averageScore),
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(14, 165, 233, 0.8)'
        ],
        borderRadius: 6
      }
    ]
  }), [gradeReportData]);

  const subjectChartData = useMemo(() => ({
    labels: subjectReportData.slice(0, 8).map(d => d.subjectName),
    datasets: [
      {
        label: 'Điểm TB môn học',
        data: subjectReportData.slice(0, 8).map(d => d.averageScore),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 6
      }
    ]
  }), [subjectReportData]);

  const semesterChartData = useMemo(() => ({
    labels: semesterReportData.map(d => d.label),
    datasets: [
      {
        label: 'Điểm TB',
        data: semesterReportData.map(d => d.averageScore),
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  }), [semesterReportData]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  const renderClassReport = () => (
    <div className={styles.reportContent}>
      <div className={styles.chartSection}>
        <Card>
          <Card.Header title="Biểu đồ điểm trung bình theo lớp" />
          <Card.Body>
            <div className={styles.chartWrapper}>
              <Bar data={classChartData} options={chartOptions} />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className={styles.tableSection}>
        <Card>
          <Card.Header title="Báo cáo theo lớp" />
          <Card.Body>
            <Table
              columns={[
                { key: 'className', title: 'Lớp', width: '100px' },
                { key: 'totalStudents', title: 'Sĩ số', width: '80px' },
                { 
                  key: 'averageScore', 
                  title: 'Điểm TB', 
                  width: '100px',
                  render: (val) => <span className={styles.score}>{val.toFixed(2)}</span>
                },
                { 
                  key: 'passRate', 
                  title: 'Tỷ lệ đạt', 
                  width: '100px',
                  render: (val) => <span className={val >= 80 ? styles.passRate : styles.failRate}>{val}%</span>
                },
                { 
                  key: 'classification', 
                  title: 'Xếp loại', 
                  width: '120px',
                  render: (val) => (
                    <Badge 
                      variant={
                        val === 'excellent' ? 'success' : 
                        val === 'good' ? 'primary' : 
                        val === 'fair' ? 'info' : 
                        val === 'average' ? 'warning' : 'danger'
                      }
                      size="sm"
                    >
                      {getClassificationLabel(val)}
                    </Badge>
                  )
                }
              ]}
              data={classReportData}
              emptyText="Không có dữ liệu"
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );

  const renderGradeReport = () => (
    <div className={styles.reportContent}>
      <div className={styles.chartSection}>
        <Card>
          <Card.Header title="Biểu đồ điểm trung bình theo khối" />
          <Card.Body>
            <div className={styles.chartWrapper}>
              <Bar data={gradeChartData} options={chartOptions} />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className={styles.tableSection}>
        <Card>
          <Card.Header title="Báo cáo theo khối" />
          <Card.Body>
            <Table
              columns={[
                { key: 'gradeName', title: 'Khối', width: '120px' },
                { key: 'totalStudents', title: 'Sĩ số', width: '100px' },
                { 
                  key: 'averageScore', 
                  title: 'Điểm TB', 
                  width: '120px',
                  render: (val) => <span className={styles.score}>{val.toFixed(2)}</span>
                },
                { 
                  key: 'passRate', 
                  title: 'Tỷ lệ đạt', 
                  width: '120px',
                  render: (val) => <span className={val >= 80 ? styles.passRate : styles.failRate}>{val}%</span>
                }
              ]}
              data={gradeReportData}
              emptyText="Không có dữ liệu"
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );

  const renderSubjectReport = () => (
    <div className={styles.reportContent}>
      <div className={styles.chartSection}>
        <Card>
          <Card.Header title="Biểu đồ điểm trung bình theo môn học" />
          <Card.Body>
            <div className={styles.chartWrapper}>
              <Bar data={subjectChartData} options={chartOptions} />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className={styles.tableSection}>
        <Card>
          <Card.Header title="Báo cáo theo môn học" />
          <Card.Body>
            <Table
              columns={[
                { key: 'subjectName', title: 'Môn học' },
                { key: 'totalRecords', title: 'Số bản ghi', width: '120px' },
                { 
                  key: 'averageScore', 
                  title: 'Điểm TB', 
                  width: '120px',
                  render: (val) => <span className={styles.score}>{val.toFixed(2)}</span>
                },
                { 
                  key: 'passRate', 
                  title: 'Tỷ lệ đạt', 
                  width: '120px',
                  render: (val) => <span className={val >= 80 ? styles.passRate : styles.failRate}>{val}%</span>
                }
              ]}
              data={subjectReportData}
              emptyText="Không có dữ liệu"
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );

  const renderSemesterReport = () => (
    <div className={styles.reportContent}>
      <div className={styles.chartSection}>
        <Card>
          <Card.Header title="Xu hướng điểm qua các học kỳ" />
          <Card.Body>
            <div className={styles.chartWrapper}>
              <Line data={semesterChartData} options={chartOptions} />
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className={styles.tableSection}>
        <Card>
          <Card.Header title="Báo cáo theo học kỳ" />
          <Card.Body>
            <Table
              columns={[
                { key: 'label', title: 'Học kỳ', width: '150px' },
                { key: 'totalStudents', title: 'Sĩ số', width: '100px' },
                { 
                  key: 'averageScore', 
                  title: 'Điểm TB', 
                  width: '120px',
                  render: (val) => <span className={styles.score}>{val.toFixed(2)}</span>
                },
                { 
                  key: 'passRate', 
                  title: 'Tỷ lệ đạt', 
                  width: '120px',
                  render: (val) => <span className={val >= 80 ? styles.passRate : styles.failRate}>{val}%</span>
                }
              ]}
              data={semesterReportData}
              emptyText="Không có dữ liệu"
            />
          </Card.Body>
        </Card>
      </div>
    </div>
  );

  return (
    <AdminLayout
      breadcrumbs={[
        { label: 'Trang chủ', href: '/admin/dashboard' },
        { label: 'Quản trị', href: '/admin' },
        { label: 'Báo cáo điểm' }
      ]}
      title="Báo cáo học tập"
    >
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Báo cáo học tập</h1>
            <p className={styles.subtitle}>Thống kê và báo cáo tình hình học tập</p>
          </div>
          <div className={styles.headerRight}>
            <Button variant="secondary" icon={DownloadIcon} onClick={handleExportExcel}>
              Excel
            </Button>
            <Button variant="secondary" icon={DownloadIcon} onClick={handleExportCSV}>
              CSV
            </Button>
            <Button variant="secondary" icon={DownloadIcon} onClick={handleExportPDF}>
              PDF
            </Button>
            <Button variant="secondary" icon={PrintIcon} onClick={handlePrint}>
              In báo cáo
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <StatsCard
            title="Tổng bản ghi"
            value={stats.total}
            icon={ReportIcon}
            color="primary"
          />
          <StatsCard
            title="Điểm TB"
            value={stats.averageScore}
            icon={ChartIcon}
            color="info"
          />
          <StatsCard
            title="Tỷ lệ đạt"
            value={`${stats.passRate}%`}
            icon={ReportIcon}
            color="success"
          />
          <StatsCard
            title="Tỷ lệ xuất sắc"
            value={`${stats.excellentRate}%`}
            icon={ChartIcon}
            color="warning"
          />
        </div>

        <div className={styles.tabsWrapper}>
          <div className={styles.tabs}>
            {tabs.map(tab => (
              <button
                key={tab.key}
                className={`${styles.tab} ${activeTab === tab.key ? styles.active : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterBar}>
          <Select
            placeholder="Năm học"
            options={academicYears.map(y => ({ value: y, label: y }))}
            value={filters.academicYear}
            onChange={(val) => handleFilterChange('academicYear', val)}
          />
          <Select
            placeholder="Học kỳ"
            options={[{ value: '', label: 'Tất cả HK' }, ...semesters.map(s => ({ value: s, label: s }))]}
            value={filters.semester}
            onChange={(val) => handleFilterChange('semester', val)}
          />
          <Select
            placeholder="Khối"
            options={[{ value: '', label: 'Tất cả khối' }, ...grades.map(g => ({ value: g, label: `Khối ${g}` }))]}
            value={filters.grade}
            onChange={(val) => handleFilterChange('grade', val)}
          />
          <Select
            placeholder="Lớp"
            options={[{ value: '', label: 'Tất cả lớp' }, ...classOptions]}
            value={filters.classId}
            onChange={(val) => handleFilterChange('classId', val)}
            disabled={!filters.grade && activeTab === 'class'}
          />
          <Select
            placeholder="Môn học"
            options={[{ value: '', label: 'Tất cả môn' }, ...subjectOptions]}
            value={filters.subjectId}
            onChange={(val) => handleFilterChange('subjectId', val)}
          />
          <Select
            placeholder="Xếp loại"
            options={classifications}
            value={filters.classification}
            onChange={(val) => handleFilterChange('classification', val)}
          />
        </div>

        <div className={styles.reportWrapper}>
          {activeTab === 'class' && renderClassReport()}
          {activeTab === 'grade' && renderGradeReport()}
          {activeTab === 'subject' && renderSubjectReport()}
          {activeTab === 'semester' && renderSemesterReport()}
        </div>
      </div>
    </AdminLayout>
  );
};

export default GradeReportsPage;
