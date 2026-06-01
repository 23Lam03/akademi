import React, { useRef, useState, useEffect } from 'react';
import { Card } from '../../../components/ui';
import styles from './About.module.css';

const TargetIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const HeartIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const BookIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const LightningIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const coreValues = [
  {
    icon: BookIcon,
    title: 'Chất lượng giáo dục',
    description: 'Luôn đặt chất lượng giáo dục lên hàng đầu, không ngừng cải tiến và nâng cao chương trình giảng dạy.',
  },
  {
    icon: HeartIcon,
    title: 'Yêu thương & Tôn trọng',
    description: 'Xây dựng môi trường học tập nơi mỗi học sinh được yêu thương, tôn trọng và phát triển toàn diện.',
  },
  {
    icon: LightningIcon,
    title: 'Sáng tạo & Phát triển',
    description: 'Khuyến khích tư duy sáng tạo, nuôi dưỡng đam mê học tập và phát triển tiềm năng của mỗi học sinh.',
  },
  {
    icon: ShieldIcon,
    title: 'An toàn & Tin cậy',
    description: 'Đảm bảo môi trường học tập an toàn, lành mạnh và đáng tin cậy cho con em quý phụ huynh.',
  },
];

const milestones = [
  { year: '2010', title: 'Thành lập trường', description: 'Akademi được thành lập với 50 học sinh đầu tiên và 10 giáo viên tâm huyết.' },
  { year: '2013', title: 'Mở rộng cơ sở vật chất', description: 'Xây dựng thêm khuôn viên mới với phòng học hiện đại và phòng thí nghiệm.' },
  { year: '2016', title: 'Hợp tác Cambridge', description: 'Trở thành trường được công nhận chính thức của Cambridge Assessment International Education.' },
  { year: '2019', title: 'Giải thưởng giáo dục', description: 'Nhận giải thưởng "Trường học xuất sắc" do Bộ Giáo dục trao tặng.' },
  { year: '2022', title: 'Chuyển đổi số', description: 'Hoàn tất hệ thống quản lý học tập trực tuyến và nền tảng e-learning.' },
  { year: '2026', title: 'Phát triển bền vững', description: 'Đạt mốc 5000+ học sinh, 300+ giáo viên và 50+ giải thưởng quốc tế.' },
];

const teamMembers = [
  { name: 'Nguyễn Văn An', role: 'Hiệu trưởng', bio: 'Thạc sĩ Giáo dục học với 25 năm kinh nghiệm trong lĩnh vực giáo dục. Ông Nguyễn Văn An cam kết xây dựng Akademi thành ngôi trường hàng đầu.', avatar: 'NVA' },
  { name: 'Trần Thị Bình', role: 'Phó Hiệu trưởng', bio: 'Tiến sĩ Tâm lý học Giáo dục, chuyên gia về phát triển chương trình giảng dạy và hỗ trợ học sinh có nhu cầu đặc biệt.', avatar: 'TTB' },
  { name: 'Lê Minh Cường', role: 'Trưởng phòng Đào tạo', bio: 'Kinh nghiệm 15 năm quản lý chương trình giáo dục quốc tế, đảm bảo chất lượng giảng dạy theo tiêu chuẩn Cambridge.', avatar: 'LMC' },
  { name: 'Phạm Thị Dung', role: 'Trưởng phòng Công tác học sinh', bio: 'Chuyên gia về tư vấn tâm lý học sinh và phát triển các hoạt động ngoại khóa phong phú cho học sinh.', avatar: 'PTD' },
];

const statsData = [
  { value: '14+', label: 'Năm kinh nghiệm' },
  { value: '5000+', label: 'Học sinh' },
  { value: '300+', label: 'Giáo viên' },
  { value: '50+', label: 'Giải thưởng' },
];

function useIO() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: 0.1 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v];
}

