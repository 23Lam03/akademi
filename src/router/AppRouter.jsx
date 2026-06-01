import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from '../components/common';
import PublicLayout from '../components/layout/PublicLayout/PublicLayout';
import AdminLayout from '../components/layout/AdminLayout/AdminLayout';
import TeacherLayout from '../components/layout/TeacherLayout/TeacherLayout';
import StudentLayout from '../components/layout/StudentLayout/StudentLayout';
import { ROLES } from '../data/roles';

// Public pages
const Home = lazy(() => import('../pages/public/Home/Home'));
const About = lazy(() => import('../pages/public/About/About'));
const Programs = lazy(() => import('../pages/public/Programs/Programs'));
const Admissions = lazy(() => import('../pages/public/Admissions/Admissions'));
const TeachersPublic = lazy(() => import('../pages/public/Teachers/TeachersPublic'));
const News = lazy(() => import('../pages/public/News/News'));
const Events = lazy(() => import('../pages/public/Events/Events'));
const Gallery = lazy(() => import('../pages/public/Gallery/Gallery'));
const FAQ = lazy(() => import('../pages/public/FAQ/FAQ'));
const Contact = lazy(() => import('../pages/public/Contact/Contact'));
const Login = lazy(() => import('../pages/public/Login/Login'));
const Register = lazy(() => import('../pages/public/Register/Register'));
const ForgotPassword = lazy(() => import('../pages/public/ForgotPassword/ForgotPassword'));
const ChangePassword = lazy(() => import('../pages/public/ChangePassword/ChangePassword'));
const ComponentShowcase = lazy(() => import('../pages/public/ComponentShowcase/ComponentShowcase'));
const Profile = lazy(() => import('../pages/public/Profile/Profile'));
const Settings = lazy(() => import('../pages/public/Settings/Settings'));

