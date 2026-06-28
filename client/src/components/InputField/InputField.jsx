import React from 'react';
import { FiAlertCircle } from 'react-icons/fi';

/**
 * Reusable InputField Component
 */
const InputField = ({
  label,
  id,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  maxLength,
  charCountText,
  disabled = false,
  rows = 4,
  options = [], // for 'select' type
  className = '',
  ...props
}) => {
  const isTextarea = type === 'textarea';
  const isSelect = type === 'select';

  const inputClassName = [
    isTextarea ? 'form-textarea' : isSelect ? 'form-select' : 'form-input',
    error ? (isTextarea ? 'form-textarea--error' : 'form-input--error') : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="form-group">
      {label && (
        <label className="form-label" htmlFor={id}>
          {label} {required && <span aria-hidden="true">*</span>}
        </label>
      )}

      {isTextarea ? (
        <textarea
          id={id}
          name={name}
          className={inputClassName}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows}
          maxLength={maxLength}
          required={required}
          disabled={disabled}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : charCountText ? `${id}-count` : undefined}
          {...props}
        />
      ) : isSelect ? (
        <select
          id={id}
          name={name}
          className={inputClassName}
          value={value}
          onChange={onChange}
          disabled={disabled}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          className={inputClassName}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          required={required}
          disabled={disabled}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : charCountText ? `${id}-count` : undefined}
          {...props}
        />
      )}

      {error ? (
        <span className="form-error" id={`${id}-error`} role="alert">
          <FiAlertCircle size={13} aria-hidden="true" />
          {error}
        </span>
      ) : (
        charCountText && (
          <span id={`${id}-count`} className="char-count">
            {charCountText}
          </span>
        )
      )}
    </div>
  );
};

export default InputField;
