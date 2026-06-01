import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { storage } from '../utils/storage';
import { mockClasses } from '../data/mock/mockClasses';
import { mockSubjects } from '../data/mock/mockSubjects';
import { mockStudents } from '../data/mock/mockStudents';
import { mockTeachers } from '../data/mock/mockTeachers';
import { mockScores } from '../data/mock/mockScores';
import { mockSchedules } from '../data/mock/mockSchedules';
import { mockLibrary } from '../data/mock/mockLibrary';
import { mockTuition } from '../data/mock/mockTuition';
import { mockFinance } from '../data/mock/mockFinance';
import { mockAssets } from '../data/mock/mockAssets';
import { mockFacilities } from '../data/mock/mockFacilities';
import { mockActivities } from '../data/mock/mockActivities';
import { mockNotifications } from '../data/mock/mockNotifications';
import { mockReports } from '../data/mock/mockReports';
import { mockSupportTickets } from '../data/mock/mockSupportTickets';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [classes, setClasses] = useState(() => storage.get('classes') || mockClasses);
  const [subjects, setSubjects] = useState(() => storage.get('subjects') || mockSubjects);
  const [students, setStudents] = useState(() => storage.get('students') || mockStudents);
  const [teachers, setTeachers] = useState(() => storage.get('teachers') || mockTeachers);
  const [scores, setScores] = useState(() => storage.get('scores') || mockScores);
  const [schedules, setSchedules] = useState(() => storage.get('schedules') || mockSchedules);
  const [library, setLibrary] = useState(() => storage.get('library') || mockLibrary);
  const [tuition, setTuition] = useState(() => storage.get('tuition') || mockTuition);
  const [finance, setFinance] = useState(() => storage.get('finance') || mockFinance);
  const [assets, setAssets] = useState(() => storage.get('assets') || mockAssets);
  const [facilities, setFacilities] = useState(() => storage.get('facilities') || mockFacilities);
  const [activities, setActivities] = useState(() => storage.get('activities') || mockActivities);
  const [notifications, setNotifications] = useState(() => storage.get('notifications') || mockNotifications);
  const [reports, setReports] = useState(() => storage.get('reports') || mockReports);
  const [supportTickets, setSupportTickets] = useState(() => storage.get('supportTickets') || mockSupportTickets);

  useEffect(() => { storage.set('classes', classes); }, [classes]);
  useEffect(() => { storage.set('subjects', subjects); }, [subjects]);
  useEffect(() => { storage.set('students', students); }, [students]);
  useEffect(() => { storage.set('teachers', teachers); }, [teachers]);
  useEffect(() => { storage.set('scores', scores); }, [scores]);
  useEffect(() => { storage.set('schedules', schedules); }, [schedules]);
  useEffect(() => { storage.set('library', library); }, [library]);
  useEffect(() => { storage.set('tuition', tuition); }, [tuition]);
  useEffect(() => { storage.set('finance', finance); }, [finance]);
  useEffect(() => { storage.set('assets', assets); }, [assets]);
  useEffect(() => { storage.set('facilities', facilities); }, [facilities]);
  useEffect(() => { storage.set('activities', activities); }, [activities]);
  useEffect(() => { storage.set('notifications', notifications); }, [notifications]);
  useEffect(() => { storage.set('reports', reports); }, [reports]);
  useEffect(() => { storage.set('supportTickets', supportTickets); }, [supportTickets]);

  // Student CRUD
  const addStudent = useCallback((student) => {
    setStudents(prev => [...prev, { ...student, id: student.id || `hs${Date.now()}` }]);
  }, []);
  const updateStudent = useCallback((id, updates) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);
  const deleteStudent = useCallback((id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  }, []);

  // Teacher CRUD
  const addTeacher = useCallback((teacher) => {
    setTeachers(prev => [...prev, { ...teacher, id: teacher.id || `gv${Date.now()}` }]);
  }, []);
  const updateTeacher = useCallback((id, updates) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);
  const deleteTeacher = useCallback((id) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  }, []);

  // Subject CRUD
  const addSubject = useCallback((subject) => {
    setSubjects(prev => [...prev, { ...subject, id: subject.id || `subj${Date.now()}` }]);
  }, []);
  const updateSubject = useCallback((id, updates) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  // Class CRUD
  const addClass = useCallback((cls) => {
    setClasses(prev => [...prev, { ...cls, id: cls.id || `lop${Date.now()}` }]);
  }, []);
  const updateClass = useCallback((id, updates) => {
    setClasses(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);
  const deleteClass = useCallback((id) => {
    setClasses(prev => prev.filter(c => c.id !== id));
  }, []);

  // Score CRUD
  const addScore = useCallback((score) => {
    setScores(prev => [...prev, { ...score, id: score.id || Date.now() }]);
  }, []);
  const updateScore = useCallback((id, updates) => {
    setScores(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  // Schedule CRUD
  const addSchedule = useCallback((schedule) => {
    setSchedules(prev => [...prev, { ...schedule, id: schedule.id || `sc${Date.now()}` }]);
  }, []);
  const updateSchedule = useCallback((id, updates) => {
    setSchedules(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  // Tuition CRUD
  const addTuition = useCallback((tuitionItem) => {
    setTuition(prev => [...prev, { ...tuitionItem, id: tuitionItem.id || `tu${Date.now()}` }]);
  }, []);
  const updateTuition = useCallback((id, updates) => {
    setTuition(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  // Finance CRUD
  const addFinance = useCallback((fin) => {
    setFinance(prev => [...prev, { ...fin, id: fin.id || `fin${Date.now()}` }]);
  }, []);

  // Library CRUD
  const addBook = useCallback((book) => {
    setLibrary(prev => [...prev, { ...book, id: book.id || `book${Date.now()}` }]);
  }, []);
  const updateBook = useCallback((id, updates) => {
    setLibrary(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  }, []);

  // Notification CRUD
  const addNotification = useCallback((notif) => {
    setNotifications(prev => [{ ...notif, id: `not${Date.now()}`, createdAt: new Date().toISOString(), isRead: false }, ...prev]);
  }, []);
  const markAsRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }, []);

  // Support Ticket CRUD
  const addSupportTicket = useCallback((ticket) => {
    setSupportTickets(prev => [...prev, { ...ticket, id: `tk${Date.now()}` }]);
  }, []);
  const updateSupportTicket = useCallback((id, updates) => {
    setSupportTickets(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  // Reset to initial data
  const resetData = useCallback(() => {
    setClasses(mockClasses);
    setSubjects(mockSubjects);
    setStudents(mockStudents);
    setTeachers(mockTeachers);
    setScores(mockScores);
    setSchedules(mockSchedules);
    setLibrary(mockLibrary);
    setTuition(mockTuition);
    setFinance(mockFinance);
    setAssets(mockAssets);
    setFacilities(mockFacilities);
    setActivities(mockActivities);
    setNotifications(mockNotifications);
    setReports(mockReports);
    setSupportTickets(mockSupportTickets);
  }, []);

  const value = {
    // Data
    classes, subjects, students, teachers,
    scores, schedules, library, tuition,
    finance, assets, facilities,
    activities, notifications, reports, supportTickets,
    // Student actions
    addStudent, updateStudent, deleteStudent,
    // Teacher actions
    addTeacher, updateTeacher, deleteTeacher,
    // Subject actions
    addSubject, updateSubject,
    // Class actions
    addClass, updateClass, deleteClass,
    // Score actions
    addScore, updateScore,
    // Schedule actions
    addSchedule, updateSchedule,
    // Tuition actions
    addTuition, updateTuition,
    // Finance actions
    addFinance,
    // Library actions
    addBook, updateBook,
    // Notification actions
    addNotification, markAsRead, markAllAsRead,
    // Support Ticket actions
    addSupportTicket, updateSupportTicket,
    // Reset
    resetData,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};

export default DataContext;