// Admin pages
const AdminDashboard = lazy(() => import('../pages/admin/Dashboard/Dashboard'));
const AdminDashboardSettings = lazy(() => import('../pages/admin/DashboardSettings/DashboardSettings'));
const AdminStudents = lazy(() => import('../pages/admin/Students/Students'));
const AdminStudentCreate = lazy(() => import('../pages/admin/Students/StudentCreate'));
const AdminStudentEdit = lazy(() => import('../pages/admin/Students/StudentEdit'));
const AdminStudentDetails = lazy(() => import('../pages/admin/Students/StudentDetails'));
const AdminStudentProfile = lazy(() => import('../pages/admin/Students/StudentProfile'));
const AdminStudentAcademic = lazy(() => import('../pages/admin/Students/StudentAcademic'));
const AdminStudentAttendance = lazy(() => import('../pages/admin/Students/StudentAttendance'));
const AdminStudentTuition = lazy(() => import('../pages/admin/Students/StudentTuition'));
const AdminTeachers = lazy(() => import('../pages/admin/Teachers/Teachers'));
const AdminTeacherCreate = lazy(() => import('../pages/admin/Teachers/TeacherCreate'));
const AdminTeacherEdit = lazy(() => import('../pages/admin/Teachers/TeacherEdit'));
const AdminTeacherDetails = lazy(() => import('../pages/admin/Teachers/TeacherDetails'));
const AdminTeacherProfile = lazy(() => import('../pages/admin/Teachers/TeacherProfile'));
const AdminTeacherSalary = lazy(() => import('../pages/admin/Teachers/TeacherSalary'));
const AdminTeacherAssignments = lazy(() => import('../pages/admin/Teachers/TeacherAssignments'));
const AdminTeacherPerformance = lazy(() => import('../pages/admin/Teachers/TeacherPerformance'));
const AdminTeacherContracts = lazy(() => import('../pages/admin/Teachers/TeacherContracts'));
const AdminClasses = lazy(() => import('../pages/admin/Classes/Classes'));
const AdminClassCreate = lazy(() => import('../pages/admin/Classes/ClassCreate'));
const AdminClassEdit = lazy(() => import('../pages/admin/Classes/ClassEdit'));
const AdminClassDetails = lazy(() => import('../pages/admin/Classes/ClassDetails'));
const AdminClassStudents = lazy(() => import('../pages/admin/Classes/ClassStudents'));
const AdminClassSchedule = lazy(() => import('../pages/admin/Classes/ClassSchedule'));
const AdminClassStatistics = lazy(() => import('../pages/admin/Classes/ClassStatistics'));
const AdminSubjects = lazy(() => import('../pages/admin/Subjects/Subjects'));
const AdminSubjectCreate = lazy(() => import('../pages/admin/Subjects/SubjectCreate'));
const AdminSubjectEdit = lazy(() => import('../pages/admin/Subjects/SubjectEdit'));
const AdminSubjectDetails = lazy(() => import('../pages/admin/Subjects/SubjectDetails'));
const AdminSchedules = lazy(() => import('../pages/admin/Schedules/Schedules'));
const AdminScheduleCreate = lazy(() => import('../pages/admin/Schedules/ScheduleCreate/ScheduleCreate'));
const AdminScheduleEdit = lazy(() => import('../pages/admin/Schedules/ScheduleEdit/ScheduleEdit'));
const AdminScheduleDetail = lazy(() => import('../pages/admin/Schedules/ScheduleDetail/ScheduleDetail'));
const AdminCalendarPage = lazy(() => import('../pages/admin/Schedules/CalendarPage/CalendarPage'));
const AdminExamSchedules = lazy(() => import('../pages/admin/Schedules/ExamSchedules/ExamSchedules'));
const AdminEventSchedules = lazy(() => import('../pages/admin/Schedules/EventSchedules/EventSchedules'));
const AdminRoomManagement = lazy(() => import('../pages/admin/Schedules/RoomManagement/RoomManagement'));
const AdminConflictDetection = lazy(() => import('../pages/admin/Schedules/ConflictDetection/ConflictDetection'));
const AdminTeacherSchedules = lazy(() => import('../pages/admin/TeacherSchedules/TeacherSchedules'));
const AdminStudentSchedules = lazy(() => import('../pages/admin/StudentSchedules/StudentSchedules'));
const AdminGrades = lazy(() => import('../pages/admin/Grades/Grades'));
const AdminGradeReports = lazy(() => import('../pages/admin/Grades/GradeReports/GradeReportsPage'));
const AdminTranscriptManagement = lazy(() => import('../pages/admin/Grades/TranscriptManagement/TranscriptManagementPage'));
const AdminFinance = lazy(() => import('../pages/admin/Finance/Finance'));
const AdminScholarshipManagement = lazy(() => import('../pages/admin/Finance/ScholarshipManagement'));
const AdminDiscountManagement = lazy(() => import('../pages/admin/Finance/DiscountManagement'));
const AdminDebtManagement = lazy(() => import('../pages/admin/Finance/DebtManagement'));
const AdminDebtDetail = lazy(() => import('../pages/admin/Finance/DebtManagement/DebtDetail'));
const AdminRevenueManagement = lazy(() => import('../pages/admin/Finance/RevenueManagement'));
const AdminExpenseManagement = lazy(() => import('../pages/admin/Finance/ExpenseManagement'));
const AdminFinancialReports = lazy(() => import('../pages/admin/Finance/FinancialReports'));
const AdminFinanceSettings = lazy(() => import('../pages/admin/Finance/Settings'));
const AdminTuition = lazy(() => import('../pages/admin/Tuition/Tuition'));
const AdminAssets = lazy(() => import('../pages/admin/Assets/Assets'));
const AdminLibrary = lazy(() => import('../pages/admin/Library/Library'));
const AdminLibraryDigital = lazy(() => import('../pages/admin/Library/DigitalLibrary'));
const AdminLibraryBorrowings = lazy(() => import('../pages/admin/Library/BorrowingManagement'));
const AdminLibraryBorrowingDetail = lazy(() => import('../pages/admin/Library/BorrowingManagement/BorrowingDetail'));
const AdminLibraryReturns = lazy(() => import('../pages/admin/Library/ReturnManagement'));
const AdminLibraryFines = lazy(() => import('../pages/admin/Library/FineManagement'));
const AdminLibraryReports = lazy(() => import('../pages/admin/Library/Reports'));
const AdminFacilities = lazy(() => import('../pages/admin/Facilities/FacilityList'));
const AdminAssetDashboard = lazy(() => import('../pages/admin/Assets/AssetDashboard'));
const AdminAssetList = lazy(() => import('../pages/admin/Assets/AssetList'));
const AdminAssetCreate = lazy(() => import('../pages/admin/Assets/AssetCreate'));
const AdminAssetDetail = lazy(() => import('../pages/admin/Assets/AssetDetail'));
const AdminAssetEdit = lazy(() => import('../pages/admin/Assets/AssetEdit'));
const AdminFacilityList = lazy(() => import('../pages/admin/Facilities/FacilityList'));
const AdminFacilityCreate = lazy(() => import('../pages/admin/Facilities/FacilityCreate'));
const AdminFacilityDetail = lazy(() => import('../pages/admin/Facilities/FacilityDetail'));
const AdminFacilityEdit = lazy(() => import('../pages/admin/Facilities/FacilityEdit'));
const AdminMaintenanceList = lazy(() => import('../pages/admin/Maintenance/MaintenanceList'));
const AdminMaintenanceCreate = lazy(() => import('../pages/admin/Maintenance/MaintenanceCreate'));
const AdminMaintenanceDetail = lazy(() => import('../pages/admin/Maintenance/MaintenanceDetail'));
const AdminInventoryList = lazy(() => import('../pages/admin/Inventory/InventoryList'));
const AdminInventoryCreate = lazy(() => import('../pages/admin/Inventory/InventoryCreate'));
const AdminInventoryDetail = lazy(() => import('../pages/admin/Inventory/InventoryDetail'));
const AdminAssetAllocations = lazy(() => import('../pages/admin/AssetAllocations'));
const AdminAssetReports = lazy(() => import('../pages/admin/AssetReports'));
const AdminInfrastructure = lazy(() => import('../pages/admin/Infrastructure'));
const AdminCurriculum = lazy(() => import('../pages/admin/Curriculum/Curriculum'));
const AdminCurriculumCreate = lazy(() => import('../pages/admin/Curriculum/CurriculumCreate/CurriculumCreate'));
const AdminCurriculumDetails = lazy(() => import('../pages/admin/Curriculum/CurriculumDetails/CurriculumDetails'));
const AdminCurriculumEdit = lazy(() => import('../pages/admin/Curriculum/CurriculumEdit/CurriculumEdit'));
const AdminTeachingAssignments = lazy(() => import('../pages/admin/TeachingAssignments/TeachingAssignments'));
// Communication pages
const AdminCommunicationDashboard = lazy(() => import('../pages/admin/Communication'));
const AdminNotificationList = lazy(() => import('../pages/admin/Notifications'));
const AdminNotificationDetail = lazy(() => import('../pages/admin/Notifications/NotificationDetail'));
const AdminNotificationCreate = lazy(() => import('../pages/admin/Notifications/NotificationCreate'));
const AdminMessageCenter = lazy(() => import('../pages/admin/Messages'));
const AdminSupportDashboard = lazy(() => import('../pages/admin/Support'));
const AdminSupportTicketDetail = lazy(() => import('../pages/admin/Support/SupportTicketDetail'));
const AdminActivityList = lazy(() => import('../pages/admin/Activities'));
const AdminActivityDetail = lazy(() => import('../pages/admin/Activities/ActivityDetail'));
const AdminActivityCreate = lazy(() => import('../pages/admin/Activities/ActivityCreate'));
const AdminEventList = lazy(() => import('../pages/admin/Events'));
const AdminClubList = lazy(() => import('../pages/admin/Clubs'));
const AdminClubDetail = lazy(() => import('../pages/admin/Clubs/ClubDetail'));
const AdminForumDashboard = lazy(() => import('../pages/admin/Forum'));
const AdminForumPostDetail = lazy(() => import('../pages/admin/Forum/ForumPostDetail'));
const AdminSurveyList = lazy(() => import('../pages/admin/Surveys'));
const AdminSurveyCreate = lazy(() => import('../pages/admin/Surveys/SurveyCreate'));
const AdminSurveyResults = lazy(() => import('../pages/admin/Surveys/SurveyResults'));
const AdminReports = lazy(() => import('../pages/admin/Reports/Reports'));
const AdminStaff = lazy(() => import('../pages/admin/Staff/Staff'));
const AdminSettings = lazy(() => import('../pages/admin/Settings/Settings'));

