import * as XLSX from 'xlsx';

export const importStudentsExcel = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { raw: false, defval: '' });

        const students = jsonData.map((row, index) => ({
          id: `import_${Date.now()}_${index}`,
          studentCode: row['Mã học sinh'] || `SV${String(Date.now()).slice(-6)}${index + 1}`,
          fullName: row['Họ tên'] || '',
          gender: row['Giới tính'] || 'Nam',
          dateOfBirth: row['Ngày sinh'] || '',
          email: row['Email'] || '',
          phone: row['Số điện thoại'] || '',
          className: row['Lớp'] || '',
          address: row['Địa chỉ'] || '',
          parentName: row['Phụ huynh'] || '',
          parentPhone: row['SĐT phụ huynh'] || '',
          status: 'active',
          averageScore: parseFloat(row['Điểm trung bình']) || 0,
          tuitionStatus: 'unpaid',
          enrollmentDate: row['Ngày nhập học'] || new Date().toISOString().split('T')[0],
        }));

        resolve(students);
      } catch (error) {
        reject(new Error('Không thể đọc file Excel. Vui lòng kiểm tra định dạng file.'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Không thể đọc file'));
    };

    reader.readAsArrayBuffer(file);
  });
};

export const validateStudentData = (students) => {
  const valid = [];
  const invalid = [];
  const errors = {};

  students.forEach((student, index) => {
    const studentErrors = [];

    if (!student.fullName || student.fullName.trim() === '') {
      studentErrors.push('Họ tên không được để trống');
    }

    if (!student.studentCode || student.studentCode.trim() === '') {
      studentErrors.push('Mã học sinh không được để trống');
    }

    if (student.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
      studentErrors.push('Email không hợp lệ');
    }

    if (student.phone && !/^[0-9]{9,11}$/.test(student.phone.replace(/\s/g, ''))) {
      studentErrors.push('Số điện thoại không hợp lệ');
    }

    if (student.gender && !['Nam', 'Nữ'].includes(student.gender)) {
      studentErrors.push('Giới tính phải là Nam hoặc Nữ');
    }

    if (studentErrors.length > 0) {
      invalid.push(student);
      errors[index] = studentErrors;
    } else {
      valid.push(student);
    }
  });

  return { valid, invalid, errors };
};
