import { useState, useEffect } from 'react';
import styles from './SurveyBuilder.module.css';

const questionTypes = [
  { value: 'multiple_choice', label: 'Một lựa chọn' },
  { value: 'checkbox', label: 'Nhiều lựa chọn' },
  { value: 'rating', label: 'Đánh giá' },
  { value: 'text', label: 'Văn bản' },
];

const targetAudiences = [
  { value: 'all', label: 'Tất cả' },
  { value: 'students', label: 'Học sinh' },
  { value: 'parents', label: 'Phụ huynh' },
  { value: 'teachers', label: 'Giáo viên' },
];

function SurveyBuilder({ initialData, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetAudience: 'all',
    startDate: '',
    endDate: '',
    questions: [],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...formData,
        ...initialData,
        questions: initialData.questions || [],
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Vui lòng nhập tiêu đề khảo sát';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Vui lòng chọn ngày bắt đầu';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'Vui lòng chọn ngày kết thúc';
    }

    if (formData.startDate && formData.endDate && new Date(formData.endDate) < new Date(formData.startDate)) {
      newErrors.endDate = 'Ngày kết thúc phải sau ngày bắt đầu';
    }

    if (formData.questions.length === 0) {
      newErrors.questions = 'Vui lòng thêm ít nhất một câu hỏi';
    }

    formData.questions.forEach((q, index) => {
      if (!q.text.trim()) {
        newErrors[`question_${index}`] = 'Vui lòng nhập nội dung câu hỏi';
      }
      if ((q.type === 'multiple_choice' || q.type === 'checkbox') && (!q.options || q.options.length < 2)) {
        newErrors[`question_options_${index}`] = 'Cần ít nhất 2 lựa chọn';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const addQuestion = () => {
    const newQuestion = {
      id: Date.now(),
      text: '',
      type: 'multiple_choice',
      options: ['', ''],
      required: false,
    };
    setFormData((prev) => ({
      ...prev,
      questions: [...prev.questions, newQuestion],
    }));
  };

  const updateQuestion = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) =>
        i === index ? { ...q, [field]: value } : q
      ),
    }));
    const errorKey = field === 'text' ? `question_${index}` : `question_options_${index}`;
    if (errors[errorKey]) {
      setErrors((prev) => ({
        ...prev,
        [errorKey]: '',
      }));
    }
  };

  const removeQuestion = (index) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index),
    }));
  };

  const addOption = (questionIndex) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) =>
        i === questionIndex
          ? { ...q, options: [...(q.options || []), ''] }
          : q
      ),
    }));
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) =>
        i === questionIndex
          ? { ...q, options: q.options.map((opt, oi) => (oi === optionIndex ? value : opt)) }
          : q
      ),
    }));
  };

  const removeOption = (questionIndex, optionIndex) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) =>
        i === questionIndex
          ? { ...q, options: q.options.filter((_, oi) => oi !== optionIndex) }
          : q
      ),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="title" className={styles.label}>
          Tiêu đề khảo sát <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
          placeholder="Nhập tiêu đề khảo sát"
          disabled={isLoading}
        />
        {errors.title && <span className={styles.error}>{errors.title}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="description" className={styles.label}>
          Mô tả
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className={styles.textarea}
          placeholder="Nhập mô tả khảo sát (tùy chọn)"
          rows={3}
          disabled={isLoading}
        />
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="targetAudience" className={styles.label}>
            Đối tượng khảo sát
          </label>
          <select
            id="targetAudience"
            value={formData.targetAudience}
            onChange={(e) => handleChange('targetAudience', e.target.value)}
            className={styles.select}
            disabled={isLoading}
          >
            {targetAudiences.map((aud) => (
              <option key={aud.value} value={aud.value}>
                {aud.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="startDate" className={styles.label}>
            Ngày bắt đầu <span className={styles.required}>*</span>
          </label>
          <input
            type="date"
            id="startDate"
            value={formData.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            className={`${styles.input} ${errors.startDate ? styles.inputError : ''}`}
            disabled={isLoading}
          />
          {errors.startDate && <span className={styles.error}>{errors.startDate}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="endDate" className={styles.label}>
            Ngày kết thúc <span className={styles.required}>*</span>
          </label>
          <input
            type="date"
            id="endDate"
            value={formData.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            className={`${styles.input} ${errors.endDate ? styles.inputError : ''}`}
            disabled={isLoading}
          />
          {errors.endDate && <span className={styles.error}>{errors.endDate}</span>}
        </div>
      </div>

      {/* Questions Section */}
      <div className={styles.questionsSection}>
        <div className={styles.questionsHeader}>
          <h3 className={styles.questionsTitle}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            Câu hỏi ({formData.questions.length})
          </h3>
          <button type="button" onClick={addQuestion} className={styles.addQuestionBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Thêm câu hỏi
          </button>
        </div>

        {errors.questions && (
          <span className={styles.error}>{errors.questions}</span>
        )}

        {formData.questions.length === 0 ? (
          <div className={styles.noQuestions}>
            <p>Chưa có câu hỏi nào. Nhấn "Thêm câu hỏi" để bắt đầu.</p>
          </div>
        ) : (
          <div className={styles.questionsList}>
            {formData.questions.map((question, index) => (
              <div key={question.id} className={styles.questionCard}>
                <div className={styles.questionHeader}>
                  <span className={styles.questionNumber}>Câu {index + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeQuestion(index)}
                    className={styles.removeQuestionBtn}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>

                <div className={styles.questionContent}>
                  <input
                    type="text"
                    value={question.text}
                    onChange={(e) => updateQuestion(index, 'text', e.target.value)}
                    className={`${styles.questionInput} ${errors[`question_${index}`] ? styles.inputError : ''}`}
                    placeholder="Nhập nội dung câu hỏi"
                    disabled={isLoading}
                  />
                  {errors[`question_${index}`] && (
                    <span className={styles.error}>{errors[`question_${index}`]}</span>
                  )}

                  <select
                    value={question.type}
                    onChange={(e) => updateQuestion(index, 'type', e.target.value)}
                    className={styles.questionTypeSelect}
                    disabled={isLoading}
                  >
                    {questionTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>

                  {(question.type === 'multiple_choice' || question.type === 'checkbox') && (
                    <div className={styles.optionsSection}>
                      <label className={styles.optionsLabel}>Các lựa chọn:</label>
                      {errors[`question_options_${index}`] && (
                        <span className={styles.error}>{errors[`question_options_${index}`]}</span>
                      )}
                      {question.options?.map((option, optIndex) => (
                        <div key={optIndex} className={styles.optionRow}>
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => updateOption(index, optIndex, e.target.value)}
                            className={styles.optionInput}
                            placeholder={`Lựa chọn ${optIndex + 1}`}
                            disabled={isLoading}
                          />
                          {question.options.length > 2 && (
                            <button
                              type="button"
                              onClick={() => removeOption(index, optIndex)}
                              className={styles.removeOptionBtn}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                              </svg>
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addOption(index)}
                        className={styles.addOptionBtn}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Thêm lựa chọn
                      </button>
                    </div>
                  )}

                  <label className={styles.requiredToggle}>
                    <input
                      type="checkbox"
                      checked={question.required}
                      onChange={(e) => updateQuestion(index, 'required', e.target.checked)}
                      disabled={isLoading}
                    />
                    <span>Bắt buộc trả lời</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.formActions}>
        <button type="button" onClick={onCancel} className={styles.cancelBtn} disabled={isLoading}>
          Hủy bỏ
        </button>
        <button type="submit" className={styles.submitBtn} disabled={isLoading}>
          {isLoading ? (
            <span className={styles.loading}>
              <svg className={styles.spinner} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" strokeDasharray="31.416" strokeDashoffset="10" />
              </svg>
              Đang xử lý...
            </span>
          ) : (
            'Tạo khảo sát'
          )}
        </button>
      </div>
    </form>
  );
}

export default SurveyBuilder;
