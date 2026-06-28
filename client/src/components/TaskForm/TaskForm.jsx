import { useState, useEffect, useRef } from 'react';
import { FiX, FiSave, FiPlusCircle, FiAlertCircle } from 'react-icons/fi';
import InputField from '../InputField/InputField';
import Button from '../Button/Button';

const TITLE_MAX = 100;
const DESC_MAX = 500;

const STATUS_OPTIONS = [
  { label: 'Pending', value: 'Pending' },
  { label: 'In Progress', value: 'In Progress' },
  { label: 'Completed', value: 'Completed' },
];

/**
 * TaskForm — Modal form for creating and editing tasks.
 * Handles validation, character counts, and submission state.
 */
const TaskForm = ({ isOpen, editingTask, onSubmit, onClose }) => {
  const isEditMode = Boolean(editingTask);

  // ── Form State ─────────────────────────────────────────────────────────
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const titleRef = useRef(null);

  // ── Populate form when editing ─────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      if (editingTask) {
        setFormData({
          title: editingTask.title || '',
          description: editingTask.description || '',
          status: editingTask.status || 'Pending',
        });
      } else {
        setFormData({ title: '', description: '', status: 'Pending' });
      }
      setErrors({});
      // Auto-focus title field
      setTimeout(() => titleRef.current?.focus(), 150);
    }
  }, [isOpen, editingTask]);

  // ── Close on Escape ────────────────────────────────────────────────────
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      return () => document.removeEventListener('keydown', handleKey);
    }
  }, [isOpen, isSubmitting, onClose]);

  // ── Field Change ───────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // ── Client-side Validation ─────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    } else if (formData.title.trim().length > TITLE_MAX) {
      newErrors.title = `Title cannot exceed ${TITLE_MAX} characters`;
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Task description is required';
    } else if (formData.description.trim().length > DESC_MAX) {
      newErrors.description = `Description cannot exceed ${DESC_MAX} characters`;
    }
    return newErrors;
  };

  // ── Submit ─────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        title: formData.title.trim(),
        description: formData.description.trim(),
        status: formData.status,
      });
    } catch {
      // Error is handled by the parent hook via toast
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const titleLen = formData.title.length;
  const descLen = formData.description.length;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-form-title"
      onClick={(e) => e.target === e.currentTarget && !isSubmitting && onClose()}
    >
      <div className="modal">
        {/* Header */}
        <div className="modal__header">
          <h2 className="modal__title" id="task-form-title">
            {isEditMode ? '✏️ Edit Task' : '✨ Create New Task'}
          </h2>
          <button
            className="modal__close-btn"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close form"
            id="task-form-close-btn"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        {/* Form */}
        <form className="form" onSubmit={handleSubmit} noValidate id="task-form">
          {/* Title Field */}
          <InputField
            ref={titleRef}
            id="task-title"
            name="title"
            label="Title"
            required
            placeholder="Enter task title…"
            value={formData.title}
            onChange={handleChange}
            maxLength={TITLE_MAX}
            disabled={isSubmitting}
            error={errors.title}
            charCountText={!errors.title ? `${titleLen}/${TITLE_MAX}` : undefined}
          />

          {/* Description Field */}
          <InputField
            type="textarea"
            id="task-description"
            name="description"
            label="Description"
            required
            placeholder="Describe the task in detail…"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            maxLength={DESC_MAX}
            disabled={isSubmitting}
            error={errors.description}
            charCountText={!errors.description ? `${descLen}/${DESC_MAX}` : undefined}
          />

          {/* Status Field */}
          <InputField
            type="select"
            id="task-status"
            name="status"
            label="Status"
            value={formData.status}
            onChange={handleChange}
            disabled={isSubmitting}
            options={STATUS_OPTIONS}
          />

          {/* Form Actions */}
          <div className="form-actions">
            <Button
              variant="ghost"
              onClick={onClose}
              disabled={isSubmitting}
              id="task-form-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              id="task-form-submit-btn"
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: 'white',
                      borderRadius: '50%',
                      display: 'inline-block',
                      animation: 'spin 0.6s linear infinite',
                    }}
                    aria-hidden="true"
                  />
                  {isEditMode ? 'Saving…' : 'Creating…'}
                </>
              ) : isEditMode ? (
                <>
                  <FiSave aria-hidden="true" />
                  Save Changes
                </>
              ) : (
                <>
                  <FiPlusCircle aria-hidden="true" />
                  Create Task
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
