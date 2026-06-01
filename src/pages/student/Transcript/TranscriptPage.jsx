import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import StudentLayout from '../../../components/layout/StudentLayout/StudentLayout';
import styles from './TranscriptPage.module.css';

// Mock data
const mockStudent = {
  id: 'hs001',
  studentCode: 'SV001',
  fullName: 'Nguyễn Văn Minh',
  className: '10A1',
  dateOfBirth: '2010-03-15',
  gender: 'Nam',
  address: '123 Đường Lê Lợi, Quận 1, TP.HCM',
  ethnicity: 'Kinh',
  nationality: 'Việt Nam',
  enrollmentDate: '2024-09-01',
};

const subjects = [
  { id: 'toan', name: 'Toán học', credits: 4 },
  { id: 'van', name: 'Ngữ văn', credits: 4 },
  { id: 'anh', name: 'Tiếng Anh', credits: 3 },
  { id: 'ly', name: 'Vật lý', credits: 4 },
  { id: 'hoa', name: 'Hóa học', credits: 4 },
  { id: 'sinh', name: 'Sinh học', credits: 3 },
  { id: 'su', name: 'Lịch sử', credits: 2 },
  { id: 'dia', name: 'Địa lý', credits: 2 },
  { id: 'gdcd', name: 'Giáo dục công dân', credits: 1 },
  { id: 'tin', name: 'Tin học', credits: 2 },
  { id: 'td', name: 'Thể dục', credits: 1 },
  { id: 'amnhac', name: 'Âm nhạc', credits: 1 },
];

const generateMockTranscriptData = () => {
  const academicYears = ['2024-2025', '2025-2026'];
  const semesters = ['HK1', 'HK2'];
  const data = {};

  academicYears.forEach(year => {
    data[year] = {};
    semesters.forEach(semester => {
      if (year === '2025-2026' && semester === 'HK2') return;
      
      data[year][semester] = subjects.map(subject => {
        const baseScore = 5 + Math.random() * 5;
        const avgScore = +(baseScore + Math.random() * 2).toFixed(1);
        return {
          subjectId: subject.id,
          subjectName: subject.name,
          credits: subject.credits,
          score: avgScore,
          letterGrade: getLetterGrade(avgScore),
        };
      });
    });
  });

  return data;
};

const getLetterGrade = (avg) => {
  if (avg >= 9) return { grade: 'A', color: 'var(--color-success)' };
  if (avg >= 8) return { grade: 'B', color: 'var(--color-primary)' };
  if (avg >= 6.5) return { grade: 'C', color: 'var(--color-info)' };
  if (avg >= 5) return { grade: 'D', color: 'var(--color-warning)' };
  return { grade: 'F', color: 'var(--color-danger)' };
};

const getConductLabel = (semester) => {
  const conducts = {
    'HK1_2024-2025': { label: 'Tốt', color: 'success' },
    'HK2_2024-2025': { label: 'Tốt', color: 'success' },
    'HK1_2025-2026': { label: 'Khá', color: 'primary' },
    'HK2_2025-2026': { label: 'Tốt', color: 'success' },
  };
  return conducts[semester] || { label: 'Tốt', color: 'success' };
};

