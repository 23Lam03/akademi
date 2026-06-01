/**
 * GPA Calculator Utilities
 * Functions for calculating grades, GPA, and academic classifications
 */

/**
 * Calculate average score from individual score components
 * Formula: (M + P1 + P2 + T1 + T2*2 + G*2 + F*3) / 9
 * M = Oral score, P1/P2 = 15-minute tests, T1/T2 = 1-period tests, G = Midterm, F = Final
 */
export const calculateAverageScore = (
  oral,
  fifteenMin1,
  fifteenMin2,
  onePeriod1,
  onePeriod2,
  midterm,
  final
) => {
  const total =
    oral +
    fifteenMin1 +
    fifteenMin2 +
    onePeriod1 +
    onePeriod2 * 2 +
    midterm * 2 +
    final * 3;

  return +(total / 9).toFixed(2);
};

/**
 * Get letter grade from average score
 * A: >=9, B: >=8, C: >=6.5, D: >=5, F: <5
 */
export const getLetterGrade = (averageScore) => {
  if (averageScore >= 9) return 'A';
  if (averageScore >= 8) return 'B';
  if (averageScore >= 6.5) return 'C';
  if (averageScore >= 5) return 'D';
  return 'F';
};

/**
 * Get Vietnamese conduct label from conduct code
 */
export const getConductLabel = (conduct) => {
  const labels = {
    tot: 'Tốt',
    kha: 'Khá',
    tb: 'Trung bình',
    yeu: 'Yếu'
  };
  return labels[conduct] || conduct;
};

/**
 * Calculate GPA from semester results
 * GPA = Σ(grade × credit) / Σ(credit)
 */
export const calculateGPA = (semesterResults) => {
  if (!semesterResults || semesterResults.length === 0) return 0;

  let totalWeightedScore = 0;
  let totalCredits = 0;

  semesterResults.forEach((result) => {
    if (result.subjects && result.subjects.length > 0) {
      result.subjects.forEach((subject) => {
        const credits = subject.credits || 1;
        totalWeightedScore += subject.averageScore * credits;
        totalCredits += credits;
      });
    }
  });

  if (totalCredits === 0) return 0;
  return +(totalWeightedScore / totalCredits).toFixed(2);
};

/**
 * Calculate overall GPA from all semesters
 */
export const calculateOverallGPA = (allSemesterResults) => {
  if (!allSemesterResults || allSemesterResults.length === 0) return 0;

  const gpas = allSemesterResults.map((sr) => calculateGPA([sr]));
  const totalGPA = gpas.reduce((sum, gpa) => sum + gpa, 0);

  return +(totalGPA / gpas.length).toFixed(2);
};

/**
 * Get academic classification from GPA
 */
export const getAcademicClassification = (gpa) => {
  if (gpa >= 9) return 'Xuất sắc';
  if (gpa >= 8) return 'Giỏi';
  if (gpa >= 6.5) return 'Khá';
  if (gpa >= 5) return 'Trung bình';
  return 'Yếu';
};

/**
 * Get classification color for UI
 */
export const getClassificationColor = (classification) => {
  const colors = {
    'Xuất sắc': 'success',
    'Giỏi': 'primary',
    'Khá': 'info',
    'Trung bình': 'warning',
    'Yếu': 'danger'
  };
  return colors[classification] || 'default';
};

/**
 * Calculate pass rate
 */
export const calculatePassRate = (results, threshold = 5) => {
  if (!results || results.length === 0) return 0;

  const passed = results.filter((r) => r.averageScore >= threshold).length;
  return +((passed / results.length) * 100).toFixed(1);
};

/**
 * Calculate excellent rate
 */
export const calculateExcellentRate = (results) => {
  if (!results || results.length === 0) return 0;

  const excellent = results.filter((r) => r.averageScore >= 9).length;
  return +((excellent / results.length) * 100).toFixed(1);
};

/**
 * Get grade distribution
 */
export const getGradeDistribution = (results) => {
  const distribution = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    F: 0
  };

  results.forEach((result) => {
    const grade = getLetterGrade(result.averageScore);
    distribution[grade]++;
  });

  return distribution;
};

/**
 * Calculate class average
 */
export const calculateClassAverage = (studentsResults) => {
  if (!studentsResults || studentsResults.length === 0) return 0;

  const total = studentsResults.reduce((sum, r) => sum + r.averageScore, 0);
  return +(total / studentsResults.length).toFixed(2);
};

/**
 * Calculate weighted average by credits
 */
export const calculateWeightedAverage = (subjects) => {
  if (!subjects || subjects.length === 0) return 0;

  let totalWeightedScore = 0;
  let totalCredits = 0;

  subjects.forEach((subject) => {
    const credits = subject.credits || 1;
    totalWeightedScore += subject.averageScore * credits;
    totalCredits += credits;
  });

  if (totalCredits === 0) return 0;
  return +(totalWeightedScore / totalCredits).toFixed(2);
};

/**
 * Check if student passed all subjects
 */
export const checkAllSubjectsPassed = (subjects, threshold = 5) => {
  if (!subjects || subjects.length === 0) return false;
  return subjects.every((s) => s.averageScore >= threshold);
};

/**
 * Get subjects that need improvement (below threshold)
 */
export const getSubjectsNeedingImprovement = (subjects, threshold = 5) => {
  if (!subjects || subjects.length === 0) return [];
  return subjects.filter((s) => s.averageScore < threshold);
};

/**
 * Format score for display
 */
export const formatScore = (score, decimals = 1) => {
  if (score === null || score === undefined) return '-';
  return score.toFixed(decimals);
};

/**
 * Get score color class based on value
 */
export const getScoreColorClass = (score) => {
  if (score >= 9) return 'score-excellent';
  if (score >= 8) return 'score-good';
  if (score >= 6.5) return 'score-fair';
  if (score >= 5) return 'score-average';
  return 'score-weak';
};
