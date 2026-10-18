import React from 'react';

export const CredentialsSection: React.FC = () => {
  return (
    <section className="w-full py-space-3xl border-t border-b border-outline-variant/30 bg-surface">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Left: Academic Background */}
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <div className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-medium tracking-wider">
              04 / Credentials
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
              Education & Institutional Focus
            </h2>

            <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm flex flex-col gap-space-sm hover:border-primary/40 transition-colors">
              <div className="flex items-center justify-between font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                <span>2023 — 2027 (EXPECTED)</span>
                <span className="text-primary font-semibold">UNDERGRADUATE</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Bachelor of Engineering in Artificial Intelligence & Data Science
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                New Horizon Institute of Technology and Management (NHITM) — University of Mumbai. Focusing on distributed systems, probabilistic data structures, and mathematical optimization for deep learning architectures.
              </p>
              <div className="pt-space-xs font-label-mono-sm text-label-mono-sm text-on-surface">
                Relevant coursework: Data Structures & Algorithms, Database Management Systems, Linear Algebra, Machine Learning Foundations.
              </div>
            </div>
          </div>

          {/* Right: Technical Community Leadership */}
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <div className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-medium tracking-wider">
              05 / Community & Collaboration
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">
              Active Involvements
            </h2>

            <div className="flex flex-col gap-3">
              <div className="p-space-md rounded-lg bg-surface-container-lowest border border-outline-variant/40 flex items-start gap-space-sm hover:border-primary/40 transition-colors">
                <span className="material-symbols-outlined text-primary text-[22px] mt-0.5">
                  cloud_done
                </span>
                <div>
                  <div className="font-headline-sm text-[15px] font-semibold text-on-surface">
                    AWS Student Builder Group — Member
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Participating in cloud architecture workshops, serverless deployments, and hands-on AWS infrastructure challenges.
                  </div>
                </div>
              </div>

              <div className="p-space-md rounded-lg bg-surface-container-lowest border border-outline-variant/40 flex items-start gap-space-sm hover:border-primary/40 transition-colors">
                <span className="material-symbols-outlined text-secondary text-[22px] mt-0.5">
                  groups
                </span>
                <div>
                  <div className="font-headline-sm text-[15px] font-semibold text-on-surface">
                    Technical Student Association (TSA) — Active Contributor
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Organizing coding hackathons, leading peer study modules in Python/Git, and managing event technical logistics.
                  </div>
                </div>
              </div>

              <div className="p-space-md rounded-lg bg-surface-container-lowest border border-outline-variant/40 flex items-start gap-space-sm hover:border-primary/40 transition-colors">
                <span className="material-symbols-outlined text-on-surface text-[22px] mt-0.5">
                  terminal
                </span>
                <div>
                  <div className="font-headline-sm text-[15px] font-semibold text-on-surface">
                    Open-Source Ecosystem
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Publishing modular utility tools, submitting documentation PRs, and auditing open datasets for civic technology applications.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
