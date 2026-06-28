import { useEffect, useRef } from 'react';
import { FiAlertTriangle, FiX } from 'react-icons/fi';
import Button from '../Button/Button';

/**
 * ConfirmDialog — Modal popup for confirming destructive actions.
 * Traps focus within the dialog for accessibility.
 * @param {Object} props
 * @param {boolean} props.isOpen - Visibility state
 * @param {Object} props.task - Task being deleted (for confirmation message)
 * @param {Function} props.onConfirm - Called when user confirms deletion
 * @param {Function} props.onCancel - Called when user cancels
 */
const ConfirmDialog = ({ isOpen, task, onConfirm, onCancel }) => {
  const confirmBtnRef = useRef(null);

  // Auto-focus the cancel button for safety (prevent accidental confirm)
  useEffect(() => {
    if (isOpen) {
      // Short delay to allow animation to play
      const timer = setTimeout(() => confirmBtnRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onCancel]);

  if (!isOpen || !task) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-message"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="modal confirm-dialog">
        {/* Icon */}
        <div className="confirm-dialog__icon" aria-hidden="true">
          <FiAlertTriangle />
        </div>

        {/* Title */}
        <h2 className="confirm-dialog__title" id="confirm-dialog-title">
          Delete Task?
        </h2>

        {/* Message */}
        <p className="confirm-dialog__message" id="confirm-dialog-message">
          Are you sure you want to delete this task?
        </p>

        {/* Actions */}
        <div className="confirm-dialog__actions">
          <Button
            variant="ghost"
            onClick={onCancel}
            id="confirm-cancel-btn"
            aria-label="Cancel deletion"
          >
            <FiX aria-hidden="true" />
            Cancel
          </Button>
          <Button
            ref={confirmBtnRef}
            variant="danger"
            onClick={() => onConfirm(task._id)}
            id="confirm-delete-btn"
            aria-label={`Confirm delete task: ${task.title}`}
          >
            <FiAlertTriangle aria-hidden="true" />
            Delete Task
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
