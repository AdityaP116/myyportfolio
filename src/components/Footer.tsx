import React from 'react';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenResume,
  onOpenContact,
}) => {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/30 mt-auto">
      <div className="max-w-[1240px] mx-auto px-margin-mobile md:px-margin pt-space-2xl pb-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-xl pb-space-xl border-b border-outline-variant/20">
          {/* Identity & Bio */}
          <div className="md:col-span-5 flex flex-col gap-space-sm">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-space-xs font-headline-sm text-headline-sm font-bold text-on-surface tracking-tight text-left cursor-pointer"
            >
              <span className="font-bold">AP</span>
              <span className="text-primary font-bold">.</span>
            </button>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              Aditya Pushpakar — AI-focused software developer building practical full-stack applications and reliable backend systems.
            </p>
            <div className="flex items-center gap-2 pt-space-xs">
              <span className="h-2 w-2 rounded-full bg-primary"></span>
              <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant uppercase tracking-wider">
                Operational Artifacts & Systems
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 flex flex-col gap-space-sm">
            <h2 className="font-label-mono-sm text-label-mono-sm uppercase text-on-surface tracking-wider font-semibold">
              Navigation
            </h2>
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => onNavigate('home')}
                className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('projects')}
                className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Projects
              </button>
              <button
                onClick={() => onNavigate('projects')}
                className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Case Studies
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => onNavigate('notes')}
                className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Engineering Notes
              </button>
              <button
                onClick={onOpenResume}
                className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Résumé
              </button>
              <button
                onClick={onOpenContact}
                className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Direct Connect */}
          <div className="md:col-span-4 flex flex-col gap-space-sm">
            <h2 className="font-label-mono-sm text-label-mono-sm uppercase text-on-surface tracking-wider font-semibold">
              Direct Connect
            </h2>
            <ul className="flex flex-col gap-2.5 font-label-mono-sm text-label-mono-sm">
              <li className="flex items-center gap-space-xs">
                <span className="text-on-surface-variant">GitHub:</span>
                <a
                  href="https://github.com/AdityaP116"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface hover:text-primary transition-colors underline decoration-outline-variant underline-offset-4"
                >
                  @AdityaP116
                </a>
              </li>
              <li className="flex items-center gap-space-xs">
                <span className="text-on-surface-variant">LinkedIn:</span>
                <a
                  href="https://www.linkedin.com/in/aditya-pushpakar-75b22a2ba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface hover:text-primary transition-colors underline decoration-outline-variant underline-offset-4"
                >
                  in/aditya-pushpakar-75b22a2ba
                </a>
              </li>
              <li className="flex items-center gap-space-xs">
                <span className="text-on-surface-variant">Location:</span>
                <span className="text-on-surface">Mumbai, India</span>
              </li>
              <li className="flex items-center gap-space-xs pt-1">
                <span className="text-on-surface-variant">Status:</span>
                <button
                  onClick={onOpenContact}
                  className="text-primary font-medium hover:underline cursor-pointer"
                >
                  Open to Opportunities
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="pt-space-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm font-label-mono-sm text-label-mono-sm text-on-surface-variant">
          <p>© 2025 Aditya Pushpakar. Built with Next.js, Tailwind CSS & clean architecture.</p>
          <div className="flex items-center gap-space-md">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-outline"></span>
            <span>v2.4.0 Production Release</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
