import React, { useState } from 'react';

/**
 * ContactUs – fully responsive Contact page
 * - Validated form with category dropdown
 * - Customer care details on left & right of the form
 * - Social links + FAQ accordion
 * Assumes Tailwind CSS is available
 */
const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | "success" | "error"
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const categories = [
    { value: '', label: 'Select a category' },
    { value: 'general', label: 'General Inquiry' },
    { value: 'support', label: 'Customer Support' },
    { value: 'billing', label: 'Billing / Payments' },
    { value: 'bug', label: 'Bug Report' },
    { value: 'feature', label: 'Feature Request' },
    { value: 'collaboration', label: 'Collaboration / Partnership' },
    { value: 'feedback', label: 'Feedback / Suggestions' },
    { value: 'other', label: 'Other' },
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.category) newErrors.category = 'Please select a category';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatus(null);

    try {
      // Simulate API call – replace with your real endpoint
      await new Promise(resolve => setTimeout(resolve, 1200));
      // await fetch("/api/contact", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(formData),
      // });
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        category: '',
        subject: '',
        message: '',
      });
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'How long does it take to get a response?',
      a: 'We typically reply within 24–48 hours on business days. For urgent matters, please mention it in the subject line.',
    },
    {
      q: 'Can I contribute to the project?',
      a: 'Absolutely! Open an issue or pull request on our GitHub repository, or reach out via this form with your ideas.',
    },
    {
      q: 'Where can I report a bug?',
      a: "The best place is our GitHub Issues page. You can also describe the bug here and we'll triage it.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Have a question, feedback, or need support? Our customer care team
            is here to help.
          </p>
        </div>
      </section>

      {/* Main content: Left care | Form | Right care */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* ========== LEFT: Customer Care Details ========== */}
          <aside className="lg:col-span-3 order-2 lg:order-1 space-y-5">
            <div className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </span>
                <h3 className="text-lg font-bold">Customer Care</h3>
              </div>

              <ul className="space-y-4 text-sm">
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    Support Email
                  </p>
                  <a
                    href="mailto:support@example.com"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                  >
                    support@example.com
                  </a>
                </li>
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    Helpline
                  </p>
                  <a
                    href="tel:+18001234567"
                    className="font-medium hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    +1 (800) 123-4567
                  </a>
                </li>
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    Hours
                  </p>
                  <p className="font-medium">Mon – Fri, 9 AM – 6 PM (EST)</p>
                </li>
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    Live Chat
                  </p>
                  <p className="font-medium">Available on website</p>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-5 sm:p-6">
              <h4 className="font-bold mb-3 text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="/help"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="/status"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    System Status
                  </a>
                </li>
                <li>
                  <a
                    href="/docs"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          {/* ========== CENTER: Contact Form ========== */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>

              {status === 'success' && (
                <div
                  className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 flex items-start gap-3"
                  role="alert"
                >
                  <svg
                    className="w-5 h-5 mt-0.5 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <p className="font-medium">Message sent successfully!</p>
                    <p className="text-sm opacity-90">
                      Our team will get back to you shortly.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 flex items-start gap-3"
                  role="alert"
                >
                  <svg
                    className="w-5 h-5 mt-0.5 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <p className="font-medium">Something went wrong</p>
                    <p className="text-sm opacity-90">
                      Please try again or contact us directly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900/50 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                      errors.name
                        ? 'border-red-400 dark:border-red-500'
                        : 'border-slate-200 dark:border-slate-600'
                    }`}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-sm text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900/50 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                      errors.email
                        ? 'border-red-400 dark:border-red-500'
                        : 'border-slate-200 dark:border-slate-600'
                    }`}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Category Dropdown */}
                <div>
                  <label
                    htmlFor="category"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Category of Issue <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900/50 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer ${
                      errors.category
                        ? 'border-red-400 dark:border-red-500'
                        : 'border-slate-200 dark:border-slate-600'
                    }`}
                    aria-invalid={!!errors.category}
                    aria-describedby={
                      errors.category ? 'category-error' : undefined
                    }
                  >
                    {categories.map(cat => (
                      <option
                        key={cat.value}
                        value={cat.value}
                        disabled={cat.value === ''}
                      >
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p
                      id="category-error"
                      className="mt-1.5 text-sm text-red-500"
                    >
                      {errors.category}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Brief summary of your issue"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900/50 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                      errors.subject
                        ? 'border-red-400 dark:border-red-500'
                        : 'border-slate-200 dark:border-slate-600'
                    }`}
                    aria-invalid={!!errors.subject}
                    aria-describedby={
                      errors.subject ? 'subject-error' : undefined
                    }
                  />
                  {errors.subject && (
                    <p
                      id="subject-error"
                      className="mt-1.5 text-sm text-red-500"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your issue in detail..."
                    className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-900/50 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y min-h-[120px] ${
                      errors.message
                        ? 'border-red-400 dark:border-red-500'
                        : 'border-slate-200 dark:border-slate-600'
                    }`}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? 'message-error' : undefined
                    }
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-sm text-red-500"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* ========== RIGHT: Customer Care Details ========== */}
          <aside className="lg:col-span-3 order-3 space-y-5">
            <div className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <h3 className="text-lg font-bold">Other Ways to Reach Us</h3>
              </div>

              <ul className="space-y-4 text-sm">
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    Sales / Partnerships
                  </p>
                  <a
                    href="mailto:sales@example.com"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                  >
                    sales@example.com
                  </a>
                </li>
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    Billing Support
                  </p>
                  <a
                    href="mailto:billing@example.com"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                  >
                    billing@example.com
                  </a>
                </li>
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/18001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    +1 (800) 123-4567
                  </a>
                </li>
                <li>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-0.5">
                    Response Time
                  </p>
                  <p className="font-medium">Within 24–48 hours</p>
                </li>
              </ul>
            </div>

            {/* Social links */}
            <div className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-5 sm:p-6">
              <h3 className="text-lg font-bold mb-4">Follow us</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  {
                    name: 'GitHub',
                    href: 'https://github.com',
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ),
                  },
                  {
                    name: 'Twitter / X',
                    href: 'https://twitter.com',
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.227-8.26L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    ),
                  },
                  {
                    name: 'LinkedIn',
                    href: 'https://linkedin.com',
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    ),
                  },
                  {
                    name: 'Discord',
                    href: 'https://discord.com',
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                      </svg>
                    ),
                  },
                ].map(social => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-700/60 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200/60 dark:border-slate-700 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-medium hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
                  aria-expanded={openFaq === idx}
                >
                  <span>{faq.q}</span>
                  <svg
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === idx
                      ? 'max-h-40 opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-5 pb-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
