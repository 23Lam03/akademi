// mockRevenue.js - Doanh thu

export const mockRevenue = [
  {
    id: 'rev001',
    date: '2025-09-05',
    category: 'tuition',
    categoryName: 'Học phí',
    amount: 450000000,
    description: 'Thu học phí tháng 9/2025 - Khối 10, 11, 12',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-09-001',
    status: 'completed',
    createdBy: 'Kế toán - Nguyễn Thị Lan'
  },
  {
    id: 'rev002',
    date: '2025-09-10',
    category: 'fee',
    categoryName: 'Thư viện',
    amount: 25000000,
    description: 'Phí mượn sách thư viện HK1 2025-2026',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-09-002',
    status: 'completed',
    createdBy: 'Thủ thư - Lê Thị Hoa'
  },
  {
    id: 'rev003',
    date: '2025-09-15',
    category: 'tuition',
    categoryName: 'Học phí',
    amount: 45000000,
    description: 'Thu học phí bổ sung tháng 9/2025',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-09-003',
    status: 'completed',
    createdBy: 'Kế toán - Nguyễn Thị Lan'
  },
  {
    id: 'rev004',
    date: '2025-09-20',
    category: 'other',
    categoryName: 'Khác',
    amount: 50000000,
    description: 'Thu tài trợ từ doanh nghiệp ABC',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-09-004',
    status: 'completed',
    createdBy: 'Hiệu trưởng - PGS.TS Phạm Văn A'
  },
  {
    id: 'rev005',
    date: '2025-10-05',
    category: 'tuition',
    categoryName: 'Học phí',
    amount: 450000000,
    description: 'Thu học phí tháng 10/2025 - Khối 10, 11, 12',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-10-001',
    status: 'completed',
    createdBy: 'Kế toán - Nguyễn Thị Lan'
  },
  {
    id: 'rev006',
    date: '2025-10-15',
    category: 'fee',
    categoryName: 'Thư viện',
    amount: 30000000,
    description: 'Phí phạt trả sách trễ và mất sách',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-10-002',
    status: 'completed',
    createdBy: 'Thủ thư - Lê Thị Hoa'
  },
  {
    id: 'rev007',
    date: '2025-10-20',
    category: 'other',
    categoryName: 'Khác',
    amount: 20000000,
    description: 'Thu phí tham gia hoạt động ngoại khóa',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-10-003',
    status: 'completed',
    createdBy: 'Kế toán - Nguyễn Thị Lan'
  },
  {
    id: 'rev008',
    date: '2025-11-05',
    category: 'tuition',
    categoryName: 'Học phí',
    amount: 450000000,
    description: 'Thu học phí tháng 11/2025 - Khối 10, 11, 12',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-11-001',
    status: 'completed',
    createdBy: 'Kế toán - Trần Văn Minh'
  },
  {
    id: 'rev009',
    date: '2025-11-20',
    category: 'other',
    categoryName: 'Khác',
    amount: 15000000,
    description: 'Thu phí thi lại học sinh',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-11-002',
    status: 'completed',
    createdBy: 'Kế toán - Trần Văn Minh'
  },
  {
    id: 'rev010',
    date: '2025-12-05',
    category: 'tuition',
    categoryName: 'Học phí',
    amount: 450000000,
    description: 'Thu học phí tháng 12/2025 - Khối 10, 11, 12',
    academicYear: '2025-2026',
    semester: 1,
    studentId: null,
    invoiceNumber: 'PT-2025-12-001',
    status: 'completed',
    createdBy: 'Kế toán - Trần Văn Minh'
  }
];

export const revenueCategories = {
  tuition: {
    label: 'Học phí',
    color: '#3B82F6',
    bgColor: '#EFF6FF'
  },
  fee: {
    label: 'Phí dịch vụ',
    color: '#10B981',
    bgColor: '#ECFDF5'
  },
  other: {
    label: 'Khác',
    color: '#6B7280',
    bgColor: '#F3F4F6'
  }
};

export default mockRevenue;
