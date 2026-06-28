import { FiCheckSquare, FiPlus, FiLogOut, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import Button from '../Button/Button';

/**
 * Navbar — Professional top navigation with brand, live stats pill, user session details, and add button.
 */
const Navbar = ({ stats, onAddTask }) => {
  const { user, logout } = useAuth();

  return (
    <header className="navbar" role="banner">
      <div className="navbar__inner">

        {/* Brand */}
        <div className="navbar__brand">
          <div className="navbar__brand-icon" aria-hidden="true">
            <FiCheckSquare color="white" size={18} />
          </div>
          Task<span>Tracker</span>
        </div>

        {/* Live Stats Pill */}
        <nav className="navbar__stats" aria-label="Task statistics">
          <div className="navbar__stat">
            <span className="navbar__stat-dot navbar__stat-dot--total" aria-hidden="true" />
            <span className="navbar__stat-value">{stats.total}</span>
            <span>Total</span>
          </div>
          <div className="navbar__divider" role="separator" />
          <div className="navbar__stat">
            <span className="navbar__stat-dot navbar__stat-dot--pending" aria-hidden="true" />
            <span className="navbar__stat-value">{stats.pending}</span>
            <span>Pending</span>
          </div>
          <div className="navbar__divider" role="separator" />
          <div className="navbar__stat">
            <span className="navbar__stat-dot navbar__stat-dot--inprogress" aria-hidden="true" />
            <span className="navbar__stat-value">{stats.inProgress}</span>
            <span>In Progress</span>
          </div>
          <div className="navbar__divider" role="separator" />
          <div className="navbar__stat">
            <span className="navbar__stat-dot navbar__stat-dot--completed" aria-hidden="true" />
            <span className="navbar__stat-value">{stats.completed}</span>
            <span>Done</span>
          </div>
        </nav>

        {/* Actions (User Info + Logout + Add Task) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {user && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-secondary)',
                fontWeight: 600,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                padding: '0.4rem 0.875rem',
                borderRadius: 'var(--radius-full)',
              }}
              title={`Logged in as ${user.email}`}
            >
              <FiUser style={{ color: 'var(--color-purple-light)' }} />
              <span style={{ display: 'inline-block', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.name}
              </span>
            </div>
          )}

          <Button
            variant="ghost"
            onClick={logout}
            id="navbar-logout-btn"
            aria-label="Logout"
            style={{
              padding: '0.55rem 0.875rem',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Logout"
          >
            <FiLogOut size={15} />
          </Button>

          {/* Add Task Button */}
          <Button
            variant="primary"
            onClick={onAddTask}
            id="navbar-add-task-btn"
            aria-label="Add new task"
            style={{
              padding: '0.55rem 1.25rem',
            }}
          >
            <FiPlus size={16} aria-hidden="true" />
            <span>New Task</span>
          </Button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
