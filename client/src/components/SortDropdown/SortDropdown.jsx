import React from 'react';

/**
 * Reusable SortDropdown Component
 */
const SortDropdown = ({ value, onChange, id = 'sort-select' }) => {
  return (
    <select
      className="sort-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      id={id}
      aria-label="Sort tasks"
    >
      <option value="newest">⬇ Newest First</option>
      <option value="oldest">⬆ Oldest First</option>
      <option value="alpha-asc">🔤 Alphabetically (A–Z)</option>
      <option value="alpha-desc">🔤 Alphabetically (Z–A)</option>
    </select>
  );
};

export default SortDropdown;
