import React from 'react';

export const MethodologySection: React.FC = () => {
  const principles = [
    {
      icon: 'architecture',
      title: 'Build with purpose',
      description:
        'Start with the end-user bottleneck. I design data models, interface constraints, and routing around verified pain points rather than adopting hyped technology for its own sake.',
      tagline: '→ Problem-driven architecture',
    },
    {
      icon: 'verified',
      title: 'Engineer for reliability',
      description:
        'Defensive typing, explicit schema validations via Pydantic/Zod, thoughtful error boundaries, and structured logging. A prototype only matters if it remains stable under stress.',
      tagline: '→ Type safety & error containment',
    },
    {
      icon: 'terminal',
      title: 'Learn via implementation',
      description:
        'Theory without implementation breeds false confidence. I test hypotheses by spinning up isolated benchmarks, reading standard library source code, and dissecting system failures.',
      tagline: '→ Empirical verification',
    },
  ];

  return (
    <section className="w-full py-space-3xl border-t border-b border-outline-variant/30 bg-surface">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <div className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-medium tracking-wider">
            02 / Methodology
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
            Beyond making it work.
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Writing software is fundamentally an exercise in risk mitigation and clarity. I design systems with these three operational values at the center.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {principles.map((principle, idx) => (
            <div
              key={idx}
              className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/40 flex flex-col justify-between gap-space-md shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="flex flex-col gap-space-sm">
                <div className="w-9 h-9 rounded bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">{principle.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                  {principle.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {principle.description}
                </p>
              </div>
              <div className="pt-space-sm border-t border-outline-variant/30 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                {principle.tagline}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
