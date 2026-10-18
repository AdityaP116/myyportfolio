import React from 'react';
import { TOOLKIT_CATEGORIES } from '../data/portfolioData';

interface AboutViewProps {
  onNavigateToProjects: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigateToProjects,
  onOpenResume,
  onOpenContact,
}) => {
  return (
    <div className="w-full bg-surface py-space-xl">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin space-y-12">
        {/* Top Header */}
        <div className="flex flex-col gap-space-sm border-b border-outline-variant/30 pb-space-lg">
          <div className="flex items-center gap-2 font-label-mono-sm text-label-mono-sm text-primary uppercase font-bold tracking-wider">
            <span>02 / BIOGRAPHY & PERSPECTIVE</span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-on-surface font-bold tracking-tight">
            About Aditya Pushpakar
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            AI-focused software developer based in Mumbai, India. I specialize in designing robust backend systems, real-time pipelines, and applied machine learning architectures.
          </p>
        </div>

        {/* Narrative & Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          <div className="lg:col-span-7 space-y-6 text-body-md text-on-surface leading-relaxed">
            <p>
              I am currently pursuing a <strong>Bachelor of Engineering in Artificial Intelligence & Data Science</strong> at the New Horizon Institute of Technology and Management (University of Mumbai). My engineering work sits at the intersection of <strong>distributed backend systems</strong> and <strong>practical applied AI</strong>.
            </p>
            <p className="text-on-surface-variant">
              Rather than chasing speculative machine learning demos, I focus on building software that operates predictably under real-world constraints: sub-50ms vector query times, resilient event-driven architectures with FastAPI and PostgreSQL, and civic platforms that serve citizens without compromising user privacy.
            </p>
            <p className="text-on-surface-variant">
              When I’m not writing TypeScript or tuning Python pipelines, I contribute to the AWS Student Builder Group, help organize collegiate hackathons via the Technical Student Association, and audit open government data portals to build transparent civic tools like VoteMarg.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label-mono-sm text-label-mono-sm font-semibold hover:bg-on-primary-fixed-variant transition-colors shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">description</span>
                <span>View Full Résumé</span>
              </button>
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-mono-sm text-label-mono-sm transition-colors border border-outline-variant/40 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">mail</span>
                <span>Get in Touch</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm space-y-4">
              <h3 className="font-label-mono-sm text-[12px] uppercase font-bold tracking-wider text-primary">
                Current Operational Focus
              </h3>
              <ul className="space-y-3 font-body-sm text-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    memory
                  </span>
                  <span>
                    Quantized edge inference pipelines with ONNX Runtime & MobileNet architectures.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                    database
                  </span>
                  <span>
                    PostgreSQL pgvector & TimescaleDB hypertables for high-throughput sensor telemetry.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-tertiary text-[18px] shrink-0 mt-0.5">
                    hub
                  </span>
                  <span>
                    Deterministic agent evaluation harnesses and structured JSON schema enforcement with Pydantic v2.
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-2">
              <span className="font-label-mono-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                Location & Status
              </span>
              <div className="font-semibold text-on-surface text-body-md">
                Mumbai, Maharashtra, India
              </div>
              <div className="flex items-center gap-2 pt-1 font-label-mono-sm text-[12px] text-primary">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                <span>Actively interviewing for 2025 Internship Roles</span>
              </div>
            </div>
          </div>
        </div>

        {/* Competencies Snapshot */}
        <div className="space-y-6 pt-6 border-t border-outline-variant/30">
          <div className="flex flex-col gap-1">
            <span className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-bold tracking-wider">
              Tooling & Foundations
            </span>
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface">
              Core Technical Competencies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TOOLKIT_CATEGORIES.map((cat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40 space-y-2"
              >
                <div className="flex items-center justify-between text-body-sm font-semibold text-on-surface">
                  <span>{cat.title}</span>
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                    {cat.icon}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cat.skills.map((s, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-mono-sm text-[11px]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
