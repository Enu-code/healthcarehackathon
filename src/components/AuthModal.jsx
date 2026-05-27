import { useState } from 'react';

export default function AuthModal({ isOpen, onClose, onLogin }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [submitMessage, setSubmitMessage] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/; // Simple 10-digit validation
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
    // Clear error for this field when user starts typing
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

    if (isLoginMode) {
      console.log('Logged in:', formData);
      setSubmitMessage(`✅ Logged in successfully!`);
    } else {
      console.log('Account created:', formData);
      setSubmitMessage(`✅ Account created successfully!`);
    }

    // Call the onLogin callback with user data
    onLogin(formData);

    // Clear form and close modal after a brief delay
    setTimeout(() => {
      setFormData({ name: '', age: '', phone: '', email: '' });
      setErrors({});
      setSubmitMessage('');
      setIsLoginMode(true);
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-navy/80 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-all duration-300">
      <div className="glass-card max-w-md w-full border border-white/10 p-8 shadow-[0_24px_64px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold font-heading text-text-primary">
            {isLoginMode ? 'Login' : 'Create Account'}
          </h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary text-2xl w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors active-scale-down"
          >
            ✕
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-white/10 mb-6 pb-0.5">
          <button
            onClick={() => {
              setIsLoginMode(true);
              setSubmitMessage('');
              setErrors({});
            }}
            className={`flex-1 py-3 font-heading font-semibold transition-all duration-200 active-scale-down border-b-2 ${
              isLoginMode
                ? 'border-teal-accent text-teal-accent'
                : 'border-transparent text-text-muted hover:text-text-primary'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLoginMode(false);
              setSubmitMessage('');
              setErrors({});
            }}
            className={`flex-1 py-3 font-heading font-semibold transition-all duration-200 active-scale-down border-b-2 ${
              !isLoginMode
                ? 'border-teal-accent text-teal-accent'
                : 'border-transparent text-text-muted hover:text-text-primary'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Success Message */}
        {submitMessage && (
          <div className="bg-teal-accent/10 border border-teal-accent/20 text-teal-accent p-4 rounded-xl mb-6 font-body text-sm">
            {submitMessage}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div className="relative">
            <input
              type="text"
              name="name"
              id="auth-name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder=" "
              className={`peer w-full px-4 pt-6 pb-2 bg-white/5 border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                errors.name
                  ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                  : 'border-white/10 focus:border-teal-accent'
              }`}
            />
            <label 
              htmlFor="auth-name"
              className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-teal-accent pointer-events-none font-heading"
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
              id="auth-age"
              value={formData.age}
              onChange={handleInputChange}
              placeholder=" "
              min="1"
              max="150"
              className={`peer w-full px-4 pt-6 pb-2 bg-white/5 border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                errors.age
                  ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                  : 'border-white/10 focus:border-teal-accent'
              }`}
            />
            <label 
              htmlFor="auth-age"
              className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-teal-accent pointer-events-none font-heading"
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
              id="auth-phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder=" "
              className={`peer w-full px-4 pt-6 pb-2 bg-white/5 border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                errors.phone
                  ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                  : 'border-white/10 focus:border-teal-accent'
              }`}
            />
            <label 
              htmlFor="auth-phone"
              className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-teal-accent pointer-events-none font-heading"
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
              id="auth-email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder=" "
              className={`peer w-full px-4 pt-6 pb-2 bg-white/5 border-b-2 focus:outline-none transition-all-custom font-body text-text-primary rounded-t-lg ${
                errors.email
                  ? 'border-danger-red focus:border-danger-red bg-danger-red/5'
                  : 'border-white/10 focus:border-teal-accent'
              }`}
            />
            <label 
              htmlFor="auth-email"
              className="absolute left-4 top-2.5 text-xs text-text-muted transition-all-custom peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-teal-accent pointer-events-none font-heading"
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
            className="w-full bg-gradient-to-r from-teal-accent to-teal-400 text-dark-navy font-bold h-[52px] rounded-full transition-all duration-200 active-scale-down mt-6 flex items-center justify-center gap-2 font-heading tracking-wide shadow-[0_0_12px_rgba(45,212,191,0.25)] hover:shadow-[0_0_20px_rgba(45,212,191,0.45)]"
          >
            {isLoginMode ? 'Login' : 'Create Account'}
          </button>
        </form>

        {/* Footer Note */}
        <p className="text-xs text-text-muted text-center mt-4 font-body">
          * All fields are required
        </p>
      </div>
    </div>
  );
}
