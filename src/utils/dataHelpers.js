// dataHelpers.js - Data helper functions
// Provides utility functions to query and filter mock data
// All helpers work with data passed as parameters (not importing directly)

export const getStudentById = (students, studentId) => {
  if (!students || !studentId) return null;
  return students.find(s => s.id === studentId) || null;
};

export const getTeacherById = (teachers, teacherId) => {
  if (!teachers || !teacherId) return null;
  return teachers.find(t => t.id === teacherId) || null;
};

export const getClassById = (classes, classId) => {
  if (!classes || !classId) return null;
  return classes.find(c => c.id === classId) || null;
};

export const getSubjectById = (subjects, subjectId) => {
  if (!subjects || !subjectId) return null;
  return subjects.find(s => s.id === subjectId) || null;
};

export const getStudentScores = (scores, studentId, semester = null) => {
  if (!scores || !studentId) return [];
  let filtered = scores.filter(sc => sc.studentId === studentId);
  if (semester) {
    filtered = filtered.filter(sc => sc.semester === semester);
  }
  return filtered;
};

export const getStudentTuition = (tuition, studentId) => {
  if (!tuition || !studentId) return [];
  return tuition.filter(t => t.studentId === studentId) || [];
};

export const getTeacherClasses = (schedules, teacherId) => {
  if (!schedules || !teacherId) return [];
  const classMap = {};
  schedules
    .filter(sc => sc.teacherId === teacherId)
    .forEach(sc => {
      if (!classMap[sc.classId]) {
        classMap[sc.classId] = {
          classId: sc.classId,
          className: sc.className,
        };
      }
    });
  return Object.values(classMap);
};

export const getClassStudents = (students, classId) => {
  if (!students || !classId) return [];
  return students.filter(s => s.classId === classId) || [];
};

export const getClassSchedules = (schedules, classId, dayOfWeek = null) => {
  if (!schedules || !classId) return [];
  let filtered = schedules.filter(sc => sc.classId === classId);
  if (dayOfWeek !== null) {
    filtered = filtered.filter(sc => sc.dayOfWeek === dayOfWeek);
  }
  return filtered;
};

export const getTeacherSchedules = (schedules, teacherId) => {
  if (!schedules || !teacherId) return [];
  return schedules.filter(sc => sc.teacherId === teacherId) || [];
};

export const getSubjectScores = (scores, subjectId, semester = null) => {
  if (!scores || !subjectId) return [];
  let filtered = scores.filter(sc => sc.subjectId === subjectId);
  if (semester) {
    filtered = filtered.filter(sc => sc.semester === semester);
  }
  return filtered;
};

export const getSubjectTeachers = (teachers, subjectId) => {
  if (!teachers || !subjectId) return [];
  return teachers.filter(t => t.subjectId === subjectId) || [];
};

export const getTuitionByStatus = (tuition, status) => {
  if (!tuition || !status) return [];
  return tuition.filter(t => t.status === status) || [];
};

export const getNotificationsByRole = (notifications, targetRole) => {
  if (!notifications || !targetRole) return [];
  return notifications.filter(n => n.targetRole === targetRole || n.targetRole === 'all') || [];
};

export const getUnreadNotifications = (notifications) => {
  if (!notifications) return [];
  return notifications.filter(n => !n.isRead) || [];
};

export const getFinanceByCategory = (finance, category) => {
  if (!finance || !category) return [];
  return finance.filter(f => f.category === category) || [];
};

export const getFinanceByType = (finance, type) => {
  if (!finance || !type) return [];
  return finance.filter(f => f.type === type) || [];
};

export const getTotalIncome = (finance) => {
  if (!finance) return 0;
  return finance.reduce((sum, f) => sum + (f.income || 0), 0);
};

export const getTotalExpense = (finance) => {
  if (!finance) return 0;
  return finance.reduce((sum, f) => sum + (f.expense || 0), 0);
};

export const getLibraryByCategory = (library, category) => {
  if (!library || !category) return [];
  return library.filter(b => b.category === category) || [];
};

export const getAvailableBooks = (library) => {
  if (!library) return [];
  return library.filter(b => b.status === 'available' && b.available > 0) || [];
};

export const getActivitiesByStatus = (activities, status) => {
  if (!activities || !status) return [];
  return activities.filter(a => a.status === status) || [];
};

export const getSupportTicketsByStatus = (tickets, status) => {
  if (!tickets || !status) return [];
  return tickets.filter(t => t.status === status) || [];
};

export const getSupportTicketsByPriority = (tickets, priority) => {
  if (!tickets || !priority) return [];
  return tickets.filter(t => t.priority === priority) || [];
};

export const getReportsByStatus = (reports, status) => {
  if (!reports || !status) return [];
  return reports.filter(r => r.status === status) || [];
};

export const getAssetsByCategory = (assets, category) => {
  if (!assets || !category) return [];
  return assets.filter(a => a.category === category) || [];
};

export const getAssetsByLocation = (assets, location) => {
  if (!assets || !location) return [];
  return assets.filter(a => a.location === location) || [];
};

export const getFacilitiesByType = (facilities, type) => {
  if (!facilities || !type) return [];
  return facilities.filter(f => f.type === type) || [];
};

export const getFacilitiesByStatus = (facilities, status) => {
  if (!facilities || !status) return [];
  return facilities.filter(f => f.status === status) || [];
};

export const calculateClassAverageScore = (students) => {
  if (!students || students.length === 0) return 0;
  const total = students.reduce((sum, s) => sum + (s.averageScore || 0), 0);
  return +(total / students.length).toFixed(2);
};

export const getTuitionStatistics = (tuition) => {
  if (!tuition) return { total: 0, paid: 0, unpaid: 0, partial: 0, paidAmount: 0, unpaidAmount: 0 };
  const paid = tuition.filter(t => t.status === 'paid');
  const unpaid = tuition.filter(t => t.status === 'unpaid');
  const partial = tuition.filter(t => t.status === 'partial');
  return {
    total: tuition.length,
    paid: paid.length,
    unpaid: unpaid.length,
    partial: partial.length,
    paidAmount: paid.reduce((sum, t) => sum + t.amount, 0),
    unpaidAmount: unpaid.reduce((sum, t) => sum + t.amount, 0),
  };
};

export const searchStudents = (students, query) => {
  if (!students || !query) return students;
  const q = query.toLowerCase();
  return students.filter(s =>
    s.fullName?.toLowerCase().includes(q) ||
    s.studentCode?.toLowerCase().includes(q) ||
    s.email?.toLowerCase().includes(q) ||
    s.address?.toLowerCase().includes(q) ||
    s.parentName?.toLowerCase().includes(q)
  );
};

export const searchTeachers = (teachers, query) => {
  if (!teachers || !query) return teachers;
  const q = query.toLowerCase();
  return teachers.filter(t =>
    t.fullName?.toLowerCase().includes(q) ||
    t.teacherCode?.toLowerCase().includes(q) ||
    t.email?.toLowerCase().includes(q) ||
    t.subjectName?.toLowerCase().includes(q)
  );
};

export const searchLibrary = (library, query) => {
  if (!library || !query) return library;
  const q = query.toLowerCase();
  return library.filter(b =>
    b.title?.toLowerCase().includes(q) ||
    b.author?.toLowerCase().includes(q) ||
    b.bookCode?.toLowerCase().includes(q) ||
    b.category?.toLowerCase().includes(q)
  );
};
