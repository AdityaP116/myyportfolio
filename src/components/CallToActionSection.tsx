import React from 'react';

interface CallToActionSectionProps {
  onOpenContact: () => void;
}

export const CallToActionSection: React.FC<CallToActionSectionProps> = ({
  onOpenContact,
}) => {
  return (
    <section className="w-full py-space-3xl border-t border-outline-variant/30 bg-surface">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin">
        <div className="p-space-xl lg:p-space-2xl rounded-2xl bg-surface-container-lowest border border-outline-variant/50 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-xl relative overflow-hidden">
          {/* Inner Editorial Copy */}
          <div className="flex flex-col gap-space-sm max-w-xl z-10">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-mono-sm text-label-mono-sm uppercase text-primary font-semibold tracking-wider">
                Opportunity Horizon 2025
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
              Have an opportunity or an interesting problem?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              I am actively seeking Software Engineering, Full-Stack, Backend, and Applied AI Internship roles for 2025. Let’s talk about building something resilient together.
            </p>
          </div>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto z-10">
            <button
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 px-space-xl py-3 rounded bg-primary text-on-primary font-body-sm text-body-sm font-semibold hover:bg-on-primary-fixed-variant transition-colors shadow-sm cursor-pointer"
            >
              <span>Get in Touch</span>
              <span className="material-symbols-outlined text-[16px]">mail</span>
            </button>
            <a
              href="https://www.linkedin.com/in/aditya-pushpakar-75b22a2ba/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded bg-surface-container-low border border-outline-variant/60 text-on-surface font-body-sm text-body-sm font-medium hover:bg-surface-container transition-colors"
            >
              <span>Connect on LinkedIn</span>
              <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            </a>
          </div>

          {/* Decorative subtle hairline background element */}
          <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-x-8 translate-y-8 select-none">
            <span className="material-symbols-outlined text-[240px]">terminal</span>
          </div>
        </div>
      </div>
    </section>
  );
};
