import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { Button, Input } from '../../../components/ui';
import { validateRegisterForm } from '../../../utils/validators';
import { ROLES } from '../../../data/roles';
import styles from './Register.module.css';

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeOffIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const getDashboardPath = (role) => {
  switch (role) {
    case ROLES.ADMIN:
      return '/admin/dashboard';
    case ROLES.TEACHER:
      return '/teacher/dashboard';
    case ROLES.STUDENT:
      return '/student/dashboard';
    default:
      return '/';
  }
};

const Register = () => {
  const { register, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  if (authLoading) return null;
  if (isAuthenticated) {
    return <Link to="/" />;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const validationResult = validateRegisterForm(formData);
    if (!validationResult.valid) {
      setErrors(validationResult.errors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.acceptTerms) {
      toast('Vui lòng đồng ý với Điều khoản sử dụng và Chính sách bảo mật', { variant: 'warning' });
      return;
    }

    if (!validateForm()) return;

    setLoading(true);

    try {
      const result = await register({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: formData.role,
      });

      if (result.success) {
        toast('Đăng ký thành công!', { variant: 'success' });
        const redirectPath = getDashboardPath(formData.role);
        navigate(redirectPath);
      } else {
        toast(result.error || 'Đăng ký thất bại', { variant: 'error' });
      }
    } catch (error) {
      toast('Đã xảy ra lỗi khi đăng ký', { variant: 'error' });
    }

    setLoading(false);
  };

  return (
    <div className={styles.registerPage}>
      <div className={styles.registerContainer}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.logoIcon}>A</div>
          <h1 className={styles.title}>Tạo tài khoản mới</h1>
          <p className={styles.subtitle}>Đăng ký để bắt đầu hành trình của bạn</p>
        </div>

        {/* Form */}
        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className={styles.inputWrapper}>
            <Input
              label="Họ và tên"
              name="fullName"
              type="text"
              placeholder="Nhập họ và tên đầy đủ"
              icon={UserIcon}
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              required
            />
          </div>

          {/* Email */}
          <div className={styles.inputWrapper}>
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Nhập địa chỉ email"
              icon={MailIcon}
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
            />
          </div>

          {/* Phone */}
          <div className={styles.inputWrapper}>
            <Input
              label="Số điện thoại"
              name="phone"
              type="tel"
              placeholder="Nhập số điện thoại (VD: 0912345678)"
              icon={PhoneIcon}
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
              required
            />
          </div>

          {/* Password */}
          <div className={styles.passwordWrapper}>
            <Input
              label="Mật khẩu"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
              icon={LockIcon}
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              required
            />
            <button
              type="button"
              className={styles.togglePassword}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className={styles.passwordWrapper}>
            <Input
              label="Xác nhận mật khẩu"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Nhập lại mật khẩu"
              icon={LockIcon}
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              required
            />
            <button
              type="button"
              className={styles.togglePassword}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>

          {/* Role Select */}
          <div className={styles.selectWrapper}>
            <label className={styles.selectLabel}>Vai trò</label>
            <div className={styles.selectContainer}>
              <select
                name="role"
                className={styles.select}
                value={formData.role}
                onChange={handleChange}
              >
                <option value="student">Học sinh</option>
                <option value="teacher">Giáo viên</option>
              </select>
              <span className={styles.selectIcon}>
                <ChevronDownIcon />
              </span>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className={styles.termsWrapper}>
            <label className={styles.termsLabel}>
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                className={styles.checkbox}
              />
              <span className={styles.checkboxCustom}>
                {formData.acceptTerms && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                )}
              </span>
              <span className={styles.termsText}>
                Tôi đồng ý với{' '}
                <a href="/terms" className={styles.termsLink}>Điều khoản sử dụng</a>
                {' '}và{' '}
                <a href="/privacy" className={styles.termsLink}>Chính sách bảo mật</a>
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <Button type="submit" fullWidth loading={loading} size="lg">
            Đăng ký
          </Button>
        </form>

        {/* Login Link */}
        <div className={styles.loginPrompt}>
          <span>Đã có tài khoản?</span>
          <Link to="/login" className={styles.loginLink}>
            Đăng nhập ngay
          </Link>
        </div>
      </div>

      {/* Background Decoration */}
      <div className={styles.bgDecoration}>
        <div className={styles.bgCircle1} />
        <div className={styles.bgCircle2} />
        <div className={styles.bgCircle3} />
      </div>
    </div>
  );
};

export default Register;
