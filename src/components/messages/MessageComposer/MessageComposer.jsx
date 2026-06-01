import { useState, useRef, useEffect } from 'react';
import styles from './MessageComposer.module.css';

const PaperclipIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>
);

const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const SmileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
    <line x1="9" y1="9" x2="9.01" y2="9"/>
    <line x1="15" y1="9" x2="15.01" y2="9"/>
  </svg>
);

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const MessageComposer = ({
  onSend,
  placeholder = 'Nhập tin nhắn...',
}) => {
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [message]);

  const handleChange = (e) => {
    setMessage(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (message.trim() || attachments.length > 0) {
      onSend?.({
        content: message.trim(),
        attachments: attachments,
        type: attachments.length > 0 ? 'file' : 'text',
      });
      setMessage('');
      setAttachments([]);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const newAttachments = files.map(file => ({
      name: file.name,
      size: file.size,
      file: file,
    }));
    setAttachments(prev => [...prev, ...newAttachments]);
    e.target.value = '';
  };

  const handleRemoveAttachment = (index) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className={`${styles.container} ${isFocused ? styles.focused : ''}`}>
      {attachments.length > 0 && (
        <div className={styles.attachmentPreview}>
          {attachments.map((attachment, index) => (
            <div key={index} className={styles.attachmentItem}>
              <span className={styles.attachmentName}>{attachment.name}</span>
              <span className={styles.attachmentSize}>{formatFileSize(attachment.size)}</span>
              <button
                type="button"
                onClick={() => handleRemoveAttachment(index)}
                className={styles.removeAttachment}
              >
                <XIcon />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className={styles.inputWrapper}>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={styles.actionBtn}
          title="Đính kèm tệp"
        >
          <PaperclipIcon />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileSelect}
          className={styles.fileInput}
        />
        
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={styles.textarea}
          rows={1}
        />

        <button
          type="button"
          className={styles.actionBtn}
          title="Biểu tượng cảm xúc"
        >
          <SmileIcon />
        </button>

        <button
          type="button"
          onClick={handleSend}
          className={`${styles.sendBtn} ${message.trim() || attachments.length > 0 ? styles.active : ''}`}
          disabled={!message.trim() && attachments.length === 0}
          title="Gửi tin nhắn"
        >
          <SendIcon />
        </button>
      </div>

      <div className={styles.hint}>
        <span>Nhấn Enter để gửi, Shift+Enter để xuống dòng</span>
      </div>
    </div>
  );
};

export default MessageComposer;
