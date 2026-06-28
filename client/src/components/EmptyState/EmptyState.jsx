import { FiClipboard, FiPlus } from 'react-icons/fi';
import Button from '../Button/Button';

/**
 * EmptyState — Friendly message shown when no tasks match the current view.
 * @param {Object} props
 * @param {string} props.filterStatus - Current active filter
 * @param {string} props.searchQuery - Current search query
 * @param {Function} props.onAddTask - Handler to open the add task form
 */
const EmptyState = ({ filterStatus, searchQuery, onAddTask }) => {
  // Determine context-sensitive message
  const isFiltered = filterStatus !== 'All' || searchQuery.trim();

  const title = isFiltered ? 'No Matching Tasks' : 'No tasks found';
  const subtitle = isFiltered
    ? `No tasks match your current ${searchQuery ? `search "${searchQuery}"` : `filter "${filterStatus}"`}. Try adjusting your filters.`
    : 'Create your first task!';

  return (
    <div className="empty-state" role="status" aria-live="polite">
      <div className="empty-state__icon" aria-hidden="true">
        <FiClipboard />
      </div>
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__subtitle">{subtitle}</p>
      {!isFiltered && (
        <Button
          variant="primary"
          onClick={onAddTask}
          id="empty-state-add-btn"
          aria-label="Add your first task"
        >
          <FiPlus aria-hidden="true" />
          Create Your First Task
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
