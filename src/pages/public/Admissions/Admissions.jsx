import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button, Input } from '../../../components/ui';
import styles from './Admissions.module.css';

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const FileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const AwardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"/>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const requirements = [
  'Hồ sơ nhập học theo mẫu của nhà trường',
  'Bản sao giấy khai sinh (có công chứng)',
  'Học bạ các năm học trước (nếu chuyển trường)',
  'Kết quả kiểm tra đầu vào',
  'Giấy khám sức khỏe',
  '02 ảnh 3x4',
];

const processSteps = [
  {
    icon: FileIcon,
    title: 'Nộp hồ sơ',
    description: 'Điền thông tin và nộp hồ sơ trực tuyến hoặc trực tiếp tại trường',
  },
  {
    icon: ClockIcon,
    title: 'Kiểm tra đầu vào',
    description: 'Tham gia bài kiểm tra năng lực phù hợp với lứa tuổi',
  },
  {
    icon: UsersIcon,
    title: 'Phỏng vấn',
    description: 'Gặp gỡ và trò chuyện với phụ huynh và học sinh',
  },
  {
    icon: AwardIcon,
    title: 'Nhận kết quả',
    description: 'Thông báo kết quả tuyển sinh trong vòng 7 ngày làm việc',
  },
  {
    icon: CheckIcon,
    title: 'Hoàn tất nhập học',
    description: 'Đóng học phí và nhận thông tin lớp học',
  },
];

const tuitionData = [
  { level: 'Mầm non (3-5 tuổi)', tuition: '5.000.000', unit: 'VNĐ/tháng' },
  { level: 'Tiểu học (Lớp 1-5)', tuition: '7.000.000', unit: 'VNĐ/tháng' },
  { level: 'Trung học cơ sở (Lớp 6-9)', tuition: '8.500.000', unit: 'VNĐ/tháng' },
  { level: 'Trung học phổ thông (Lớp 10-12)', tuition: '10.000.000', unit: 'VNĐ/tháng' },
];

const importantDates = [
  {
    date: '01/03/2026',
    title: 'Mở đơn đăng ký',
    description: 'Bắt đầu nhận đơn đăng ký tuyển sinh năm học 2026-2027',
  },
  {
    date: '15/04/2026',
    title: 'Hạn nộp hồ sơ',
    description: 'Thời hạn cuối để nộp hồ sơ và lệ phí tuyển sinh',
  },
  {
    date: '01/05/2026',
    title: 'Kiểm tra đầu vào',
    description: 'Ngày tổ chức kiểm tra năng lực cho thí sinh',
  },
  {
    date: '15/05/2026',
    title: 'Công bố kết quả',
    description: 'Thông báo kết quả tuyển sinh và danh sách trúng tuyển',
  },
  {
    date: '01/06/2026',
    title: 'Nhập học',
    description: 'Bắt đầu nhập học cho học sinh trúng tuyển',
  },
];

const gradeLevels = [
  { value: '', label: 'Chọn khối lớp' },
  { value: 'mam-non', label: 'Mầm non (3-5 tuổi)' },
  { value: 'tieu-hoc-1-3', label: 'Tiểu học (Lớp 1-3)' },
  { value: 'tieu-hoc-4-5', label: 'Tiểu học (Lớp 4-5)' },
  { value: 'thcs-6-7', label: 'THCS (Lớp 6-7)' },
  { value: 'thcs-8-9', label: 'THCS (Lớp 8-9)' },
  { value: 'thpt', label: 'THPT (Lớp 10-12)' },
];

