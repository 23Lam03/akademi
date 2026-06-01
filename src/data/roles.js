export const ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  PARENT: 'parent',
  STUDENT: 'student',
};

export const PERMISSIONS = {
  // Students
  VIEW_STUDENTS: 'view_students',
  ADD_STUDENT: 'add_student',
  EDIT_STUDENT: 'edit_student',
  DELETE_STUDENT: 'delete_student',

  // Teachers
  VIEW_TEACHERS: 'view_teachers',
  ADD_TEACHER: 'add_teacher',
  EDIT_TEACHER: 'edit_teacher',
  DELETE_TEACHER: 'delete_teacher',

  // Parents
  VIEW_PARENTS: 'view_parents',
  ADD_PARENT: 'add_parent',
  EDIT_PARENT: 'edit_parent',
  DELETE_PARENT: 'delete_parent',

  // Subjects
  VIEW_SUBJECTS: 'view_subjects',
  MANAGE_SUBJECTS: 'manage_subjects',

  // Classrooms
  VIEW_CLASSROOMS: 'view_classrooms',
  MANAGE_CLASSROOMS: 'manage_classrooms',

  // Grades
  VIEW_GRADES: 'view_grades',
  INPUT_GRADES: 'input_grades',
  APPROVE_GRADES: 'approve_grades',

  // Attendance
  VIEW_ATTENDANCE: 'view_attendance',
  MARK_ATTENDANCE: 'mark_attendance',

  // Finance
  VIEW_FINANCE: 'view_finance',
  MANAGE_FINANCE: 'manage_finance',

  // Reports
  VIEW_REPORTS: 'view_reports',
  EXPORT_REPORTS: 'export_reports',

  // Settings
  MANAGE_SETTINGS: 'manage_settings',
};

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: Object.values(PERMISSIONS),
  [ROLES.TEACHER]: [
    PERMISSIONS.VIEW_STUDENTS,
    PERMISSIONS.VIEW_GRADES,
    PERMISSIONS.INPUT_GRADES,
    PERMISSIONS.VIEW_ATTENDANCE,
    PERMISSIONS.MARK_ATTENDANCE,
    PERMISSIONS.VIEW_SUBJECTS,
    PERMISSIONS.VIEW_CLASSROOMS,
  ],
  [ROLES.PARENT]: [
    PERMISSIONS.VIEW_STUDENTS,
    PERMISSIONS.VIEW_GRADES,
    PERMISSIONS.VIEW_ATTENDANCE,
  ],
  [ROLES.STUDENT]: [
    PERMISSIONS.VIEW_GRADES,
    PERMISSIONS.VIEW_ATTENDANCE,
  ],
};

export const checkPermission = (role, permission) => {
  const rolePerms = ROLE_PERMISSIONS[role] || [];
  return rolePerms.includes(permission);
};

export default { ROLES, PERMISSIONS, ROLE_PERMISSIONS, checkPermission };
