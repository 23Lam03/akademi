import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../../../components/ui';
import AdminLayout from '../../../../components/layout/AdminLayout/AdminLayout';
import styles from './Settings.module.css';

// Icons
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const SaveIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);

const BankIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="22" x2="21" y2="22" />
    <line x1="6" y1="18" x2="6" y2="11" />
    <line x1="10" y1="18" x2="10" y2="11" />
    <line x1="14" y1="18" x2="14" y2="11" />
    <line x1="18" y1="18" x2="18" y2="11" />
    <polygon points="12 2 20 7 4 7" />
  </svg>
);

const TuitionIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const FileTextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

const ReceiptIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z" />
    <line x1="8" y1="8" x2="16" y2="8" />
    <line x1="8" y1="12" x2="16" y2="12" />
    <line x1="8" y1="16" x2="12" y2="16" />
  </svg>
);

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const Settings = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('bank');
  const [saving, setSaving] = useState(false);

  // Form states
  const [bankAccount, setBankAccount] = useState({
    bankName: 'Ngân hàng Vietcombank',
    bankBranch: 'Chi nhánh TP.HCM',
    accountNumber: '1234567890',
    accountHolder: 'Trường THPT Akademi',
    swiftCode: 'VCBVVNVX'
  });

  const [tuitionSettings, setTuitionSettings] = useState([
    { grade: 10, tuitionAmount: 1500000, description: 'Học phí khối 10' },
    { grade: 11, tuitionAmount: 1500000, description: 'Học phí khối 11' },
    { grade: 12, tuitionAmount: 1500000, description: 'Học phí khối 12' }
  ]);

  const [invoiceSettings, setInvoiceSettings] = useState({
    companyName: 'Trường THPT Akademi',
    taxNumber: '0123456789',
    address: '123 Đường ABC, Quận 1, TP.HCM',
    phone: '028 1234 5678',
    email: 'contact@akademi.edu.vn'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    autoReminder: true,
    reminderDays: 7,
    emailNotification: true,
    smsNotification: false,
    paymentConfirmation: true
  });

  const sections = [
    { id: 'bank', label: 'Tài khoản ngân hàng', icon: BankIcon },
    { id: 'tuition', label: 'Cấu hình học phí', icon: TuitionIcon },
    { id: 'invoice', label: 'Mẫu hóa đơn', icon: FileTextIcon },
    { id: 'receipt', label: 'Mẫu biên lai', icon: ReceiptIcon },
    { id: 'notification', label: 'Thông báo tự động', icon: BellIcon }
  ];

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('Đã lưu cài đặt thành công!');
    }, 1000);
  };

  const updateTuition = (index, field, value) => {
    const updated = [...tuitionSettings];
    updated[index][field] = value;
    setTuitionSettings(updated);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN').format(amount);
  };

  return (
    <AdminLayout>
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <span onClick={() => navigate('/admin')}>Trang chủ</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin')}>Quản trị</span>
          <ChevronRightIcon />
          <span onClick={() => navigate('/admin/finance')}>Tài chính</span>
          <ChevronRightIcon />
          <span>Cài đặt</span>
        </div>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>Cài đặt tài chính</h1>
            <span className={styles.subtitle}>
              Quản lý cấu hình tài chính của trường
            </span>
          </div>
          <div className={styles.headerActions}>
            <Button variant="primary" onClick={handleSave} loading={saving}>
              <SaveIcon />
              Lưu thay đổi
            </Button>
          </div>
        </div>

        <div className={styles.mainContent}>
          {/* Sidebar */}
          <div className={styles.sidebar}>
            <nav className={styles.nav}>
              {sections.map(section => {
                const IconComponent = section.icon;
                return (
                  <button
                    key={section.id}
                    className={`${styles.navItem} ${activeSection === section.id ? styles.activeNavItem : ''}`}
                    onClick={() => setActiveSection(section.id)}
                  >
                    <IconComponent />
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className={styles.content}>
            {/* Bank Account Settings */}
            {activeSection === 'bank' && (
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Thông tin tài khoản ngân hàng</h2>
                <p className={styles.sectionDesc}>
                  Cập nhật thông tin tài khoản ngân hàng để nhận thanh toán học phí
                </p>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Tên ngân hàng</label>
                    <Input
                      value={bankAccount.bankName}
                      onChange={(e) => setBankAccount({ ...bankAccount, bankName: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Chi nhánh</label>
                    <Input
                      value={bankAccount.bankBranch}
                      onChange={(e) => setBankAccount({ ...bankAccount, bankBranch: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Số tài khoản</label>
                    <Input
                      value={bankAccount.accountNumber}
                      onChange={(e) => setBankAccount({ ...bankAccount, accountNumber: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Tên chủ tài khoản</label>
                    <Input
                      value={bankAccount.accountHolder}
                      onChange={(e) => setBankAccount({ ...bankAccount, accountHolder: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Mã SWIFT</label>
                    <Input
                      value={bankAccount.swiftCode}
                      onChange={(e) => setBankAccount({ ...bankAccount, swiftCode: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tuition Settings */}
            {activeSection === 'tuition' && (
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Cấu hình học phí theo khối</h2>
                <p className={styles.sectionDesc}>
                  Thiết lập mức học phí cho từng khối lớp
                </p>
                <div className={styles.tuitionTable}>
                  <table>
                    <thead>
                      <tr>
                        <th>Khối lớp</th>
                        <th>Mức học phí (VNĐ/tháng)</th>
                        <th>Mô tả</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tuitionSettings.map((item, index) => (
                        <tr key={item.grade}>
                          <td>Khối {item.grade}</td>
                          <td>
                            <input
                              type="number"
                              className={styles.tuitionInput}
                              value={item.tuitionAmount}
                              onChange={(e) => updateTuition(index, 'tuitionAmount', Number(e.target.value))}
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              className={styles.tuitionInput}
                              value={item.description}
                              onChange={(e) => updateTuition(index, 'description', e.target.value)}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Invoice Settings */}
            {activeSection === 'invoice' && (
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Mẫu hóa đơn</h2>
                <p className={styles.sectionDesc}>
                  Cấu hình thông tin hiển thị trên hóa đơn
                </p>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Tên công ty</label>
                    <Input
                      value={invoiceSettings.companyName}
                      onChange={(e) => setInvoiceSettings({ ...invoiceSettings, companyName: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Mã số thuế</label>
                    <Input
                      value={invoiceSettings.taxNumber}
                      onChange={(e) => setInvoiceSettings({ ...invoiceSettings, taxNumber: e.target.value })}
                    />
                  </div>
                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <label className={styles.label}>Địa chỉ</label>
                    <Input
                      value={invoiceSettings.address}
                      onChange={(e) => setInvoiceSettings({ ...invoiceSettings, address: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Số điện thoại</label>
                    <Input
                      value={invoiceSettings.phone}
                      onChange={(e) => setInvoiceSettings({ ...invoiceSettings, phone: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Email</label>
                    <Input
                      value={invoiceSettings.email}
                      onChange={(e) => setInvoiceSettings({ ...invoiceSettings, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Receipt Settings */}
            {activeSection === 'receipt' && (
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Mẫu biên lai</h2>
                <p className={styles.sectionDesc}>
                  Cấu hình mẫu biên lai thanh toán
                </p>
                <div className={styles.receiptPreview}>
                  <div className={styles.receiptCard}>
                    <div className={styles.receiptHeader}>
                      <h3>BIÊN LAI THU TIỀN</h3>
                      <p>Trường THPT Akademi</p>
                      <p>123 Đường ABC, Quận 1, TP.HCM</p>
                    </div>
                    <div className={styles.receiptBody}>
                      <div className={styles.receiptRow}>
                        <span>Họ tên:</span>
                        <span>Nguyễn Văn A</span>
                      </div>
                      <div className={styles.receiptRow}>
                        <span>Lớp:</span>
                        <span>10A1</span>
                      </div>
                      <div className={styles.receiptRow}>
                        <span>Số tiền:</span>
                        <span>1.500.000 VNĐ</span>
                      </div>
                      <div className={styles.receiptRow}>
                        <span>Ngày:</span>
                        <span>{new Date().toLocaleDateString('vi-VN')}</span>
                      </div>
                    </div>
                    <div className={styles.receiptFooter}>
                      <p>Người thu tiền</p>
                      <div className={styles.signatureLine}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeSection === 'notification' && (
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Thông báo tự động</h2>
                <p className={styles.sectionDesc}>
                  Cấu hình các thông báo tự động cho hệ thống tài chính
                </p>
                <div className={styles.notificationList}>
                  <div className={styles.notificationItem}>
                    <div className={styles.notificationInfo}>
                      <span className={styles.notificationLabel}>Nhắc nợ tự động</span>
                      <span className={styles.notificationDesc}>
                        Gửi thông báo nhắc nợ khi học phí đến hạn
                      </span>
                    </div>
                    <label className={styles.switch}>
                      <input
                        type="checkbox"
                        checked={notificationSettings.autoReminder}
                        onChange={(e) => setNotificationSettings({ ...notificationSettings, autoReminder: e.target.checked })}
                      />
                      <span className={styles.slider}></span>
                    </label>
                  </div>
                  <div className={styles.notificationItem}>
                    <div className={styles.notificationInfo}>
                      <span className={styles.notificationLabel}>Số ngày nhắc trước</span>
                      <span className={styles.notificationDesc}>
                        Số ngày trước hạn để gửi nhắc nhở
                      </span>
                    </div>
                    <select
                      className={styles.select}
                      value={notificationSettings.reminderDays}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, reminderDays: Number(e.target.value) })}
                      disabled={!notificationSettings.autoReminder}
                    >
                      <option value={3}>3 ngày</option>
                      <option value={5}>5 ngày</option>
                      <option value={7}>7 ngày</option>
                      <option value={14}>14 ngày</option>
                    </select>
                  </div>
                  <div className={styles.notificationItem}>
                    <div className={styles.notificationInfo}>
                      <span className={styles.notificationLabel}>Thông báo qua Email</span>
                      <span className={styles.notificationDesc}>
                        Gửi thông báo qua email cho phụ huynh
                      </span>
                    </div>
                    <label className={styles.switch}>
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailNotification}
                        onChange={(e) => setNotificationSettings({ ...notificationSettings, emailNotification: e.target.checked })}
                      />
                      <span className={styles.slider}></span>
                    </label>
                  </div>
                  <div className={styles.notificationItem}>
                    <div className={styles.notificationInfo}>
                      <span className={styles.notificationLabel}>Thông báo qua SMS</span>
                      <span className={styles.notificationDesc}>
                        Gửi thông báo qua tin nhắn SMS
                      </span>
                    </div>
                    <label className={styles.switch}>
                      <input
                        type="checkbox"
                        checked={notificationSettings.smsNotification}
                        onChange={(e) => setNotificationSettings({ ...notificationSettings, smsNotification: e.target.checked })}
                      />
                      <span className={styles.slider}></span>
                    </label>
                  </div>
                  <div className={styles.notificationItem}>
                    <div className={styles.notificationInfo}>
                      <span className={styles.notificationLabel}>Xác nhận thanh toán</span>
                      <span className={styles.notificationDesc}>
                        Gửi xác nhận khi nhận được thanh toán
                      </span>
                    </div>
                    <label className={styles.switch}>
                      <input
                        type="checkbox"
                        checked={notificationSettings.paymentConfirmation}
                        onChange={(e) => setNotificationSettings({ ...notificationSettings, paymentConfirmation: e.target.checked })}
                      />
                      <span className={styles.slider}></span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Settings;
