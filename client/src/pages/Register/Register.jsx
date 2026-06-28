import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCheckSquare, FiUserPlus } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import { toast } from 'react-toastify';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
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
      const success = await register(formData.name, formData.email, formData.password);
      if (success) {
        navigate('/', { replace: true });
      }
    } catch (err) {
      // toast error is already triggered in AuthContext registration method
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
        {/* Brand Header */}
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
            Get Started with <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>TaskTracker</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            Create an account to save and isolate your tasks
          </p>
        </header>

        {/* Register Form */}
        <form className="form" onSubmit={handleSubmit} noValidate>
          <InputField
            id="register-name"
            name="name"
            label="Full Name"
            required
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            disabled={isSubmitting}
          />

          <InputField
            id="register-email"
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

          <InputField
            id="register-password"
            type="password"
            name="password"
            label="Password"
            required
            placeholder="Min. 6 characters"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            disabled={isSubmitting}
          />

          <InputField
            id="register-confirm-password"
            type="password"
            name="confirmPassword"
            label="Confirm Password"
            required
            placeholder="Confirm your password"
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
            {isSubmitting ? 'Creating account…' : (
              <>
                <FiUserPlus />
                Create Account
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
            Already have an account?{' '}
            <Link
              to="/login"
              style={{
                color: 'var(--color-purple-light)',
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              Sign in
            </Link>
          </footer>
        </form>
      </div>
    </div>
  );
};

export default Register;