const Admissions = () => {
  const [heroVisible, setHeroVisible] = useState(false);
  const [requirementsVisible, setRequirementsVisible] = useState(false);
  const [processVisible, setProcessVisible] = useState(false);
  const [tuitionVisible, setTuitionVisible] = useState(false);
  const [datesVisible, setDatesVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  const heroRef = useRef(null);
  const requirementsRef = useRef(null);
  const processRef = useRef(null);
  const tuitionRef = useRef(null);
  const datesRef = useRef(null);
  const formRef = useRef(null);
  const ctaRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    gradeLevel: '',
    message: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Cảm ơn bạn đã đăng ký! Chúng tôi sẽ liên hệ trong thời gian sớm nhất.');
    setFormData({ fullName: '', email: '', phone: '', gradeLevel: '', message: '' });
  };

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    
    const observers = [
      { ref: heroRef, setVisible: setHeroVisible },
      { ref: requirementsRef, setVisible: setRequirementsVisible },
      { ref: processRef, setVisible: setProcessVisible },
      { ref: tuitionRef, setVisible: setTuitionVisible },
      { ref: datesRef, setVisible: setDatesVisible },
      { ref: formRef, setVisible: setFormVisible },
      { ref: ctaRef, setVisible: setCtaVisible },
    ];

    const observerInstances = observers.map(({ ref, setVisible }) => {
      if (ref.current) {
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }, observerOptions);
        observer.observe(ref.current);
        return observer;
      }
      return null;
    });

    return () => {
      observerInstances.forEach(obs => obs && obs.disconnect());
    };
  }, []);

  return (
    <div className={styles.admissionsPage}>
        {/* Page Hero */}
        <section ref={heroRef} className={`${styles.pageHeader} ${heroVisible ? styles.animateIn : ''}`}>
          <div className={styles.headerContainer}>
            <span className={styles.sectionTag}>Tuyển sinh 2026-2027</span>
            <h1 className={styles.pageTitle}>Tuyển sinh năm học 2026-2027</h1>
            <p className={styles.pageSubtitle}>
              Đồng hành cùng con em quý phụ huynh trên con đường chinh phục tri thức
            </p>
          </div>
        </section>

        {/* Admission Requirements */}
        <section ref={requirementsRef} className={`${styles.section} ${requirementsVisible ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Yêu cầu</span>
              <h2 className={styles.sectionTitle}>Yêu cầu tuyển sinh</h2>
              <p className={styles.sectionSubtitle}>
                Những giấy tờ cần chuẩn bị khi đăng ký nhập học
              </p>
            </div>
            <Card className={styles.requirementsCard}>
              <Card.Body>
                <ul className={styles.requirementsList}>
                  {requirements.map((req, index) => (
                    <li key={index} className={styles.requirementItem}>
                      <span className={styles.checkIcon}>
                        <CheckIcon />
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </div>
        </section>

        {/* Process Steps */}
        <section ref={processRef} className={`${styles.processSection} ${processVisible ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Quy trình</span>
              <h2 className={styles.sectionTitle}>Quy trình tuyển sinh</h2>
              <p className={styles.sectionSubtitle}>
                5 bước đơn giản để con bạn trở thành học sinh Akademi
              </p>
            </div>
            <div className={styles.processSteps}>
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className={styles.processStep}>
                    <div className={styles.stepNumber}>{index + 1}</div>
                    <div className={styles.stepIconWrapper}>
                      <Icon />
                    </div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepDescription}>{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tuition Table */}
        <section ref={tuitionRef} className={`${styles.section} ${tuitionVisible ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Học phí</span>
              <h2 className={styles.sectionTitle}>Học phí theo cấp học</h2>
              <p className={styles.sectionSubtitle}>
                Học phí tham khảo năm học 2026-2027
              </p>
            </div>
            <div className={styles.tuitionTableWrapper}>
              <table className={styles.tuitionTable}>
                <thead>
                  <tr>
                    <th>Cấp học</th>
                    <th>Học phí</th>
                    <th>Đơn vị</th>
                  </tr>
                </thead>
                <tbody>
                  {tuitionData.map((item, index) => (
                    <tr key={index}>
                      <td>{item.level}</td>
                      <td className={styles.tuitionValue}>{item.tuition}</td>
                      <td>{item.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.tuitionNote}>
              * Học phí có thể thay đổi theo từng năm học. Vui lòng liên hệ nhà trường để được tư vấn chi tiết.
            </p>
          </div>
        </section>

        {/* Important Dates */}
        <section ref={datesRef} className={`${styles.datesSection} ${datesVisible ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Lịch trình</span>
              <h2 className={styles.sectionTitle}>Lịch tuyển sinh quan trọng</h2>
              <p className={styles.sectionSubtitle}>
                Những mốc thời gian quan trọng trong quá trình tuyển sinh
              </p>
            </div>
            <div className={styles.timeline}>
              {importantDates.map((item, index) => (
                <div key={index} className={styles.timelineItem}>
                  <div className={styles.timelineDate}>
                    <CalendarIcon />
                    <span>{item.date}</span>
                  </div>
                  <div className={styles.timelineContent}>
                    <h3 className={styles.timelineTitle}>{item.title}</h3>
                    <p className={styles.timelineDescription}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section ref={formRef} className={`${styles.section} ${formVisible ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Đăng ký</span>
              <h2 className={styles.sectionTitle}>Đăng ký tư vấn tuyển sinh</h2>
              <p className={styles.sectionSubtitle}>
                Điền thông tin để được tư vấn và hỗ trợ nhanh nhất
              </p>
            </div>
            <Card className={styles.formCard}>
              <Card.Body>
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="fullName" className={styles.formLabel}>
                        Họ và tên <span className={styles.required}>*</span>
                      </label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Nhập họ và tên phụ huynh"
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="email" className={styles.formLabel}>
                        Email <span className={styles.required}>*</span>
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com"
                        required
                      />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="phone" className={styles.formLabel}>
                        Số điện thoại <span className={styles.required}>*</span>
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="0xxx xxx xxx"
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="gradeLevel" className={styles.formLabel}>
                        Khối lớp đăng ký <span className={styles.required}>*</span>
                      </label>
                      <select
                        id="gradeLevel"
                        name="gradeLevel"
                        value={formData.gradeLevel}
                        onChange={handleInputChange}
                        className={styles.formSelect}
                        required
                      >
                        {gradeLevels.map((level) => (
                          <option key={level.value} value={level.value}>
                            {level.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.formLabel}>
                      Lời nhắn
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Nhập câu hỏi hoặc yêu cầu tư vấn (tùy chọn)"
                      rows={4}
                      className={styles.formTextarea}
                    />
                  </div>
                  <div className={styles.formActions}>
                    <Button type="submit" size="lg">
                      Đăng ký tư vấn
                    </Button>
                    <p className={styles.formNote}>
                      Chúng tôi sẽ liên hệ lại trong vòng 24 giờ
                    </p>
                  </div>
                </form>
              </Card.Body>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section ref={ctaRef} className={`${styles.ctaSection} ${ctaVisible ? styles.animateIn : ''}`}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Đăng ký nhập học ngay</h2>
            <p className={styles.ctaDescription}>
              Đừng bỏ lỡ cơ hội cho con em bạn được trải nghiệm môi trường giáo dục chất lượng cao tại Akademi
            </p>
            <div className={styles.ctaActions}>
              <a href="#registration" className={styles.ctaButtonPrimary}>
                Đăng ký ngay
                <ArrowRightIcon />
              </a>
              <a href="tel:+842812345678" className={styles.ctaButtonSecondary}>
                <PhoneIcon />
                Gọi hotline
              </a>
            </div>
            <div className={styles.ctaContact}>
              <div className={styles.contactItem}>
                <PhoneIcon />
                <span>(028) 1234 5678</span>
              </div>
              <div className={styles.contactItem}>
                <MailIcon />
                <span>admissions@akademi.edu.vn</span>
              </div>
            </div>
          </div>
        </section>
      </div>
  );
};

export default Admissions;
