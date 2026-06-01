import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Badge } from '../../../components/ui';
import { mockForumPosts, mockCategories } from '../../../data/mock/mockForumPosts';
import styles from './ForumPostDetail.module.css';

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2L10 6L13 3L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 6L6 10L2 14L4 14L10 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M5 7V5C5 3.34315 6.34315 2 8 2C9.65685 2 11 3.34315 11 5V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 4.5H13.5M5.5 4.5V3C5.5 2.44772 5.94772 2 6.5 2H9.5C10.0523 2 10.5 2.44772 10.5 3V4.5M12.5 4.5V13C12.5 13.5523 12.0523 14 11.5 14H4.5C3.94772 14 3.5 13.5523 3.5 13V4.5H12.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ForumPostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = mockForumPosts.find(p => p.id === id);
      setPost(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const getCategoryById = (categoryId) => {
    return mockCategories.find(c => c.id === categoryId) || { name: 'Khác', color: '#6b7280' };
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Không tìm thấy bài viết</h2>
          <Button onClick={() => navigate('/admin/forum')}>
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  const category = getCategoryById(post.category);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button 
          variant="ghost"
          onClick={() => navigate('/admin/forum')}
          icon={<ArrowLeftIcon />}
        >
          Quay lại
        </Button>
      </div>

      <div className={styles.breadcrumb}>
        <span onClick={() => navigate('/admin/dashboard')}>Trang chủ</span>
        <span className={styles.separator}>/</span>
        <span onClick={() => navigate('/admin/forum')}>Diễn đàn</span>
        <span className={styles.separator}>/</span>
        <span>Chi tiết</span>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <div className={styles.card}>
            <div className={styles.postHeader}>
              <div 
                className={styles.postCategory}
                style={{ backgroundColor: `${category.color}20`, color: category.color }}
              >
                {category.name}
              </div>
              {post.isPinned && (
                <span className={styles.pinnedBadge}>
                  <PinIcon /> Ghim
                </span>
              )}
              {post.isLocked && (
                <span className={styles.lockedBadge}>
                  <LockIcon /> Khoá
                </span>
              )}
            </div>

            <h1 className={styles.postTitle}>{post.title}</h1>

            <div className={styles.authorInfo}>
              <div className={styles.authorAvatar}>
                {post.author.name.charAt(0)}
              </div>
              <div className={styles.authorDetails}>
                <span className={styles.authorName}>{post.author.name}</span>
                <span className={styles.authorMeta}>
                  {post.author.class || 'Giáo viên'} • {post.createdAt}
                </span>
              </div>
            </div>

            <div className={styles.postContent}>
              <p>{post.content}</p>
            </div>

            <div className={styles.postStats}>
              <span>{post.viewCount} lượt xem</span>
              <span>{post.commentCount} bình luận</span>
              <span>{post.likeCount} lượt thích</span>
            </div>

            <div className={styles.tags}>
              {post.tags.map(tag => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className={styles.commentsSection}>
            <h3 className={styles.commentsTitle}>Bình luận ({post.comments.length})</h3>
            <div className={styles.commentsList}>
              {post.comments.map(comment => (
                <div key={comment.id} className={styles.comment}>
                  <div className={styles.commentHeader}>
                    <div className={styles.commentAuthor}>
                      <span className={styles.commentAvatar}>
                        {comment.author.name.charAt(0)}
                      </span>
                      <span className={styles.commentAuthorName}>{comment.author.name}</span>
                    </div>
                    <span className={styles.commentTime}>{comment.timestamp}</span>
                  </div>
                  <p className={styles.commentContent}>{comment.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Thao tác</h3>
            <div className={styles.actionsList}>
              <Button variant="secondary" fullWidth>
                <PinIcon /> {post.isPinned ? 'Bỏ ghim' : 'Ghim bài'}
              </Button>
              <Button variant="secondary" fullWidth>
                <LockIcon /> {post.isLocked ? 'Mở khoá' : 'Khoá bài'}
              </Button>
              <Button variant="danger" fullWidth icon={<TrashIcon />}>
                Xóa bài viết
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumPostDetail;
