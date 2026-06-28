import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiCheckSquare, FiMail, FiArrowLeft, FiAlertCircle, FiInfo } from 'react-icons/fi';
import { toast } from 'react-toastify';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  
  // For sandbox testing fallback reset URL
  const [devResetUrl, setDevResetUrl] = useState('');

  const API_BASE = import.meta.env.VITE_API_URL || '/api';

  const validate = () => {
    if (!email.trim()) {
      return 'Email address is required';
    }
    if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError('');
    setDevResetUrl('');

    try {
      const response = await axios.post(`${API_BASE}/auth/forgot-password`, {
        email: email.trim(),
      });

      toast.success(response.data.message || 'Password reset link sent!');
      setIsSent(true);

      // Extract development testing URL if returned
      if (response.data.dev_reset_url) {
        setDevResetUrl(response.data.dev_reset_url);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to request password reset';
      toast.error(msg);
      setError(msg);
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
            Reset Password
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            Enter your email to receive a recovery link
          </p>
        </header>

        {isSent ? (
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
              📧 Check your inbox! We've sent a secure password reset link to{' '}
              <strong style={{ color: 'white' }}>{email}</strong>.
            </div>

            {/* Sandbox Testing Info box */}
            {devResetUrl && (
              <div
                style={{
                  background: 'rgba(124, 58, 237, 0.1)',
                  border: '1px solid rgba(124, 58, 237, 0.25)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem',
                  color: 'var(--color-purple-light)',
                  fontSize: 'var(--font-size-xs)',
                  textAlign: 'left',
                  lineHeight: 1.6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  <FiInfo /> Local Testing URL:
                </div>
                Click the link below to verify password reset on this computer:
                <a
                  href={devResetUrl}
                  style={{
                    display: 'block',
                    marginTop: '0.5rem',
                    color: '#EC4899',
                    wordBreak: 'break-all',
                    textDecoration: 'underline',
                    fontWeight: 700,
                  }}
                >
                  {devResetUrl}
                </a>
              </div>
            )}

            <Link
              to="/login"
              className="btn btn--ghost"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <FiArrowLeft />
              Back to Login
            </Link>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit} noValidate>
            <InputField
              id="forgot-email"
              type="email"
              label="Email Address"
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              error={error}
              disabled={isSubmitting}
            />

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {isSubmitting ? 'Requesting Link…' : (
                <>
                  <FiMail />
                  Send Reset Link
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

export default ForgotPassword;
