export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

export const formatDate = (date, locale = 'vi-VN') => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const formatDateTime = (date, locale = 'vi-VN') => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleString(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatCurrency = (amount, currency = 'VND') => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
};

export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const capitalizeWords = (str) => {
  if (!str) return '';
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export const slugify = (str) => {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const truncate = (str, length = 50) => {
  if (!str || str.length <= length) return str;
  return str.substring(0, length) + '...';
};

export const getInitials = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

export const debounce = (fn, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

export const getAge = (birthDate) => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
};

export const getSemesterInfo = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  let semester;
  let startYear;

  if (month >= 8 && month <= 12) {
    semester = 1;
    startYear = year;
  } else if (month >= 1 && month <= 5) {
    semester = 2;
    startYear = year - 1;
  } else {
    semester = 0;
    startYear = year;
  }

  return {
    semester,
    startYear,
    endYear: startYear + 1,
    label: semester > 0 ? `Học kỳ ${semester} (${startYear} - ${startYear + 1})` : 'Hè',
  };
};

export const calculateGPA = (grades = []) => {
  if (!grades.length) return 0;
  const total = grades.reduce((sum, g) => sum + (g.score || 0), 0);
  return (total / grades.length).toFixed(2);
};

export const getGradeStatus = (score) => {
  if (score >= 8.5) return { label: 'Xuất sắc', color: 'success' };
  if (score >= 7.0) return { label: 'Tốt', color: 'primary' };
  if (score >= 5.5) return { label: 'Trung bình', color: 'warning' };
  if (score >= 4.0) return { label: 'Yếu', color: 'error' };
  return { label: 'Kém', color: 'error' };
};

export const paginate = (array, page = 1, pageSize = 10) => {
  const start = (page - 1) * pageSize;
  return {
    data: array.slice(start, start + pageSize),
    total: array.length,
    page,
    pageSize,
    totalPages: Math.ceil(array.length / pageSize),
  };
};

export const sortBy = (array, key, order = 'asc') => {
  return [...array].sort((a, b) => {
    const valA = a[key];
    const valB = b[key];
    if (valA < valB) return order === 'asc' ? -1 : 1;
    if (valA > valB) return order === 'asc' ? 1 : -1;
    return 0;
  });
};
