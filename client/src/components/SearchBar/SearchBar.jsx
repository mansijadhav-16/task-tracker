import { useEffect, useRef } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

/**
 * SearchBar — Controlled search input with clear button.
 * @param {Object} props
 * @param {string} props.value - Current search query
 * @param {Function} props.onChange - Called with new query string
 */
const SearchBar = ({ value, onChange }) => {
  const inputRef = useRef(null);

  // Keyboard shortcut: Ctrl+K / Cmd+K to focus search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="search-bar" role="search">
      <FiSearch className="search-bar__icon" aria-hidden="true" />
      <input
        ref={inputRef}
        id="task-search-input"
        type="search"
        className="search-bar__input"
        placeholder="Search tasks by title… (Ctrl+K)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search tasks by title"
        autoComplete="off"
      />
      {value && (
        <button
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
          title="Clear search"
        >
          <FiX size={14} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
