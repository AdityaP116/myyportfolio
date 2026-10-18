import React from 'react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onOpenContact,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-inverse-surface/65 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-4xl my-6 bg-surface-container-lowest rounded-2xl border border-outline-variant/60 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action Header */}
        <div className="px-6 py-3.5 bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">
              description
            </span>
            <span className="font-label-mono-sm text-label-mono-sm font-semibold text-on-surface">
              Aditya_Pushpakar_Resume_2025.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-mono-sm text-label-mono-sm transition-colors border border-outline-variant/40 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">print</span>
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="h-8 w-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <div className="p-6 sm:p-10 max-h-[82vh] overflow-y-auto space-y-8 bg-surface-container-lowest text-on-surface">
          {/* Header */}
          <div className="border-b border-outline-variant/30 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-on-surface font-headline-lg">
                Aditya Pushpakar
              </h1>
              <p className="text-primary font-label-mono-sm text-label-mono-md mt-1 font-semibold">
                AI-Focused Software Developer · Full-Stack & Backend Systems
              </p>
              <p className="text-on-surface-variant text-body-sm mt-1">
                Mumbai, India · Open for Software Engineering / Applied AI Internships (2025)
              </p>
            </div>
            <div className="flex flex-col gap-1 text-right font-label-mono-sm text-[12px] text-on-surface-variant">
              <span>pushpakaraditya7317@gmail.com</span>
              <a href="https://github.com/AdityaP116" target="_blank" rel="noreferrer" className="text-primary hover:underline">
                github.com/AdityaP116
              </a>
              <a href="https://www.linkedin.com/in/aditya-pushpakar-75b22a2ba/" target="_blank" rel="noreferrer" className="text-primary hover:underline">
                linkedin.com/in/aditya-pushpakar-75b22a2ba
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-[14px] font-label-mono-sm font-bold uppercase tracking-wider text-primary border-b border-outline-variant/30 pb-1">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
              <div>
                <h3 className="font-semibold text-on-surface text-body-md">
                  Bachelor of Engineering in Artificial Intelligence & Data Science
                </h3>
                <p className="text-on-surface-variant text-body-sm">
                  New Horizon Institute of Technology and Management (NHITM) — University of Mumbai
                </p>
                <p className="text-[12px] text-on-surface-variant mt-0.5">
                  Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Distributed Systems, Linear Algebra, Machine Learning.
                </p>
              </div>
              <span className="font-label-mono-sm text-[12px] text-on-surface-variant shrink-0">
                2023 — 2027 (Expected)
              </span>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-[14px] font-label-mono-sm font-bold uppercase tracking-wider text-primary border-b border-outline-variant/30 pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-body-sm">
              <div>
                <span className="font-semibold text-on-surface font-label-mono-sm text-[12px]">Languages:</span>{' '}
                <span className="text-on-surface-variant">Python, TypeScript, JavaScript (ES6+), SQL, C++</span>
              </div>
              <div>
                <span className="font-semibold text-on-surface font-label-mono-sm text-[12px]">Backend & APIs:</span>{' '}
                <span className="text-on-surface-variant">FastAPI, Node.js, Express, RESTful APIs, Pydantic, WebSockets</span>
              </div>
              <div>
                <span className="font-semibold text-on-surface font-label-mono-sm text-[12px]">AI / Machine Learning:</span>{' '}
                <span className="text-on-surface-variant">PyTorch, Scikit-learn, LangChain, Whisper, Hugging Face, Transformers</span>
              </div>
              <div>
                <span className="font-semibold text-on-surface font-label-mono-sm text-[12px]">Databases & Storage:</span>{' '}
                <span className="text-on-surface-variant">PostgreSQL, pgvector, TimescaleDB, SQLite, MongoDB</span>
              </div>
              <div>
                <span className="font-semibold text-on-surface font-label-mono-sm text-[12px]">Frontend:</span>{' '}
                <span className="text-on-surface-variant">React, Next.js 14 (App Router), Tailwind CSS, State Management</span>
              </div>
              <div>
                <span className="font-semibold text-on-surface font-label-mono-sm text-[12px]">DevOps & Tools:</span>{' '}
                <span className="text-on-surface-variant">Git/GitHub, Docker, Linux/Bash, Postman, Vitest/PyTest</span>
              </div>
            </div>
          </div>

          {/* Highlighted Projects */}
          <div className="space-y-4">
            <h2 className="text-[14px] font-label-mono-sm font-bold uppercase tracking-wider text-primary border-b border-outline-variant/30 pb-1">
              Engineered Projects & Systems
            </h2>

            {/* GreenPrint */}
            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <span className="font-semibold text-on-surface text-body-md">
                  GreenPrint — Automated Carbon Telemetry & Logistics Engine
                </span>
                <span className="font-label-mono-sm text-[11px] text-primary">
                  FastAPI · React · PostgreSQL · Scikit-Learn
                </span>
              </div>
              <ul className="list-disc list-outside ml-5 text-body-sm text-on-surface-variant space-y-1">
                <li>Engineered real-time emissions calculation pipeline processing GHG Scope 1-3 metrics with &lt;35ms latency.</li>
                <li>Trained gradient-boosted regression models predicting cargo fuel consumption across varying payloads and gradients (R² = 0.941).</li>
                <li>Built automated rerouting heuristics yielding an estimated 14.8% fuel overhead reduction across freight test corridors.</li>
              </ul>
            </div>

            {/* VoteMarg */}
            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <span className="font-semibold text-on-surface text-body-md">
                  VoteMarg — Multilingual Civic Navigation Platform
                </span>
                <span className="font-label-mono-sm text-[11px] text-primary">
                  Next.js 14 · TypeScript · Tailwind · GeoJSON
                </span>
              </div>
              <ul className="list-disc list-outside ml-5 text-body-sm text-on-surface-variant space-y-1">
                <li>Consolidated Election Commission candidate disclosures and GIS boundaries into sharded GeoJSON files with &lt;180ms spatial resolution.</li>
                <li>Achieved 98/100 Lighthouse performance via edge runtime server components and offline-first PWA caching.</li>
                <li>Enforced strict zero-retention client-side PII architecture ensuring absolute voter identity privacy.</li>
              </ul>
            </div>

            {/* IntervAI */}
            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <span className="font-semibold text-on-surface text-body-md">
                  IntervAI — Automated Technical Interview Evaluation Engine
                </span>
                <span className="font-label-mono-sm text-[11px] text-primary">
                  Python · Whisper Turbo · LangChain · FastAPI
                </span>
              </div>
              <ul className="list-disc list-outside ml-5 text-body-sm text-on-surface-variant space-y-1">
                <li>Streamed acoustic speech chunks into OpenAI Whisper for real-time transcription with 4.8% Word Error Rate.</li>
                <li>Chained multi-criteria LCEL evaluators grading Big-O complexity, architecture, and concurrency with 94.4% human benchmark concordance.</li>
              </ul>
            </div>
          </div>

          {/* Involvements & Leadership */}
          <div className="space-y-3">
            <h2 className="text-[14px] font-label-mono-sm font-bold uppercase tracking-wider text-primary border-b border-outline-variant/30 pb-1">
              Leadership & Community Involvements
            </h2>
            <div className="space-y-2 text-body-sm text-on-surface-variant">
              <div>
                <span className="font-semibold text-on-surface">AWS Student Builder Group — Active Member:</span>{' '}
                Participating in serverless architecture labs and deploying scalable AWS infrastructure.
              </div>
              <div>
                <span className="font-semibold text-on-surface">Technical Student Association (TSA) — Contributor:</span>{' '}
                Mentoring peers in Python, Git version control, and co-organizing departmental hackathons.
              </div>
              <div>
                <span className="font-semibold text-on-surface">Open-Source Contributor:</span>{' '}
                Auditing public civic datasets and contributing utility tools to the developer ecosystem.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/40 flex items-center justify-between no-print">
          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label-mono-sm text-label-mono-sm font-semibold hover:bg-on-primary-fixed-variant transition-colors cursor-pointer shadow-xs"
          >
            <span className="material-symbols-outlined text-[16px]">mail</span>
            <span>Contact for Internship</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm hover:bg-surface-container-high transition-colors cursor-pointer border border-outline-variant/40"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
