// mockClassStatistics.js - Thong ke lop hoc

export const mockClassStatistics = [
  {
    classId: 'lop10a1',
    statistics: {
      totalStudents: 5,
      maleCount: 3,
      femaleCount: 2,
      averageScore: 8.5,
      attendanceRate: 96.5,
      scoreDistribution: {
        excellent: 2,
        good: 2,
        fair: 1,
        average: 0,
        poor: 0,
      },
      monthlyTrend: [7.8, 8.0, 8.2, 8.3, 8.5],
    },
  },
  {
    classId: 'lop10a2',
    statistics: {
      totalStudents: 5,
      maleCount: 2,
      femaleCount: 3,
      averageScore: 7.7,
      attendanceRate: 94.2,
      scoreDistribution: {
        excellent: 1,
        good: 2,
        fair: 2,
        average: 0,
        poor: 0,
      },
      monthlyTrend: [7.2, 7.4, 7.5, 7.6, 7.7],
    },
  },
  {
    classId: 'lop10a3',
    statistics: {
      totalStudents: 5,
      maleCount: 2,
      femaleCount: 3,
      averageScore: 8.1,
      attendanceRate: 95.8,
      scoreDistribution: {
        excellent: 1,
        good: 3,
        fair: 1,
        average: 0,
        poor: 0,
      },
      monthlyTrend: [7.5, 7.8, 8.0, 8.0, 8.1],
    },
  },
  {
    classId: 'lop11a1',
    statistics: {
      totalStudents: 5,
      maleCount: 3,
      femaleCount: 2,
      averageScore: 8.2,
      attendanceRate: 97.1,
      scoreDistribution: {
        excellent: 2,
        good: 2,
        fair: 1,
        average: 0,
        poor: 0,
      },
      monthlyTrend: [7.6, 7.9, 8.1, 8.2, 8.2],
    },
  },
  {
    classId: 'lop12a1',
    statistics: {
      totalStudents: 5,
      maleCount: 3,
      femaleCount: 2,
      averageScore: 8.8,
      attendanceRate: 98.2,
      scoreDistribution: {
        excellent: 3,
        good: 2,
        fair: 0,
        average: 0,
        poor: 0,
      },
      monthlyTrend: [8.2, 8.4, 8.6, 8.7, 8.8],
    },
  },
];

export const mockClassActivities = [
  {
    classId: 'lop10a1',
    activities: [
      {
        id: 'act001',
        type: 'create',
        title: 'Tao lop hoc',
        description: 'Lop 10A1 duoc tao moi trong nam hoc 2025-2026',
        date: '2025-09-01',
        details: {
          'Nam hoc': '2025-2026',
          'Nguoi tao': 'Admin',
        },
      },
      {
        id: 'act002',
        type: 'teacher_change',
        title: 'Thay doi giao vien chu nhiem',
        description: 'Giao vien chu nhiem duoc thay doi tu GV cu sang GV moi',
        date: '2025-10-15',
        details: {
          'GV cu': 'Nguyen Van A',
          'GV moi': 'Nguyen Thi Mai',
        },
      },
      {
        id: 'act003',
        type: 'student_transfer',
        title: 'Chuyen hoc sinh',
        description: 'Mot hoc sinh duoc chuyen tu lop khac sang lop nay',
        date: '2025-11-20',
        details: {
          'Hoc sinh': 'Tran Van B',
          'Lop cu': '10A2',
        },
      },
      {
        id: 'act004',
        type: 'room_change',
        title: 'Thay doi phong hoc',
        description: 'Lop duoc chuyen sang phong hoc moi',
        date: '2026-01-10',
        details: {
          'Phong cu': '101',
          'Phong moi': '201',
        },
      },
    ],
  },
];

export default mockClassStatistics;
