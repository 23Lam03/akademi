import { useMemo } from 'react';
import { mockStudents } from '../../../data/mock/mockStudents';
import { mockClasses } from '../../../data/mock/mockClasses';
import { mockTeachers } from '../../../data/mock/mockTeachers';
import styles from './SchoolStats.module.css';

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const BarChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const GraduationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const SchoolStats = () => {
  const stats = useMemo(() => {
    const activeStudents = mockStudents.filter(s => s.status === 'active');
    const activeTeachers = mockTeachers.filter(t => t.status === 'active');
    const activeClasses = mockClasses.filter(c => c.status === 'active');

    const maleStudents = activeStudents.filter(s => s.gender === 'Nam').length;
    const femaleStudents = activeStudents.filter(s => s.gender === 'Nữ').length;
    const totalStudents = maleStudents + femaleStudents;
    const malePercent = totalStudents > 0 ? Math.round((maleStudents / totalStudents) * 100) : 0;
    const femalePercent = totalStudents > 0 ? 100 - malePercent : 0;

    const grade10Students = activeStudents.filter(s => s.className?.startsWith('10')).length;
    const grade11Students = activeStudents.filter(s => s.className?.startsWith('11')).length;
    const grade12Students = activeStudents.filter(s => s.className?.startsWith('12')).length;
    const gradeBTStudents = activeStudents.filter(s => s.className?.startsWith('BT')).length;
    const totalGradeStudents = grade10Students + grade11Students + grade12Students + gradeBTStudents;

    return {
      totalStudents: activeStudents.length,
      totalTeachers: activeTeachers.length,
      totalClasses: activeClasses.length,
      genderStats: {
        male: maleStudents,
        female: femaleStudents,
        malePercent,
        femalePercent,
      },
      gradeStats: {
        grade10: grade10Students,
        grade11: grade11Students,
        grade12: grade12Students,
        gradeBT: gradeBTStudents,
        total: totalGradeStudents,
      },
    };
  }, []);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <BarChartIcon />
          <h3 className={styles.title}>Thống kê trường học</h3>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: '#dbeafe', color: '#2563eb' }}>
            <UsersIcon />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.totalStudents}</span>
            <span className={styles.statLabel}>Học sinh</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: '#f3e8ff', color: '#9333ea' }}>
            <GraduationIcon />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.totalTeachers}</span>
            <span className={styles.statLabel}>Giáo viên</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: '#dcfce7', color: '#16a34a' }}>
            <BarChartIcon />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.totalClasses}</span>
            <span className={styles.statLabel}>Lớp học</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsSection}>
        <div className={styles.chartBlock}>
          <h4 className={styles.chartTitle}>Tỷ lệ nam nữ</h4>
          <div className={styles.genderChart}>
            <div className={styles.genderBar}>
              <div 
                className={styles.maleBar} 
                style={{ width: `${stats.genderStats.malePercent}%` }}
              >
                <span className={styles.genderPercent}>{stats.genderStats.malePercent}%</span>
              </div>
              <div 
                className={styles.femaleBar} 
                style={{ width: `${stats.genderStats.femalePercent}%` }}
              >
                <span className={styles.genderPercent}>{stats.genderStats.femalePercent}%</span>
              </div>
            </div>
            <div className={styles.genderLegend}>
              <div className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: '#3b82f6' }}></span>
                <span className={styles.legendLabel}>Nam ({stats.genderStats.male})</span>
              </div>
              <div className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: '#ec4899' }}></span>
                <span className={styles.legendLabel}>Nữ ({stats.genderStats.female})</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.chartBlock}>
          <h4 className={styles.chartTitle}>Học sinh theo khối</h4>
          <div className={styles.gradeChart}>
            {[
              { label: 'Khối 10', value: stats.gradeStats.grade10, color: '#3b82f6' },
              { label: 'Khối 11', value: stats.gradeStats.grade11, color: '#8b5cf6' },
              { label: 'Khối 12', value: stats.gradeStats.grade12, color: '#10b981' },
              { label: 'Bổ túc', value: stats.gradeStats.gradeBT, color: '#f59e0b' },
            ].map((item) => {
              const percent = stats.gradeStats.total > 0 
                ? Math.round((item.value / stats.gradeStats.total) * 100) 
                : 0;
              return (
                <div key={item.label} className={styles.gradeRow}>
                  <div className={styles.gradeLabel}>
                    <span className={styles.gradeName}>{item.label}</span>
                    <span className={styles.gradeValue}>{item.value} ({percent}%)</span>
                  </div>
                  <div className={styles.gradeBarWrapper}>
                    <div 
                      className={styles.gradeBar} 
                      style={{ 
                        width: `${percent}%`,
                        background: item.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolStats;
