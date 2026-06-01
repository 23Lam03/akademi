import { useState } from 'react';
import { StudentLayout } from '../../../components/layout';
import { Card, Button, Input, Avatar } from '../../../components/ui';
import styles from './Profile.module.css';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'Nguyễn Văn Minh',
    email: 'minh.nguyen@email.com',
    phone: '0912345678',
    address: '123 Đường ABC, Quận 1, TP.HCM',
  });

  const studentInfo = {
    avatar: null,
    fullName: 'Nguyễn Văn Minh',
    class: '10A1',
    studentCode: 'HS2024001',
    email: 'minh.nguyen@email.com',
    dob: '15/03/2009',
    gender: 'Nam',
    address: '123 Đường ABC, Quận 1, TP.HCM',
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <StudentLayout title="Hồ sơ cá nhân">
      <div className={styles.profile}>
        <div className={styles.profileGrid}>
          <Card className={styles.infoCard}>
            <Card.Body>
              <div className={styles.avatarSection}>
                <Avatar name={studentInfo.fullName} size="xl" className={styles.avatar} />
                <h2 className={styles.name}>{studentInfo.fullName}</h2>
                <p className={styles.classLabel}>Lớp {studentInfo.class}</p>
              </div>

              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Mã học sinh</span>
                  <span className={styles.infoValue}>{studentInfo.studentCode}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Email</span>
                  <span className={styles.infoValue}>{studentInfo.email}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Ngày sinh</span>
                  <span className={styles.infoValue}>{studentInfo.dob}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Giới tính</span>
                  <span className={styles.infoValue}>{studentInfo.gender}</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Địa chỉ</span>
                  <span className={styles.infoValue}>{studentInfo.address}</span>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card className={styles.editCard}>
            <Card.Header title={isEditing ? 'Chỉnh sửa thông tin' : 'Thông tin cá nhân'} />
            <Card.Body>
              {isEditing ? (
                <div className={styles.editForm}>
                  <Input
                    label="Họ và tên"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <Input
                    label="Số điện thoại"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  <Input
                    label="Địa chỉ"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                  <div className={styles.formActions}>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Hủy
                    </Button>
                    <Button onClick={handleSave}>
                      Lưu thay đổi
                    </Button>
                  </div>
                </div>
              ) : (
                <div className={styles.viewForm}>
                  <div className={styles.viewItem}>
                    <span className={styles.viewLabel}>Họ và tên</span>
                    <span className={styles.viewValue}>{formData.fullName}</span>
                  </div>
                  <div className={styles.viewItem}>
                    <span className={styles.viewLabel}>Email</span>
                    <span className={styles.viewValue}>{formData.email}</span>
                  </div>
                  <div className={styles.viewItem}>
                    <span className={styles.viewLabel}>Số điện thoại</span>
                    <span className={styles.viewValue}>{formData.phone}</span>
                  </div>
                  <div className={styles.viewItem}>
                    <span className={styles.viewLabel}>Địa chỉ</span>
                    <span className={styles.viewValue}>{formData.address}</span>
                  </div>
                  <div className={styles.viewActions}>
                    <Button onClick={() => setIsEditing(true)}>
                      Chỉnh sửa
                    </Button>
                  </div>
                </div>
              )}
            </Card.Body>
          </Card>
        </div>
      </div>
    </StudentLayout>
  );
};

export default Profile;
