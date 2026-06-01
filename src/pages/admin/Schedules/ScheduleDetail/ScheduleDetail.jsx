import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card, Badge } from '../../../../components/ui';
import Modal from '../../../../components/common/Modal/Modal';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import { mockClasses } from '../../../../data/mock/mockClasses';
import { mockSubjects } from '../../../../data/mock/mockSubjects';
import { mockTeachers } from '../../../../data/mock/mockTeachers';
import { mockRooms } from '../../../../data/mock/mockRooms';
import styles from './ScheduleDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const DoorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 21V3h18v18H3z"/>
    <path d="M9 21V10h6v11"/>
    <circle cx="15" cy="15" r="1"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const InfoIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

const LinkIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
);

const LoadingSpinner = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.spinner}>
    <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
    <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
  </svg>
);

const ScheduleDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [schedule, setSchedule] = useState(null);
  const [relatedSchedules, setRelatedSchedules] = useState([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchSchedule = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 500));

        const mockSchedule = {
          id: id || 'SCH001',
          classId: 'lop10a1',
          subjectId: 'toan',
          teacherId: 'gv001',
          roomId: 'room001',
          dayOfWeek: '2',
          dayName: 'Thứ 2',
          startTime: '07:00',
          endTime: '08:45',
          semester: 'HK1',
          academicYear: '2025-2026',
          status: 'active',
          note: 'Bài kiểm tra tháng 1',
          className: '10A1',
          subjectName: 'Toán học',
          teacherName: 'Nguyễn Thị Mai',
          roomName: 'Phòng 101 - A101',
          createdAt: '2025-01-15T08:00:00Z',
          updatedAt: '2025-01-20T10:30:00Z',
        };

        const classObj = mockClasses.find(c => c.id === mockSchedule.classId);
        const subjectObj = mockSubjects.find(s => s.id === mockSchedule.subjectId);
        const teacherObj = mockTeachers.find(t => t.id === mockSchedule.teacherId);
        const roomObj = mockRooms.find(r => r.id === mockSchedule.roomId);

        setSchedule({
          ...mockSchedule,
          className: classObj?.className || '10A1',
          subjectName: subjectObj?.subjectName || 'Toán học',
          teacherName: teacherObj?.fullName || 'Nguyễn Thị Mai',
          roomName: roomObj ? `${roomObj.roomName} - ${roomObj.roomCode}` : 'Phòng 101',
        });

        setRelatedSchedules([
          {
            id: 'SCH002',
            subjectName: 'Ngữ văn',
            teacherName: 'Hoàng Thị Lan',
            className: '10A1',
            dayName: 'Thứ 3',
            startTime: '07:00',
            endTime: '08:45',
            roomName: 'Phòng 102',
            status: 'active',
          },
          {
            id: 'SCH003',
            subjectName: 'Tiếng Anh',
            teacherName: 'Bùi Công Tâm',
            className: '10A1',
            dayName: 'Thứ 4',
            startTime: '09:00',
            endTime: '10:45',
            roomName: 'Phòng 103',
            status: 'active',
          },
          {
            id: 'SCH004',
            subjectName: 'Toán học',
            teacherName: 'Nguyễn Thị Mai',
            className: '10A2',
            dayName: 'Thứ 2',
            startTime: '10:00',
            endTime: '11:45',
            roomName: 'Phòng 101',
            status: 'active',
          },
        ]);
      } catch (error) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [id]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast('Đã xóa thời khóa biểu thành công', { variant: 'success' });
      navigate('/admin/schedules');
    } catch (error) {
      toast('Đã xảy ra lỗi khi xóa thời khóa biểu', { variant: 'danger' });
    } finally {
      setIsDeleting(false);
      setDeleteModalOpen(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.loadingContent}>
          <LoadingSpinner />
          <p>Đang tải thông tin thời khóa biểu...</p>
        </div>
      </div>
    );
  }

  if (notFound || !schedule) {
    return (
      <div className={styles.notFoundPage}>
        <div className={styles.notFoundContent}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 8v4M12 16h.01"/>
          </svg>
          <h2>Không tìm thấy thời khóa biểu</h2>
          <p>Thời khóa biểu bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
          <Button variant="primary" onClick={() => navigate('/admin/schedules')}>
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <button className={styles.backButton} onClick={() => navigate('/admin/schedules')}>
            <ArrowLeftIcon />
          </button>
          <div>
            <h1 className={styles.title}>Chi tiết thời khóa biểu</h1>
            <p className={styles.breadcrumb}>
              Trang chủ / Quản trị / Thời khóa biểu / Chi tiết
            </p>
          </div>
        </div>
        <div className={styles.headerRight}>
          <Button
            variant="secondary"
            icon={EditIcon}
            onClick={() => navigate(`/admin/schedules/${id}/edit`)}
          >
            Chỉnh sửa
          </Button>
          <Button
            variant="danger"
            icon={TrashIcon}
            onClick={() => setDeleteModalOpen(true)}
          >
            Xóa
          </Button>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <Card>
            <Card.Header title="Thông tin thời khóa biểu" />
            <Card.Body>
              <div className={styles.scheduleHeader}>
                <div className={styles.subjectBadge}>
                  <BookIcon />
                  <span>{schedule.subjectName}</span>
                </div>
                <Badge variant={schedule.status === 'active' ? 'success' : 'warning'}>
                  {schedule.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                </Badge>
              </div>

              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <CalendarIcon />
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Lớp học</span>
                    <span className={styles.infoValue}>{schedule.className}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <UserIcon />
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Giáo viên</span>
                    <span className={styles.infoValue}>{schedule.teacherName}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <DoorIcon />
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Phòng học</span>
                    <span className={styles.infoValue}>{schedule.roomName}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <CalendarIcon />
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Ngày trong tuần</span>
                    <span className={styles.infoValue}>{schedule.dayName}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <ClockIcon />
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Giờ học</span>
                    <span className={styles.infoValue}>
                      {schedule.startTime} - {schedule.endTime}
                    </span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <InfoIcon />
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>Học kỳ / Năm học</span>
                    <span className={styles.infoValue}>
                      {schedule.semester} / {schedule.academicYear}
                    </span>
                  </div>
                </div>
              </div>

              {schedule.note && (
                <div className={styles.noteSection}>
                  <h4 className={styles.noteTitle}>
                    <InfoIcon />
                    Ghi chú
                  </h4>
                  <p className={styles.noteContent}>{schedule.note}</p>
                </div>
              )}
            </Card.Body>
          </Card>

          <Card>
            <Card.Header title="Thông tin hệ thống" />
            <Card.Body>
              <div className={styles.metaInfo}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Mã thời khóa biểu</span>
                  <span className={styles.metaValue}>{schedule.id}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Ngày tạo</span>
                  <span className={styles.metaValue}>{formatDate(schedule.createdAt)}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Cập nhật lần cuối</span>
                  <span className={styles.metaValue}>{formatDate(schedule.updatedAt)}</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>

        <div className={styles.sidebar}>
          <Card>
            <Card.Header title="Thời khóa biểu liên quan" />
            <Card.Body>
              {relatedSchedules.length > 0 ? (
                <div className={styles.relatedList}>
                  {relatedSchedules.map((related) => (
                    <button
                      key={related.id}
                      className={styles.relatedItem}
                      onClick={() => navigate(`/admin/schedules/${related.id}`)}
                    >
                      <div className={styles.relatedMain}>
                        <span className={styles.relatedSubject}>{related.subjectName}</span>
                        <span className={styles.relatedTeacher}>{related.teacherName}</span>
                      </div>
                      <div className={styles.relatedMeta}>
                        <span>{related.dayName}</span>
                        <span>{related.startTime} - {related.endTime}</span>
                      </div>
                      <div className={styles.relatedLink}>
                        <LinkIcon />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyRelated}>
                  <p>Không có thời khóa biểu liên quan</p>
                </div>
              )}
            </Card.Body>
          </Card>

          <Card>
            <Card.Header title="Hành động nhanh" />
            <Card.Body>
              <div className={styles.quickActions}>
                <Button
                  variant="secondary"
                  icon={EditIcon}
                  onClick={() => navigate(`/admin/schedules/${id}/edit`)}
                  style={{ width: '100%' }}
                >
                  Chỉnh sửa thời khóa biểu
                </Button>
                <Button
                  variant="secondary"
                  icon={CalendarIcon}
                  onClick={() => navigate('/admin/schedules/calendar')}
                  style={{ width: '100%' }}
                >
                  Xem lịch giảng dạy
                </Button>
                <Button
                  variant="secondary"
                  icon={UserIcon}
                  onClick={() => navigate(`/admin/teachers/${schedule.teacherId}`)}
                  style={{ width: '100%' }}
                >
                  Xem thông tin giáo viên
                </Button>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Xác nhận xóa thời khóa biểu"
        size="sm"
        centered
      >
        <div className={styles.deleteModalContent}>
          <div className={styles.warningIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <p>Bạn có chắc chắn muốn xóa thời khóa biểu này không?</p>
          <p className={styles.deleteWarning}>
            Hành động này không thể hoàn tác.
          </p>
        </div>
        <div className={styles.deleteModalActions}>
          <Button
            variant="secondary"
            onClick={() => setDeleteModalOpen(false)}
            disabled={isDeleting}
          >
            Hủy
          </Button>
          <Button
            variant="danger"
            onClick={handleDelete}
            loading={isDeleting}
          >
            Xóa
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ScheduleDetail;
