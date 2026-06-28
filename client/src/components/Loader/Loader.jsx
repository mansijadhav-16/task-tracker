/**
 * Loader — Full-area centered spinner with loading message.
 * @param {Object} props
 * @param {string} [props.message='Loading tasks...'] - Loading message to display
 */
const Loader = ({ message = 'Loading tasks...' }) => {
  return (
    <div className="loader-container" role="status" aria-live="polite" aria-label={message}>
      <div className="spinner" aria-hidden="true" />
      <p className="loader-text">{message}</p>
    </div>
  );
};

export default Loader;
