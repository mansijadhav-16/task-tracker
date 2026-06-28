import TaskCard from '../TaskCard/TaskCard';
import EmptyState from '../EmptyState/EmptyState';

/**
 * TaskList — Renders the responsive task grid or empty state.
 * @param {Object} props
 * @param {Array} props.tasks - Filtered tasks to display
 * @param {string} props.filterStatus - Active filter for empty state context
 * @param {string} props.searchQuery - Current search for empty state context
 * @param {Function} props.onEdit - Handler to open edit form
 * @param {Function} props.onDelete - Handler to open confirm delete
 * @param {Function} props.onAddTask - Handler to open add task form
 */
const TaskList = ({ tasks, filterStatus, searchQuery, onEdit, onDelete, onAddTask }) => {
  if (tasks.length === 0) {
    return (
      <EmptyState
        filterStatus={filterStatus}
        searchQuery={searchQuery}
        onAddTask={onAddTask}
      />
    );
  }

  return (
    <div
      className="task-grid"
      role="list"
      aria-label={`Task list — ${tasks.length} task${tasks.length !== 1 ? 's' : ''}`}
    >
      {tasks.map((task) => (
        <div key={task._id} role="listitem">
          <TaskCard task={task} onEdit={onEdit} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
};

export default TaskList;
