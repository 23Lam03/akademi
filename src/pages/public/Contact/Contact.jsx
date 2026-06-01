import { useState, useEffect, useRef } from 'react';
import { Card, Button, Input, Textarea } from '../../../components/ui';
import styles from './Contact.module.css';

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

const MapPinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const GlobeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const useIntersectionObserver = (options = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  const [headerRef, headerVisible] = useIntersectionObserver();
  const [formRef, formVisible] = useIntersectionObserver();
  const [mapRef, mapVisible] = useIntersectionObserver();
  const [infoRef, infoVisible] = useIntersectionObserver();
  const [faqRef, faqVisible] = useIntersectionObserver();
  const [ctaRef, ctaVisible] = useIntersectionObserver();

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập họ và tên';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Vui lòng nhập nội dung tin nhắn';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (validateForm()) {
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setErrors({});
    } else {
      setSubmitStatus('error');
    }
  };

  const contactInfoItems = [
    {
      icon: MapPinIcon,
      label: 'Địa chỉ',
      value: '123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
    },
    {
      icon: PhoneIcon,
      label: 'Điện thoại',
      value: '(028) 1234 5678',
    },
    {
      icon: MailIcon,
      label: 'Email',
      value: 'info@akademi.edu.vn',
    },
    {
      icon: ClockIcon,
      label: 'Giờ làm việc',
      value: 'Thứ 2 - Thứ 6: 7h30 - 17h00',
    },
  ];

  const additionalInfoCards = [
    {
      icon: PhoneIcon,
      title: 'Hotline',
      value: '1900 1234',
      description: 'Hỗ trợ 24/7',
    },
    {
      icon: MailIcon,
      title: 'Email',
      value: 'hotro@akademi.edu.vn',
      description: 'Phản hồi trong 24h',
    },
    {
      icon: GlobeIcon,
      title: 'Website',
      value: 'www.akademi.edu.vn',
      description: 'Thông tin trực tuyến',
    },
  ];

  return (
    <div className={styles.contactPage}>
        {/* Page Hero */}
        <section
          ref={headerRef}
          className={`${styles.hero} ${headerVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.heroBg}>
            <div className={styles.heroBgGradient} />
            <div className={styles.heroBgShape1} />
            <div className={styles.heroBgShape2} />
            <div className={styles.heroBgShape3} />
          </div>
          <div className={styles.heroContainer}>
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>
                <span className={styles.heroBadgeDot} />
                Liên hệ
              </span>
              <h1 className={styles.heroTitle}>Liên hệ</h1>
              <p className={styles.heroSubtitle}>
                Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn
              </p>
            </div>
          </div>
        </section>

        {/* Contact Grid */}
        <section
          ref={formRef}
          className={`${styles.contactSection} ${formVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.sectionContainer}>
            <div className={styles.contactGrid}>
              {/* Contact Form Card */}
              <Card className={styles.formCard}>
                <Card.Body>
                  <h2 className={styles.formTitle}>Gửi tin nhắn cho chúng tôi</h2>

                  {submitStatus === 'success' && (
                    <div className={styles.successMessage}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                      </svg>
                      <span>Cảm ơn bạn! Tin nhắn đã được gửi thành công.</span>
                    </div>
                  )}

                  {submitStatus === 'error' && Object.keys(errors).length > 0 && (
                    <div className={styles.errorMessage}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="15" y1="9" x2="9" y2="15"/>
                        <line x1="9" y1="9" x2="15" y2="15"/>
                      </svg>
                      <span>Vui lòng kiểm tra lại thông tin.</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className={styles.form}>
                    <Input
                      label="Họ và tên"
                      name="name"
                      placeholder="Nhập họ và tên của bạn"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                      required
                    />
                    <Input
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="Nhập địa chỉ email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      required
                    />
                    <Input
                      label="Số điện thoại"
                      name="phone"
                      type="tel"
                      placeholder="Nhập số điện thoại"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    <Input
                      label="Chủ đề"
                      name="subject"
                      placeholder="Nhập chủ đề bạn quan tâm"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    <Textarea
                      label="Tin nhắn"
                      name="message"
                      placeholder="Nhập nội dung tin nhắn của bạn..."
                      value={formData.message}
                      onChange={handleChange}
                      error={errors.message}
                      rows={5}
                      required
                    />
                    <Button type="submit" fullWidth size="lg">
                      Gửi tin nhắn
                    </Button>
                  </form>
                </Card.Body>
              </Card>

              {/* Contact Information Card */}
              <div className={styles.infoSection}>
                <Card className={styles.infoCard}>
                  <Card.Body>
                    <h2 className={styles.infoTitle}>Thông tin liên hệ</h2>
                    <ul className={styles.contactList}>
                      {contactInfoItems.map((item, index) => (
                        <li key={index} className={styles.contactItem}>
                          <div className={styles.contactIcon}>
                            <item.icon />
                          </div>
                          <div className={styles.contactText}>
                            <span className={styles.contactLabel}>{item.label}</span>
                            <span className={styles.contactValue}>{item.value}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section
          ref={mapRef}
          className={`${styles.mapSection} ${mapVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.mapPlaceholder}>
            <div className={styles.mapPattern} />
            <div className={styles.mapContent}>
              <MapPinIcon />
              <span className={styles.mapText}>Bản đồ</span>
              <span className={styles.mapSubtext}>123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</span>
            </div>
          </div>
        </section>

        {/* Additional Info Section */}
        <section
          ref={infoRef}
          className={`${styles.additionalSection} ${infoVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.sectionContainer}>
            <div className={styles.additionalGrid}>
              {additionalInfoCards.map((card, index) => (
                <Card key={index} className={styles.additionalCard}>
                  <Card.Body>
                    <div className={styles.additionalIcon}>
                      <card.icon />
                    </div>
                    <h3 className={styles.additionalTitle}>{card.title}</h3>
                    <p className={styles.additionalValue}>{card.value}</p>
                    <span className={styles.additionalDesc}>{card.description}</span>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Link Section */}
        <section
          ref={faqRef}
          className={`${styles.faqSection} ${faqVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.sectionContainer}>
            <Card className={styles.faqCard}>
              <Card.Body>
                <div className={styles.faqContent}>
                  <div className={styles.faqText}>
                    <h3 className={styles.faqTitle}>Bạn có câu hỏi khác?</h3>
                    <p className={styles.faqDesc}>
                      Tham khảo mục câu hỏi thường gặp của chúng tôi để tìm câu trả lời nhanh chóng.
                    </p>
                  </div>
                  <a href="/faq" className={styles.faqLink}>
                    Xem FAQ
                    <ArrowRightIcon />
                  </a>
                </div>
              </Card.Body>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section
          ref={ctaRef}
          className={`${styles.ctaSection} ${ctaVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.ctaBg}>
            <div className={styles.ctaBgShape1} />
            <div className={styles.ctaBgShape2} />
          </div>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Sẵn sàng tham gia Akademi?</h2>
            <p className={styles.ctaDesc}>
              Đăng ký ngay hôm nay để trải nghiệm hệ thống quản lý học tập hiện đại và toàn diện.
            </p>
            <div className={styles.ctaActions}>
              <a href="/register" className={styles.ctaBtnPrimary}>
                Đăng ký ngay
              </a>
              <a href="/about" className={styles.ctaBtnSecondary}>
                Tìm hiểu thêm
              </a>
            </div>
          </div>
        </section>
      </div>
  );
};

export default Contact;
