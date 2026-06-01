import { useState } from 'react';
import ForumComment from '../ForumComment/ForumComment';
import styles from './ForumPost.module.css';

const categoryColors = {
  academic: styles.categoryAcademic,
  announcement: styles.categoryAnnouncement,
  activities: styles.categoryActivities,
  support: styles.categorySupport,
};

const categoryLabels = {
  academic: 'Học thuật',
  announcement: 'Thông báo',
  activities: 'Hoạt động',
  support: 'Hỗ trợ',
};

function ForumPost({ post, onComment, onLike, onBookmark, onDelete }) {
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(true);

  if (!post) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <p>Không tìm thấy bài viết</p>
        </div>
      </div>
    );
  }

  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Vừa xong';
    if (hours < 24) return `${hours} giờ trước`;
    if (days < 7) return `${days} ngày trước`;
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onComment?.({ postId: post.id, content: commentText });
      setCommentText('');
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => window.history.back()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className={styles.headerContent}>
          <div className={styles.badges}>
            {post.pinned && (
              <span className={styles.pinnedBadge}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                Được ghim
              </span>
            )}
            {post.locked && (
              <span className={styles.lockedBadge}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Đã khóa
              </span>
            )}
          </div>
        </div>
        <div className={styles.headerActions}>
          <button
            className={`${styles.actionBtn} ${post.bookmarked ? styles.active : ''}`}
            onClick={() => onBookmark?.(post)}
            title="Lưu bài viết"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={post.bookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
          {post.canDelete && (
            <button
              className={`${styles.actionBtn} ${styles.deleteBtn}`}
              onClick={() => onDelete?.(post)}
              title="Xóa bài viết"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Post Content */}
      <div className={styles.postContent}>
        <div className={styles.postHeader}>
          <div className={styles.authorAvatar}>
            {post.author?.avatar ? (
              <img src={post.author.avatar} alt={post.author.name} />
            ) : (
              <span>{post.author?.name?.charAt(0) || '?'}</span>
            )}
          </div>
          <div className={styles.authorInfo}>
            <div className={styles.authorRow}>
              <span className={styles.authorName}>{post.author?.name || 'Người dùng'}</span>
              {post.author?.role && (
                <span className={styles.roleBadge}>{post.author.role}</span>
              )}
            </div>
            <span className={styles.postTime}>{formatTime(post.createdAt || post.date)}</span>
          </div>
        </div>

        <div className={styles.postMeta}>
          <span className={`${styles.categoryBadge} ${categoryColors[post.category] || ''}`}>
            {categoryLabels[post.category] || post.category}
          </span>
        </div>

        <h1 className={styles.postTitle}>{post.title}</h1>

        <div className={styles.postBody}>
          {post.content}
        </div>

        <div className={styles.postStats}>
          <button
            className={`${styles.statBtn} ${post.liked ? styles.liked : ''}`}
            onClick={() => onLike?.(post)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={post.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
            </svg>
            <span>{post.likes || 0} lượt thích</span>
          </button>
          <button
            className={styles.statBtn}
            onClick={() => setShowComments(!showComments)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>{post.comments?.length || 0} bình luận</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className={styles.commentsSection}>
          <h3 className={styles.commentsTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Bình luận ({post.comments?.length || 0})
          </h3>

          {post.comments && post.comments.length > 0 ? (
            <div className={styles.commentsList}>
              {post.comments.map((comment) => (
                <ForumComment key={comment.id} comment={comment} onLike={onLike} />
              ))}
            </div>
          ) : (
            <p className={styles.noComments}>Chưa có bình luận nào</p>
          )}

          {!post.locked && (
            <form className={styles.commentForm} onSubmit={handleSubmitComment}>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Viết bình luận..."
                className={styles.commentInput}
                rows={3}
              />
              <button type="submit" className={styles.submitBtn} disabled={!commentText.trim()}>
                Gửi bình luận
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

export default ForumPost;
