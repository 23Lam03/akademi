// mockTeacherSalary.js - 30+ salary records
// Relationships: linked to teachers (teacherId), references mockTeachers

const generateAllowances = () => ({
  housing: Math.floor(Math.random() * 1000000) + 500000,
  transport: Math.floor(Math.random() * 500000) + 200000,
  dangerous: Math.floor(Math.random() * 800000) + 300000,
  subject: Math.floor(Math.random() * 1000000) + 500000,
  class: Math.floor(Math.random() * 500000) + 300000,
  seniority: Math.floor(Math.random() * 800000) + 400000,
});

const generateDeductions = () => ({
  tax: Math.floor(Math.random() * 2000000) + 500000,
  insurance: Math.floor(Math.random() * 500000) + 200000,
  union: Math.floor(Math.random() * 100000) + 50000,
});

export const mockTeacherSalary = [
  // gv001 - Nguyễn Thị Mai - Toán
  { id: 'ts001', teacherId: 'gv001', month: '2025-01', baseSalary: 15000000, allowances: { housing: 1500000, transport: 700000, dangerous: 800000, subject: 1500000, class: 800000, seniority: 1200000 }, bonus: 3000000, deductions: { tax: 1800000, insurance: 650000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts002', teacherId: 'gv001', month: '2025-02', baseSalary: 15000000, allowances: { housing: 1500000, transport: 700000, dangerous: 800000, subject: 1500000, class: 800000, seniority: 1200000 }, bonus: 2500000, deductions: { tax: 1700000, insurance: 650000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts003', teacherId: 'gv001', month: '2025-03', baseSalary: 15000000, allowances: { housing: 1500000, transport: 700000, dangerous: 800000, subject: 1500000, class: 800000, seniority: 1200000 }, bonus: 0, deductions: { tax: 1500000, insurance: 650000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv002 - Trần Văn Hùng - Toán
  { id: 'ts004', teacherId: 'gv002', month: '2025-01', baseSalary: 14000000, allowances: { housing: 1400000, transport: 700000, dangerous: 800000, subject: 1400000, class: 700000, seniority: 1100000 }, bonus: 2000000, deductions: { tax: 1600000, insurance: 620000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts005', teacherId: 'gv002', month: '2025-02', baseSalary: 14000000, allowances: { housing: 1400000, transport: 700000, dangerous: 800000, subject: 1400000, class: 700000, seniority: 1100000 }, bonus: 3500000, deductions: { tax: 1750000, insurance: 620000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts006', teacherId: 'gv002', month: '2025-03', baseSalary: 14000000, allowances: { housing: 1400000, transport: 700000, dangerous: 800000, subject: 1400000, class: 700000, seniority: 1100000 }, bonus: 0, deductions: { tax: 1550000, insurance: 620000, union: 100000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv003 - Lê Thu Hương - Toán
  { id: 'ts007', teacherId: 'gv003', month: '2025-01', baseSalary: 12000000, allowances: { housing: 1200000, transport: 600000, dangerous: 700000, subject: 1200000, class: 600000, seniority: 900000 }, bonus: 1500000, deductions: { tax: 1300000, insurance: 550000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts008', teacherId: 'gv003', month: '2025-02', baseSalary: 12000000, allowances: { housing: 1200000, transport: 600000, dangerous: 700000, subject: 1200000, class: 600000, seniority: 900000 }, bonus: 2000000, deductions: { tax: 1400000, insurance: 550000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts009', teacherId: 'gv003', month: '2025-03', baseSalary: 12000000, allowances: { housing: 1200000, transport: 600000, dangerous: 700000, subject: 1200000, class: 600000, seniority: 900000 }, bonus: 0, deductions: { tax: 1250000, insurance: 550000, union: 80000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv004 - Phạm Đình Khoa - Toán
  { id: 'ts010', teacherId: 'gv004', month: '2025-01', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 600000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1000000, deductions: { tax: 1150000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts011', teacherId: 'gv004', month: '2025-02', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 600000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 3000000, deductions: { tax: 1450000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts012', teacherId: 'gv004', month: '2025-03', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 600000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 0, deductions: { tax: 1100000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv005 - Hoàng Thị Lan - Ngữ văn
  { id: 'ts013', teacherId: 'gv005', month: '2025-01', baseSalary: 16000000, allowances: { housing: 1600000, transport: 700000, dangerous: 800000, subject: 1600000, class: 800000, seniority: 1400000 }, bonus: 4000000, deductions: { tax: 2100000, insurance: 700000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts014', teacherId: 'gv005', month: '2025-02', baseSalary: 16000000, allowances: { housing: 1600000, transport: 700000, dangerous: 800000, subject: 1600000, class: 800000, seniority: 1400000 }, bonus: 5000000, deductions: { tax: 2300000, insurance: 700000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts015', teacherId: 'gv005', month: '2025-03', baseSalary: 16000000, allowances: { housing: 1600000, transport: 700000, dangerous: 800000, subject: 1600000, class: 800000, seniority: 1400000 }, bonus: 0, deductions: { tax: 1950000, insurance: 700000, union: 100000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv006 - Vũ Minh Đức - Ngữ văn
  { id: 'ts016', teacherId: 'gv006', month: '2025-01', baseSalary: 14500000, allowances: { housing: 1450000, transport: 700000, dangerous: 700000, subject: 1400000, class: 700000, seniority: 1200000 }, bonus: 2500000, deductions: { tax: 1750000, insurance: 650000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts017', teacherId: 'gv006', month: '2025-02', baseSalary: 14500000, allowances: { housing: 1450000, transport: 700000, dangerous: 700000, subject: 1400000, class: 700000, seniority: 1200000 }, bonus: 3000000, deductions: { tax: 1850000, insurance: 650000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts018', teacherId: 'gv006', month: '2025-03', baseSalary: 14500000, allowances: { housing: 1450000, transport: 700000, dangerous: 700000, subject: 1400000, class: 700000, seniority: 1200000 }, bonus: 0, deductions: { tax: 1650000, insurance: 650000, union: 100000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv007 - Đặng Thị Phương - Ngữ văn
  { id: 'ts019', teacherId: 'gv007', month: '2025-01', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 600000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 2000000, deductions: { tax: 1500000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts020', teacherId: 'gv007', month: '2025-02', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 600000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 1500000, deductions: { tax: 1450000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts021', teacherId: 'gv007', month: '2025-03', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 600000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 0, deductions: { tax: 1350000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv008 - Bùi Công Tâm - Tiếng Anh
  { id: 'ts022', teacherId: 'gv008', month: '2025-01', baseSalary: 15500000, allowances: { housing: 1550000, transport: 700000, dangerous: 700000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 3500000, deductions: { tax: 1950000, insurance: 680000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts023', teacherId: 'gv008', month: '2025-02', baseSalary: 15500000, allowances: { housing: 1550000, transport: 700000, dangerous: 700000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 4000000, deductions: { tax: 2050000, insurance: 680000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts024', teacherId: 'gv008', month: '2025-03', baseSalary: 15500000, allowances: { housing: 1550000, transport: 700000, dangerous: 700000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 0, deductions: { tax: 1800000, insurance: 680000, union: 100000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv009 - Nguyễn Văn An - Tiếng Anh
  { id: 'ts025', teacherId: 'gv009', month: '2025-01', baseSalary: 14000000, allowances: { housing: 1400000, transport: 600000, dangerous: 600000, subject: 1400000, class: 600000, seniority: 1100000 }, bonus: 2000000, deductions: { tax: 1600000, insurance: 620000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts026', teacherId: 'gv009', month: '2025-02', baseSalary: 14000000, allowances: { housing: 1400000, transport: 600000, dangerous: 600000, subject: 1400000, class: 600000, seniority: 1100000 }, bonus: 2500000, deductions: { tax: 1700000, insurance: 620000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts027', teacherId: 'gv009', month: '2025-03', baseSalary: 14000000, allowances: { housing: 1400000, transport: 600000, dangerous: 600000, subject: 1400000, class: 600000, seniority: 1100000 }, bonus: 0, deductions: { tax: 1500000, insurance: 620000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv010 - Trần Thị Bình - Tiếng Anh
  { id: 'ts028', teacherId: 'gv010', month: '2025-01', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1500000, deductions: { tax: 1200000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts029', teacherId: 'gv010', month: '2025-02', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 2000000, deductions: { tax: 1300000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts030', teacherId: 'gv010', month: '2025-03', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 0, deductions: { tax: 1150000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv011 - Lê Thị Chi - Vật lý
  { id: 'ts031', teacherId: 'gv011', month: '2025-01', baseSalary: 14500000, allowances: { housing: 1450000, transport: 600000, dangerous: 900000, subject: 1400000, class: 600000, seniority: 1200000 }, bonus: 3000000, deductions: { tax: 1800000, insurance: 650000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts032', teacherId: 'gv011', month: '2025-02', baseSalary: 14500000, allowances: { housing: 1450000, transport: 600000, dangerous: 900000, subject: 1400000, class: 600000, seniority: 1200000 }, bonus: 3500000, deductions: { tax: 1900000, insurance: 650000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts033', teacherId: 'gv011', month: '2025-03', baseSalary: 14500000, allowances: { housing: 1450000, transport: 600000, dangerous: 900000, subject: 1400000, class: 600000, seniority: 1200000 }, bonus: 0, deductions: { tax: 1700000, insurance: 650000, union: 90000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv012 - Hoàng Đình Cường - Vật lý
  { id: 'ts034', teacherId: 'gv012', month: '2025-01', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 800000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 2000000, deductions: { tax: 1500000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts035', teacherId: 'gv012', month: '2025-02', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 800000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 2500000, deductions: { tax: 1600000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts036', teacherId: 'gv012', month: '2025-03', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 800000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 0, deductions: { tax: 1400000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv013 - Võ Thị Dung - Vật lý
  { id: 'ts037', teacherId: 'gv013', month: '2025-01', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 600000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1000000, deductions: { tax: 1150000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts038', teacherId: 'gv013', month: '2025-02', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 600000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1500000, deductions: { tax: 1250000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts039', teacherId: 'gv013', month: '2025-03', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 600000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 0, deductions: { tax: 1100000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv014 - Phạm Văn Dũng - Hóa học
  { id: 'ts040', teacherId: 'gv014', month: '2025-01', baseSalary: 14200000, allowances: { housing: 1420000, transport: 600000, dangerous: 850000, subject: 1400000, class: 600000, seniority: 1150000 }, bonus: 2500000, deductions: { tax: 1700000, insurance: 640000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts041', teacherId: 'gv014', month: '2025-02', baseSalary: 14200000, allowances: { housing: 1420000, transport: 600000, dangerous: 850000, subject: 1400000, class: 600000, seniority: 1150000 }, bonus: 3000000, deductions: { tax: 1800000, insurance: 640000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts042', teacherId: 'gv014', month: '2025-03', baseSalary: 14200000, allowances: { housing: 1420000, transport: 600000, dangerous: 850000, subject: 1400000, class: 600000, seniority: 1150000 }, bonus: 0, deductions: { tax: 1600000, insurance: 640000, union: 90000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv015 - Trịnh Thị Hương - Hóa học
  { id: 'ts043', teacherId: 'gv015', month: '2025-01', baseSalary: 13500000, allowances: { housing: 1350000, transport: 600000, dangerous: 800000, subject: 1350000, class: 600000, seniority: 1100000 }, bonus: 2000000, deductions: { tax: 1600000, insurance: 600000, union: 85000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts044', teacherId: 'gv015', month: '2025-02', baseSalary: 13500000, allowances: { housing: 1350000, transport: 600000, dangerous: 800000, subject: 1350000, class: 600000, seniority: 1100000 }, bonus: 2500000, deductions: { tax: 1700000, insurance: 600000, union: 85000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts045', teacherId: 'gv015', month: '2025-03', baseSalary: 13500000, allowances: { housing: 1350000, transport: 600000, dangerous: 800000, subject: 1350000, class: 600000, seniority: 1100000 }, bonus: 0, deductions: { tax: 1500000, insurance: 600000, union: 85000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv016 - Nguyễn Thị Hoa - Hóa học
  { id: 'ts046', teacherId: 'gv016', month: '2025-01', baseSalary: 10500000, allowances: { housing: 1050000, transport: 400000, dangerous: 500000, subject: 1000000, class: 400000, seniority: 700000 }, bonus: 1000000, deductions: { tax: 1050000, insurance: 480000, union: 65000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts047', teacherId: 'gv016', month: '2025-02', baseSalary: 10500000, allowances: { housing: 1050000, transport: 400000, dangerous: 500000, subject: 1000000, class: 400000, seniority: 700000 }, bonus: 1500000, deductions: { tax: 1150000, insurance: 480000, union: 65000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts048', teacherId: 'gv016', month: '2025-03', baseSalary: 10500000, allowances: { housing: 1050000, transport: 400000, dangerous: 500000, subject: 1000000, class: 400000, seniority: 700000 }, bonus: 0, deductions: { tax: 1000000, insurance: 480000, union: 65000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv017 - Lý Văn Minh - Sinh học
  { id: 'ts049', teacherId: 'gv017', month: '2025-01', baseSalary: 15000000, allowances: { housing: 1500000, transport: 600000, dangerous: 600000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 3000000, deductions: { tax: 1850000, insurance: 670000, union: 95000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts050', teacherId: 'gv017', month: '2025-02', baseSalary: 15000000, allowances: { housing: 1500000, transport: 600000, dangerous: 600000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 3500000, deductions: { tax: 1950000, insurance: 670000, union: 95000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts051', teacherId: 'gv017', month: '2025-03', baseSalary: 15000000, allowances: { housing: 1500000, transport: 600000, dangerous: 600000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 0, deductions: { tax: 1750000, insurance: 670000, union: 95000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv018 - Phan Thị Thu - Sinh học
  { id: 'ts052', teacherId: 'gv018', month: '2025-01', baseSalary: 12500000, allowances: { housing: 1250000, transport: 500000, dangerous: 500000, subject: 1250000, class: 500000, seniority: 950000 }, bonus: 1500000, deductions: { tax: 1400000, insurance: 560000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts053', teacherId: 'gv018', month: '2025-02', baseSalary: 12500000, allowances: { housing: 1250000, transport: 500000, dangerous: 500000, subject: 1250000, class: 500000, seniority: 950000 }, bonus: 2000000, deductions: { tax: 1500000, insurance: 560000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts054', teacherId: 'gv018', month: '2025-03', baseSalary: 12500000, allowances: { housing: 1250000, transport: 500000, dangerous: 500000, subject: 1250000, class: 500000, seniority: 950000 }, bonus: 0, deductions: { tax: 1300000, insurance: 560000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv019 - Đặng Văn Sang - Sinh học
  { id: 'ts055', teacherId: 'gv019', month: '2025-01', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 850000 }, bonus: 1200000, deductions: { tax: 1200000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts056', teacherId: 'gv019', month: '2025-02', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 850000 }, bonus: 1800000, deductions: { tax: 1300000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts057', teacherId: 'gv019', month: '2025-03', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 850000 }, bonus: 0, deductions: { tax: 1150000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv020 - Bùi Thị Yến - Lịch sử
  { id: 'ts058', teacherId: 'gv020', month: '2025-01', baseSalary: 13500000, allowances: { housing: 1350000, transport: 600000, dangerous: 500000, subject: 1300000, class: 600000, seniority: 1050000 }, bonus: 2000000, deductions: { tax: 1550000, insurance: 600000, union: 85000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts059', teacherId: 'gv020', month: '2025-02', baseSalary: 13500000, allowances: { housing: 1350000, transport: 600000, dangerous: 500000, subject: 1300000, class: 600000, seniority: 1050000 }, bonus: 2500000, deductions: { tax: 1650000, insurance: 600000, union: 85000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts060', teacherId: 'gv020', month: '2025-03', baseSalary: 13500000, allowances: { housing: 1350000, transport: 600000, dangerous: 500000, subject: 1300000, class: 600000, seniority: 1050000 }, bonus: 0, deductions: { tax: 1450000, insurance: 600000, union: 85000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv021 - Nguyễn Đức Thắng - Lịch sử
  { id: 'ts061', teacherId: 'gv021', month: '2025-01', baseSalary: 12000000, allowances: { housing: 1200000, transport: 500000, dangerous: 500000, subject: 1200000, class: 500000, seniority: 900000 }, bonus: 1500000, deductions: { tax: 1350000, insurance: 540000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts062', teacherId: 'gv021', month: '2025-02', baseSalary: 12000000, allowances: { housing: 1200000, transport: 500000, dangerous: 500000, subject: 1200000, class: 500000, seniority: 900000 }, bonus: 2000000, deductions: { tax: 1450000, insurance: 540000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts063', teacherId: 'gv021', month: '2025-03', baseSalary: 12000000, allowances: { housing: 1200000, transport: 500000, dangerous: 500000, subject: 1200000, class: 500000, seniority: 900000 }, bonus: 0, deductions: { tax: 1250000, insurance: 540000, union: 75000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv022 - Trần Thị Hà - Địa lý
  { id: 'ts064', teacherId: 'gv022', month: '2025-01', baseSalary: 14200000, allowances: { housing: 1420000, transport: 600000, dangerous: 500000, subject: 1400000, class: 600000, seniority: 1150000 }, bonus: 2500000, deductions: { tax: 1700000, insurance: 640000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts065', teacherId: 'gv022', month: '2025-02', baseSalary: 14200000, allowances: { housing: 1420000, transport: 600000, dangerous: 500000, subject: 1400000, class: 600000, seniority: 1150000 }, bonus: 3000000, deductions: { tax: 1800000, insurance: 640000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts066', teacherId: 'gv022', month: '2025-03', baseSalary: 14200000, allowances: { housing: 1420000, transport: 600000, dangerous: 500000, subject: 1400000, class: 600000, seniority: 1150000 }, bonus: 0, deductions: { tax: 1600000, insurance: 640000, union: 90000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv023 - Lê Văn Phong - Địa lý
  { id: 'ts067', teacherId: 'gv023', month: '2025-01', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1000000, deductions: { tax: 1150000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts068', teacherId: 'gv023', month: '2025-02', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1500000, deductions: { tax: 1250000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts069', teacherId: 'gv023', month: '2025-03', baseSalary: 11000000, allowances: { housing: 1100000, transport: 500000, dangerous: 500000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 0, deductions: { tax: 1100000, insurance: 500000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv024 - Võ Minh Tuấn - GDCD
  { id: 'ts070', teacherId: 'gv024', month: '2025-01', baseSalary: 14000000, allowances: { housing: 1400000, transport: 600000, dangerous: 500000, subject: 1400000, class: 600000, seniority: 1100000 }, bonus: 2500000, deductions: { tax: 1650000, insurance: 630000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts071', teacherId: 'gv024', month: '2025-02', baseSalary: 14000000, allowances: { housing: 1400000, transport: 600000, dangerous: 500000, subject: 1400000, class: 600000, seniority: 1100000 }, bonus: 3000000, deductions: { tax: 1750000, insurance: 630000, union: 90000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts072', teacherId: 'gv024', month: '2025-03', baseSalary: 14000000, allowances: { housing: 1400000, transport: 600000, dangerous: 500000, subject: 1400000, class: 600000, seniority: 1100000 }, bonus: 0, deductions: { tax: 1550000, insurance: 630000, union: 90000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv025 - Đặng Thị Lan - GDCD
  { id: 'ts073', teacherId: 'gv025', month: '2025-01', baseSalary: 12500000, allowances: { housing: 1250000, transport: 500000, dangerous: 500000, subject: 1250000, class: 500000, seniority: 950000 }, bonus: 1500000, deductions: { tax: 1400000, insurance: 560000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts074', teacherId: 'gv025', month: '2025-02', baseSalary: 12500000, allowances: { housing: 1250000, transport: 500000, dangerous: 500000, subject: 1250000, class: 500000, seniority: 950000 }, bonus: 2000000, deductions: { tax: 1500000, insurance: 560000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts075', teacherId: 'gv025', month: '2025-03', baseSalary: 12500000, allowances: { housing: 1250000, transport: 500000, dangerous: 500000, subject: 1250000, class: 500000, seniority: 950000 }, bonus: 0, deductions: { tax: 1300000, insurance: 560000, union: 75000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv026 - Phạm Hồng Sơn - Tin học
  { id: 'ts076', teacherId: 'gv026', month: '2025-01', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 500000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 2000000, deductions: { tax: 1500000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts077', teacherId: 'gv026', month: '2025-02', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 500000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 2500000, deductions: { tax: 1600000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts078', teacherId: 'gv026', month: '2025-03', baseSalary: 13000000, allowances: { housing: 1300000, transport: 600000, dangerous: 500000, subject: 1300000, class: 600000, seniority: 1000000 }, bonus: 0, deductions: { tax: 1400000, insurance: 580000, union: 80000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv027 - Trịnh Thu Hương - Tin học
  { id: 'ts079', teacherId: 'gv027', month: '2025-01', baseSalary: 10500000, allowances: { housing: 1050000, transport: 400000, dangerous: 400000, subject: 1000000, class: 400000, seniority: 700000 }, bonus: 1000000, deductions: { tax: 1050000, insurance: 480000, union: 65000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts080', teacherId: 'gv027', month: '2025-02', baseSalary: 10500000, allowances: { housing: 1050000, transport: 400000, dangerous: 400000, subject: 1000000, class: 400000, seniority: 700000 }, bonus: 1500000, deductions: { tax: 1150000, insurance: 480000, union: 65000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts081', teacherId: 'gv027', month: '2025-03', baseSalary: 10500000, allowances: { housing: 1050000, transport: 400000, dangerous: 400000, subject: 1000000, class: 400000, seniority: 700000 }, bonus: 0, deductions: { tax: 1000000, insurance: 480000, union: 65000 }, netSalary: 0, status: 'pending', paymentDate: null },

  // gv028 - Nguyễn Văn Hùng - Thể dục
  { id: 'ts082', teacherId: 'gv028', month: '2025-01', baseSalary: 15500000, allowances: { housing: 1550000, transport: 700000, dangerous: 900000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 3500000, deductions: { tax: 1950000, insurance: 680000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts083', teacherId: 'gv028', month: '2025-02', baseSalary: 15500000, allowances: { housing: 1550000, transport: 700000, dangerous: 900000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 4000000, deductions: { tax: 2100000, insurance: 680000, union: 100000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts084', teacherId: 'gv028', month: '2025-03', baseSalary: 15500000, allowances: { housing: 1550000, transport: 700000, dangerous: 900000, subject: 1500000, class: 700000, seniority: 1300000 }, bonus: 0, deductions: { tax: 1850000, insurance: 680000, union: 100000 }, netSalary: 0, status: 'processing', paymentDate: null },

  // gv029 - Lê Thị Hà My - Thể dục
  { id: 'ts085', teacherId: 'gv029', month: '2025-01', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 700000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1200000, deductions: { tax: 1200000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts086', teacherId: 'gv029', month: '2025-02', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 700000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 1800000, deductions: { tax: 1300000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts087', teacherId: 'gv029', month: '2025-03', baseSalary: 11500000, allowances: { housing: 1150000, transport: 500000, dangerous: 700000, subject: 1100000, class: 500000, seniority: 800000 }, bonus: 0, deductions: { tax: 1150000, insurance: 520000, union: 70000 }, netSalary: 0, status: 'paid', paymentDate: '2025-04-05' },

  // gv030 - Bùi Minh Châu - Âm nhạc
  { id: 'ts088', teacherId: 'gv030', month: '2025-01', baseSalary: 12000000, allowances: { housing: 1200000, transport: 500000, dangerous: 400000, subject: 1200000, class: 500000, seniority: 900000 }, bonus: 1500000, deductions: { tax: 1350000, insurance: 540000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-02-05' },
  { id: 'ts089', teacherId: 'gv030', month: '2025-02', baseSalary: 12000000, allowances: { housing: 1200000, transport: 500000, dangerous: 400000, subject: 1200000, class: 500000, seniority: 900000 }, bonus: 2000000, deductions: { tax: 1450000, insurance: 540000, union: 75000 }, netSalary: 0, status: 'paid', paymentDate: '2025-03-05' },
  { id: 'ts090', teacherId: 'gv030', month: '2025-03', baseSalary: 12000000, allowances: { housing: 1200000, transport: 500000, dangerous: 400000, subject: 1200000, class: 500000, seniority: 900000 }, bonus: 0, deductions: { tax: 1250000, insurance: 540000, union: 75000 }, netSalary: 0, status: 'pending', paymentDate: null },
];

// Calculate netSalary for all records
mockTeacherSalary.forEach(record => {
  const totalAllowances = Object.values(record.allowances).reduce((sum, val) => sum + val, 0);
  const totalDeductions = Object.values(record.deductions).reduce((sum, val) => sum + val, 0);
  record.netSalary = record.baseSalary + totalAllowances + record.bonus - totalDeductions;
});

export default mockTeacherSalary;