const About = () => {
  const [hR, hV] = useIO();
  const [mR, mV] = useIO();
  const [vR, vV] = useIO();
  const [tR, tV] = useIO();
  const [lR, lV] = useIO();
  const [sR, sV] = useIO();
  const [cR, cV] = useIO();

  return (
    <div className={styles.aboutPage}>
        <section className={styles.pageHeader}>
          <div className={styles.headerContainer}>
            <span className={styles.sectionTag}>Về chúng tôi</span>
            <h1 className={styles.pageTitle}>Giới thiệu về Akademi</h1>
            <p className={styles.pageSubtitle}>Nơi chắp cánh ước mơ, xây dựng tương lai</p>
          </div>
        </section>

        <section ref={hR} className={`${styles.section} ${hV ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.historyContent}>
              <div className={styles.historyText}>
                <span className={styles.sectionTag}>Lịch sử</span>
                <h2 className={styles.sectionTitle}>Lịch sử phát triển</h2>
                <p className={styles.historyParagraph}>
                  Trường Akademi được thành lập vào năm 2010 với sứ mệnh mang đến một môi trường giáo dục chất lượng cao cho học sinh Việt Nam. Khởi nguồn từ một cơ sở nhỏ với chỉ 50 học sinh, đến nay Akademi đã phát triển thành một trong những trường học hàng đầu với hơn 5000 học sinh và 300 giáo viên.
                </p>
                <p className={styles.historyParagraph}>
                  Trong suốt hành trình phát triển, Akademi luôn giữ vững triết lý giáo dục: "Mỗi học sinh là một cá thể độc đáo, cần được phát triển toàn diện về trí tuệ, thể chất, cảm xúc và kỹ năng xã hội."
                </p>
                <p className={styles.historyParagraph}>
                  Với hơn 14 năm không ngừng nỗ lực, chúng tôi tự hào đã đồng hành cùng hàng nghìn thế hệ học sinh trên con đường chinh phục tri thức và xây dựng tương lai.
                </p>
              </div>
              <div className={styles.historyVisual}>
                <div className={styles.historyImagePlaceholder}>
                  <div className={styles.placeholderContent}>
                    <span className={styles.placeholderYear}>2010</span>
                    <span className={styles.placeholderText}>Khởi đầu</span>
                  </div>
                  <div className={styles.decorativeCircle1}></div>
                  <div className={styles.decorativeCircle2}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={mR} className={`${styles.missionSection} ${mV ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.missionGrid}>
              <Card className={styles.missionCard}>
                <Card.Body>
                  <div className={styles.missionIcon}><TargetIcon /></div>
                  <h3 className={styles.missionTitle}>Sứ mệnh</h3>
                  <p className={styles.missionText}>Cung cấp nền giáo dục chất lượng cao, toàn diện cho học sinh, trang bị kiến thức, kỹ năng và phẩm chất để trở thành công dân toàn cầu có ích cho xã hội.</p>
                </Card.Body>
              </Card>
              <Card className={styles.visionCard}>
                <Card.Body>
                  <div className={styles.visionIcon}><EyeIcon /></div>
                  <h3 className={styles.visionTitle}>Tầm nhìn</h3>
                  <p className={styles.visionText}>Trở thành trường học hàng đầu Việt Nam, đạt chuẩn quốc tế, nơi mà mỗi học sinh được phát huy tối đa tiềm năng của bản thân và trở thành người lãnh đạo tương lai.</p>
                </Card.Body>
              </Card>
            </div>
          </div>
        </section>

        <section ref={vR} className={`${styles.section} ${vV ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Giá trị</span>
              <h2 className={styles.sectionTitle}>Giá trị cốt lõi</h2>
              <p className={styles.sectionSubtitle}>Những giá trị định hướng mọi hoạt động của Akademi</p>
            </div>
            <div className={styles.valuesGrid}>
              {coreValues.map((val, i) => {
                const Ic = val.icon;
                return (
                  <Card key={i} className={styles.valueCard}>
                    <Card.Body>
                      <div className={styles.valueIconWrapper}><Ic /></div>
                      <h3 className={styles.valueTitle}>{val.title}</h3>
                      <p className={styles.valueDescription}>{val.description}</p>
                    </Card.Body>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section ref={tR} className={`${styles.timelineSection} ${tV ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Hành trình</span>
              <h2 className={styles.sectionTitle}>Cột mốc phát triển</h2>
              <p className={styles.sectionSubtitle}>Những bước tiến quan trọng trong hành trình xây dựng và phát triển Akademi</p>
            </div>
            <div className={styles.timeline}>
              {milestones.map((m, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineYear}>{m.year}</div>
                  <div className={styles.timelineDot}></div>
                  <div className={styles.timelineContent}>
                    <h3 className={styles.timelineTitle}>{m.title}</h3>
                    <p className={styles.timelineDescription}>{m.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section ref={lR} className={`${styles.leadershipSection} ${lV ? styles.animateIn : ''}`}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>Ban lãnh đạo</span>
              <h2 className={styles.sectionTitle}>Đội ngũ lãnh đạo</h2>
              <p className={styles.sectionSubtitle}>Đội ngũ lãnh đạo giàu kinh nghiệm, tâm huyết với giáo dục</p>
            </div>
            <div className={styles.leadershipGrid}>
              {teamMembers.map((m, i) => (
                <Card key={i} className={styles.leadershipCard}>
                  <Card.Body>
                    <div className={styles.leadershipAvatar}>{m.avatar}</div>
                    <h3 className={styles.leadershipName}>{m.name}</h3>
                    <p className={styles.leadershipRole}>{m.role}</p>
                    <p className={styles.leadershipBio}>{m.bio}</p>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section ref={sR} className={`${styles.statsBanner} ${sV ? styles.animateIn : ''}`}>
          <div className={styles.statsContainer}>
            {statsData.map((s, i) => (
              <div key={i} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section ref={cR} className={`${styles.ctaSection} ${cV ? styles.animateIn : ''}`}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Khám phá thêm về Akademi</h2>
            <p className={styles.ctaDescription}>Tìm hiểu thêm về các chương trình học tập và hoạt động phong phú tại Akademi</p>
            <div className={styles.ctaActions}>
              <a href="/programs" className={styles.ctaButtonPrimary}>Chương trình học <ArrowRightIcon /></a>
              <a href="/admissions" className={styles.ctaButtonSecondary}>Tuyển sinh</a>
            </div>
          </div>
        </section>
      </div>
  );
};

export default About;
