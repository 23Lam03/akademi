import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { Button, Input } from '../../../components/ui';
import { validateEmail, validatePassword } from '../../../utils/validators';
import { ROLES } from '../../../data/roles';
import styles from './Login.module.css';

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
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

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const MicrosoftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#F25022" d="M1 1h10v10H1z"/>
    <path fill="#00A4EF" d="M1 13h10v10H1z"/>
    <path fill="#7FBA00" d="M13 1h10v10H13z"/>
    <path fill="#FFB900" d="M13 13h10v10H13z"/>
  </svg>
);

const BookIcon = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" fill="none" opacity="0.2">
    <path d="M30 20C30 15 35 10 40 10H100C105 10 110 15 110 20V100C110 105 105 110 100 110H40C35 110 30 105 30 100V20Z" stroke="white" strokeWidth="3"/>
    <path d="M40 30H100" stroke="white" strokeWidth="2"/>
    <path d="M40 45H90" stroke="white" strokeWidth="2"/>
    <path d="M40 60H95" stroke="white" strokeWidth="2"/>
    <path d="M40 75H85" stroke="white" strokeWidth="2"/>
    <circle cx="25" cy="65" r="15" stroke="white" strokeWidth="2"/>
    <path d="M20 65L25 70L30 60" stroke="white" strokeWidth="2"/>
  </svg>
);

const GraduationCapIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.15">
    <path d="M40 5L10 25L40 45L70 25L40 5Z" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.3"/>
    <path d="M10 25V45L40 65L70 45V25" stroke="white" strokeWidth="2"/>
    <path d="M25 55V70" stroke="white" strokeWidth="2"/>
    <path d="M40 65V75" stroke="white" strokeWidth="2"/>
    <path d="M55 55V70" stroke="white" strokeWidth="2"/>
    <rect x="20" y="70" width="40" height="5" rx="2" stroke="white" strokeWidth="2"/>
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

const Login = () => {
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  if (authLoading) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;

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
    const newErrors = {};

    const emailResult = validateEmail(formData.email);
    if (!emailResult.valid) {
      newErrors.email = emailResult.error;
    }

    const passwordResult = validatePassword(formData.password);
    if (!passwordResult.valid) {
      newErrors.password = passwordResult.error;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      toast('Đăng nhập thành công!', { variant: 'success' });
      const redirectPath = getDashboardPath(result.user.role);
      navigate(redirectPath);
    } else {
      toast(result.error || 'Đăng nhập thất bại', { variant: 'error' });
    }

    setLoading(false);
  };

  return (
    <div className={styles.loginPage}>
      {/* Left Side - Branding */}
      <div className={styles.brandingSide}>
        <div className={styles.brandingContent}>
          {/* Decorative Elements */}
          <div className={styles.decorativeCircle1} />
          <div className={styles.decorativeCircle2} />
          <div className={styles.decorativeCircle3} />
          <div className={styles.decorativeRect1} />
          <div className={styles.decorativeRect2} />

          {/* Logo */}
          <div className={styles.brandingLogo}>
            <div className={styles.logoIcon}>A</div>
            <span className={styles.logoText}>Akademi</span>
          </div>

          {/* Main Content */}
          <div className={styles.brandingMain}>
            <h1 className={styles.brandingTitle}>
              Hệ thống Quản lý<br />
              Trường học
            </h1>
            <p className={styles.brandingSubtitle}>
              Nơi chắp cánh ước mơ, xây dựng tương lai
            </p>
          </div>

          {/* Decorative Illustrations */}
          <div className={styles.illustration}>
            <BookIcon />
          </div>
          <div className={styles.illustration2}>
            <GraduationCapIcon />
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className={styles.formSide}>
        <div className={styles.formContainer}>
          {/* Logo Header */}
          <div className={styles.formHeader}>
            <div className={styles.formLogoIcon}>A</div>
            <h2 className={styles.formTitle}>Đăng nhập</h2>
            <p className={styles.formSubtitle}>Chào mừng bạn quay trở lại!</p>
          </div>

          {/* Login Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className={styles.inputWrapper}>
              <Input
                label="Email"
                type="email"
                placeholder="Nhập địa chỉ email"
                icon={MailIcon}
                value={formData.email}
                onChange={handleChange}
                name="email"
                error={errors.email}
                required
              />
            </div>

            {/* Password Field */}
            <div className={styles.passwordWrapper}>
              <Input
                label="Mật khẩu"
                type={showPassword ? 'text' : 'password'}
                placeholder="Nhập mật khẩu"
                icon={LockIcon}
                value={formData.password}
                onChange={handleChange}
                name="password"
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

            {/* Remember & Forgot */}
            <div className={styles.formOptions}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxCustom} />
                <span className={styles.checkboxText}>Ghi nhớ đăng nhập</span>
              </label>
              <Link to="/forgot-password" className={styles.forgotLink}>
                Quên mật khẩu?
              </Link>
            </div>

            {/* Submit Button */}
            <Button type="submit" fullWidth loading={loading} size="lg">
              Đăng nhập
            </Button>

            {/* Divider */}
            <div className={styles.divider}>
              <span className={styles.dividerLine} />
              <span className={styles.dividerText}>hoặc</span>
              <span className={styles.dividerLine} />
            </div>

            {/* Social Login Buttons */}
            <div className={styles.socialButtons}>
              <button type="button" className={styles.socialButton}>
                <GoogleIcon />
                <span>Đăng nhập với Google</span>
              </button>
              <button type="button" className={styles.socialButton}>
                <MicrosoftIcon />
                <span>Đăng nhập với Microsoft</span>
              </button>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className={styles.demoBox}>
            <div className={styles.demoHeader}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01"/>
              </svg>
              <span>Tài khoản demo</span>
            </div>
            <div className={styles.demoCredentials}>
              <div className={styles.demoItem}>
                <span className={styles.demoRole}>Admin:</span>
                <code>admin@akademi.vn / 123456</code>
              </div>
              <div className={styles.demoItem}>
                <span className={styles.demoRole}>Teacher:</span>
                <code>teacher@akademi.vn / 123456</code>
              </div>
              <div className={styles.demoItem}>
                <span className={styles.demoRole}>Student:</span>
                <code>student@akademi.vn / 123456</code>
              </div>
            </div>
          </div>

          {/* Register Link */}
          <div className={styles.registerPrompt}>
            <span>Chưa có tài khoản?</span>
            <Link to="/register" className={styles.registerLink}>
              Đăng ký ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
