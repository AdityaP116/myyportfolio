import React, { useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

interface SelectedWorkSectionProps {
  projects: ProjectItem[];
  onOpenProjectDeepDive: (project: ProjectItem) => void;
  onNavigateToProjects: () => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  projects,
  onOpenProjectDeepDive,
  onNavigateToProjects,
}) => {
  // Interactive state for GreenPrint interactive compute
  const [freightVolume, setFreightVolume] = useState<number>(1420);
  const [coldStorageVolume, setColdStorageVolume] = useState<number>(340);

  // Interactive state for VoteMarg pipeline step
  const [activeVoteStep, setActiveVoteStep] = useState<number>(2);
  const [voterPin, setVoterPin] = useState<string>('400601');

  // Interactive state for IntervAI rubric score simulator
  const [rubricScores, setRubricScores] = useState({
    algo: 85,
    arch: 92,
    comm: 88,
  });
  const [isRubricScoring, setIsRubricScoring] = useState<boolean>(false);

  // Find featured projects
  const opsPilotPrj = projects.find((p) => p.id === 'opspilot-ai') || projects[0];
  const greenPrintPrj = projects.find((p) => p.id === 'greenprint') || projects[0];
  const voteMargPrj = projects.find((p) => p.id === 'votemarg') || projects[1];
  const intervAiPrj = projects.find((p) => p.id === 'intervai') || projects[2];

  const handleSimulateRubric = () => {
    setIsRubricScoring(true);
    setTimeout(() => {
      setRubricScores({
        algo: Math.floor(Math.random() * 15) + 80,
        arch: Math.floor(Math.random() * 12) + 84,
        comm: Math.floor(Math.random() * 14) + 82,
      });
      setIsRubricScoring(false);
    }, 400);
  };

  const handleSimulatePin = (pin: string) => {
    setVoterPin(pin);
    if (pin.length === 6) {
      setActiveVoteStep(3);
    }
  };

  return (
    <section className="w-full py-space-3xl bg-surface-bright" id="selected-work">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        {/* Section Titlebar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b border-outline-variant/30 pb-space-lg">
          <div>
            <div className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-medium tracking-wider mb-1">
              01 / Featured Deployments
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
              Selected Work
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            A collection of projects engineered with intentionality—combining scalable systems programming, UX clarity, and applied intelligent agents.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-space-xl">
          {/* Featured Project: OpsPilot AI */}
          <article className="rounded-xl bg-surface-container-lowest border border-primary/40 shadow-sm overflow-hidden hover:border-primary/70 transition-all flex flex-col lg:flex-row group">
            <div className="lg:w-7/12 p-space-lg lg:p-space-xl flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-mono-sm text-label-mono-sm uppercase font-semibold">
                    Autonomous AI SRE · Featured
                  </span>
                  <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant/40 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                    Active Prototype
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight group-hover:text-primary transition-colors">
                  OpsPilot AI
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Autonomous AI SRE and on-call incident response platform that detects service degradation, investigates root causes using evidence-backed AI, proposes validated fixes with human approval, and verifies recovery.
                </p>

                {/* Metrics Callout Strip */}
                <div className="grid grid-cols-3 gap-2 py-space-sm px-space-md rounded bg-surface-container-low border border-outline-variant/30 font-label-mono-sm text-label-mono-sm my-2">
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Core Focus</div>
                    <div className="text-on-surface font-semibold">Root-Cause AI</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Safety Gate</div>
                    <div className="text-on-surface font-semibold">Human-Approved</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Workflow</div>
                    <div className="text-on-surface font-semibold">Detect → Verify</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-space-md pt-space-xs border-t border-outline-variant/20">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">TypeScript</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">React</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Node.js</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">AI Agents</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Observability</span>
                </div>
                <div className="flex flex-wrap items-center gap-space-md">
                  <button
                    onClick={() => onOpenProjectDeepDive(opsPilotPrj)}
                    className="inline-flex items-center gap-1.5 text-primary hover:text-on-surface font-body-sm text-body-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                  <a
                    href="https://ops-pilot-a.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:text-on-surface font-body-sm text-body-sm font-semibold transition-colors"
                  >
                    <span>Live Demo</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                  <a
                    href="https://github.com/AdityaP116/OpsPilot-AI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface font-body-sm text-body-sm transition-colors"
                  >
                    <span>Source Code</span>
                    <span className="material-symbols-outlined text-[14px]">code</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Synthetic Interface Artifact */}
            <div className="lg:w-5/12 bg-surface-container-low border-t lg:border-t-0 lg:border-l border-outline-variant/30 p-space-md flex flex-col justify-center">
              <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/40 p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-outline-variant/20 pb-2">
                  <span className="font-label-mono-sm text-label-mono-sm font-semibold text-on-surface">
                    Incident Response Pipeline
                  </span>
                  <span className="text-[11px] font-label-mono-sm text-primary font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    HITL GATED
                  </span>
                </div>
                <div className="flex flex-col gap-2 font-label-mono-sm text-label-mono-sm">
                  <div className="p-2.5 rounded bg-surface-container-low border border-outline-variant/20 flex items-center justify-between">
                    <span className="text-on-surface-variant">1. Service Degradation</span>
                    <span className="text-on-surface font-semibold">Detected</span>
                  </div>
                  <div className="p-2.5 rounded bg-surface-container-low border border-outline-variant/20 flex items-center justify-between">
                    <span className="text-on-surface-variant">2. Evidence-Backed RCA</span>
                    <span className="text-primary font-semibold">Verified</span>
                  </div>
                  <div className="p-2.5 rounded bg-surface-container-low border border-outline-variant/20 flex items-center justify-between">
                    <span className="text-on-surface-variant">3. Fix Proposal</span>
                    <span className="text-on-surface font-semibold">Human-Approved</span>
                  </div>
                  <div className="p-2.5 rounded bg-surface-container-low border border-outline-variant/20 flex items-center justify-between">
                    <span className="text-on-surface-variant">4. Post-Fix Check</span>
                    <span className="text-primary font-semibold">Recovery Confirmed</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Project 1: GreenPrint */}
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm overflow-hidden hover:border-primary/40 transition-all flex flex-col lg:flex-row group">
            <div className="lg:w-7/12 p-space-lg lg:p-space-xl flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-mono-sm text-label-mono-sm uppercase font-semibold">
                    Full-Stack & Applied AI
                  </span>
                  <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant/40 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                    Active Prototype
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight group-hover:text-primary transition-colors">
                  GreenPrint
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Real-time carbon footprint calculation and automated reduction guidance engine designed for enterprise logistics and consumer habit modeling. Employs regression algorithms to quantify supply chain emissions per cargo mile.
                </p>

                {/* Metrics Callout Strip */}
                <div className="grid grid-cols-3 gap-2 py-space-sm px-space-md rounded bg-surface-container-low border border-outline-variant/30 font-label-mono-sm text-label-mono-sm my-2">
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Inference Latency</div>
                    <div className="text-on-surface font-semibold">&lt; 35ms</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Calculation Schema</div>
                    <div className="text-on-surface font-semibold">GHG Scope 1-3</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Test Coverage</div>
                    <div className="text-on-surface font-semibold">91% PyTest</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-space-md pt-space-xs border-t border-outline-variant/20">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Python</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">FastAPI</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">React</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">PostgreSQL</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Scikit-learn</span>
                </div>
                <div className="flex items-center gap-space-md">
                  <button
                    onClick={() => onOpenProjectDeepDive(greenPrintPrj)}
                    className="inline-flex items-center gap-1.5 text-primary hover:text-on-surface font-body-sm text-body-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                  <a
                    href="https://github.com/aaryanman29-beep/IntervAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface font-body-sm text-body-sm transition-colors"
                  >
                    <span>Source Code</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Synthetic Interface Artifact */}
            <div className="lg:w-5/12 bg-surface-container-low border-t lg:border-t-0 lg:border-l border-outline-variant/30 p-space-md flex flex-col justify-center">
              <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/40 p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-outline-variant/20 pb-2">
                  <span className="font-label-mono-sm text-label-mono-sm font-semibold text-on-surface">
                    Emissions Breakdown Engine
                  </span>
                  <span className="text-[11px] font-label-mono-sm text-primary font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    LIVE COMPUTE
                  </span>
                </div>

                {/* Progress 1 */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-on-surface-variant text-[13px]">Fleet Ground Freight</span>
                    <span className="font-label-mono-sm font-medium text-on-surface">
                      {freightVolume.toLocaleString()} kg CO₂e
                    </span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all duration-500 rounded-full"
                      style={{ width: `${Math.min(100, (freightVolume / 2000) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Progress 2 */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-on-surface-variant text-[13px]">Cold Chain Storage</span>
                    <span className="font-label-mono-sm font-medium text-on-surface">
                      {coldStorageVolume.toLocaleString()} kg CO₂e
                    </span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-secondary h-full transition-all duration-500 rounded-full"
                      style={{ width: `${Math.min(100, (coldStorageVolume / 800) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Interactive Simulator Sliders */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-outline-variant/20 font-label-mono-sm text-[10px] text-on-surface-variant">
                  <span>Simulate Cargo Scale:</span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => {
                        setFreightVolume(1150);
                        setColdStorageVolume(280);
                      }}
                      className="px-1.5 py-0.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface cursor-pointer"
                    >
                      500 mi
                    </button>
                    <button
                      onClick={() => {
                        setFreightVolume(1420);
                        setColdStorageVolume(340);
                      }}
                      className="px-1.5 py-0.5 rounded bg-surface-container-high text-primary font-bold cursor-pointer"
                    >
                      1,200 mi
                    </button>
                    <button
                      onClick={() => {
                        setFreightVolume(1890);
                        setColdStorageVolume(490);
                      }}
                      className="px-1.5 py-0.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface cursor-pointer"
                    >
                      2,500 mi
                    </button>
                  </div>
                </div>

                <div className="p-2.5 rounded bg-surface-container-high/60 mt-1 flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">insights</span>
                  <p className="font-label-mono-sm text-[11px] text-on-surface leading-normal">
                    Optimization model suggests routing redistribution to shave 14.8% fuel overhead on Western logistics corridor.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Project 2: VoteMarg */}
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm overflow-hidden hover:border-primary/40 transition-all flex flex-col lg:flex-row group">
            <div className="lg:w-7/12 p-space-lg lg:p-space-xl flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-mono-sm text-label-mono-sm uppercase font-semibold">
                    Civic Tech / Web Platform
                  </span>
                  <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant/40 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                    Public Beta
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight group-hover:text-primary transition-colors">
                  VoteMarg
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  A streamlined, multilingual civic technology portal engineered to simplify Indian electoral district eligibility, candidate disclosures, and polling booth discovery through localized verified open datasets.
                </p>

                <div className="grid grid-cols-3 gap-2 py-space-sm px-space-md rounded bg-surface-container-low border border-outline-variant/30 font-label-mono-sm text-label-mono-sm my-2">
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Constituency Resolution</div>
                    <div className="text-on-surface font-semibold">GeoJSON / PIN</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Languages Handled</div>
                    <div className="text-on-surface font-semibold">English + Hindi</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Lighthouse Score</div>
                    <div className="text-on-surface font-semibold">98/100 Perf</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-space-md pt-space-xs border-t border-outline-variant/20">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Next.js 14</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">TypeScript</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Tailwind CSS</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">REST Open APIs</span>
                </div>
                <div className="flex items-center gap-space-md">
                  <button
                    onClick={() => onOpenProjectDeepDive(voteMargPrj)}
                    className="inline-flex items-center gap-1.5 text-primary hover:text-on-surface font-body-sm text-body-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                  <a
                    href="https://github.com/aaryanman29-beep/IntervAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface font-body-sm text-body-sm transition-colors"
                  >
                    <span>Source Code</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Synthetic Interface Artifact */}
            <div className="lg:w-5/12 bg-surface-container-low border-t lg:border-t-0 lg:border-l border-outline-variant/30 p-space-md flex flex-col justify-center">
              <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/40 p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-outline-variant/20 pb-2">
                  <span className="font-label-mono-sm text-label-mono-sm font-semibold text-on-surface">
                    Voter Identification Pipeline
                  </span>
                  <span className="text-[11px] font-label-mono-sm text-primary font-medium">
                    STEP {activeVoteStep} OF 3
                  </span>
                </div>

                <div className="flex items-center gap-3 p-2 bg-surface-container-low rounded border border-outline-variant/30">
                  <span className="material-symbols-outlined text-secondary text-[20px]">how_to_reg</span>
                  <div>
                    <div className="font-label-mono-sm text-[12px] font-medium text-on-surface">
                      EPIC / State Record Matched
                    </div>
                    <div className="text-[11px] text-on-surface-variant">
                      Assembly: 154 - Thane Central (PIN: {voterPin})
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-2 bg-surface-container-low rounded border border-outline-variant/30">
                  <span className="material-symbols-outlined text-primary text-[20px]">pin_drop</span>
                  <div>
                    <div className="font-label-mono-sm text-[12px] font-medium text-on-surface">
                      Polling Station Assigned
                    </div>
                    <div className="text-[11px] text-on-surface-variant">
                      St. Xavier High School, Wing B, Room 4
                    </div>
                  </div>
                </div>

                {/* Quick Interactive PIN Switcher */}
                <div className="flex items-center justify-between text-[11px] font-label-mono-sm pt-1">
                  <span className="text-on-surface-variant">Sample PIN test:</span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleSimulatePin('400601')}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${voterPin === '400601' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface'}`}
                    >
                      Thane 400601
                    </button>
                    <button
                      onClick={() => handleSimulatePin('400001')}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${voterPin === '400001' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface'}`}
                    >
                      Fort 400001
                    </button>
                  </div>
                </div>

                <div className="text-[11px] font-label-mono-sm text-on-surface-variant text-center pt-1 border-t border-outline-variant/20">
                  Zero client-side sensitive PII retention policy active
                </div>
              </div>
            </div>
          </article>

          {/* Project 3: IntervAI */}
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm overflow-hidden hover:border-primary/40 transition-all flex flex-col lg:flex-row group">
            <div className="lg:w-7/12 p-space-lg lg:p-space-xl flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-surface-variant text-on-surface-variant font-label-mono-sm text-label-mono-sm uppercase font-semibold">
                    Applied AI & Speech System
                  </span>
                  <span className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant/40 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                    Research Engine
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight group-hover:text-primary transition-colors">
                  IntervAI
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  An automated technical mock evaluation engine that parses natural speech into semantic transcripts, executing contextual scoring against standard FAANG algorithmic and systems-design rubrics.
                </p>

                <div className="grid grid-cols-3 gap-2 py-space-sm px-space-md rounded bg-surface-container-low border border-outline-variant/30 font-label-mono-sm text-label-mono-sm my-2">
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">STT Model</div>
                    <div className="text-on-surface font-semibold">Whisper Turbo</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Evaluator Chain</div>
                    <div className="text-on-surface font-semibold">LangChain / LCEL</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-on-surface-variant">Scoring Determinism</div>
                    <div className="text-on-surface font-semibold">94.4% Concordance</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-space-md pt-space-xs border-t border-outline-variant/20">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Python</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Whisper</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">LangChain</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">Next.js</span>
                  <span className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm">FastAPI</span>
                </div>
                <div className="flex items-center gap-space-md">
                  <button
                    onClick={() => onOpenProjectDeepDive(intervAiPrj)}
                    className="inline-flex items-center gap-1.5 text-primary hover:text-on-surface font-body-sm text-body-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                  <a
                    href="https://github.com/aaryanman29-beep/IntervAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface font-body-sm text-body-sm transition-colors"
                  >
                    <span>Source Code</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Synthetic Interface Artifact */}
            <div className="lg:w-5/12 bg-surface-container-low border-t lg:border-t-0 lg:border-l border-outline-variant/30 p-space-md flex flex-col justify-center">
              <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/40 p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-outline-variant/20 pb-2">
                  <span className="font-label-mono-sm text-label-mono-sm font-semibold text-on-surface">
                    Candidate Rubric Analysis
                  </span>
                  <button
                    onClick={handleSimulateRubric}
                    disabled={isRubricScoring}
                    className="text-[11px] font-label-mono-sm text-primary hover:underline font-medium cursor-pointer"
                  >
                    {isRubricScoring ? 'SCORING...' : 'SESSION #482 ↻'}
                  </button>
                </div>

                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[11px] font-label-mono-sm mb-1">
                      <span className="text-on-surface-variant">Algorithmic Efficiency (Big-O)</span>
                      <span className="text-on-surface font-medium">{rubricScores.algo}%</span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-primary h-full transition-all duration-500 rounded-full"
                        style={{ width: `${rubricScores.algo}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-label-mono-sm mb-1">
                      <span className="text-on-surface-variant">System Architectural Trade-offs</span>
                      <span className="text-on-surface font-medium">{rubricScores.arch}%</span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-primary h-full transition-all duration-500 rounded-full"
                        style={{ width: `${rubricScores.arch}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-label-mono-sm mb-1">
                      <span className="text-on-surface-variant">Communication & Verification</span>
                      <span className="text-on-surface font-medium">{rubricScores.comm}%</span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-primary h-full transition-all duration-500 rounded-full"
                        style={{ width: `${rubricScores.comm}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="mt-2 p-2 bg-surface-container rounded border border-outline-variant/30 font-label-mono-sm text-[11px] text-on-surface-variant">
                  "Candidate accurately highlighted concurrency hazards in state update, but omitted dead-letter queue recovery."
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* View All Projects Button */}
        <div className="flex justify-center pt-2">
          <button
            onClick={onNavigateToProjects}
            className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded-lg border border-outline-variant/60 bg-surface-container-lowest text-on-surface font-label-mono-sm text-label-mono-sm font-semibold hover:border-primary hover:text-primary transition-all cursor-pointer shadow-xs"
          >
            <span>View All 8 Validated Systems in Repository Index</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};
