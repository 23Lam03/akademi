import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { Button, Input } from '../../../components/ui';
import { validateChangePasswordForm } from '../../../utils/validators';
import styles from './ChangePassword.module.css';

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

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const getDashboardPath = (role) => {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'teacher':
      return '/teacher/dashboard';
    case 'student':
      return '/student/dashboard';
    default:
      return '/';
  }
};

const ChangePassword = () => {
  const { changePassword, isAuthenticated, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const validationResult = validateChangePasswordForm(
      formData.currentPassword,
      formData.newPassword,
      formData.confirmPassword
    );
    if (!validationResult.valid) {
      setErrors(validationResult.errors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    const result = await changePassword(formData.currentPassword, formData.newPassword);

    if (result.success) {
      setSuccess(true);
      toast('Đổi mật khẩu thành công!', { variant: 'success', duration: 5000 });
      
      setTimeout(() => {
        const redirectPath = getDashboardPath(user?.role);
        navigate(redirectPath);
      }, 2000);
    } else {
      toast(result.error || 'Không thể đổi mật khẩu', { variant: 'error' });
    }

    setLoading(false);
  };

  const handleBack = () => {
    const redirectPath = getDashboardPath(user?.role);
    navigate(redirectPath);
  };

  if (success) {
    return (
      <div className={styles.changePasswordPage}>
        <div className={styles.card}>
          {/* Success Icon */}
          <div className={styles.successIcon}>
            <CheckCircleIcon />
          </div>

          {/* Success Content */}
          <div className={styles.successContent}>
            <h1 className={styles.successTitle}>Đổi mật khẩu thành công!</h1>
            <p className={styles.successMessage}>
              Mật khẩu của bạn đã được thay đổi.<br />
              Bạn sẽ được chuyển hướng về trang chính trong giây lát...
            </p>

            {/* Back Button */}
            <Button onClick={handleBack} fullWidth variant="secondary">
              Quay về trang chính
            </Button>
          </div>
        </div>

        {/* Background Decoration */}
        <div className={styles.bgDecoration}>
          <div className={styles.bgCircle1} />
          <div className={styles.bgCircle2} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.changePasswordPage}>
      <div className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
          <Link to="/login" className={styles.backButton}>
            <ArrowLeftIcon />
          </Link>
          <div className={styles.logoIcon}>A</div>
          <h1 className={styles.title}>Đổi mật khẩu</h1>
          <p className={styles.subtitle}>
            Cập nhật mật khẩu để bảo vệ tài khoản của bạn
          </p>
        </div>

        {/* Form */}
        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Current Password */}
          <div className={styles.passwordWrapper}>
            <Input
              label="Mật khẩu hiện tại"
              name="currentPassword"
              type={showCurrentPassword ? 'text' : 'password'}
              placeholder="Nhập mật khẩu hiện tại"
              icon={LockIcon}
              value={formData.currentPassword}
              onChange={handleChange}
              error={errors.currentPassword}
              required
            />
            <button
              type="button"
              className={styles.togglePassword}
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              aria-label={showCurrentPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showCurrentPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>

          {/* New Password */}
          <div className={styles.passwordWrapper}>
            <Input
              label="Mật khẩu mới"
              name="newPassword"
              type={showNewPassword ? 'text' : 'password'}
              placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
              icon={LockIcon}
              value={formData.newPassword}
              onChange={handleChange}
              error={errors.newPassword}
              required
            />
            <button
              type="button"
              className={styles.togglePassword}
              onClick={() => setShowNewPassword(!showNewPassword)}
              aria-label={showNewPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showNewPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className={styles.passwordWrapper}>
            <Input
              label="Xác nhận mật khẩu mới"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Nhập lại mật khẩu mới"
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

          {/* Submit Button */}
          <Button type="submit" fullWidth loading={loading} size="lg">
            Cập nhật mật khẩu
          </Button>
        </form>

        {/* Back Link */}
        <div className={styles.backLink}>
          <button type="button" onClick={handleBack} className={styles.backLinkButton}>
            Quay về trang chính
          </button>
        </div>
      </div>

      {/* Background Decoration */}
      <div className={styles.bgDecoration}>
        <div className={styles.bgCircle1} />
        <div className={styles.bgCircle2} />
      </div>
    </div>
  );
};

export default ChangePassword;
