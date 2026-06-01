import styles from './CurriculumSubjectList.module.css';

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const CurriculumSubjectList = ({
  curriculum,
  subjects = []
}) => {
  if (!curriculum || !curriculum.subjects || curriculum.subjects.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <BookIcon />
        </div>
        <p className={styles.emptyText}>Chưa có cấu trúc môn học</p>
        <p className={styles.emptyDescription}>
          Chương trình này chưa có danh sách môn học
        </p>
      </div>
    );
  }

  const groupedSubjects = curriculum.subjects.reduce((acc, subject) => {
    const semester = subject.semester;
    if (!acc[semester]) acc[semester] = [];
    acc[semester].push(subject);
    return acc;
  }, {});

  const getSubjectInfo = (subjectId) => {
    const subject = subjects.find(s => s.id === subjectId);
    if (subject) {
      return {
        name: subject.subjectName,
        code: subject.subjectCode,
        credits: subject.credits
      };
    }
    return { name: subjectId, code: '', credits: 0 };
  };

  const calculateSemesterStats = (semSubjects) => {
    let totalCredits = 0;
    let requiredCredits = 0;
    let totalPeriods = 0;
    let requiredPeriods = 0;

    semSubjects.forEach(s => {
      const subjectInfo = getSubjectInfo(s.subjectId);
      totalCredits += subjectInfo.credits;
      totalPeriods += s.periodsPerWeek;
      if (s.isRequired) {
        requiredCredits += subjectInfo.credits;
        requiredPeriods += s.periodsPerWeek;
      }
    });

    return { totalCredits, requiredCredits, totalPeriods, requiredPeriods, count: semSubjects.length };
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <BookIcon />
          <span>Cấu trúc chương trình</span>
        </div>
        <div className={styles.headerStats}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{curriculum.totalSubjects || curriculum.subjects.length}</span>
            <span className={styles.statLabel}>Môn học</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{curriculum.totalCredits || 0}</span>
            <span className={styles.statLabel}>Tín chỉ</span>
          </div>
        </div>
      </div>

      <div className={styles.semesters}>
        {Object.entries(groupedSubjects)
          .sort(([a], [b]) => parseInt(a) - parseInt(b))
          .map(([semester, semSubjects]) => {
            const stats = calculateSemesterStats(semSubjects);
            return (
              <div key={semester} className={styles.semesterCard}>
                <div className={styles.semesterHeader}>
                  <h3 className={styles.semesterTitle}>Học kỳ {semester}</h3>
                  <div className={styles.semesterStats}>
                    <span className={styles.semStat}>
                      {stats.count} môn
                    </span>
                    <span className={styles.semStat}>
                      {stats.totalPeriods} tiết/tuần
                    </span>
                  </div>
                </div>

                <div className={styles.subjectsTable}>
                  <div className={styles.tableHead}>
                    <span className={styles.colStt}>STT</span>
                    <span className={styles.colName}>Tên môn học</span>
                    <span className={styles.colCode}>Mã</span>
                    <span className={styles.colCredits}>Tín chỉ</span>
                    <span className={styles.colPeriods}>Tiết/tuần</span>
                    <span className={styles.colRequired}>Bắt buộc</span>
                  </div>

                  {semSubjects.map((subject, index) => {
                    const subjectInfo = getSubjectInfo(subject.subjectId);
                    return (
                      <div key={`${subject.subjectId}-${subject.semester}`} className={styles.tableRow}>
                        <span className={styles.colStt}>{index + 1}</span>
                        <span className={styles.colName}>{subjectInfo.name}</span>
                        <span className={styles.colCode}>{subjectInfo.code}</span>
                        <span className={styles.colCredits}>{subjectInfo.credits}</span>
                        <span className={styles.colPeriods}>{subject.periodsPerWeek}</span>
                        <span className={styles.colRequired}>
                          <span className={`${styles.requiredBadge} ${subject.isRequired ? styles.required : styles.optional}`}>
                            {subject.isRequired ? (
                              <>
                                <CheckIcon /> Có
                              </>
                            ) : (
                              <>
                                <XIcon /> Không
                              </>
                            )}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className={styles.semesterFooter}>
                  <span>Tổng cộng: {stats.totalCredits} tín chỉ, {stats.requiredCredits} tín chỉ bắt buộc</span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default CurriculumSubjectList;
