import styles from './ForumComment.module.css';

function ForumComment({ comment, onLike, isReply }) {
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
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  if (!comment) return null;

  return (
    <div className={`${styles.comment} ${isReply ? styles.reply : ''}`}>
      <div className={styles.commentHeader}>
        <div className={styles.avatar}>
          {comment.author?.avatar ? (
            <img src={comment.author.avatar} alt={comment.author.name} />
          ) : (
            <span>{comment.author?.name?.charAt(0) || '?'}</span>
          )}
        </div>
        <div className={styles.authorInfo}>
          <div className={styles.authorRow}>
            <span className={styles.authorName}>{comment.author?.name || 'Người dùng'}</span>
            {comment.author?.role && (
              <span className={styles.roleBadge}>{comment.author.role}</span>
            )}
          </div>
          <span className={styles.time}>{formatTime(comment.createdAt || comment.date)}</span>
        </div>
      </div>

      <div className={styles.content}>
        {comment.content}
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.actionBtn} ${comment.liked ? styles.liked : ''}`}
          onClick={() => onLike?.(comment)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={comment.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
          </svg>
          <span>{comment.likes || 0}</span>
        </button>
        {comment.replies && comment.replies.length > 0 && (
          <span className={styles.replyCount}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 17 4 12 9 7" />
              <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
            </svg>
            {comment.replies.length} phản hồi
          </span>
        )}
      </div>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className={styles.replies}>
          {comment.replies.map((reply) => (
            <ForumComment key={reply.id} comment={reply} onLike={onLike} isReply />
          ))}
        </div>
      )}
    </div>
  );
}

export default ForumComment;
