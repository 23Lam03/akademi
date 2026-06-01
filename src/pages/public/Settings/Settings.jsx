import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../components/common';
import { useTheme } from '../../../contexts/ThemeContext';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Switch } from '../../../components/ui';
import { validateFullName, validateEmail, validatePhone, validateChangePasswordForm } from '../../../utils/validators';
import styles from './Settings.module.css';

const Settings = () => {
  const { user, updateProfile, changePassword, logout } = useAuth();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('profile');
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || null);
  const [isLoading, setIsLoading] = useState(false);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [profileErrors, setProfileErrors] = useState({});

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // Notification preferences state
  const [notifications, setNotifications] = useState(() => {
    const stored = localStorage.getItem('notificationPreferences');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      emailNotifications: true,
      newMessages: true,
      gradeUpdates: true,
      schoolEvents: false,
      weeklyReports: false,
    };
  });

  const tabs = [
    { id: 'profile', label: 'Thông tin cá nhân', icon: 'user' },
    { id: 'security', label: 'Bảo mật', icon: 'lock' },
    { id: 'appearance', label: 'Giao diện', icon: 'palette' },
    { id: 'notifications', label: 'Thông báo', icon: 'bell' },
  ];

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleProfileInputChange = (e) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
    if (profileErrors[name]) {
      setProfileErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateProfileForm = () => {
    const newErrors = {};

    const nameResult = validateFullName(profileForm.fullName);
    if (!nameResult.valid) {
      newErrors.fullName = nameResult.error;
    }

    const emailResult = validateEmail(profileForm.email);
    if (!emailResult.valid) {
      newErrors.email = emailResult.error;
    }

    if (profileForm.phone) {
      const phoneResult = validatePhone(profileForm.phone);
      if (!phoneResult.valid) {
        newErrors.phone = phoneResult.error;
      }
    }

    setProfileErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveProfile = async () => {
    if (!validateProfileForm()) return;

    setIsLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 500));

      const updates = {
        ...profileForm,
        avatar: avatarPreview,
      };
      updateProfile(updates);
      toast('Cập nhật hồ sơ thành công!', { variant: 'success' });
    } catch (error) {
      toast('Đã xảy ra lỗi khi cập nhật hồ sơ', { variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const toggleShowPassword = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const validatePasswordForm = () => {
    const result = validateChangePasswordForm(
      passwordForm.currentPassword,
      passwordForm.newPassword,
      passwordForm.confirmPassword
    );

    if (!result.valid) {
      setPasswordErrors(result.errors);
      return false;
    }
    return true;
  };

  const handleChangePassword = async () => {
    if (!validatePasswordForm()) return;

    setIsLoading(true);
    try {
      const result = await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      if (result.success) {
        toast('Đổi mật khẩu thành công!', { variant: 'success' });
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        toast(result.error || 'Đã xảy ra lỗi', { variant: 'error' });
      }
    } catch (error) {
      toast('Đã xảy ra lỗi khi đổi mật khẩu', { variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotificationChange = (key, value) => {
    const updated = { ...notifications, [key]: value };
    setNotifications(updated);
    localStorage.setItem('notificationPreferences', JSON.stringify(updated));
    toast('Đã lưu cài đặt thông báo', { variant: 'success' });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  if (!user) {
    return (
      <div className={styles.container}>
        <div className={styles.notLoggedIn}>
          <p>Bạn chưa đăng nhập</p>
          <Link to="/login">
            <Button>Đăng nhập</Button>
          </Link>
        </div>
      </div>
    );
  }

  const renderTabIcon = (icon) => {
    switch (icon) {
      case 'user':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        );
      case 'lock':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        );
      case 'palette':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="13.5" cy="6.5" r=".5" />
            <circle cx="17.5" cy="10.5" r=".5" />
            <circle cx="8.5" cy="7.5" r=".5" />
            <circle cx="6.5" cy="12.5" r=".5" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z" />
          </svg>
        );
      case 'bell':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <nav className={styles.breadcrumb}>
            <Link to="/" className={styles.breadcrumbLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Trang chủ
            </Link>
            <span className={styles.breadcrumbSeparator}>/</span>
            <span className={styles.breadcrumbCurrent}>Cài đặt</span>
          </nav>
        </div>

        <div className={styles.pageTitle}>
          <h1>Cài đặt</h1>
        </div>

        {/* Tabs */}
        <div className={styles.tabsWrapper}>
          <div className={styles.tabs}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {renderTabIcon(tab.icon)}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className={styles.tabContent}>
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className={styles.section}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Thông tin cá nhân
                </h3>

                <div className={styles.avatarSection}>
                  <div className={styles.avatarWrapper} onClick={handleAvatarClick}>
                    {avatarPreview ? (
                      <img src={avatarPreview} alt={user.fullName} className={styles.avatarImage} />
                    ) : (
                      <div className={styles.avatarFallback}>{getInitials(user.fullName)}</div>
                    )}
                    <div className={styles.avatarOverlay}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className={styles.hiddenInput}
                  />
                  <div className={styles.avatarInfo}>
                    <p className={styles.avatarText}>Ảnh đại diện</p>
                    <p className={styles.avatarHint}>Nhấp để tải lên ảnh mới</p>
                  </div>
                </div>

                <div className={styles.formGrid}>
                  <Input
                    label="Họ và tên"
                    name="fullName"
                    value={profileForm.fullName}
                    onChange={handleProfileInputChange}
                    error={profileErrors.fullName}
                    placeholder="Nhập họ và tên"
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={profileForm.email}
                    onChange={handleProfileInputChange}
                    error={profileErrors.email}
                    placeholder="Nhập email"
                  />
                  <Input
                    label="Số điện thoại"
                    name="phone"
                    value={profileForm.phone}
                    onChange={handleProfileInputChange}
                    error={profileErrors.phone}
                    placeholder="Nhập số điện thoại"
                  />
                  <Input
                    label="Địa chỉ"
                    name="address"
                    value={profileForm.address}
                    onChange={handleProfileInputChange}
                    placeholder="Nhập địa chỉ"
                  />
                </div>

                <div className={styles.formActions}>
                  <Button
                    variant="primary"
                    onClick={handleSaveProfile}
                    loading={isLoading}
                  >
                    Lưu thay đổi
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className={styles.section}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Đổi mật khẩu
                </h3>

                <div className={styles.passwordForm}>
                  <div className={styles.passwordField}>
                    <Input
                      label="Mật khẩu hiện tại"
                      name="currentPassword"
                      type={showPassword.current ? 'text' : 'password'}
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordInputChange}
                      error={passwordErrors.currentPassword}
                      placeholder="Nhập mật khẩu hiện tại"
                    />
                    <button
                      type="button"
                      className={styles.passwordToggle}
                      onClick={() => toggleShowPassword('current')}
                    >
                      {showPassword.current ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>

                  <div className={styles.passwordField}>
                    <Input
                      label="Mật khẩu mới"
                      name="newPassword"
                      type={showPassword.new ? 'text' : 'password'}
                      value={passwordForm.newPassword}
                      onChange={handlePasswordInputChange}
                      error={passwordErrors.newPassword}
                      placeholder="Nhập mật khẩu mới"
                    />
                    <button
                      type="button"
                      className={styles.passwordToggle}
                      onClick={() => toggleShowPassword('new')}
                    >
                      {showPassword.new ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>

                  <div className={styles.passwordField}>
                    <Input
                      label="Xác nhận mật khẩu mới"
                      name="confirmPassword"
                      type={showPassword.confirm ? 'text' : 'password'}
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordInputChange}
                      error={passwordErrors.confirmPassword}
                      placeholder="Nhập lại mật khẩu mới"
                    />
                    <button
                      type="button"
                      className={styles.passwordToggle}
                      onClick={() => toggleShowPassword('confirm')}
                    >
                      {showPassword.confirm ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <div className={styles.formActions}>
                  <Button
                    variant="primary"
                    onClick={handleChangePassword}
                    loading={isLoading}
                  >
                    Đổi mật khẩu
                  </Button>
                </div>
              </div>

              <div className={styles.card}>
                <h3 className={styles.cardTitle}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                  Phiên đăng nhập
                </h3>

                <div className={styles.sessionInfo}>
                  <div className={styles.sessionItem}>
                    <div className={styles.sessionIcon}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div className={styles.sessionContent}>
                      <span className={styles.sessionLabel}>Hoạt động lần cuối</span>
                      <span className={styles.sessionValue}>Hôm nay, 10:30</span>
                    </div>
                  </div>

                  <div className={styles.sessionItem}>
                    <div className={styles.sessionIcon}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                      </svg>
                    </div>
                    <div className={styles.sessionContent}>
                      <span className={styles.sessionLabel}>Thiết bị đang hoạt động</span>
                      <span className={styles.sessionValue}>Chrome trên macOS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <div className={styles.section}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="13.5" cy="6.5" r=".5" />
                    <circle cx="17.5" cy="10.5" r=".5" />
                    <circle cx="8.5" cy="7.5" r=".5" />
                    <circle cx="6.5" cy="12.5" r=".5" />
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z" />
                  </svg>
                  Giao diện
                </h3>

                <div className={styles.themeSelector}>
                  <p className={styles.themeDescription}>Chọn giao diện phù hợp với bạn</p>
                  <div className={styles.themeOptions}>
                    <button
                      className={`${styles.themeOption} ${theme === 'light' ? styles.themeOptionActive : ''}`}
                      onClick={() => setTheme('light')}
                    >
                      <div className={styles.themeIcon}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="5" />
                          <line x1="12" y1="1" x2="12" y2="3" />
                          <line x1="12" y1="21" x2="12" y2="23" />
                          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                          <line x1="1" y1="12" x2="3" y2="12" />
                          <line x1="21" y1="12" x2="23" y2="12" />
                          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                        </svg>
                      </div>
                      <span className={styles.themeLabel}>Sáng</span>
                      <span className={styles.themeDesc}>Mặc định</span>
                    </button>

                    <button
                      className={`${styles.themeOption} ${theme === 'dark' ? styles.themeOptionActive : ''}`}
                      onClick={() => setTheme('dark')}
                    >
                      <div className={styles.themeIcon}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                      </div>
                      <span className={styles.themeLabel}>Tối</span>
                      <span className={styles.themeDesc}>Tiết kiệm pin</span>
                    </button>

                    <button
                      className={`${styles.themeOption} ${theme === 'system' ? styles.themeOptionActive : ''}`}
                      onClick={() => setTheme('system')}
                    >
                      <div className={styles.themeIcon}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                          <line x1="8" y1="21" x2="16" y2="21" />
                          <line x1="12" y1="17" x2="12" y2="21" />
                        </svg>
                      </div>
                      <span className={styles.themeLabel}>Hệ thống</span>
                      <span className={styles.themeDesc}>Tự động</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className={styles.section}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  Cài đặt thông báo
                </h3>

                <div className={styles.notificationList}>
                  <div className={styles.notificationItem}>
                    <div className={styles.notificationContent}>
                      <span className={styles.notificationLabel}>Nhận thông báo qua email</span>
                      <span className={styles.notificationDesc}>Nhận thông báo quan trọng qua hộp thư email</span>
                    </div>
                    <Switch
                      checked={notifications.emailNotifications}
                      onChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                    />
                  </div>

                  <div className={styles.notificationItem}>
                    <div className={styles.notificationContent}>
                      <span className={styles.notificationLabel}>Thông báo tin nhắn mới</span>
                      <span className={styles.notificationDesc}>Thông báo khi có tin nhắn mới từ giáo viên hoặc quản trị viên</span>
                    </div>
                    <Switch
                      checked={notifications.newMessages}
                      onChange={(checked) => handleNotificationChange('newMessages', checked)}
                    />
                  </div>

                  <div className={styles.notificationItem}>
                    <div className={styles.notificationContent}>
                      <span className={styles.notificationLabel}>Thông báo điểm số</span>
                      <span className={styles.notificationDesc}>Thông báo khi có cập nhật về điểm số và kết quả học tập</span>
                    </div>
                    <Switch
                      checked={notifications.gradeUpdates}
                      onChange={(checked) => handleNotificationChange('gradeUpdates', checked)}
                    />
                  </div>

                  <div className={styles.notificationItem}>
                    <div className={styles.notificationContent}>
                      <span className={styles.notificationLabel}>Thông báo sự kiện trường</span>
                      <span className={styles.notificationDesc}>Thông báo về các sự kiện, hoạt động của trường</span>
                    </div>
                    <Switch
                      checked={notifications.schoolEvents}
                      onChange={(checked) => handleNotificationChange('schoolEvents', checked)}
                    />
                  </div>

                  <div className={styles.notificationItem}>
                    <div className={styles.notificationContent}>
                      <span className={styles.notificationLabel}>Email báo cáo tuần</span>
                      <span className={styles.notificationDesc}>Nhận báo cáo tổng kết hoạt động hàng tuần qua email</span>
                    </div>
                    <Switch
                      checked={notifications.weeklyReports}
                      onChange={(checked) => handleNotificationChange('weeklyReports', checked)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
