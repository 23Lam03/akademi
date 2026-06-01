import { useState, useEffect, useRef } from 'react';
import { Card } from '../../../components/ui';
import styles from './FAQ.module.css';

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const QuestionIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const faqData = [
  {
    category: 'Tuyển sinh',
    question: 'Làm sao để đăng ký tuyển sinh vào trường?',
    answer: 'Quý phụ huynh có thể đăng ký tuyển sinh theo nhiều cách: (1) Đăng ký trực tuyến qua website của trường bằng cách điền form tuyển sinh, (2) Đến trực tiếp tại trường để được hướng dẫn, hoặc (3) Liên hệ qua điện thoại để đặt lịch tư vấn. Thông tin chi tiết về quy trình tuyển sinh được cập nhật trên trang Tuyển sinh.'
  },
  {
    category: 'Tuyển sinh',
    question: 'Độ tuổi và lớp học được xếp như thế nào?',
    answer: 'Học sinh được xếp lớp theo độ tuổi quy định: Khối 1 (6 tuổi), Khối 2 (7 tuổi), Khối 3 (8 tuổi), Khối 4 (9 tuổi), Khối 5 (10 tuổi), Khối 6 (11 tuổi), Khối 7 (12 tuổi), Khối 8 (13 tuổi), Khối 9 (14 tuổi), Khối 10 (15 tuổi), Khối 11 (16 tuổi), Khối 12 (17 tuổi). Độ tuổi được tính theo năm sinh.'
  },
  {
    category: 'Học phí',
    question: 'Học phí của trường là bao nhiêu?',
    answer: 'Học phí tùy theo từng khối lớp: Khối 1-5: 4.500.000đ/tháng, Khối 6-9: 5.000.000đ/tháng, Khối 10: 5.500.000đ/tháng, Khối 11: 6.000.000đ/tháng, Khối 12: 6.500.000đ/tháng. Học phí đã bao gồm tài liệu học tập và sử dụng cơ sở vật chất. Vui lòng liên hệ phòng tài chính để biết thêm chi tiết về các gói ưu đãi.'
  },
  {
    category: 'Học phí',
    question: 'Trường có hỗ trợ học bổng hoặc giảm học phí không?',
    answer: 'Trường có nhiều chương trình học bổng bao gồm: Học bổng xuất sắc dành cho học sinh có thành tích học tập nổi bật, Học bổng khuyến khích cho các hoạt động ngoại khóa, Học bổng hỗ trợ gia đình có hoàn cảnh khó khăn. Đặc biệt, anh chị em học cùng trường được giảm 10% học phí.'
  },
  {
    category: 'Chương trình học',
    question: 'Trường có chương trình Cambridge không?',
    answer: 'Có, trường cung cấp chương trình Cambridge với các môn học: Cambridge Primary (cho khối 1-6) bao gồm Tiếng Anh, Toán và Khoa học, Cambridge Lower Secondary (cho khối 7-9), và Cambridge IGCSE (cho khối 10-12). Chương trình được giảng dạy bởi giáo viên được chứng nhận quốc tế, giúp học sinh đạt bằng cấp được công nhận toàn cầu.'
  },
  {
    category: 'Chương trình học',
    question: 'Các hoạt động ngoại khóa có bắt buộc không?',
    answer: 'Các hoạt động ngoại khóa là một phần quan trọng trong chương trình giáo dục toàn diện của trường. Học sinh được khuyến khích tham gia ít nhất 1-2 câu lạc bộ mỗi học kỳ. Trường cung cấp nhiều lựa chọn: Thể thao (bóng đá, bơi lội, cầu lông, bóng rổ), Nghệ thuật (hội họa, âm nhạc, múa, kịch), Học thuật (Robotics, Debate, Hóa học, Toán học), Kỹ năng (Nấu ăn, Sáng tạo nội dung).'
  },
  {
    category: 'Lịch học',
    question: 'Thời gian học từ mấy giờ?',
    answer: 'Lịch học của trường: Buổi sáng: 7h00 - 11h30 (điểm danh lúc 6h50), Buổi chiều: 13h00 - 17h00 (điểm danh lúc 12h50). Học sinh có thể đăng ký các lớp học thêm buổi sáng (từ 6h30) hoặc các hoạt động ngoại khóa buổi chiều (đến 18h00). Lịch học chi tiết theo từng lớp được thông báo vào đầu năm học.'
  },
  {
    category: 'Xe đưa đón',
    question: 'Trường có xe đưa đón học sinh không?',
    answer: 'Trường có dịch vụ xe đưa đón học sinh với phí 1.500.000đ/tháng (2 chiều) hoặc 800.000đ/tháng (1 chiều). Tuyến xe phủ khắp các quận trung tâm và vùng lân cận TP.HCM. Phụ huynh có thể đăng ký dịch vụ này vào đầu năm học. Đội ngũ tài xế được đào tạo chuyên nghiệp, xe được trang bị GPS và camera giám sát.'
  },
  {
    category: 'Liên hệ giáo viên',
    question: 'Làm sao để liên hệ với giáo viên chủ nhiệm?',
    answer: 'Phụ huynh có thể liên hệ giáo viên chủ nhiệm qua nhiều kênh: (1) Email được cung cấp trong sổ liên lạc đầu năm, (2) Số điện thoại di động của giáo viên (giờ hành chính), (3) Hệ thống thông báo của trường qua app Akademi, (4) Cuộc hẹn gặp trực tiếp tại văn phòng giáo viên. Thời gian tiếp phụ huynh: 7h00-7h30 và 16h30-17h00 các ngày trong tuần.'
  },
  {
    category: 'Cơ sở vật chất',
    question: 'Cơ sở vật chất của trường bao gồm những gì?',
    answer: 'Trường sở hữu cơ sở vật chất hiện đại bao gồm: 60 phòng học tiện nghi với máy chiếu và máy lạnh, Phòng thí nghiệm Khoa học (Hóa, Sinh, Vật lý), Phòng máy tính với 50 máy chủ, Thư viện với hơn 10.000 đầu sách, Sân bóng đá, sân bóng rổ, hồ bơi, Phòng gym và phòng tập aerobic, Nhà ăn với chế độ dinh dưỡng được giám sát, Khu vườn xanh và không gian ngoài trời.'
  },
  {
    category: 'Lịch năm học',
    question: 'Lịch năm học và các kỳ nghỉ được sắp xếp như thế nào?',
    answer: 'Năm học bắt đầu từ đầu tháng 9 và kết thúc cuối tháng 5 năm sau. Cụ thể: Học kỳ 1 (từ tháng 9 đến tháng 1), Nghỉ Tết Dương lịch (1 tuần), Nghỉ Tết Nguyên đán (2-3 tuần), Học kỳ 2 (từ tháng 2 đến tháng 5), Nghỉ hè (từ tháng 6 đến tháng 8). Lịch chi tiết được gửi về cho phụ huynh vào đầu năm học.'
  },
  {
    category: 'An toàn',
    question: 'Trường có biện pháp an toàn nào cho học sinh?',
    answer: 'Trường cam kết đảm bảo an toàn tuyệt đối cho học sinh với: Hệ thống camera giám sát 24/7 trên toàn khuôn viên, Đội ngũ bảo vệ chuyên nghiệp, Bác sĩ và y tá trực tại trường trong giờ học, Phòng y tế được trang bị đầy đủ, Thực đơn nhà ăn được giám sát vệ sinh an toàn thực phẩm, Khu vực đón/trả học sinh được giám sát chặt chẽ, Diễn tập PCCC và thoát hiểm định kỳ.'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [visibleItems, setVisibleItems] = useState([]);
  const faqRefs = useRef([]);

  const categories = ['Tất cả', ...new Set(faqData.map(item => item.category))];

  const filteredFAQs = faqData.filter(item => {
    const matchesCategory = activeCategory === 'Tất cả' || item.category === activeCategory;
    const matchesSearch = searchTerm === '' || 
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    faqRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [visibleItems.length]);

  useEffect(() => {
    setVisibleItems(filteredFAQs);
    faqRefs.current = [];
  }, [activeCategory, searchTerm]);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.faqPage}>
        {/* Page Hero */}
        <section className={styles.pageHero}>
          <div className={styles.heroBg}>
            <div className={styles.heroBgGradient} />
            <div className={styles.heroBgShape1} />
            <div className={styles.heroBgShape2} />
          </div>
          <div className={styles.heroContainer}>
            <span className={styles.heroTag}>
              <QuestionIcon />
              Hỗ trợ
            </span>
            <h1 className={styles.heroTitle}>Câu hỏi thường gặp</h1>
            <p className={styles.heroSubtitle}>
              Tìm câu trả lời cho những câu hỏi phổ biến về Akademi
            </p>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className={styles.searchSection}>
          <div className={styles.searchContainer}>
            {/* Search Bar */}
            <div className={styles.searchWrapper}>
              <SearchIcon />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Tìm kiếm câu hỏi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  className={styles.searchClear}
                  onClick={() => setSearchTerm('')}
                >
                  Xóa
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className={styles.categoryTabs}>
              {categories.map((category) => (
                <button
                  key={category}
                  className={`${styles.categoryTab} ${activeCategory === category ? styles.categoryTabActive : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className={styles.faqSection}>
          <div className={styles.faqContainer}>
            {filteredFAQs.length === 0 ? (
              <div className={styles.emptyState}>
                <QuestionIcon />
                <h3>Không tìm thấy câu hỏi</h3>
                <p>Hãy thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác.</p>
              </div>
            ) : (
              <div className={styles.faqList}>
                {filteredFAQs.map((faq, index) => (
                  <div
                    key={index}
                    ref={(el) => (faqRefs.current[index] = el)}
                    className={`${styles.faqItem} ${openIndex === index ? styles.faqItemOpen : ''}`}
                  >
                    <button
                      className={styles.faqQuestion}
                      onClick={() => handleToggle(index)}
                    >
                      <div className={styles.questionContent}>
                        <span className={styles.faqCategory}>{faq.category}</span>
                        <span className={styles.faqQuestionText}>{faq.question}</span>
                      </div>
                      <span className={`${styles.faqIcon} ${openIndex === index ? styles.faqIconOpen : ''}`}>
                        <PlusIcon />
                      </span>
                    </button>
                    <div className={`${styles.faqAnswer} ${openIndex === index ? styles.faqAnswerOpen : ''}`}>
                      <div className={styles.answerContent}>
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaBg}>
            <div className={styles.ctaBg1} />
            <div className={styles.ctaBg2} />
          </div>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Bạn vẫn có câu hỏi?</h2>
            <p className={styles.ctaDescription}>
              Nếu bạn không tìm thấy câu trả lời phù hợp, hãy liên hệ với chúng tôi. Đội ngũ hỗ trợ luôn sẵn sàng giúp đỡ bạn.
            </p>
            <div className={styles.ctaActions}>
              <a href="/contact" className={styles.ctaBtnPrimary}>
                Liên hệ ngay
              </a>
              <a href="/tel:02812345678" className={styles.ctaBtnSecondary}>
                Gọi điện thoại
              </a>
            </div>
          </div>
        </section>
      </div>
  );
};

export default FAQ;
