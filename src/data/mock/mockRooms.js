// mockRooms.js - Phòng học
// Fields: id, code, name, type ('classroom' | 'computer_lab' | 'science_lab' | 'auditorium' | 'library'), capacity, building, floor, status ('available' | 'in_use' | 'maintenance'), equipment (array), description

export const mockRooms = [
  // Tầng 1 - Khối nhà A
  { id: '101', code: '101', name: 'Phòng 101', type: 'classroom', capacity: 45, building: 'A', floor: 1, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'speakers'], description: 'Phòng học lớp 10A1, có máy chiếu' },
  { id: '102', code: '102', name: 'Phòng 102', type: 'classroom', capacity: 45, building: 'A', floor: 1, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'speakers'], description: 'Phòng học lớp 10A2, có máy chiếu' },
  { id: '103', code: '103', name: 'Phòng 103', type: 'classroom', capacity: 40, building: 'A', floor: 1, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 10A3' },
  { id: '104', code: '104', name: 'Phòng 104', type: 'classroom', capacity: 40, building: 'A', floor: 1, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 10A4' },
  { id: '105', code: '105', name: 'Phòng 105', type: 'classroom', capacity: 40, building: 'A', floor: 1, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'language_lab'], description: 'Phòng học tiếng Anh, có phòng nghe' },
  { id: '106', code: '106', name: 'Phòng 106', type: 'classroom', capacity: 40, building: 'A', floor: 1, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 10A6' },

  // Tầng 2 - Khối nhà A
  { id: '201', code: '201', name: 'Phòng 201', type: 'classroom', capacity: 45, building: 'A', floor: 2, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'speakers'], description: 'Phòng học lớp 11A1, có máy chiếu' },
  { id: '202', code: '202', name: 'Phòng 202', type: 'classroom', capacity: 45, building: 'A', floor: 2, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'speakers'], description: 'Phòng học lớp 11A2, có máy chiếu' },
  { id: '203', code: '203', name: 'Phòng 203', type: 'classroom', capacity: 40, building: 'A', floor: 2, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 11A3' },
  { id: '204', code: '204', name: 'Phòng 204', type: 'classroom', capacity: 40, building: 'A', floor: 2, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 11A4' },
  { id: '205', code: '205', name: 'Phòng 205', type: 'classroom', capacity: 40, building: 'A', floor: 2, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 11A5' },
  { id: '206', code: '206', name: 'Phòng 206', type: 'classroom', capacity: 40, building: 'A', floor: 2, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 11A6' },

  // Tầng 3 - Khối nhà A
  { id: '301', code: '301', name: 'Phòng 301', type: 'classroom', capacity: 45, building: 'A', floor: 3, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'speakers'], description: 'Phòng học lớp 12A1, có máy chiếu' },
  { id: '302', code: '302', name: 'Phòng 302', type: 'classroom', capacity: 45, building: 'A', floor: 3, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'speakers'], description: 'Phòng học lớp 12A2, có máy chiếu' },
  { id: '303', code: '303', name: 'Phòng 303', type: 'science_lab', capacity: 35, building: 'A', floor: 3, status: 'available', equipment: ['projector', 'air_conditioner', 'lab_equipment', 'fume_hood', 'safety_shower'], description: 'Phòng thí nghiệm Hóa học' },
  { id: '304', code: '304', name: 'Phòng 304', type: 'science_lab', capacity: 35, building: 'A', floor: 3, status: 'available', equipment: ['projector', 'air_conditioner', 'microscopes', 'lab_equipment', 'specimens'], description: 'Phòng thí nghiệm Sinh học' },
  { id: '305', code: '305', name: 'Phòng 305', type: 'classroom', capacity: 40, building: 'A', floor: 3, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 12A5' },
  { id: '306', code: '306', name: 'Phòng 306', type: 'classroom', capacity: 40, building: 'A', floor: 3, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học lớp 12A6' },

  // Tầng 4
  { id: '401', code: '401', name: 'Phòng 401', type: 'classroom', capacity: 50, building: 'A', floor: 4, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'speakers'], description: 'Phòng học lớp bổ túc' },
  { id: '402', code: '402', name: 'Phòng 402', type: 'classroom', capacity: 45, building: 'A', floor: 4, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'maps'], description: 'Phòng học Địa lý, có bản đồ' },
  { id: '403', code: '403', name: 'Phòng 403', type: 'classroom', capacity: 40, building: 'A', floor: 4, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học dự phòng' },
  { id: '404', code: '404', name: 'Phòng 404', type: 'classroom', capacity: 40, building: 'A', floor: 4, status: 'maintenance', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Đang bảo trì' },

  // Tầng 5
  { id: '501', code: '501', name: 'Phòng 501', type: 'classroom', capacity: 35, building: 'A', floor: 5, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'sewing_machines'], description: 'Phòng học Công nghệ' },
  { id: '502', code: '502', name: 'Phòng 502', type: 'classroom', capacity: 35, building: 'A', floor: 5, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'tools'], description: 'Phòng học Kỹ thuật' },
  { id: '503', code: '503', name: 'Phòng 503', type: 'classroom', capacity: 40, building: 'A', floor: 5, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học dự phòng' },

  // Tầng 6
  { id: '601', code: '601', name: 'Phòng 601', type: 'classroom', capacity: 40, building: 'A', floor: 6, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'piano', 'sound_system'], description: 'Phòng học Âm nhạc' },
  { id: '602', code: '602', name: 'Phòng 602', type: 'classroom', capacity: 40, building: 'A', floor: 6, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'art_supplies'], description: 'Phòng học Mỹ thuật' },
  { id: '603', code: '603', name: 'Phòng 603', type: 'classroom', capacity: 35, building: 'A', floor: 6, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard'], description: 'Phòng học dự phòng' },

  // Phòng máy
  { id: 'PH01', code: 'PH01', name: 'Phòng máy 1', type: 'computer_lab', capacity: 40, building: 'A', floor: 3, status: 'available', equipment: ['computers_40', 'projector', 'air_conditioner', 'printer', 'internet'], description: 'Phòng máy tính 40 máy' },
  { id: 'PH02', code: 'PH02', name: 'Phòng máy 2', type: 'computer_lab', capacity: 30, building: 'A', floor: 4, status: 'available', equipment: ['computers_30', 'projector', 'air_conditioner', 'internet'], description: 'Phòng máy tính 30 máy' },

  // Hội trường
  { id: 'HT01', code: 'HT01', name: 'Hội trường A', type: 'auditorium', capacity: 300, building: 'B', floor: 1, status: 'available', equipment: ['projector_large', 'air_conditioner', 'sound_system', 'stage', 'microphones_8', 'video_system'], description: 'Hội trường lớn, 300 chỗ ngồi' },
  { id: 'HT02', code: 'HT02', name: 'Hội trường B', type: 'auditorium', capacity: 150, building: 'B', floor: 1, status: 'available', equipment: ['projector', 'air_conditioner', 'sound_system', 'stage', 'microphones_4'], description: 'Hội trường nhỏ, 150 chỗ ngồi' },

  // Phòng họp
  { id: 'PHG01', code: 'PHG01', name: 'Phòng họp 1', type: 'classroom', capacity: 30, building: 'B', floor: 2, status: 'available', equipment: ['projector', 'air_conditioner', 'whiteboard', 'video_conference'], description: 'Phòng họp tổng hợp' },
  { id: 'PHG02', code: 'PHG02', name: 'Phòng họp 2', type: 'classroom', capacity: 20, building: 'B', floor: 2, status: 'available', equipment: ['air_conditioner', 'whiteboard', 'video_conference'], description: 'Phòng họp nhỏ' },

  // Thư viện
  { id: 'TV01', code: 'TV01', name: 'Thư viện', type: 'library', capacity: 100, building: 'C', floor: 1, status: 'available', equipment: ['computers_10', 'projector', 'air_conditioner', 'books_50000', 'reading_tables'], description: 'Thư viện với 50,000 đầu sách' },

  // Sân bãi
  { id: 'SB01', code: 'SB01', name: 'Sân bóng đá', type: 'classroom', capacity: 200, building: 'Sân', floor: 0, status: 'available', equipment: ['goal_posts', 'bleachers', 'lighting'], description: 'Sân bóng đá cỏ nhân tạo' },
  { id: 'SB02', code: 'SB02', name: 'Sân bóng rổ', type: 'classroom', capacity: 50, building: 'Sân', floor: 0, status: 'available', equipment: ['basketball_courts_2', 'bleachers'], description: '2 sân bóng rổ' },
  { id: 'SB03', code: 'SB03', name: 'Sân cầu lông', type: 'classroom', capacity: 30, building: 'Sân', floor: 0, status: 'available', equipment: ['badminton_courts_4'], description: '4 sân cầu lông' },
];

export default mockRooms;
