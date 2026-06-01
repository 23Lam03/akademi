import { useState } from 'react';
import Layout from '../../../components/layout/Layout';
import { Card, Button, Input } from '../../../components/ui';
import styles from './Settings.module.css';

const Settings = () => {
  const [schoolName, setSchoolName] = useState('Trường Trung học Phổ thông Akademi');
  const [address, setAddress] = useState('123 Đường ABC, Quận 1, TP. Hồ Chí Minh');
  const [phone, setPhone] = useState('028 1234 5678');
  const [email, setEmail] = useState('contact@akademi.edu.vn');
  
  const [academicYear, setAcademicYear] = useState('2025-2026');
  const [semester1Start, setSemester1Start] = useState('05/09/2025');
  const [semester1End, setSemester1End] = useState('15/01/2026');
  const [semester2Start, setSemester2Start] = useState('20/01/2026');
  const [semester2End, setSemester2End] = useState('31/05/2026');
  
  const [monthlyFee, setMonthlyFee] = useState('1.500.000');
  const [busFee, setBusFee] = useState('500.000');
  const [mealFee, setMealFee] = useState('350.000');

  return (
    <Layout 
      title="Cài đặt hệ thống" 
      description="Cấu hình các thông tin và thiết lập hệ thống"
    >
      <div className={styles.settings}>
        <Card>
          <Card.Header title="Thông tin trường học" />
          <Card.Body>
            <div className={styles.formGrid}>
              <Input
                label="Tên trường"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
              />
              <Input
                label="Số điện thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                label="Địa chỉ"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header title="Năm học" />
          <Card.Body>
            <div className={styles.formGrid}>
              <Input
                label="Năm học"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
              />
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header title="Ngày học kỳ" />
          <Card.Body>
            <div className={styles.semesterSection}>
              <div className={styles.semesterBlock}>
                <h4 className={styles.semesterTitle}>Học kỳ 1</h4>
                <div className={styles.formGrid}>
                  <Input
                    label="Ngày bắt đầu"
                    value={semester1Start}
                    onChange={(e) => setSemester1Start(e.target.value)}
                  />
                  <Input
                    label="Ngày kết thúc"
                    value={semester1End}
                    onChange={(e) => setSemester1End(e.target.value)}
                  />
                </div>
              </div>
              <div className={styles.semesterBlock}>
                <h4 className={styles.semesterTitle}>Học kỳ 2</h4>
                <div className={styles.formGrid}>
                  <Input
                    label="Ngày bắt đầu"
                    value={semester2Start}
                    onChange={(e) => setSemester2Start(e.target.value)}
                  />
                  <Input
                    label="Ngày kết thúc"
                    value={semester2End}
                    onChange={(e) => setSemester2End(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>

        <Card>
          <Card.Header title="Cài đặt học phí" />
          <Card.Body>
            <div className={styles.formGrid}>
              <Input
                label="Học phí hàng tháng (VNĐ)"
                value={monthlyFee}
                onChange={(e) => setMonthlyFee(e.target.value)}
              />
              <Input
                label="Phí xe buýt (VNĐ)"
                value={busFee}
                onChange={(e) => setBusFee(e.target.value)}
              />
              <Input
                label="Phí bán trú (VNĐ)"
                value={mealFee}
                onChange={(e) => setMealFee(e.target.value)}
              />
            </div>
          </Card.Body>
        </Card>

        <div className={styles.formActions}>
          <Button variant="primary" size="lg">
            💾 Lưu thay đổi
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
