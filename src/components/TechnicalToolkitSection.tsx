import React from 'react';
import { TOOLKIT_CATEGORIES } from '../data/portfolioData';

export const TechnicalToolkitSection: React.FC = () => {
  return (
    <section className="w-full py-space-3xl bg-surface-bright">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <div className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-medium tracking-wider">
            03 / Competencies
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
            Technical Toolkit
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            A realistic, tested set of frameworks, languages, and platforms I employ across backend systems, machine learning pipelines, and modern web software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
          {TOOLKIT_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm flex flex-col gap-space-md hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center justify-between pb-space-xs border-b border-outline-variant/30">
                <span className="font-headline-sm text-[16px] font-semibold text-on-surface">
                  {cat.title}
                </span>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                  {cat.icon}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm border border-outline-variant/30 hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
