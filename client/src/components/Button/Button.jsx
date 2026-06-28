import React from 'react';

/**
 * Reusable Button Component
 */
const Button = ({
  children,
  type = 'button',
  variant = 'primary', // 'primary', 'ghost', 'danger'
  onClick,
  disabled = false,
  className = '',
  id,
  ...props
}) => {
  return (
    <button
      id={id}
      type={type}
      className={`btn btn--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
