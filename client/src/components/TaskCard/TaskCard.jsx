import { FiEdit2, FiTrash2, FiCalendar, FiClock, FiCheckCircle } from 'react-icons/fi';

/**
 * StatusBadge — Colored pill badge showing task status.
 */
const StatusBadge = ({ status }) => {
  const modifierMap = {
    Pending: 'pending',
    'In Progress': 'inprogress',
    Completed: 'completed',
  };

  const modifier = modifierMap[status] || 'pending';

  return (
    <span className={`status-badge status-badge--${modifier}`} aria-label={`Status: ${status}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {status}
    </span>
  );
};

/**
 * Formats a date string to a human-readable format.
 * @param {string} dateStr - ISO date string
 * @returns {string} Formatted date
 */
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * TaskCard — Glassmorphism card displaying a single task with edit/delete actions.
 * @param {Object} props
 * @param {Object} props.task - Task data object
 * @param {Function} props.onEdit - Called with task when edit is clicked
 * @param {Function} props.onDelete - Called with task when delete is clicked
 */
const TaskCard = ({ task, onEdit, onDelete }) => {
  const { title, description, status, createdAt, _id } = task;

  const modifierMap = {
    Pending: 'pending',
    'In Progress': 'inprogress',
    Completed: 'completed',
  };
  const modifier = modifierMap[status] || 'pending';
  const isCompleted = status === 'Completed';

  return (
    <article
      className={`task-card task-card--${modifier}`}
      aria-label={`Task: ${title}`}
      role="article"
    >
      {/* Header: Title + Action Buttons */}
      <header className="task-card__header">
        <h3 className={`task-card__title${isCompleted ? ' task-card__title--completed' : ''}`}>
          {title}
        </h3>
        <div className="task-card__actions" role="group" aria-label="Task actions">
          <button
            className="task-card__action-btn task-card__action-btn--edit"
            onClick={() => onEdit(task)}
            id={`edit-task-${_id}`}
            aria-label={`Edit task: ${title}`}
            title="Edit task"
          >
            <FiEdit2 aria-hidden="true" />
          </button>
          <button
            className="task-card__action-btn task-card__action-btn--delete"
            onClick={() => onDelete(task)}
            id={`delete-task-${_id}`}
            aria-label={`Delete task: ${title}`}
            title="Delete task"
          >
            <FiTrash2 aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Description */}
      <p className="task-card__description">{description}</p>

      {/* Footer: Date + Status Badge */}
      <footer className="task-card__footer">
        <time className="task-card__date" dateTime={createdAt} aria-label={`Created: ${formatDate(createdAt)}`}>
          <FiCalendar size={12} aria-hidden="true" />
          {formatDate(createdAt)}
        </time>
        <StatusBadge status={status} />
      </footer>
    </article>
  );
};

export default TaskCard;