const TranscriptPage = () => {
  const transcriptData = useMemo(() => generateMockTranscriptData(), []);

  const calculateYearAverage = (yearData) => {
    const allScores = [];
    Object.values(yearData).forEach(semesterData => {
      if (semesterData) {
        semesterData.forEach(subject => {
          allScores.push(subject.score);
        });
      }
    });
    if (allScores.length === 0) return 0;
    return +(allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(2);
  };

  const overallGPA = useMemo(() => {
    let totalCredits = 0;
    let weightedSum = 0;
    Object.values(transcriptData).forEach(yearData => {
      Object.values(yearData).forEach(semesterData => {
        if (semesterData) {
          semesterData.forEach(subject => {
            totalCredits += subject.credits;
            weightedSum += subject.score * subject.credits;
          });
        }
      });
    });
    return totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : '0.00';
  }, [transcriptData]);

  const overallGrade = getLetterGrade(parseFloat(overallGPA));
  const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0) * 2; // 2 years

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    console.log('Download PDF');
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <StudentLayout>
      <div className={styles.page}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link to="/student/dashboard">Trang chủ</Link>
          <span className={styles.separator}>/</span>
          <Link to="/student/academic-result">Học sinh</Link>
          <span className={styles.separator}>/</span>
          <span className={styles.current}>Học bạ</span>
        </nav>

        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Học bạ điện tử</h1>
          <div className={styles.headerActions}>
            <button className={styles.printButton} onClick={handlePrint}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              In học bạ
            </button>
            <button className={styles.downloadButton} onClick={handleDownload}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Tải PDF
            </button>
          </div>
        </div>

        {/* Student Info Card */}
        <div className={styles.studentInfoCard}>
          <div className={styles.avatarSection}>
            <div className={styles.avatar}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Họ và tên</span>
              <span className={styles.infoValue}>{mockStudent.fullName}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Mã học sinh</span>
              <span className={styles.infoValue}>{mockStudent.studentCode}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Lớp</span>
              <span className={styles.infoValue}>{mockStudent.className}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Ngày sinh</span>
              <span className={styles.infoValue}>{formatDate(mockStudent.dateOfBirth)}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Giới tính</span>
              <span className={styles.infoValue}>{mockStudent.gender}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Dân tộc</span>
              <span className={styles.infoValue}>{mockStudent.ethnicity}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Quốc tịch</span>
              <span className={styles.infoValue}>{mockStudent.nationality}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Địa chỉ</span>
              <span className={styles.infoValue}>{mockStudent.address}</span>
            </div>
          </div>
        </div>

        {/* Transcript Content */}
        <div className={styles.transcript}>
          {/* Transcript Header */}
          <div className={styles.transcriptHeader}>
            <div className={styles.schoolLogo}>
              <svg width="60" height="60" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
                <path d="M8 12L16 8L24 12V20L16 24L8 20V12Z" stroke="white" strokeWidth="2" fill="none" />
                <path d="M16 8V24" stroke="white" strokeWidth="2" />
                <path d="M8 12L24 20" stroke="white" strokeWidth="2" />
                <path d="M24 12L8 20" stroke="white" strokeWidth="2" />
              </svg>
            </div>
            <div className={styles.schoolInfo}>
              <h2>TRƯỜNG THPT AKADEMI</h2>
              <p>Địa chỉ: 123 Đường Nguyễn Huệ, Quận 1, TP.HCM</p>
              <p>Điện thoại: (028) 1234 5678</p>
            </div>
            <div className={styles.transcriptMeta}>
              <p><strong>Số hiệu: </strong>HB-{mockStudent.studentCode}-2026</p>
              <p><strong>Ngày cấp: </strong>{formatDate(new Date().toISOString())}</p>
            </div>
          </div>

          <h1 className={styles.transcriptTitle}>HỌC BẠ HỌC SINH</h1>

          {/* Academic Records Table */}
          {Object.entries(transcriptData).map(([year, yearData]) => (
            <div key={year} className={styles.yearSection}>
              <h3 className={styles.yearTitle}>Năm học {year}</h3>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th rowSpan="2" className={styles.sttCol}>STT</th>
                      <th rowSpan="2" className={styles.subjectCol}>Môn học</th>
                      <th colSpan="2" className={styles.semesterCol}>Học kỳ 1</th>
                      <th colSpan="2" className={styles.semesterCol}>Học kỳ 2</th>
                      <th colSpan="2" className={styles.yearCol}>Cả năm</th>
                    </tr>
                    <tr>
                      <th>Điểm</th>
                      <th>XL</th>
                      <th>Điểm</th>
                      <th>XL</th>
                      <th>Điểm</th>
                      <th>XL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yearData.HK1 && yearData.HK1.map((subject, index) => {
                      const hk2Subject = yearData.HK2 ? yearData.HK2.find(s => s.subjectId === subject.subjectId) : null;
                      const yearAvg = hk2Subject
                        ? +((subject.score + hk2Subject.score) / 2).toFixed(1)
                        : subject.score;
                      const yearGrade = getLetterGrade(yearAvg);

                      return (
                        <tr key={subject.subjectId}>
                          <td>{index + 1}</td>
                          <td className={styles.subjectName}>{subject.subjectName}</td>
                          <td>{subject.score}</td>
                          <td>
                            <span
                              className={styles.gradeBadge}
                              style={{ backgroundColor: subject.letterGrade.color }}
                            >
                              {subject.letterGrade.grade}
                            </span>
                          </td>
                          <td>{hk2Subject ? hk2Subject.score : '-'}</td>
                          <td>
                            {hk2Subject ? (
                              <span
                                className={styles.gradeBadge}
                                style={{ backgroundColor: hk2Subject.letterGrade.color }}
                              >
                                {hk2Subject.letterGrade.grade}
                              </span>
                            ) : '-'}
                          </td>
                          <td className={styles.yearAverage}>{yearAvg}</td>
                          <td>
                            <span
                              className={styles.gradeBadge}
                              style={{ backgroundColor: yearGrade.color }}
                            >
                              {yearGrade.grade}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className={styles.conductRow}>
                <span className={styles.conductLabel}>Hạnh kiểm:</span>
                <span className={styles.conductBadge} data-type={getConductLabel(`HK1_${year}`).color}>
                  {getConductLabel(`HK1_${year}`).label}
                </span>
                <span className={styles.conductSeparator}>/</span>
                <span className={styles.conductBadge} data-type={getConductLabel(`HK2_${year}`).color}>
                  {yearData.HK2 ? getConductLabel(`HK2_${year}`).label : '-'}
                </span>
              </div>
            </div>
          ))}

          {/* Summary Section */}
          <div className={styles.summary}>
            <h3 className={styles.summaryTitle}>Tổng kết</h3>
            <div className={styles.summaryGrid}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Tổng số tín chỉ</span>
                <span className={styles.summaryValue}>{totalCredits}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>GPA cả năm</span>
                <span className={styles.summaryValue}>{overallGPA}</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Xếp loại</span>
                <span
                  className={styles.summaryGrade}
                  style={{ backgroundColor: overallGrade.color }}
                >
                  {overallGrade.grade}
                </span>
              </div>
            </div>
          </div>

          {/* Signatures */}
          <div className={styles.signatures}>
            <div className={styles.signature}>
              <p className={styles.signatureLabel}>Học sinh</p>
              <p className={styles.signatureName}>(Ký và ghi rõ họ tên)</p>
              <div className={styles.signatureLine}>
                <p>{mockStudent.fullName}</p>
              </div>
            </div>
            <div className={styles.signature}>
              <p className={styles.signatureLabel}>Hiệu trưởng</p>
              <p className={styles.signatureName}>(Ký và đóng dấu)</p>
              <div className={styles.signatureLine}></div>
            </div>
          </div>
        </div>

        {/* GPA Widget */}
        <div className={styles.gpaWidget}>
          <div className={styles.gpaMain}>
            <span className={styles.gpaLabel}>GPA Tích lũy</span>
            <span className={styles.gpaValue}>{overallGPA}</span>
            <span
              className={styles.gpaGrade}
              style={{ color: overallGrade.color }}
            >
              {overallGrade.grade}
            </span>
          </div>
          <div className={styles.gpaStats}>
            <div className={styles.gpaStat}>
              <span className={styles.gpaStatValue}>{totalCredits}</span>
              <span className={styles.gpaStatLabel}>Tín chỉ tích lũy</span>
            </div>
            <div className={styles.gpaStat}>
              <span className={styles.gpaStatValue}>#3/40</span>
              <span className={styles.gpaStatLabel}>Xếp hạng lớp</span>
            </div>
            <div className={styles.gpaStat}>
              <span className={styles.gpaStatValue}>Top 10%</span>
              <span className={styles.gpaStatLabel}>Xếp hạng khối</span>
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default TranscriptPage;
