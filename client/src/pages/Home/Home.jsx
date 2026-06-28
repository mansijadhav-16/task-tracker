import { FiGrid, FiCheckSquare, FiClock, FiCheckCircle } from 'react-icons/fi';
import useTasks from '../../hooks/useTasks';
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterBar from '../../components/FilterBar/FilterBar';
import SortDropdown from '../../components/SortDropdown/SortDropdown';
import TaskList from '../../components/TaskList/TaskList';
import TaskForm from '../../components/TaskForm/TaskForm';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Loader from '../../components/Loader/Loader';

/**
 * Home — Main dashboard page that composes all task tracker features.
 */
const Home = () => {
  const {
    // Data
    filteredTasks,
    stats,
    loading,
    error,
    // Search / Filter / Sort
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    sortOrder,
    setSortOrder,
    // Modal state
    isFormOpen,
    editingTask,
    deletingTask,
    setDeletingTask,
    // Handlers
    handleCreateTask,
    handleUpdateTask,
    handleDeleteTask,
    openCreateForm,
    openEditForm,
    closeForm,
    loadTasks,
  } = useTasks();

  // Handler for form submit (create or update)
  const handleFormSubmit = async (taskData) => {
    if (editingTask) {
      await handleUpdateTask(editingTask._id, taskData);
    } else {
      await handleCreateTask(taskData);
    }
  };

  // Handler to open delete confirmation
  const handleDeleteClick = (task) => {
    setDeletingTask(task);
  };

  return (
    <>
      {/* Sticky Navigation */}
      <Navbar stats={stats} onAddTask={openCreateForm} />

      {/* Main Dashboard */}
      <main className="main-content" id="main-content">
        <div className="container">
          {/* Page Header */}
          <div className="dashboard-header">
            <h1 className="dashboard-header__title">Task Dashboard</h1>
            <p className="dashboard-header__subtitle">
              Manage and track all your tasks in one beautiful place.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="stats-grid" role="region" aria-label="Task statistics">
            <div className="stat-card stat-card--all">
              <div className="stat-card__icon" aria-hidden="true">
                <FiGrid />
              </div>
              <div className="stat-card__info">
                <div className="stat-card__value">{stats.total}</div>
                <div className="stat-card__label">Total Tasks</div>
              </div>
            </div>
            <div className="stat-card stat-card--pending">
              <div className="stat-card__icon" aria-hidden="true">
                <FiClock />
              </div>
              <div className="stat-card__info">
                <div className="stat-card__value">{stats.pending}</div>
                <div className="stat-card__label">Pending</div>
              </div>
            </div>
            <div className="stat-card stat-card--inprogress">
              <div className="stat-card__icon" aria-hidden="true">
                <FiCheckSquare />
              </div>
              <div className="stat-card__info">
                <div className="stat-card__value">{stats.inProgress}</div>
                <div className="stat-card__label">In Progress</div>
              </div>
            </div>
            <div className="stat-card stat-card--completed">
              <div className="stat-card__icon" aria-hidden="true">
                <FiCheckCircle />
              </div>
              <div className="stat-card__info">
                <div className="stat-card__value">{stats.completed}</div>
                <div className="stat-card__label">Completed</div>
              </div>
            </div>
          </div>

          {/* Toolbar: Search + Filter + Sort */}
          <div className="toolbar" role="toolbar" aria-label="Task filters and sorting">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <FilterBar activeFilter={filterStatus} onFilterChange={setFilterStatus} />
            <SortDropdown value={sortOrder} onChange={setSortOrder} />
          </div>

          {/* Results Count */}
          {!loading && (
            <div className="results-info">
              <p className="results-count">
                Showing <strong>{filteredTasks.length}</strong> of{' '}
                <strong>{stats.total}</strong> tasks
                {searchQuery && (
                  <> matching &ldquo;<strong>{searchQuery}</strong>&rdquo;</>
                )}
              </p>
            </div>
          )}

          {/* Error Banner */}
          {error && !loading && (
            <div
              style={{
                padding: '1rem 1.25rem',
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.25)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--color-danger)',
                marginBottom: '1.5rem',
                fontSize: 'var(--font-size-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
              role="alert"
            >
              <span>⚠️ {error}</span>
              <button
                style={{
                  background: 'var(--color-danger)',
                  color: 'white',
                  padding: '0.375rem 0.875rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  border: 'none',
                  fontFamily: 'inherit',
                }}
                onClick={loadTasks}
                id="retry-btn"
              >
                Retry
              </button>
            </div>
          )}

          {/* Task List or Loader */}
          {loading ? (
            <Loader message="Loading your tasks…" />
          ) : (
            <TaskList
              tasks={filteredTasks}
              filterStatus={filterStatus}
              searchQuery={searchQuery}
              onEdit={openEditForm}
              onDelete={handleDeleteClick}
              onAddTask={openCreateForm}
            />
          )}
        </div>
      </main>

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        editingTask={editingTask}
        onSubmit={handleFormSubmit}
        onClose={closeForm}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deletingTask)}
        task={deletingTask}
        onConfirm={handleDeleteTask}
        onCancel={() => setDeletingTask(null)}
      />
    </>
  );
};

export default Home;
