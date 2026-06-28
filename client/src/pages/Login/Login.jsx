import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCheckSquare, FiLogIn } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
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
      const success = await login(formData.email, formData.password);
      if (success) {
        navigate('/', { replace: true });
      }
    } catch (err) {
      // toast notification is already triggered inside login Context method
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
          maxWidth: '420px',
        }}
      >
        {/* Brand Header */}
        <header
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.75rem',
            textAlign: 'center',
          }}
        >
          <div
            className="navbar__brand-icon"
            style={{
              width: '44px',
              height: '44px',
              fontSize: '1.25rem',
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
            Welcome back to <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>TaskTracker</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            Sign in to access your personal dashboard
          </p>
        </header>

        {/* Login Form */}
        <form className="form" onSubmit={handleSubmit} noValidate>
          <InputField
            id="login-email"
            type="email"
            name="email"
            label="Email Address"
            required
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            disabled={isSubmitting}
          />

          <div style={{ position: 'relative' }}>
            <InputField
              id="login-password"
              type="password"
              name="password"
              label="Password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              disabled={isSubmitting}
            />
            <Link
              to="/forgot-password"
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                fontSize: '0.75rem',
                color: 'var(--color-purple-light)',
                fontWeight: 600,
              }}
            >
              Forgot Password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            {isSubmitting ? 'Signing in…' : (
              <>
                <FiLogIn />
                Sign In
              </>
            )}
          </Button>

          {/* Switch Link */}
          <footer
            style={{
              textAlign: 'center',
              marginTop: '1.25rem',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-secondary)',
            }}
          >
            Don't have an account?{' '}
            <Link
              to="/register"
              style={{
                color: 'var(--color-purple-light)',
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              Sign up
            </Link>
          </footer>
        </form>
      </div>
    </div>
  );
};

export default Login;
