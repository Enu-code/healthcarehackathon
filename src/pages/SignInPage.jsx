import { useState } from 'react';

export default function SignInPage({ onLoginSuccess }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.age || formData.age < 1 || formData.age > 150) {
      newErrors.age = 'Please enter a valid age';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    if (isLoginMode) {
      console.log(`✅ Logged in as ${formData.name}`);
    } else {
      console.log(`✅ Account created for ${formData.name}`);
    }

    // Simulate API call delay
    setTimeout(() => {
      onLoginSuccess(formData);
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 filter drop-shadow-[0_0_12px_rgba(201,169,110,0.25)] animate-pulse">🏥</div>
          <h1 className="text-3xl font-bold font-heading text-text-primary mb-2 tracking-wide">MediScan AI</h1>
          <p className="text-text-muted font-body">Sign in to get started</p>
        </div>

        {/* Card Container */}
        <div className="glass-card overflow-hidden">
          {/* Tab Buttons */}
          <div className="flex border-b border-border-warm">
            <button
              onClick={() => {
                setIsLoginMode(true);
                setErrors({});
              }}
              className={`flex-1 py-4 font-heading font-semibold transition-all duration-200 active-scale-down ${
                isLoginMode
                  ? 'bg-accent/10 text-accent border-b-2 border-accent'
                  : 'bg-transparent text-text-muted hover:text-text-primary hover:bg-black/5'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsLoginMode(false);
                setErrors({});
              }}
              className={`flex-1 py-4 font-heading font-semibold transition-all duration-200 active-scale-down ${
                !isLoginMode
                  ? 'bg-accent/10 text-accent border-b-2 border-accent'
                  : 'bg-transparent text-text-muted hover:text-text-primary hover:bg-black/5'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Name Field */}
            <div className="relative">
              <input
                type="text"
                name="name"
                id="signin-name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder=" "
                className={`peer w-full px-4 pt-6 pb-2 bg-black/[0.03] border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                  errors.name
                    ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                    : 'border-border-warm focus:border-accent'
                }`}
              />
              <label 
                htmlFor="signin-name"
                className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent pointer-events-none font-heading"
              >
                Full Name *
              </label>
              {errors.name && (
                <p className="text-danger-red text-sm mt-1.5 flex items-center font-body">
                  <span className="mr-1">⚠️</span> {errors.name}
                </p>
              )}
            </div>

            {/* Age Field */}
            <div className="relative">
              <input
                type="number"
                name="age"
                id="signin-age"
                value={formData.age}
                onChange={handleInputChange}
                placeholder=" "
                min="1"
                max="150"
                className={`peer w-full px-4 pt-6 pb-2 bg-black/[0.03] border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                  errors.age
                    ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                    : 'border-border-warm focus:border-accent'
                }`}
              />
              <label 
                htmlFor="signin-age"
                className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent pointer-events-none font-heading"
              >
                Age *
              </label>
              {errors.age && (
                <p className="text-danger-red text-sm mt-1.5 flex items-center font-body">
                  <span className="mr-1">⚠️</span> {errors.age}
                </p>
              )}
            </div>

            {/* Phone Field */}
            <div className="relative">
              <input
                type="tel"
                name="phone"
                id="signin-phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder=" "
                className={`peer w-full px-4 pt-6 pb-2 bg-black/[0.03] border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                  errors.phone
                    ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                    : 'border-border-warm focus:border-accent'
                }`}
              />
              <label 
                htmlFor="signin-phone"
                className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent pointer-events-none font-heading"
              >
                Phone Number *
              </label>
              {errors.phone && (
                <p className="text-danger-red text-sm mt-1.5 flex items-center font-body">
                  <span className="mr-1">⚠️</span> {errors.phone}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="relative">
              <input
                type="email"
                name="email"
                id="signin-email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder=" "
                className={`peer w-full px-4 pt-6 pb-2 bg-black/[0.03] border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                  errors.email
                    ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                    : 'border-border-warm focus:border-accent'
                }`}
              />
              <label 
                htmlFor="signin-email"
                className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent pointer-events-none font-heading"
              >
                Email Address *
              </label>
              {errors.email && (
                <p className="text-danger-red text-sm mt-1.5 flex items-center font-body">
                  <span className="mr-1">⚠️</span> {errors.email}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-accent to-accent-dark disabled:from-gray-200 disabled:to-gray-300 text-white font-bold h-[52px] rounded-full transition-all duration-200 active-scale-down mt-6 flex items-center justify-center gap-2 font-heading tracking-wide shadow-[0_0_12px_rgba(201,169,110,0.2)] hover:shadow-[0_0_20px_rgba(201,169,110,0.35)]"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                  {isLoginMode ? 'Logging in...' : 'Creating Account...'}
                </>
              ) : (
                <>
                  {isLoginMode ? 'Login' : 'Create Account'} →
                </>
              )}
            </button>

            {/* Social Divider */}
            <div className="relative my-6 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border-warm"></div>
              </div>
              <span className="relative bg-white px-3 text-xs text-text-muted font-heading uppercase tracking-wider">
                or continue with
              </span>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onLoginSuccess({ name: 'Google User', email: 'google@mediscan.ai' })}
                className="flex items-center justify-center gap-2 h-12 bg-black/[0.03] border border-border-warm rounded-xl hover:bg-black/[0.06] transition-all duration-200 active-scale-down text-text-primary font-semibold text-sm font-heading"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                </svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => onLoginSuccess({ name: 'Apple User', email: 'apple@mediscan.ai' })}
                className="flex items-center justify-center gap-2 h-12 bg-black/[0.03] border border-border-warm rounded-xl hover:bg-black/[0.06] transition-all duration-200 active-scale-down text-text-primary font-semibold text-sm font-heading"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.71-1.16 1.85-1.01 2.96 1.12.09 2.27-.58 2.94-1.39z"/>
                </svg>
                Apple
              </button>
            </div>

            {/* Info Text */}
            <p className="text-xs text-text-muted text-center font-body">
              * All fields are required. We never share your data.
            </p>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-text-muted mt-6 font-body">
          {isLoginMode ? "Don't have an account?" : 'Already have an account?'}
          <button
            onClick={() => setIsLoginMode(!isLoginMode)}
            className="text-accent hover:text-accent-dark font-semibold ml-1 transition-colors active-scale-down"
          >
            {isLoginMode ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
}
