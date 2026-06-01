// mockRoomSchedules.js - Lịch sử dụng phòng
// Fields: id, roomId, scheduleId, date, startTime, endTime, purpose ('teaching' | 'exam' | 'event' | 'meeting')

export const mockRoomSchedules = [
  // Hội trường A
  { id: 'rs001', roomId: 'HT01', roomName: 'Hội trường A', scheduleId: 'sc001', scheduleRef: '10A1 - Toán', date: '2025-11-10', startTime: '07:00', endTime: '12:00', purpose: 'teaching' },
  { id: 'rs002', roomId: 'HT01', roomName: 'Hội trường A', scheduleId: 'ex001', scheduleRef: 'Thi giữa kỳ Toán 10A1', date: '2025-11-15', startTime: '07:00', endTime: '08:30', purpose: 'exam' },
  { id: 'rs003', roomId: 'HT01', roomName: 'Hội trường A', scheduleId: 'ex009', scheduleRef: 'Thi giữa kỳ Toán 11A1', date: '2025-11-15', startTime: '10:00', endTime: '11:30', purpose: 'exam' },
  { id: 'rs004', roomId: 'HT01', roomName: 'Hội trường A', scheduleId: 'ex021', scheduleRef: 'Thi cuối kỳ Toán 11A1', date: '2025-12-20', startTime: '10:00', endTime: '13:00', purpose: 'exam' },
  { id: 'rs005', roomId: 'HT01', roomName: 'Hội trường A', scheduleId: 'ex011', scheduleRef: 'Thi cuối kỳ Toán 10A1', date: '2025-12-20', startTime: '07:00', endTime: '10:00', purpose: 'exam' },
  { id: 'rs006', roomId: 'HT01', roomName: 'Hội trường A', scheduleId: 'ev001', scheduleRef: 'Họp phụ huynh', date: '2025-12-15', startTime: '14:00', endTime: '17:00', purpose: 'event' },
  { id: 'rs007', roomId: 'HT01', roomName: 'Hội trường A', scheduleId: 'mt001', scheduleRef: 'Họp Ban giám hiệu', date: '2025-11-20', startTime: '14:00', endTime: '16:00', purpose: 'meeting' },

  // Phòng 101
  { id: 'rs008', roomId: '101', roomName: 'Phòng 101', scheduleId: 'sc001', scheduleRef: '10A1 - Toán', date: '2025-11-10', startTime: '07:00', endTime: '07:45', purpose: 'teaching' },
  { id: 'rs009', roomId: '101', roomName: 'Phòng 101', scheduleId: 'sc003', scheduleRef: '10A1 - Văn', date: '2025-11-10', startTime: '08:40', endTime: '09:25', purpose: 'teaching' },
  { id: 'rs010', roomId: '101', roomName: 'Phòng 101', scheduleId: 'sc007', scheduleRef: '10A1 - Văn', date: '2025-11-11', startTime: '07:00', endTime: '07:45', purpose: 'teaching' },
  { id: 'rs011', roomId: '101', roomName: 'Phòng 101', scheduleId: 'sc008', scheduleRef: '10A1 - Toán', date: '2025-11-11', startTime: '07:50', endTime: '08:35', purpose: 'teaching' },
  { id: 'rs012', roomId: '101', roomName: 'Phòng 101', scheduleId: 'sc013', scheduleRef: '10A1 - Toán', date: '2025-11-12', startTime: '07:00', endTime: '07:45', purpose: 'teaching' },

  // Phòng 102
  { id: 'rs013', roomId: '102', roomName: 'Phòng 102', scheduleId: 'sc002', scheduleRef: '10A1 - Lý', date: '2025-11-10', startTime: '07:50', endTime: '08:35', purpose: 'teaching' },
  { id: 'rs014', roomId: '102', roomName: 'Phòng 102', scheduleId: 'ex006', scheduleRef: 'Thi giữa kỳ Lý 10A1', date: '2025-11-18', startTime: '07:00', endTime: '08:30', purpose: 'exam' },
  { id: 'rs015', roomId: '102', roomName: 'Phòng 102', scheduleId: 'ex015', scheduleRef: 'Thi cuối kỳ Lý 10A1', date: '2025-12-23', startTime: '07:00', endTime: '09:00', purpose: 'exam' },
  { id: 'rs016', roomId: '102', roomName: 'Phòng 102', scheduleId: 'sc032', scheduleRef: '11A1 - Lý', date: '2025-11-10', startTime: '07:50', endTime: '08:35', purpose: 'teaching' },
  { id: 'rs017', roomId: '102', roomName: 'Phòng 102', scheduleId: 'sc039', scheduleRef: '11A1 - Lý', date: '2025-11-11', startTime: '08:40', endTime: '09:25', purpose: 'teaching' },

  // Phòng 105 (Tiếng Anh)
  { id: 'rs018', roomId: '105', roomName: 'Phòng 105', scheduleId: 'sc004', scheduleRef: '10A1 - Anh', date: '2025-11-10', startTime: '09:45', endTime: '10:30', purpose: 'teaching' },
  { id: 'rs019', roomId: '105', roomName: 'Phòng 105', scheduleId: 'ex005', scheduleRef: 'Thi giữa kỳ Anh 10A1', date: '2025-11-17', startTime: '07:00', endTime: '08:00', purpose: 'exam' },
  { id: 'rs020', roomId: '105', roomName: 'Phòng 105', scheduleId: 'sc011', scheduleRef: '10A1 - Anh', date: '2025-11-11', startTime: '10:35', endTime: '11:20', purpose: 'teaching' },
  { id: 'rs021', roomId: '105', roomName: 'Phòng 105', scheduleId: 'sc021', scheduleRef: '10A1 - Anh', date: '2025-11-13', startTime: '08:40', endTime: '09:25', purpose: 'teaching' },

  // Phòng 303 (Hóa)
  { id: 'rs022', roomId: '303', roomName: 'Phòng 303', scheduleId: 'sc005', scheduleRef: '10A1 - Hóa', date: '2025-11-10', startTime: '10:35', endTime: '11:20', purpose: 'teaching' },
  { id: 'rs023', roomId: '303', roomName: 'Phòng 303', scheduleId: 'ex007', scheduleRef: 'Thi giữa kỳ Hóa 10A1', date: '2025-11-19', startTime: '07:00', endTime: '08:30', purpose: 'exam' },
  { id: 'rs024', roomId: '303', roomName: 'Phòng 303', scheduleId: 'ex016', scheduleRef: 'Thi cuối kỳ Hóa 10A1', date: '2025-12-24', startTime: '07:00', endTime: '09:00', purpose: 'exam' },
  { id: 'rs025', roomId: '303', roomName: 'Phòng 303', scheduleId: 'sc015', scheduleRef: '10A1 - Hóa', date: '2025-11-12', startTime: '08:40', endTime: '09:25', purpose: 'teaching' },

  // Phòng 304 (Sinh)
  { id: 'rs026', roomId: '304', roomName: 'Phòng 304', scheduleId: 'sc009', scheduleRef: '10A1 - Sinh', date: '2025-11-11', startTime: '08:40', endTime: '09:25', purpose: 'teaching' },
  { id: 'rs027', roomId: '304', roomName: 'Phòng 304', scheduleId: 'ex008', scheduleRef: 'Thi giữa kỳ Sinh 10A1', date: '2025-11-20', startTime: '07:00', endTime: '08:30', purpose: 'exam' },
  { id: 'rs028', roomId: '304', roomName: 'Phòng 304', scheduleId: 'sc019', scheduleRef: '10A1 - Sinh', date: '2025-11-13', startTime: '07:00', endTime: '07:45', purpose: 'teaching' },

  // Phòng họp
  { id: 'rs029', roomId: 'PHG01', roomName: 'Phòng họp 1', scheduleId: 'mt002', scheduleRef: 'Họp CMHS', date: '2025-11-18', startTime: '18:00', endTime: '20:00', purpose: 'meeting' },
  { id: 'rs030', roomId: 'PHG01', roomName: 'Phòng họp 1', scheduleId: 'mt003', scheduleRef: 'Họp tổ bộ môn Toán', date: '2025-11-22', startTime: '15:00', endTime: '17:00', purpose: 'meeting' },
  { id: 'rs031', roomId: 'PHG02', roomName: 'Phòng họp 2', scheduleId: 'mt004', scheduleRef: 'Họp chuyên môn', date: '2025-11-20', startTime: '14:00', endTime: '16:00', purpose: 'meeting' },
];

export default mockRoomSchedules;
