import { useCallback } from 'react';
import Modal from '../../../../components/common/Modal/Modal';
import { Button, Badge } from '../../../../components/ui';
import styles from './TranscriptPreviewModal.module.css';

const PrintIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const TranscriptPreviewModal = ({ isOpen, onClose, transcript }) => {
  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  if (!transcript) return null;

  const statusLabels = {
    issued: 'Đã cấp',
    pending: 'Đang xử lý',
    cancelled: 'Bị hủy'
  };

  const statusVariants = {
    issued: 'success',
    pending: 'warning',
    cancelled: 'danger'
  };

  const purposeLabels = {
    official: 'Chính thức',
    unofficial: 'Không chính thức',
    duplicate: 'Cấp lại'
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Xem trước học bạ"
      size="lg"
      centered
      footer={
        <div className={styles.modalFooter}>
          <Button variant="secondary" onClick={onClose}>
            Đóng
          </Button>
          <Button variant="primary" icon={PrintIcon} onClick={handlePrint}>
            In học bạ
          </Button>
        </div>
      }
    >
      <div className={styles.transcriptPreview}>
        <div className={styles.header}>
          <div className={styles.schoolInfo}>
            <h2 className={styles.schoolName}>TRƯỜNG THPT AKADEMI</h2>
            <p className={styles.schoolAddress}>123 Đường ABC, Quận 1, TP.HCM</p>
          </div>
          <div className={styles.transcriptInfo}>
            <h1 className={styles.transcriptTitle}>HỌC BẠ</h1>
            <p className={styles.transcriptNumber}>Số: {transcript.transcriptNumber}</p>
            <Badge variant={statusVariants[transcript.status]} size="sm">
              {statusLabels[transcript.status]}
            </Badge>
          </div>
        </div>

        <div className={styles.studentInfo}>
          <div className={styles.infoRow}>
            <div className={styles.infoItem}>
              <span className={styles.label}>Họ và tên:</span>
              <span className={styles.value}>{transcript.studentName}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Mã học sinh:</span>
              <span className={styles.value}>{transcript.studentCode}</span>
            </div>
          </div>
          <div className={styles.infoRow}>
            <div className={styles.infoItem}>
              <span className={styles.label}>Lớp:</span>
              <span className={styles.value}>{transcript.className}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Năm học:</span>
              <span className={styles.value}>{transcript.academicYears.join(', ')}</span>
            </div>
          </div>
          <div className={styles.infoRow}>
            <div className={styles.infoItem}>
              <span className={styles.label}>Loại:</span>
              <span className={styles.value}>{purposeLabels[transcript.purpose]}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Ngày cấp:</span>
              <span className={styles.value}>
                {new Date(transcript.issueDate).toLocaleDateString('vi-VN')}
              </span>
            </div>
          </div>
          <div className={styles.infoRow}>
            <div className={styles.infoItem}>
              <span className={styles.label}>GPA:</span>
              <span className={styles.value}>{transcript.gpa?.toFixed(2) || '-'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Xếp hạng:</span>
              <span className={styles.value}>{transcript.ranking || '-'}</span>
            </div>
          </div>
        </div>

        <div className={styles.semestersSection}>
          {transcript.semesters && transcript.semesters.map((semester, idx) => (
            <div key={idx} className={styles.semesterBlock}>
              <h3 className={styles.semesterTitle}>
                {semester.semester} - {semester.academicYear}
              </h3>
              <div className={styles.semesterGpa}>
                <span>GPA học kỳ: </span>
                <strong>{semester.semesterGpa?.toFixed(2) || '-'}</strong>
              </div>
              <table className={styles.gradesTable}>
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Môn học</th>
                    <th>Điểm TB</th>
                    <th>Xếp loại</th>
                  </tr>
                </thead>
                <tbody>
                  {semester.subjects && semester.subjects.map((subject, subIdx) => (
                    <tr key={subIdx}>
                      <td>{subIdx + 1}</td>
                      <td>{subject.name}</td>
                      <td>{subject.averageScore?.toFixed(1) || '-'}</td>
                      <td>
                        <span className={`${styles.grade} ${styles[`grade${subject.letterGrade}`]}`}>
                          {subject.letterGrade || '-'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <div className={styles.signature}>
            <p className={styles.signatureTitle}>Người ký</p>
            <p className={styles.signatureName}>{transcript.issuedBy}</p>
          </div>
          <div className={styles.summary}>
            <div className={styles.summaryItem}>
              <span>GPA tích lũy:</span>
              <strong>{transcript.gpa?.toFixed(2) || '-'}</strong>
            </div>
            <div className={styles.summaryItem}>
              <span>Xếp loại:</span>
              <strong>
                {transcript.gpa >= 9 ? 'Xuất sắc' :
                 transcript.gpa >= 8 ? 'Giỏi' :
                 transcript.gpa >= 6.5 ? 'Khá' :
                 transcript.gpa >= 5 ? 'Trung bình' : 'Yếu'}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default TranscriptPreviewModal;