// Teacher pages
const TeacherDashboard = lazy(() => import('../pages/teacher/Dashboard/Dashboard'));
const TeacherProfile = lazy(() => import('../pages/teacher/Profile/Profile'));
const TeacherStudents = lazy(() => import('../pages/teacher/Students/Students'));
const TeacherGrades = lazy(() => import('../pages/teacher/Grades'));
const TeacherSchedule = lazy(() => import('../pages/teacher/Schedule/Schedule'));
const TeacherMaterials = lazy(() => import('../pages/teacher/Materials/Materials'));
const TeacherTests = lazy(() => import('../pages/teacher/Tests/Tests'));
const TeacherAssets = lazy(() => import('../pages/teacher/Assets'));
// Communication pages
const TeacherActivitiesNew = lazy(() => import('../pages/teacher/Activities'));
const TeacherNotificationsNew = lazy(() => import('../pages/teacher/Notifications'));
const TeacherMessages = lazy(() => import('../pages/teacher/Messages'));
const TeacherSupportNew = lazy(() => import('../pages/teacher/Support'));

// Student pages
const StudentDashboard = lazy(() => import('../pages/student/Dashboard/Dashboard'));
const StudentProfile = lazy(() => import('../pages/student/Profile/Profile'));
const StudentAcademicResult = lazy(() => import('../pages/student/AcademicResult'));
const StudentTranscript = lazy(() => import('../pages/student/Transcript'));
const StudentPerformance = lazy(() => import('../pages/student/Performance'));
const StudentSchedule = lazy(() => import('../pages/student/Schedule/Schedule'));
const StudentMaterials = lazy(() => import('../pages/student/Materials/Materials'));
const StudentActivities = lazy(() => import('../pages/student/Activities/StudentActivities'));
const StudentClubs = lazy(() => import('../pages/student/Clubs/StudentClubs'));
const StudentNotifications = lazy(() => import('../pages/student/Notifications/StudentNotifications'));
const StudentSupport = lazy(() => import('../pages/student/Support/StudentSupport'));
const StudentPayments = lazy(() => import('../pages/student/Payments/PaymentsPage'));
const StudentInvoices = lazy(() => import('../pages/student/Invoices/InvoicesPage'));
const StudentReceipts = lazy(() => import('../pages/student/Receipts/ReceiptsPage'));
const StudentLibrary = lazy(() => import('../pages/student/Library/Library'));
const StudentLibraryBooks = lazy(() => import('../pages/student/Library/BookCatalog'));
const StudentLibraryBorrowed = lazy(() => import('../pages/student/Library/BorrowedBooks'));
const StudentLibraryHistory = lazy(() => import('../pages/student/Library/BorrowHistory'));
const StudentLibraryDigital = lazy(() => import('../pages/student/Library/DigitalLibrary'));
const StudentTuition = lazy(() => import('../pages/student/Tuition/TuitionPage'));

