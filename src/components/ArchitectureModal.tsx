import React from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({
  project,
  onClose,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-inverse-surface/60 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-3xl my-8 bg-surface-container-lowest rounded-2xl border border-outline-variant/60 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-label-mono-sm text-label-mono-sm text-primary font-bold">
              {project.prjCode}
            </span>
            <span className="h-4 w-[1px] bg-outline-variant/50"></span>
            <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
              {project.title} — Architecture Deep-Dive
            </h2>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Top badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-mono-sm text-label-mono-sm font-semibold">
              {project.subtitle}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm border border-outline-variant/40">
              {project.status}
            </span>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-label-mono-sm text-label-mono-sm font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">report_problem</span>
                <span>The Engineering Bottleneck</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface leading-relaxed">
                {project.architectureDetails.problem}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-label-mono-sm text-label-mono-sm font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>The Architectural Solution</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface leading-relaxed">
                {project.architectureDetails.solution}
              </p>
            </div>
          </div>

          {/* Technical Pipeline Topology */}
          <div className="flex flex-col gap-2">
            <span className="font-label-mono-sm text-label-mono-sm uppercase text-on-surface-variant font-bold tracking-wider">
              Data & Pipeline Topology
            </span>
            <div className="p-4 rounded-xl bg-inverse-surface text-inverse-on-surface font-code-block text-code-block overflow-x-auto shadow-inner">
              <div className="text-secondary-fixed text-[11px] mb-1 font-mono uppercase tracking-wider">
                Pipeline Sequence:
              </div>
              <div className="text-primary-fixed font-semibold text-[13px] leading-relaxed">
                {project.architectureDetails.technicalArchitecture}
              </div>
              <div className="mt-3 pt-2 border-t border-outline/30 flex items-center justify-between text-[11px] font-mono text-outline-variant">
                <span>BENCHMARK: {project.architectureDetails.throughputBenchmark}</span>
              </div>
            </div>
          </div>

          {/* Key Decisions */}
          <div className="flex flex-col gap-2">
            <span className="font-label-mono-sm text-label-mono-sm uppercase text-on-surface-variant font-bold tracking-wider">
              Critical Engineering Decisions
            </span>
            <ul className="space-y-2">
              {project.architectureDetails.keyDecisions.map((decision, dIdx) => (
                <li
                  key={dIdx}
                  className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-start gap-2.5 text-body-sm text-on-surface leading-relaxed"
                >
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    verified
                  </span>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack Breakdown Table */}
          <div className="flex flex-col gap-2">
            <span className="font-label-mono-sm text-label-mono-sm uppercase text-on-surface-variant font-bold tracking-wider">
              Component & Stack Rationale
            </span>
            <div className="border border-outline-variant/40 rounded-xl overflow-hidden">
              <table className="w-full text-left text-body-sm border-collapse">
                <thead className="bg-surface-container font-label-mono-sm text-label-mono-sm text-on-surface border-b border-outline-variant/30">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Tier</th>
                    <th className="py-2.5 px-4 font-semibold">Technology</th>
                    <th className="py-2.5 px-4 font-semibold">Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20 bg-surface-container-lowest">
                  {project.architectureDetails.stackBreakdown.map((item, idx) => (
                    <tr key={idx} className="hover:bg-surface-container-low/50">
                      <td className="py-2.5 px-4 font-label-mono-sm text-[12px] text-primary font-medium">
                        {item.category}
                      </td>
                      <td className="py-2.5 px-4 font-label-mono-sm text-[12px] font-semibold text-on-surface">
                        {item.tool}
                      </td>
                      <td className="py-2.5 px-4 text-on-surface-variant text-[13px]">
                        {item.reason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/40 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-inverse-surface text-inverse-on-surface font-label-mono-sm text-label-mono-sm hover:bg-primary transition-colors shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">terminal</span>
              <span>View GitHub Repository</span>
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label-mono-sm text-label-mono-sm hover:bg-primary/90 transition-colors shadow-xs"
              >
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                <span>Live Demo</span>
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm hover:bg-surface-container-high transition-colors cursor-pointer border border-outline-variant/40"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
