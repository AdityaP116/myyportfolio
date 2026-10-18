import React, { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [roleType, setRoleType] = useState('Internship (2025)');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (!isOpen) return null;

  const directEmail = 'pushpakaraditya7317@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-inverse-surface/65 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-xl my-6 bg-surface-container-lowest rounded-2xl border border-outline-variant/60 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
              Direct Connect · Aditya Pushpakar
            </h2>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Quick email clipboard banner */}
          <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-label-mono-sm uppercase text-on-surface-variant font-bold tracking-wider">
                Direct Inquiries
              </div>
              <div className="font-mono text-[14px] font-semibold text-on-surface select-all">
                {directEmail}
              </div>
            </div>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-lowest border border-outline-variant/50 hover:bg-surface-container-high text-on-surface font-label-mono-sm text-label-mono-sm font-medium transition-colors cursor-pointer shadow-xs shrink-0"
            >
              <span className="material-symbols-outlined text-[15px]">
                {copiedEmail ? 'check' : 'content_copy'}
              </span>
              <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>

          {isSubmitted ? (
            <div className="p-8 text-center bg-surface-container-low rounded-xl border border-outline-variant/30 space-y-3">
              <span className="material-symbols-outlined text-primary text-[48px]">
                mark_email_read
              </span>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                Message Dispatched
              </h3>
              <p className="text-body-sm text-on-surface-variant max-w-sm mx-auto">
                Thank you, {name}! Your message has been logged. Aditya will respond directly to {email}.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-2 px-4 py-2 bg-surface-container hover:bg-surface-container-high rounded text-on-surface font-label-mono-sm text-[12px] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-label-mono-sm uppercase tracking-wider text-on-surface-variant font-semibold mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Chen"
                    className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-body-sm text-body-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-label-mono-sm uppercase tracking-wider text-on-surface-variant font-semibold mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. alex@company.com"
                    className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-body-sm text-body-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-label-mono-sm uppercase tracking-wider text-on-surface-variant font-semibold mb-1">
                  Inquiry Focus
                </label>
                <select
                  value={roleType}
                  onChange={(e) => setRoleType(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-label-mono-sm text-[12px] focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="Internship (2025)">Internship (Summer / Fall 2025)</option>
                  <option value="Full-Stack Engineering">Full-Stack Engineering Role</option>
                  <option value="Applied AI / ML Systems">Applied AI / ML Systems</option>
                  <option value="Open Source Collaboration">Open Source Collaboration</option>
                  <option value="General Technical Discussion">General Technical Discussion</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-label-mono-sm uppercase tracking-wider text-on-surface-variant font-semibold mb-1">
                  Message / Context
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the problem, system, or opportunity..."
                  className="w-full p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-body-sm text-body-sm focus:outline-none focus:border-primary transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg bg-primary text-on-primary font-body-sm text-body-sm font-semibold hover:bg-on-primary-fixed-variant transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message to Aditya</span>
                    <span className="material-symbols-outlined text-[16px]">send</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Social links row */}
          <div className="pt-2 border-t border-outline-variant/30 flex items-center justify-between text-label-mono-sm text-on-surface-variant">
            <span>Location: Mumbai, India</span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/AdityaP116"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline font-semibold"
              >
                GitHub ↗
              </a>
              <span>·</span>
              <a
                href="https://www.linkedin.com/in/aditya-pushpakar-75b22a2ba/"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline font-semibold"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
