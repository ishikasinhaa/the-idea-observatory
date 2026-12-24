import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactForm({ emailFallback }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', _hp: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const validate = () => {
    const errors = {};
    if (formData.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) errors.email = 'Please enter a valid email address.';
    if (formData.subject.trim().length > 120) errors.subject = 'Subject must be under 120 characters.';
    if (formData.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus({ state: 'error', message: 'Please review the highlighted fields before sending.' });
      return;
    }

    setStatus({ state: 'loading', message: 'Transmitting message...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.ok && data.success) {
        setStatus({
          state: 'success',
          message: data.message || 'Your message was received. Thank you for reaching out.',
        });
        setFormData({ name: '', email: '', subject: '', message: '', _hp: '' });
        setFieldErrors({});
      } else {
        setStatus({
          state: 'error',
          message: data.error || `Unable to submit message. Please email ${emailFallback} directly.`,
        });
      }
    } catch {
      setStatus({
        state: 'error',
        message: `Could not reach the backend API. Please email ${emailFallback} directly.`,
      });
    }
  };

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="p-7 sm:p-10 bg-[#0B1117]/85 border border-[#EAF6FC]/14 space-y-6">
      <div className="pb-4 border-b border-[#EAF6FC]/12">
        <h2 className="font-display font-bold text-2xl text-[#FFFFFF] tracking-tight">
          Send a Message
        </h2>
        <p className="text-xs sm:text-sm text-[#7C92A1] mt-1">
          Connected to <code className="font-mono text-[#7BC8EB] text-xs">/api/contact</code> with Zod validation, honeypot protection, and rate limiting.
        </p>
      </div>

      {status.state !== 'idle' && (
        <div
          role={status.state === 'error' ? 'alert' : 'status'}
          className={`p-4 text-xs font-mono flex items-start gap-3 border ${
            status.state === 'loading'
              ? 'bg-[#132B3B]/40 text-[#EAF6FC] border-[#7C92A1]/40'
              : status.state === 'success'
              ? 'bg-[#0B1E29] text-[#EAF6FC] border-[#7BC8EB]'
              : 'bg-[#0F1B24] text-[#EAF6FC] border-[#7BC8EB]'
          }`}
        >
          {status.state === 'loading' && <Loader2 className="w-4 h-4 animate-spin shrink-0 mt-0.5 text-[#7BC8EB]" />}
          {status.state === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#B8EBFA]" />}
          {status.state === 'error' && <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#7BC8EB]" />}
          <span>{status.message}</span>
        </div>
      )}

      <input
        type="text"
        name="_hp"
        value={formData._hp}
        onChange={(e) => updateField('_hp', e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="space-y-1.5">
        <label htmlFor="contact-name" className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Your full name"
          aria-invalid={Boolean(fieldErrors.name)}
          className={`w-full px-4 py-3 bg-[#050608] border text-sm text-[#FFFFFF] placeholder:text-[#7C92A1]/55 focus:outline-none transition-colors ${
            fieldErrors.name ? 'border-[#7BC8EB]' : 'border-[#EAF6FC]/16 focus:border-[#7BC8EB]'
          }`}
        />
        {fieldErrors.name && <p className="text-xs font-mono text-[#7BC8EB]">{fieldErrors.name}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-email" className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="you@example.com"
          aria-invalid={Boolean(fieldErrors.email)}
          className={`w-full px-4 py-3 bg-[#050608] border text-sm text-[#FFFFFF] placeholder:text-[#7C92A1]/55 focus:outline-none transition-colors ${
            fieldErrors.email ? 'border-[#7BC8EB]' : 'border-[#EAF6FC]/16 focus:border-[#7BC8EB]'
          }`}
        />
        {fieldErrors.email && <p className="text-xs font-mono text-[#7BC8EB]">{fieldErrors.email}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">
          Subject <span className="text-[#7C92A1]/60">(optional)</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={(e) => updateField('subject', e.target.value)}
          placeholder="Internship opportunity, collaboration, or project inquiry"
          aria-invalid={Boolean(fieldErrors.subject)}
          className={`w-full px-4 py-3 bg-[#050608] border text-sm text-[#FFFFFF] placeholder:text-[#7C92A1]/55 focus:outline-none transition-colors ${
            fieldErrors.subject ? 'border-[#7BC8EB]' : 'border-[#EAF6FC]/16 focus:border-[#7BC8EB]'
          }`}
        />
        {fieldErrors.subject && <p className="text-xs font-mono text-[#7BC8EB]">{fieldErrors.subject}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#7C92A1]">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Tell me about the project, opportunity, or idea..."
          aria-invalid={Boolean(fieldErrors.message)}
          className={`w-full px-4 py-3 bg-[#050608] border text-sm text-[#FFFFFF] placeholder:text-[#7C92A1]/55 focus:outline-none transition-colors resize-none ${
            fieldErrors.message ? 'border-[#7BC8EB]' : 'border-[#EAF6FC]/16 focus:border-[#7BC8EB]'
          }`}
        />
        {fieldErrors.message && <p className="text-xs font-mono text-[#7BC8EB]">{fieldErrors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status.state === 'loading'}
        className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#7BC8EB] text-[#050608] text-sm font-semibold hover:bg-[#B8EBFA] transition-colors disabled:opacity-60 disabled:cursor-not-allowed group"
      >
        {status.state === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </>
        )}
      </button>
    </form>
  );
}
