// Email validation - returns { valid: boolean, error: string }
export const validateEmail = (email) => {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Email không được để trống' };
  }

  const trimmedEmail = email.trim();
  if (trimmedEmail.length === 0) {
    return { valid: false, error: 'Email không được để trống' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return { valid: false, error: 'Email không hợp lệ' };
  }

  return { valid: true };
};

// Password validation - min 6 chars, returns { valid: boolean, error: string }
export const validatePassword = (password) => {
  if (!password || typeof password !== 'string') {
    return { valid: false, error: 'Mật khẩu không được để trống' };
  }

  if (password.length < 6) {
    return { valid: false, error: 'Mật khẩu phải có ít nhất 6 ký tự' };
  }

  return { valid: true };
};

// Phone validation (Vietnamese: 10 digits starting with 0, or +84) - returns { valid: boolean, error: string }
export const validatePhone = (phone) => {
  if (!phone || typeof phone !== 'string') {
    return { valid: false, error: 'Số điện thoại không được để trống' };
  }

  const trimmedPhone = phone.trim();
  if (trimmedPhone.length === 0) {
    return { valid: false, error: 'Số điện thoại không được để trống' };
  }

  const phoneRegex = /^((\+84)|0)\d{9}$/;
  if (!phoneRegex.test(trimmedPhone)) {
    return { valid: false, error: 'Số điện thoại không hợp lệ (phải là số điện thoại Việt Nam 10 chữ số)' };
  }

  return { valid: true };
};

// Confirm password match - returns { valid: boolean, error: string }
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword || typeof confirmPassword !== 'string') {
    return { valid: false, error: 'Vui lòng xác nhận mật khẩu' };
  }

  if (confirmPassword !== password) {
    return { valid: false, error: 'Mật khẩu xác nhận không khớp' };
  }

  return { valid: true };
};

// Full name validation - min 2 chars, returns { valid: boolean, error: string }
export const validateFullName = (name) => {
  if (!name || typeof name !== 'string') {
    return { valid: false, error: 'Họ và tên không được để trống' };
  }

  const trimmedName = name.trim();
  if (trimmedName.length < 2) {
    return { valid: false, error: 'Họ và tên phải có ít nhất 2 ký tự' };
  }

  return { valid: true };
};

// Combine all validations for login form
export const validateLoginForm = (email, password) => {
  const errors = [];

  const emailResult = validateEmail(email);
  if (!emailResult.valid) {
    errors.push(emailResult.error);
  }

  const passwordResult = validatePassword(password);
  if (!passwordResult.valid) {
    errors.push(passwordResult.error);
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
};

// Combine all validations for register form
export const validateRegisterForm = (formData) => {
  const errors = {};

  const emailResult = validateEmail(formData.email);
  if (!emailResult.valid) {
    errors.email = emailResult.error;
  }

  const passwordResult = validatePassword(formData.password);
  if (!passwordResult.valid) {
    errors.password = passwordResult.error;
  }

  const confirmResult = validateConfirmPassword(formData.password, formData.confirmPassword);
  if (!confirmResult.valid) {
    errors.confirmPassword = confirmResult.error;
  }

  const nameResult = validateFullName(formData.fullName);
  if (!nameResult.valid) {
    errors.fullName = nameResult.error;
  }

  if (formData.phone) {
    const phoneResult = validatePhone(formData.phone);
    if (!phoneResult.valid) {
      errors.phone = phoneResult.error;
    }
  }

  const hasErrors = Object.keys(errors).length > 0;
  if (hasErrors) {
    return { valid: false, errors };
  }

  return { valid: true };
};

// Combine all validations for change password form
export const validateChangePasswordForm = (currentPassword, newPassword, confirmPassword) => {
  const errors = {};

  const currentResult = validatePassword(currentPassword);
  if (!currentResult.valid) {
    errors.currentPassword = currentResult.error;
  }

  const newResult = validatePassword(newPassword);
  if (!newResult.valid) {
    errors.newPassword = newResult.error;
  }

  const confirmResult = validateConfirmPassword(newPassword, confirmPassword);
  if (!confirmResult.valid) {
    errors.confirmPassword = confirmResult.error;
  }

  if (currentPassword && newPassword && currentPassword === newPassword) {
    errors.newPassword = 'Mật khẩu mới phải khác mật khẩu hiện tại';
  }

  const hasErrors = Object.keys(errors).length > 0;
  if (hasErrors) {
    return { valid: false, errors };
  }

  return { valid: true };
};
