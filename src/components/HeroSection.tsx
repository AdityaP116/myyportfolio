import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onOpenResume,
}) => {
  const [activeNode, setActiveNode] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [latencyMs, setLatencyMs] = useState<number>(24);
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);

  const pipelineNodes = [
    {
      id: 0,
      title: 'Client App',
      tech: 'Next.js 14',
      icon: 'devices',
      color: 'text-primary',
      detail: 'Edge-rendered SSR client handling UI hydration and streaming chunks.',
      status: 'Healthy · 12ms RTT',
    },
    {
      id: 1,
      title: 'Gateway',
      tech: 'FastAPI Proxy',
      icon: 'lan',
      color: 'text-secondary',
      detail: 'Reverse proxy with rate limiting, Pydantic validation, and auth token inspection.',
      status: '200 OK · 6.2ms',
    },
    {
      id: 2,
      title: 'Storage',
      tech: 'pgvector DB',
      icon: 'database',
      color: 'text-tertiary',
      detail: 'PostgreSQL instance configured with HNSW cosine distance indexing.',
      status: 'Connected · 18.5k rows',
    },
    {
      id: 3,
      title: 'AI Worker',
      tech: 'Torch / OSS',
      icon: 'psychology',
      color: 'text-primary',
      detail: 'Asynchronous model inference pipeline serving quantized embeddings.',
      status: 'Active · GPU 14%',
    },
  ];

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setExecutionOutput('Vectorizing input query through pgvector HNSW space...');
    
    setTimeout(() => {
      const randomLatency = Math.floor(Math.random() * 12) + 18;
      setLatencyMs(randomLatency);
      setExecutionOutput(`Response stream emitted: 5 similarity matches loaded in ${randomLatency}ms.`);
      setIsSimulating(false);
    }, 450);
  };

  return (
    <section className="w-full border-b border-outline-variant/30 bg-surface">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin py-space-xl lg:py-space-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl lg:gap-space-2xl items-start">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-7 flex flex-col items-start gap-space-lg">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container-high border border-outline-variant/40">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-on-surface-variant font-medium">
                AI-Focused Software Developer
              </span>
            </div>

            {/* Main Typography */}
            <div className="flex flex-col gap-space-sm">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-bold leading-tight">
                I build software that solves real problems.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                From backend APIs to AI-powered products, I turn ambiguous ideas into practical, reliable, and high-throughput production applications.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-space-md pt-2">
              <button
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded bg-on-surface text-surface-container-lowest font-body-sm text-body-sm font-medium hover:bg-primary hover:text-on-primary transition-colors shadow-sm cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-body-sm text-body-sm font-medium hover:bg-surface-container transition-colors cursor-pointer shadow-xs"
              >
                <span className="material-symbols-outlined text-[16px]">description</span>
                <span>View Résumé</span>
              </button>

              <a
                href="https://github.com/AdityaP116"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary font-label-mono-sm text-label-mono-sm font-medium px-2 py-2 transition-colors"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
            </div>

            {/* Core Stack Tagline */}
            <div className="pt-space-md border-t border-outline-variant/30 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-label-mono-sm text-label-mono-sm">
                <span className="text-on-surface-variant uppercase tracking-wider shrink-0">Primary Stack:</span>
                <span className="text-on-surface font-medium">
                  TypeScript <span className="text-outline-variant">·</span> React <span className="text-outline-variant">·</span> Python <span className="text-outline-variant">·</span> FastAPI <span className="text-outline-variant">·</span> PostgreSQL <span className="text-outline-variant">·</span> Applied AI
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive System Architecture Card */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/50 shadow-sm overflow-hidden flex flex-col">
              {/* Card Header */}
              <div className="px-space-md py-space-sm bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60"></span>
                  </div>
                  <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant ml-2 font-medium">
                    service-mesh.config.ts
                  </span>
                </div>
                <button
                  onClick={handleRunSimulation}
                  disabled={isSimulating}
                  title="Click to run inference ping"
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container border border-outline-variant/40 font-label-mono-sm text-[10px] text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  <span className={`w-1.5 h-1.5 rounded-full bg-primary ${isSimulating ? 'animate-ping' : ''}`}></span>
                  <span>200 OK — {latencyMs}ms</span>
                </button>
              </div>

              {/* Architectural Topology Visualizer */}
              <div className="p-space-md bg-surface-container/30 border-b border-outline-variant/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[10px] font-label-mono-sm uppercase tracking-wider text-on-surface-variant">
                    Live Node Pipeline
                  </div>
                  <span className="text-[10px] font-label-mono-sm text-primary font-medium">
                    Click node to inspect
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center font-label-mono-sm text-label-mono-sm">
                  {pipelineNodes.map((node) => {
                    const isSelected = activeNode === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setActiveNode(node.id)}
                        className={`p-2 rounded border transition-all text-left flex flex-col items-center gap-1 cursor-pointer ${
                          isSelected
                            ? 'bg-surface-container-lowest border-primary shadow-xs ring-1 ring-primary/40'
                            : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary/40'
                        }`}
                      >
                        <span className={`material-symbols-outlined text-[16px] ${node.color}`}>
                          {node.icon}
                        </span>
                        <span className="text-[11px] font-medium text-on-surface truncate w-full text-center">
                          {node.title}
                        </span>
                        <span className="text-[9px] text-on-surface-variant">
                          {node.tech}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Node Detail Bar */}
                <div className="mt-2.5 p-2 rounded bg-surface-container-low border border-outline-variant/30 flex items-center justify-between text-[11px] font-label-mono-sm">
                  <span className="text-on-surface font-medium truncate mr-2">
                    {pipelineNodes[activeNode].detail}
                  </span>
                  <span className="text-primary shrink-0 font-mono text-[10px]">
                    {pipelineNodes[activeNode].status}
                  </span>
                </div>
              </div>

              {/* Terminal Syntax Execution Inspector */}
              <div className="p-space-md bg-inverse-surface text-inverse-on-surface font-code-block text-code-block overflow-x-auto leading-relaxed">
                <div className="flex items-start gap-3">
                  <span className="text-tertiary select-none text-[11px]">01</span>
                  <div>
                    <span className="text-primary-fixed">export async function</span>{' '}
                    <span className="text-secondary-fixed">inferPipeline</span>(req:{' '}
                    <span className="text-tertiary-fixed">RequestPayload</span>) {'{'}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-tertiary select-none text-[11px]">02</span>
                  <div className="pl-4">
                    <span className="text-outline">const</span> {'{ context, query }'} ={' '}
                    <span className="text-primary-fixed">await</span> req.json();
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-tertiary select-none text-[11px]">03</span>
                  <div className="pl-4">
                    <span className="text-outline">const</span> embeddings ={' '}
                    <span className="text-primary-fixed">await</span> vectorStore.
                    <span className="text-secondary-fixed">similaritySearch</span>(query,{' '}
                    <span className="text-secondary-fixed">5</span>);
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-tertiary select-none text-[11px]">04</span>
                  <div className="pl-4">
                    <span className="text-outline">return</span>{' '}
                    <span className="text-primary-fixed">new</span>{' '}
                    <span className="text-secondary-fixed">Response</span>(fastApiStream.
                    <span className="text-secondary-fixed">pipeThrough</span>(embeddings));
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-tertiary select-none text-[11px]">05</span>
                  <div>{'}'}</div>
                </div>

                {/* Simulated Run Console Output */}
                {executionOutput && (
                  <div className="mt-2 pt-2 border-t border-outline/30 text-[11px] text-primary-fixed font-mono flex items-center justify-between">
                    <span>&gt;&gt; {executionOutput}</span>
                    <button
                      onClick={() => setExecutionOutput(null)}
                      className="text-tertiary hover:text-inverse-on-surface cursor-pointer text-[10px]"
                    >
                      clear
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom Telemetry Meta */}
              <div className="px-space-md py-space-xs bg-surface-container-lowest border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant font-label-mono-sm text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[13px] text-primary">check_circle</span>
                  <span>Type checks passing: strictNullChecks</span>
                </span>
                <button
                  onClick={handleRunSimulation}
                  className="hover:text-primary transition-colors cursor-pointer"
                >
                  Memory: 48.2MB <span className="text-outline">· Test Run ↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
