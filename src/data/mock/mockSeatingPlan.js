// mockSeatingPlan.js - Sơ đồ chỗ ngồi (30+ records)
// Relationships: linked to classes (classId), students (studentId)
// Each class has up to 40 students in 8x5 grid (8 rows, 5 columns)

export const mockSeatingPlan = [
  // Lop 10A1 - 40 students
  { id: 'seat_10a1_01', classId: 'lop10a1', studentId: 'hs001', row: 1, col: 1, seatNumber: 1, positionType: 'window' },
  { id: 'seat_10a1_02', classId: 'lop10a1', studentId: 'hs002', row: 1, col: 2, seatNumber: 2, positionType: 'middle' },
  { id: 'seat_10a1_03', classId: 'lop10a1', studentId: 'hs003', row: 1, col: 3, seatNumber: 3, positionType: 'middle' },
  { id: 'seat_10a1_04', classId: 'lop10a1', studentId: 'hs004', row: 1, col: 4, seatNumber: 4, positionType: 'middle' },
  { id: 'seat_10a1_05', classId: 'lop10a1', studentId: 'hs005', row: 1, col: 5, seatNumber: 5, positionType: 'aisle' },
  { id: 'seat_10a1_06', classId: 'lop10a1', studentId: null, row: 2, col: 1, seatNumber: 6, positionType: 'window' },
  { id: 'seat_10a1_07', classId: 'lop10a1', studentId: null, row: 2, col: 2, seatNumber: 7, positionType: 'middle' },
  { id: 'seat_10a1_08', classId: 'lop10a1', studentId: null, row: 2, col: 3, seatNumber: 8, positionType: 'middle' },
  { id: 'seat_10a1_09', classId: 'lop10a1', studentId: null, row: 2, col: 4, seatNumber: 9, positionType: 'middle' },
  { id: 'seat_10a1_10', classId: 'lop10a1', studentId: null, row: 2, col: 5, seatNumber: 10, positionType: 'aisle' },

  // Lop 10A2 - 35 students
  { id: 'seat_10a2_01', classId: 'lop10a2', studentId: 'hs006', row: 1, col: 1, seatNumber: 1, positionType: 'window' },
  { id: 'seat_10a2_02', classId: 'lop10a2', studentId: 'hs007', row: 1, col: 2, seatNumber: 2, positionType: 'middle' },
  { id: 'seat_10a2_03', classId: 'lop10a2', studentId: 'hs008', row: 1, col: 3, seatNumber: 3, positionType: 'middle' },
  { id: 'seat_10a2_04', classId: 'lop10a2', studentId: 'hs009', row: 1, col: 4, seatNumber: 4, positionType: 'middle' },
  { id: 'seat_10a2_05', classId: 'lop10a2', studentId: 'hs010', row: 1, col: 5, seatNumber: 5, positionType: 'aisle' },
  { id: 'seat_10a2_06', classId: 'lop10a2', studentId: null, row: 2, col: 1, seatNumber: 6, positionType: 'window' },
  { id: 'seat_10a2_07', classId: 'lop10a2', studentId: null, row: 2, col: 2, seatNumber: 7, positionType: 'middle' },
  { id: 'seat_10a2_08', classId: 'lop10a2', studentId: null, row: 2, col: 3, seatNumber: 8, positionType: 'middle' },
  { id: 'seat_10a2_09', classId: 'lop10a2', studentId: null, row: 2, col: 4, seatNumber: 9, positionType: 'middle' },
  { id: 'seat_10a2_10', classId: 'lop10a2', studentId: null, row: 2, col: 5, seatNumber: 10, positionType: 'aisle' },

  // Lop 10A3 - 38 students
  { id: 'seat_10a3_01', classId: 'lop10a3', studentId: 'hs011', row: 1, col: 1, seatNumber: 1, positionType: 'window' },
  { id: 'seat_10a3_02', classId: 'lop10a3', studentId: 'hs012', row: 1, col: 2, seatNumber: 2, positionType: 'middle' },
  { id: 'seat_10a3_03', classId: 'lop10a3', studentId: 'hs013', row: 1, col: 3, seatNumber: 3, positionType: 'middle' },
  { id: 'seat_10a3_04', classId: 'lop10a3', studentId: 'hs014', row: 1, col: 4, seatNumber: 4, positionType: 'middle' },
  { id: 'seat_10a3_05', classId: 'lop10a3', studentId: 'hs015', row: 1, col: 5, seatNumber: 5, positionType: 'aisle' },
  { id: 'seat_10a3_06', classId: 'lop10a3', studentId: null, row: 2, col: 1, seatNumber: 6, positionType: 'window' },
  { id: 'seat_10a3_07', classId: 'lop10a3', studentId: null, row: 2, col: 2, seatNumber: 7, positionType: 'middle' },
  { id: 'seat_10a3_08', classId: 'lop10a3', studentId: null, row: 2, col: 3, seatNumber: 8, positionType: 'middle' },
  { id: 'seat_10a3_09', classId: 'lop10a3', studentId: null, row: 2, col: 4, seatNumber: 9, positionType: 'middle' },
  { id: 'seat_10a3_10', classId: 'lop10a3', studentId: null, row: 2, col: 5, seatNumber: 10, positionType: 'aisle' },

  // Lop 11A1 - 42 students
  { id: 'seat_11a1_01', classId: 'lop11a1', studentId: 'hs031', row: 1, col: 1, seatNumber: 1, positionType: 'window' },
  { id: 'seat_11a1_02', classId: 'lop11a1', studentId: 'hs032', row: 1, col: 2, seatNumber: 2, positionType: 'middle' },
  { id: 'seat_11a1_03', classId: 'lop11a1', studentId: 'hs033', row: 1, col: 3, seatNumber: 3, positionType: 'middle' },
  { id: 'seat_11a1_04', classId: 'lop11a1', studentId: 'hs034', row: 1, col: 4, seatNumber: 4, positionType: 'middle' },
  { id: 'seat_11a1_05', classId: 'lop11a1', studentId: 'hs035', row: 1, col: 5, seatNumber: 5, positionType: 'aisle' },
  { id: 'seat_11a1_06', classId: 'lop11a1', studentId: null, row: 2, col: 1, seatNumber: 6, positionType: 'window' },
  { id: 'seat_11a1_07', classId: 'lop11a1', studentId: null, row: 2, col: 2, seatNumber: 7, positionType: 'middle' },
  { id: 'seat_11a1_08', classId: 'lop11a1', studentId: null, row: 2, col: 3, seatNumber: 8, positionType: 'middle' },
  { id: 'seat_11a1_09', classId: 'lop11a1', studentId: null, row: 2, col: 4, seatNumber: 9, positionType: 'middle' },
  { id: 'seat_11a1_10', classId: 'lop11a1', studentId: null, row: 2, col: 5, seatNumber: 10, positionType: 'aisle' },

  // Lop 12A1 - 40 students
  { id: 'seat_12a1_01', classId: 'lop12a1', studentId: 'hs061', row: 1, col: 1, seatNumber: 1, positionType: 'window' },
  { id: 'seat_12a1_02', classId: 'lop12a1', studentId: 'hs062', row: 1, col: 2, seatNumber: 2, positionType: 'middle' },
  { id: 'seat_12a1_03', classId: 'lop12a1', studentId: 'hs063', row: 1, col: 3, seatNumber: 3, positionType: 'middle' },
  { id: 'seat_12a1_04', classId: 'lop12a1', studentId: 'hs064', row: 1, col: 4, seatNumber: 4, positionType: 'middle' },
  { id: 'seat_12a1_05', classId: 'lop12a1', studentId: 'hs065', row: 1, col: 5, seatNumber: 5, positionType: 'aisle' },
  { id: 'seat_12a1_06', classId: 'lop12a1', studentId: null, row: 2, col: 1, seatNumber: 6, positionType: 'window' },
  { id: 'seat_12a1_07', classId: 'lop12a1', studentId: null, row: 2, col: 2, seatNumber: 7, positionType: 'middle' },
  { id: 'seat_12a1_08', classId: 'lop12a1', studentId: null, row: 2, col: 3, seatNumber: 8, positionType: 'middle' },
  { id: 'seat_12a1_09', classId: 'lop12a1', studentId: null, row: 2, col: 4, seatNumber: 9, positionType: 'middle' },
  { id: 'seat_12a1_10', classId: 'lop12a1', studentId: null, row: 2, col: 5, seatNumber: 10, positionType: 'aisle' },

  // Lop 12A2 - 38 students
  { id: 'seat_12a2_01', classId: 'lop12a2', studentId: 'hs066', row: 1, col: 1, seatNumber: 1, positionType: 'window' },
  { id: 'seat_12a2_02', classId: 'lop12a2', studentId: 'hs067', row: 1, col: 2, seatNumber: 2, positionType: 'middle' },
  { id: 'seat_12a2_03', classId: 'lop12a2', studentId: 'hs068', row: 1, col: 3, seatNumber: 3, positionType: 'middle' },
  { id: 'seat_12a2_04', classId: 'lop12a2', studentId: 'hs069', row: 1, col: 4, seatNumber: 4, positionType: 'middle' },
  { id: 'seat_12a2_05', classId: 'lop12a2', studentId: 'hs070', row: 1, col: 5, seatNumber: 5, positionType: 'aisle' },
  { id: 'seat_12a2_06', classId: 'lop12a2', studentId: null, row: 2, col: 1, seatNumber: 6, positionType: 'window' },
  { id: 'seat_12a2_07', classId: 'lop12a2', studentId: null, row: 2, col: 2, seatNumber: 7, positionType: 'middle' },
  { id: 'seat_12a2_08', classId: 'lop12a2', studentId: null, row: 2, col: 3, seatNumber: 8, positionType: 'middle' },
  { id: 'seat_12a2_09', classId: 'lop12a2', studentId: null, row: 2, col: 4, seatNumber: 9, positionType: 'middle' },
  { id: 'seat_12a2_10', classId: 'lop12a2', studentId: null, row: 2, col: 5, seatNumber: 10, positionType: 'aisle' },
];

export default mockSeatingPlan;
