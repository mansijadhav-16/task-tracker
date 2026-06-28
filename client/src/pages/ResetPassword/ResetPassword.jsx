import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiCheckSquare, FiLock, FiCheck, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const API_BASE = import.meta.env.VITE_API_URL || '/api';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.put(`${API_BASE}/auth/reset-password/${token}`, {
        password: formData.password,
      });

      toast.success(response.data.message || 'Password reset successful!');
      setIsDone(true);
    } catch (err) {
      const msg = err.response?.data?.message || 'Password reset failed';
      toast.error(msg);
      setErrors({ global: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        className="modal"
        style={{
          boxShadow: 'var(--shadow-xl), 0 0 80px rgba(124,58,237,0.15)',
          maxWidth: '440px',
        }}
      >
        {/* Header */}
        <header
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1.5rem',
            textAlign: 'center',
          }}
        >
          <div
            className="navbar__brand-icon"
            style={{
              width: '44px',
              height: '44px',
              fontSize: '1.25rem',
              marginBottom: '0.25rem',
            }}
          >
            <FiCheckSquare color="white" />
          </div>
          <h1
            style={{
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            Create New Password
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            Enter your new password below
          </p>
        </header>

        {isDone ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'center' }}>
            <div
              style={{
                background: 'rgba(52, 211, 153, 0.1)',
                border: '1px solid rgba(52, 211, 153, 0.25)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                color: 'var(--color-completed)',
                fontSize: 'var(--font-size-sm)',
                lineHeight: 1.6,
              }}
            >
              🎉 Password updated successfully! You can now log in securely with your new password.
            </div>

            <Link
              to="/login"
              className="btn btn--primary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              Go to Login
            </Link>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit} noValidate>
            {errors.global && (
              <div
                style={{
                  background: 'rgba(248, 113, 113, 0.1)',
                  border: '1px solid rgba(248, 113, 113, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem',
                  color: 'var(--color-danger)',
                  fontSize: 'var(--font-size-xs)',
                  textAlign: 'center',
                }}
              >
                ⚠️ {errors.global}
              </div>
            )}

            <InputField
              id="reset-password"
              type="password"
              name="password"
              label="New Password"
              required
              placeholder="Min. 6 characters"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              disabled={isSubmitting}
            />

            <InputField
              id="reset-confirm-password"
              type="password"
              name="confirmPassword"
              label="Confirm New Password"
              required
              placeholder="Confirm new password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              disabled={isSubmitting}
            />

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {isSubmitting ? 'Updating Password…' : (
                <>
                  <FiCheck />
                  Reset Password
                </>
              )}
            </Button>

            <Link
              to="/login"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-secondary)',
                marginTop: '0.75rem',
                textAlign: 'center',
              }}
            >
              <FiArrowLeft />
              Back to Login
            </Link>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
