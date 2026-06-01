import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../components/common/Toast/ToastContext';
import { Button, Input } from '../../../components/ui';
import { validateEmail } from '../../../utils/validators';
import styles from './ForgotPassword.module.css';

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const ForgotPassword = () => {
  const { forgotPassword } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setEmail(e.target.value);
    if (error) setError('');
  };

  const validateForm = () => {
    const result = validateEmail(email);
    if (!result.valid) {
      setError(result.error);
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    const result = await forgotPassword(email);

    if (result.success) {
      setSubmitted(true);
      toast('Đã gửi yêu cầu đặt lại mật khẩu!', { variant: 'success' });
    } else {
      toast(result.error || 'Không thể gửi yêu cầu', { variant: 'error' });
    }

    setLoading(false);
  };

  const handleResend = () => {
    setSubmitted(false);
    setEmail('');
    setError('');
  };

  if (submitted) {
    return (
      <div className={styles.forgotPage}>
        <div className={styles.card}>
          {/* Success Icon */}
          <div className={styles.successIcon}>
            <CheckCircleIcon />
          </div>

          {/* Success Content */}
          <div className={styles.successContent}>
            <h1 className={styles.successTitle}>Đã gửi yêu cầu!</h1>
            <p className={styles.successMessage}>
              Chúng tôi đã gửi hướng dẫn đặt lại mật khẩu đến email{' '}
              <span className={styles.highlightEmail}>{email}</span>.
              Vui lòng kiểm tra hộp thư và làm theo hướng dẫn.
            </p>

            {/* Email Instructions */}
            <div className={styles.instructionsBox}>
              <div className={styles.instructionsIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
              </div>
              <p className={styles.instructionsText}>
                Nếu không tìm thấy email, hãy kiểm tra thư mục <strong>Spam</strong> hoặc{' '}
                <button type="button" className={styles.resendLink} onClick={handleResend}>
                  thử lại
                </button>
              </p>
            </div>

            {/* Back Button */}
            <Link to="/login" className={styles.backButton}>
              <ArrowLeftIcon />
              <span>Quay lại đăng nhập</span>
            </Link>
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
    <div className={styles.forgotPage}>
      <div className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.logoIcon}>A</div>
          <h1 className={styles.title}>Quên mật khẩu?</h1>
          <p className={styles.subtitle}>
            Không sao cả! Nhập email của bạn và chúng tôi sẽ gửi hướng dẫn đặt lại mật khẩu.
          </p>
        </div>

        {/* Form */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputWrapper}>
            <Input
              label="Email"
              type="email"
              placeholder="Nhập địa chỉ email của bạn"
              icon={MailIcon}
              value={email}
              onChange={handleChange}
              error={error}
              required
            />
          </div>

          <Button type="submit" fullWidth loading={loading} size="lg">
            Gửi yêu cầu
          </Button>
        </form>

        {/* Back Link */}
        <div className={styles.backLink}>
          <Link to="/login" className={styles.backLinkText}>
            <ArrowLeftIcon />
            <span>Quay lại đăng nhập</span>
          </Link>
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

export default ForgotPassword;
