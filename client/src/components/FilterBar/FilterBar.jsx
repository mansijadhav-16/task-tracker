/**
 * FilterBar — Pill-shaped filter buttons for task status.
 * @param {Object} props
 * @param {string} props.activeFilter - Currently active filter
 * @param {Function} props.onFilterChange - Called with new filter value
 */
const FILTERS = [
  { label: 'All', value: 'All', modifier: '' },
  { label: 'Pending', value: 'Pending', modifier: 'pending' },
  { label: 'In Progress', value: 'In Progress', modifier: 'inprogress' },
  { label: 'Completed', value: 'Completed', modifier: 'completed' },
];

const FilterBar = ({ activeFilter, onFilterChange }) => {
  return (
    <nav className="filter-bar" role="navigation" aria-label="Filter tasks by status">
      {FILTERS.map(({ label, value, modifier }) => {
        const isActive = activeFilter === value;
        return (
          <button
            key={value}
            id={`filter-btn-${value.toLowerCase().replace(' ', '-')}`}
            className={[
              'filter-bar__btn',
              modifier ? `filter-bar__btn--${modifier}` : '',
              isActive ? 'filter-bar__btn--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => onFilterChange(value)}
            aria-pressed={isActive}
            aria-label={`Filter by ${label}`}
          >
            {label}
          </button>
        );
      })}
    </nav>
  );
};

export default FilterBar;