// Error pages
const NotFound = lazy(() => import('../pages/errors/404/NotFound'));

const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: 'var(--color-gray-50)',
    color: 'var(--text-secondary)',
  }}>
    <div style={{
      width: 40,
      height: 40,
      border: '3px solid var(--color-gray-200)',
      borderTopColor: 'var(--color-primary)',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

const PublicLayoutRoute = ({ component: Component }) => (
  <PublicLayout>
    <Component />
  </PublicLayout>
);

const AdminLayoutRoute = ({ component: Component }) => (
  <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
    <AdminLayout>
      <Component />
    </AdminLayout>
  </ProtectedRoute>
);

const TeacherLayoutRoute = ({ component: Component }) => (
  <ProtectedRoute allowedRoles={[ROLES.TEACHER]}>
    <TeacherLayout>
      <Component />
    </TeacherLayout>
  </ProtectedRoute>
);

const StudentLayoutRoute = ({ component: Component }) => (
  <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
    <StudentLayout>
      <Component />
    </StudentLayout>
  </ProtectedRoute>
);

const AppRouter = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<PublicLayoutRoute component={Home} />} />
        <Route path="/about" element={<PublicLayoutRoute component={About} />} />
        <Route path="/programs" element={<PublicLayoutRoute component={Programs} />} />
        <Route path="/admissions" element={<PublicLayoutRoute component={Admissions} />} />
        <Route path="/teachers" element={<PublicLayoutRoute component={TeachersPublic} />} />
        <Route path="/news" element={<PublicLayoutRoute component={News} />} />
        <Route path="/events" element={<PublicLayoutRoute component={Events} />} />
        <Route path="/gallery" element={<PublicLayoutRoute component={Gallery} />} />
        <Route path="/faq" element={<PublicLayoutRoute component={FAQ} />} />
        <Route path="/contact" element={<PublicLayoutRoute component={Contact} />} />
        <Route path="/components" element={<PublicLayoutRoute component={ComponentShowcase} />} />

        {/* AUTH ROUTES */}
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* USER ROUTES (authenticated, no layout) */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin/dashboard" element={<AdminLayoutRoute component={AdminDashboard} />} />
        <Route path="/admin/dashboard-settings" element={<AdminLayoutRoute component={AdminDashboardSettings} />} />
        
        {/* STUDENT ROUTES - more specific before :id routes */}
        <Route path="/admin/students/create" element={<AdminLayoutRoute component={AdminStudentCreate} />} />
        <Route path="/admin/students/:id/profile" element={<AdminLayoutRoute component={AdminStudentProfile} />} />
        <Route path="/admin/students/:id/academic" element={<AdminLayoutRoute component={AdminStudentAcademic} />} />
        <Route path="/admin/students/:id/attendance" element={<AdminLayoutRoute component={AdminStudentAttendance} />} />
        <Route path="/admin/students/:id/tuition" element={<AdminLayoutRoute component={AdminStudentTuition} />} />
        <Route path="/admin/students/:id/edit" element={<AdminLayoutRoute component={AdminStudentEdit} />} />
        <Route path="/admin/students/:id" element={<AdminLayoutRoute component={AdminStudentDetails} />} />
        <Route path="/admin/students" element={<AdminLayoutRoute component={AdminStudents} />} />
        
        {/* TEACHER ROUTES - more specific before :id routes */}
        <Route path="/admin/teachers/create" element={<AdminLayoutRoute component={AdminTeacherCreate} />} />
        <Route path="/admin/teachers/:id/profile" element={<AdminLayoutRoute component={AdminTeacherProfile} />} />
        <Route path="/admin/teachers/:id/salary" element={<AdminLayoutRoute component={AdminTeacherSalary} />} />
        <Route path="/admin/teachers/:id/assignments" element={<AdminLayoutRoute component={AdminTeacherAssignments} />} />
        <Route path="/admin/teachers/:id/performance" element={<AdminLayoutRoute component={AdminTeacherPerformance} />} />
        <Route path="/admin/teachers/:id/contracts" element={<AdminLayoutRoute component={AdminTeacherContracts} />} />
        <Route path="/admin/teachers/:id/edit" element={<AdminLayoutRoute component={AdminTeacherEdit} />} />
        <Route path="/admin/teachers/:id" element={<AdminLayoutRoute component={AdminTeacherDetails} />} />
        <Route path="/admin/teachers" element={<AdminLayoutRoute component={AdminTeachers} />} />
        
        {/* CLASS ROUTES - more specific before :id routes */}
        <Route path="/admin/classes/create" element={<AdminLayoutRoute component={AdminClassCreate} />} />
        <Route path="/admin/classes/:id/edit" element={<AdminLayoutRoute component={AdminClassEdit} />} />
        <Route path="/admin/classes/:id/students" element={<AdminLayoutRoute component={AdminClassStudents} />} />
        <Route path="/admin/classes/:id/schedule" element={<AdminLayoutRoute component={AdminClassSchedule} />} />
        <Route path="/admin/classes/:id/statistics" element={<AdminLayoutRoute component={AdminClassStatistics} />} />
        <Route path="/admin/classes/:id" element={<AdminLayoutRoute component={AdminClassDetails} />} />
        <Route path="/admin/classes" element={<AdminLayoutRoute component={AdminClasses} />} />
        
        {/* SUBJECT ROUTES - more specific before :id routes */}
        <Route path="/admin/subjects/create" element={<AdminLayoutRoute component={AdminSubjectCreate} />} />
        <Route path="/admin/subjects/:id/edit" element={<AdminLayoutRoute component={AdminSubjectEdit} />} />
        <Route path="/admin/subjects/:id" element={<AdminLayoutRoute component={AdminSubjectDetails} />} />
        <Route path="/admin/subjects" element={<AdminLayoutRoute component={AdminSubjects} />} />
        
        {/* SCHEDULE ROUTES - more specific before :id routes */}
        <Route path="/admin/schedules/create" element={<AdminLayoutRoute component={AdminScheduleCreate} />} />
        <Route path="/admin/schedules/:id/edit" element={<AdminLayoutRoute component={AdminScheduleEdit} />} />
        <Route path="/admin/schedules/:id" element={<AdminLayoutRoute component={AdminScheduleDetail} />} />
        <Route path="/admin/schedules/calendar" element={<AdminLayoutRoute component={AdminCalendarPage} />} />
        <Route path="/admin/schedules/exams" element={<AdminLayoutRoute component={AdminExamSchedules} />} />
        <Route path="/admin/schedules/events" element={<AdminLayoutRoute component={AdminEventSchedules} />} />
        <Route path="/admin/schedules/rooms" element={<AdminLayoutRoute component={AdminRoomManagement} />} />
        <Route path="/admin/schedules/conflicts" element={<AdminLayoutRoute component={AdminConflictDetection} />} />
        <Route path="/admin/schedules" element={<AdminLayoutRoute component={AdminSchedules} />} />
        <Route path="/admin/teacher-schedules" element={<AdminLayoutRoute component={AdminTeacherSchedules} />} />
        <Route path="/admin/student-schedules" element={<AdminLayoutRoute component={AdminStudentSchedules} />} />
        <Route path="/admin/grades/reports" element={<AdminLayoutRoute component={AdminGradeReports} />} />
        <Route path="/admin/grades/transcripts" element={<AdminLayoutRoute component={AdminTranscriptManagement} />} />
        <Route path="/admin/grades" element={<AdminLayoutRoute component={AdminGrades} />} />
        
        {/* FINANCE ROUTES */}
        <Route path="/admin/finance/scholarships" element={<AdminLayoutRoute component={AdminScholarshipManagement} />} />
        <Route path="/admin/finance/discounts" element={<AdminLayoutRoute component={AdminDiscountManagement} />} />
        <Route path="/admin/finance/debts" element={<AdminLayoutRoute component={AdminDebtManagement} />} />
        <Route path="/admin/finance/debts/:id" element={<AdminLayoutRoute component={AdminDebtDetail} />} />
        <Route path="/admin/finance/revenue" element={<AdminLayoutRoute component={AdminRevenueManagement} />} />
        <Route path="/admin/finance/expenses" element={<AdminLayoutRoute component={AdminExpenseManagement} />} />
        <Route path="/admin/finance/reports" element={<AdminLayoutRoute component={AdminFinancialReports} />} />
        <Route path="/admin/finance/settings" element={<AdminLayoutRoute component={AdminFinanceSettings} />} />
        <Route path="/admin/finance" element={<AdminLayoutRoute component={AdminFinance} />} />
        <Route path="/admin/tuition" element={<AdminLayoutRoute component={AdminTuition} />} />

        {/* ASSET ROUTES */}
        <Route path="/admin/assets/create" element={<AdminLayoutRoute component={AdminAssetCreate} />} />
        <Route path="/admin/assets/:id/edit" element={<AdminLayoutRoute component={AdminAssetEdit} />} />
        <Route path="/admin/assets/:id" element={<AdminLayoutRoute component={AdminAssetDetail} />} />
        <Route path="/admin/assets/list" element={<AdminLayoutRoute component={AdminAssetList} />} />
        <Route path="/admin/assets" element={<AdminLayoutRoute component={AdminAssetDashboard} />} />

        {/* FACILITIES ROUTES */}
        <Route path="/admin/facilities/create" element={<AdminLayoutRoute component={AdminFacilityCreate} />} />
        <Route path="/admin/facilities/:id/edit" element={<AdminLayoutRoute component={AdminFacilityEdit} />} />
        <Route path="/admin/facilities/:id" element={<AdminLayoutRoute component={AdminFacilityDetail} />} />
        <Route path="/admin/facilities" element={<AdminLayoutRoute component={AdminFacilities} />} />

        {/* MAINTENANCE ROUTES */}
        <Route path="/admin/maintenance/create" element={<AdminLayoutRoute component={AdminMaintenanceCreate} />} />
        <Route path="/admin/maintenance/:id" element={<AdminLayoutRoute component={AdminMaintenanceDetail} />} />
        <Route path="/admin/maintenance" element={<AdminLayoutRoute component={AdminMaintenanceList} />} />

        {/* INVENTORY ROUTES */}
        <Route path="/admin/inventory/create" element={<AdminLayoutRoute component={AdminInventoryCreate} />} />
        <Route path="/admin/inventory/:id" element={<AdminLayoutRoute component={AdminInventoryDetail} />} />
        <Route path="/admin/inventory" element={<AdminLayoutRoute component={AdminInventoryList} />} />

        {/* ASSET ALLOCATIONS */}
        <Route path="/admin/asset-allocations" element={<AdminLayoutRoute component={AdminAssetAllocations} />} />

        {/* ASSET REPORTS */}
        <Route path="/admin/asset-reports" element={<AdminLayoutRoute component={AdminAssetReports} />} />

        {/* INFRASTRUCTURE */}
        <Route path="/admin/infrastructure" element={<AdminLayoutRoute component={AdminInfrastructure} />} />

        <Route path="/admin/library/digital" element={<AdminLayoutRoute component={AdminLibraryDigital} />} />
        <Route path="/admin/library/borrowings/:id" element={<AdminLayoutRoute component={AdminLibraryBorrowingDetail} />} />
        <Route path="/admin/library/borrowings" element={<AdminLayoutRoute component={AdminLibraryBorrowings} />} />
        <Route path="/admin/library/returns" element={<AdminLayoutRoute component={AdminLibraryReturns} />} />
        <Route path="/admin/library/fines" element={<AdminLayoutRoute component={AdminLibraryFines} />} />
        <Route path="/admin/library/reports" element={<AdminLayoutRoute component={AdminLibraryReports} />} />
        <Route path="/admin/library" element={<AdminLayoutRoute component={AdminLibrary} />} />

        {/* CURRICULUM ROUTES - more specific before :id routes */}
        <Route path="/admin/curriculum/create" element={<AdminLayoutRoute component={AdminCurriculumCreate} />} />
        <Route path="/admin/curriculum/:id/edit" element={<AdminLayoutRoute component={AdminCurriculumEdit} />} />
        <Route path="/admin/curriculum/:id" element={<AdminLayoutRoute component={AdminCurriculumDetails} />} />
        <Route path="/admin/curriculum" element={<AdminLayoutRoute component={AdminCurriculum} />} />
        
        <Route path="/admin/teaching-assignments" element={<AdminLayoutRoute component={AdminTeachingAssignments} />} />
        
        {/* COMMUNICATION ROUTES */}
        <Route path="/admin/notifications" element={<AdminLayoutRoute component={AdminNotificationList} />} />
        <Route path="/admin/notifications/create" element={<AdminLayoutRoute component={AdminNotificationCreate} />} />
        <Route path="/admin/notifications/:id" element={<AdminLayoutRoute component={AdminNotificationDetail} />} />
        <Route path="/admin/messages" element={<AdminLayoutRoute component={AdminMessageCenter} />} />
        <Route path="/admin/support" element={<AdminLayoutRoute component={AdminSupportDashboard} />} />
        <Route path="/admin/support/:id" element={<AdminLayoutRoute component={AdminSupportTicketDetail} />} />
        <Route path="/admin/activities" element={<AdminLayoutRoute component={AdminActivityList} />} />
        <Route path="/admin/activities/create" element={<AdminLayoutRoute component={AdminActivityCreate} />} />
        <Route path="/admin/activities/:id" element={<AdminLayoutRoute component={AdminActivityDetail} />} />
        <Route path="/admin/events" element={<AdminLayoutRoute component={AdminEventList} />} />
        <Route path="/admin/clubs" element={<AdminLayoutRoute component={AdminClubList} />} />
        <Route path="/admin/clubs/:id" element={<AdminLayoutRoute component={AdminClubDetail} />} />
        <Route path="/admin/forum" element={<AdminLayoutRoute component={AdminForumDashboard} />} />
        <Route path="/admin/forum/:id" element={<AdminLayoutRoute component={AdminForumPostDetail} />} />
        <Route path="/admin/surveys" element={<AdminLayoutRoute component={AdminSurveyList} />} />
        <Route path="/admin/surveys/create" element={<AdminLayoutRoute component={AdminSurveyCreate} />} />
        <Route path="/admin/surveys/:id/results" element={<AdminLayoutRoute component={AdminSurveyResults} />} />
        <Route path="/admin/communication" element={<AdminLayoutRoute component={AdminCommunicationDashboard} />} />
        
        <Route path="/admin/reports" element={<AdminLayoutRoute component={AdminReports} />} />
        <Route path="/admin/staff" element={<AdminLayoutRoute component={AdminStaff} />} />
        <Route path="/admin/settings" element={<AdminLayoutRoute component={AdminSettings} />} />

        {/* TEACHER ROUTES */}
        <Route path="/teacher/dashboard" element={<TeacherLayoutRoute component={TeacherDashboard} />} />
        <Route path="/teacher/profile" element={<TeacherLayoutRoute component={TeacherProfile} />} />
        <Route path="/teacher/students" element={<TeacherLayoutRoute component={TeacherStudents} />} />
        <Route path="/teacher/grades" element={<TeacherLayoutRoute component={TeacherGrades} />} />
        <Route path="/teacher/schedule" element={<TeacherLayoutRoute component={TeacherSchedule} />} />
        <Route path="/teacher/materials" element={<TeacherLayoutRoute component={TeacherMaterials} />} />
        <Route path="/teacher/tests" element={<TeacherLayoutRoute component={TeacherTests} />} />
        <Route path="/teacher/activities" element={<TeacherLayoutRoute component={TeacherActivitiesNew} />} />
        <Route path="/teacher/notifications" element={<TeacherLayoutRoute component={TeacherNotificationsNew} />} />
        <Route path="/teacher/messages" element={<TeacherLayoutRoute component={TeacherMessages} />} />
        <Route path="/teacher/support" element={<TeacherLayoutRoute component={TeacherSupportNew} />} />
        <Route path="/teacher/assets" element={<TeacherLayoutRoute component={TeacherAssets} />} />

        {/* STUDENT ROUTES */}
        <Route path="/student/dashboard" element={<StudentLayoutRoute component={StudentDashboard} />} />
        <Route path="/student/profile" element={<StudentLayoutRoute component={StudentProfile} />} />
        <Route path="/student/academic-result" element={<StudentLayoutRoute component={StudentAcademicResult} />} />
        <Route path="/student/transcript" element={<StudentLayoutRoute component={StudentTranscript} />} />
        <Route path="/student/performance" element={<StudentLayoutRoute component={StudentPerformance} />} />
        <Route path="/student/schedule" element={<StudentLayoutRoute component={StudentSchedule} />} />
        <Route path="/student/materials" element={<StudentLayoutRoute component={StudentMaterials} />} />
        <Route path="/student/activities" element={<StudentLayoutRoute component={StudentActivities} />} />
        <Route path="/student/notifications" element={<StudentLayoutRoute component={StudentNotifications} />} />
        <Route path="/student/support" element={<StudentLayoutRoute component={StudentSupport} />} />
        <Route path="/student/tuition" element={<StudentLayoutRoute component={StudentTuition} />} />
        <Route path="/student/payments" element={<StudentLayoutRoute component={StudentPayments} />} />
        <Route path="/student/invoices" element={<StudentLayoutRoute component={StudentInvoices} />} />
        <Route path="/student/receipts" element={<StudentLayoutRoute component={StudentReceipts} />} />
        <Route path="/student/library/digital" element={<StudentLayoutRoute component={StudentLibraryDigital} />} />
        <Route path="/student/library/history" element={<StudentLayoutRoute component={StudentLibraryHistory} />} />
        <Route path="/student/library/borrowed" element={<StudentLayoutRoute component={StudentLibraryBorrowed} />} />
        <Route path="/student/library/books" element={<StudentLayoutRoute component={StudentLibraryBooks} />} />
        <Route path="/student/library" element={<StudentLayoutRoute component={StudentLibrary} />} />

        {/* ERROR ROUTES */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
