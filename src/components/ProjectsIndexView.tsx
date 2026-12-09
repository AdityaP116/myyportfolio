import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectsIndexViewProps {
  projects: ProjectItem[];
  onOpenProjectDeepDive: (project: ProjectItem) => void;
  onNavigateToNotes: () => void;
}

export const ProjectsIndexView: React.FC<ProjectsIndexViewProps> = ({
  projects,
  onOpenProjectDeepDive,
  onNavigateToNotes,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState<'matrix' | 'list'>('matrix');

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut ⌘K or / to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const domains = [
    { id: 'all', label: 'All (8)' },
    { id: 'fullstack', label: 'Full-Stack (3)' },
    { id: 'backend', label: 'Backend & APIs (4)' },
    { id: 'ai', label: 'AI & GenAI (4)' },
    { id: 'civic', label: 'Civic Tech (1)' },
    { id: 'sustainability', label: 'Sustainability (1)' },
    { id: 'agri', label: 'AgriTech (1)' },
    { id: 'tools', label: 'Developer Tools (1)' },
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((prj) => {
      // Domain matching
      const matchesDomain =
        selectedDomain === 'all' ||
        prj.categories.includes(selectedDomain as any);

      // Status matching
      const matchesStatus =
        selectedStatus === 'all' || prj.status === selectedStatus;

      // Search matching
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        prj.title.toLowerCase().includes(q) ||
        prj.subtitle.toLowerCase().includes(q) ||
        prj.description.toLowerCase().includes(q) ||
        prj.tags.some((t) => t.toLowerCase().includes(q)) ||
        prj.searchKeywords.toLowerCase().includes(q);

      return matchesDomain && matchesStatus && matchesSearch;
    });
  }, [projects, selectedDomain, selectedStatus, searchQuery]);

  const isFiltered = selectedDomain !== 'all' || selectedStatus !== 'all' || searchQuery !== '';

  const handleResetFilters = () => {
    setSelectedDomain('all');
    setSelectedStatus('all');
    setSearchQuery('');
  };

  return (
    <div className="flex flex-col w-full bg-surface">
      {/* Hero / Index Header Section */}
      <section className="w-full bg-surface-container-lowest">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin pt-space-2xl pb-space-xl">
          {/* Eyebrow & Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-md">
            <div className="flex items-center gap-space-sm font-label-mono-sm text-label-mono-sm text-secondary">
              <span className="text-primary font-bold">01 / REPOSITORY INDEX</span>
              <span>·</span>
              <span>SYSTEMS CATALOGUE</span>
              <span>·</span>
              <span>AUTONOMOUS & CIVIC CODEBASES</span>
            </div>
            <div className="flex items-center gap-2 px-space-sm py-1 bg-surface-container-low rounded">
              <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant font-medium">
                INDEX REVISION v2.4
              </span>
            </div>
          </div>

          {/* Main Headline & Problem Thesis */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end pt-space-xs">
            <div className="lg:col-span-8 flex flex-col gap-space-sm">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-bold">
                Engineering Projects
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Concrete applications, algorithmic utilities, and distributed backend systems designed to solve civic navigation, computational agriculture, speech analysis, and carbon telemetry.
              </p>
            </div>

            {/* Telemetry Summary Pill */}
            <div className="lg:col-span-4 flex flex-col justify-end">
              <div className="p-space-md bg-surface-container rounded-xl flex flex-col gap-space-xs shadow-sm">
                <div className="flex items-center justify-between text-on-surface-variant font-label-mono-sm text-label-mono-sm">
                  <span className="uppercase tracking-wider">Catalogued Artifacts</span>
                  <span className="font-bold text-on-surface">8 Repositories</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant font-label-mono-sm text-label-mono-sm">
                  <span className="uppercase tracking-wider">Primary Stack</span>
                  <span className="text-on-surface font-medium">Python · TS · PyTorch · FastAPI</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant font-label-mono-sm text-label-mono-sm">
                  <span className="uppercase tracking-wider">Verification Scope</span>
                  <span className="text-primary font-semibold">Prototypes & Public Betas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter, Search & Telemetry Controls */}
      <section className="sticky top-16 z-40 w-full bg-surface/95 backdrop-blur-md shadow-sm border-b border-outline-variant/30">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin py-space-md flex flex-col gap-space-md">
          {/* Search Input + Quick Actions Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-sm">
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                search
              </span>
              <input
                ref={searchInputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoComplete="off"
                type="text"
                placeholder="Search projects by name, keyword, or technology (e.g. FastAPI, PyTorch, GeoJSON)..."
                className="w-full h-10 pl-10 pr-16 bg-surface-container-lowest text-on-surface font-body-sm text-body-sm rounded-lg border border-outline-variant/40 focus:outline-none focus:border-primary shadow-sm placeholder:text-outline transition-colors"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface text-[14px] cursor-pointer"
                >
                  ✕
                </button>
              ) : (
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-mono-sm text-[10px]">
                  ⌘K
                </div>
              )}
            </div>

            {/* Sort and View Selectors */}
            <div className="flex items-center gap-space-xs shrink-0">
              <div className="flex items-center bg-surface-container rounded-lg p-0.5 text-on-surface-variant font-label-mono-sm text-label-mono-sm border border-outline-variant/30">
                <span className="px-space-sm py-1 font-medium text-on-surface">View:</span>
                <button
                  onClick={() => setViewMode('matrix')}
                  className={`px-2 py-1 rounded flex items-center gap-1 font-medium cursor-pointer transition-colors ${
                    viewMode === 'matrix'
                      ? 'bg-surface-container-lowest text-on-surface shadow-xs font-semibold'
                      : 'hover:text-on-surface text-on-surface-variant'
                  }`}
                  title="Matrix Grid View"
                >
                  <span className="material-symbols-outlined text-[15px]">grid_view</span>
                  <span>Matrix</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-2 py-1 rounded flex items-center gap-1 font-medium cursor-pointer transition-colors ${
                    viewMode === 'list'
                      ? 'bg-surface-container-lowest text-on-surface shadow-xs font-semibold'
                      : 'hover:text-on-surface text-on-surface-variant'
                  }`}
                  title="Dense List View"
                >
                  <span className="material-symbols-outlined text-[15px]">view_agenda</span>
                  <span>List</span>
                </button>
              </div>

              {/* Status Filter Dropdown */}
              <div className="relative">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="h-10 pl-3 pr-8 bg-surface-container-lowest text-on-surface font-label-mono-sm text-label-mono-sm rounded-lg border border-outline-variant/40 focus:outline-none focus:border-primary cursor-pointer shadow-sm appearance-none"
                >
                  <option value="all">Status: All (8)</option>
                  <option value="Active Prototype">Active Prototype</option>
                  <option value="Public Beta">Public Beta</option>
                  <option value="Research Engine">Research Engine</option>
                  <option value="Prototype">Prototype</option>
                  <option value="Architecture Draft">Architecture Draft</option>
                  <option value="In Development">In Development</option>
                  <option value="Exploratory">Exploratory</option>
                </select>
                <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px] pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>
          </div>

          {/* Filter Chips Row */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-label-mono-sm">
            <span className="text-on-surface-variant shrink-0 font-medium">Domain:</span>
            {domains.map((d) => {
              const isSelected = selectedDomain === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => setSelectedDomain(d.id)}
                  className={`px-3 py-1 rounded font-medium tracking-tight whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container border border-outline-variant/20'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid / Main Content Matrix */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-lg">
          {/* Metrics Bar & Search Match Counter */}
          <div className="flex items-center justify-between pb-2 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
            <div className="flex items-center gap-2">
              <span>Showing</span>
              <span className="font-bold text-on-surface">{filteredProjects.length}</span>
              <span>of {projects.length} validated systems</span>
            </div>
            <div className="flex items-center gap-space-md">
              {isFiltered && (
                <button
                  onClick={handleResetFilters}
                  className="text-primary hover:underline font-medium cursor-pointer"
                >
                  Reset query
                </button>
              )}
              <span className="hidden sm:inline text-outline-variant">·</span>
              <span className="hidden sm:inline">Sorted by Engineering Currency</span>
            </div>
          </div>

          {/* Project Matrix / List */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-lg">
              {filteredProjects.map((prj) => {
                const colSpanClass = viewMode === 'list' ? 'lg:col-span-12' : 'lg:col-span-6';

                return (
                  <article
                    key={prj.id}
                    className={`${colSpanClass} bg-surface-container-lowest rounded-xl flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md border border-outline-variant/40 hover:border-primary/50 transition-all group`}
                  >
                    <div className="p-space-lg flex flex-col gap-space-md">
                      {/* Header: Title, Category & Status */}
                      <div className="flex items-start justify-between gap-space-sm">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="font-label-mono-sm text-label-mono-sm text-primary font-bold">
                              {prj.prjCode}
                            </span>
                            <span className="h-1 w-1 rounded-full bg-outline-variant"></span>
                            <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant uppercase tracking-wider">
                              {prj.subtitle}
                            </span>
                          </div>
                          <h3 className="font-headline-md text-headline-md text-on-surface font-semibold group-hover:text-primary transition-colors">
                            {prj.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container font-label-mono-sm text-label-mono-sm text-on-surface font-medium shrink-0 border border-outline-variant/30">
                          <span className="h-2 w-2 rounded-full bg-primary"></span>
                          <span>{prj.status}</span>
                        </div>
                      </div>

                      {/* Engineering Statement */}
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {prj.description}
                      </p>

                      {/* Technical Architectural Schematic Widget (High-Density Canvas) */}
                      <div className="p-space-md rounded-lg bg-inverse-surface text-inverse-on-surface font-code-block text-code-block flex flex-col gap-2 shadow-inner">
                        <div className="flex items-center justify-between text-outline-variant pb-1 font-label-mono-sm text-[11px] border-b border-outline/20">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[14px] text-primary-fixed">
                              {prj.widgetType === 'code-sparkline'
                                ? 'schema'
                                : prj.widgetType === 'geo-index'
                                ? 'map'
                                : prj.widgetType === 'speech-eval'
                                ? 'graphic_eq'
                                : prj.widgetType === 'edge-vision'
                                ? 'center_focus_strong'
                                : prj.widgetType === 'telemetry-stream'
                                ? 'sensors'
                                : prj.widgetType === 'graph-router'
                                ? 'alt_route'
                                : prj.widgetType === 'vector-retrieval'
                                ? 'hub'
                                : 'smart_toy'}
                            </span>
                            <span className="text-surface-container-low font-mono">
                              {prj.widgetData.filename}
                            </span>
                          </div>
                          <span className="text-secondary-fixed-dim font-mono text-[10px]">
                            {prj.widgetData.badgeText}
                          </span>
                        </div>

                        {/* Metrics Inset */}
                        {prj.widgetData.stats && (
                          <div className={`grid grid-cols-${prj.widgetData.stats.length} gap-2 text-label-mono-sm text-surface-container-low pt-1`}>
                            {prj.widgetData.stats.map((st, sIdx) => (
                              <div
                                key={sIdx}
                                className={`flex flex-col ${sIdx === prj.widgetData.stats!.length - 1 ? 'text-right' : ''}`}
                              >
                                <span className="text-outline-variant text-[10px]">{st.label}</span>
                                <span className="font-mono text-on-primary-container font-bold text-[12px]">
                                  {st.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Optional Sparkline */}
                        {prj.widgetData.sparklineData && (
                          <div className="h-8 w-full mt-1 flex items-center bg-surface-container/10 rounded px-2">
                            <svg className="w-full h-5 text-primary-fixed" fill="none" viewBox="0 0 300 24">
                              <path
                                d={prj.widgetData.sparklineData}
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.75"
                              />
                            </svg>
                          </div>
                        )}

                        {/* Extra Note / Prompt stream */}
                        {prj.widgetData.extraNote && (
                          <div className="flex items-center gap-1.5 text-[11px] text-outline-variant font-mono pt-1">
                            <span className="text-primary-fixed font-bold">&gt;&gt;</span>
                            <span className="truncate">{prj.widgetData.extraNote}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Footer & Meta */}
                    <div className="px-space-lg py-space-md bg-surface-container-low flex flex-col gap-space-sm border-t border-outline-variant/30">
                      <div className="flex flex-wrap gap-1.5">
                        {prj.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="font-label-mono-sm text-label-mono-sm px-2 py-0.5 rounded bg-surface-container text-on-surface border border-outline-variant/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          onClick={() => onOpenProjectDeepDive(prj)}
                          className="inline-flex items-center gap-1 font-label-mono-sm text-label-mono-sm font-semibold text-primary hover:text-on-primary-fixed-variant transition-colors cursor-pointer"
                        >
                          <span>View Architecture Deep-Dive</span>
                          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </button>
                        <div className="flex items-center gap-3">
                          {prj.demoUrl && (
                            <a
                              href={prj.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Live Demo"
                              className="inline-flex items-center gap-1 font-label-mono-sm text-label-mono-sm text-primary hover:text-on-surface transition-colors"
                            >
                              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                              <span>Live Demo</span>
                            </a>
                          )}
                          <a
                            href={prj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Repository Source"
                            className="inline-flex items-center gap-1 font-label-mono-sm text-label-mono-sm text-on-surface-variant hover:text-on-surface transition-colors"
                          >
                            <span className="material-symbols-outlined text-[15px]">code</span>
                            <span>Source Code ↗</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Empty State Indicator */
            <div className="flex flex-col items-center justify-center py-space-3xl px-space-md text-center bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30">
              <span className="material-symbols-outlined text-outline-variant text-[48px] mb-space-sm">
                search_off
              </span>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                No matching repositories located
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-1 mb-space-md">
                No architectural projects match the queried keywords or filters. Refine your query or inspect the entire registry.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-space-md py-2 bg-on-background text-on-primary font-label-mono-sm text-label-mono-sm rounded hover:bg-primary transition-colors cursor-pointer"
              >
                Reset Filter Matrix
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Engineering Architecture Notes / Philosophy Strip */}
      <section className="w-full bg-surface-container-low py-space-xl border-t border-outline-variant/30">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin">
          <div className="p-space-lg bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
            <div className="flex flex-col gap-space-xs max-w-xl">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary"></span>
                <span className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-bold tracking-wider">
                  Engineering Principles
                </span>
              </div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Zero bloat. Verifiable execution over theoretical prototypes.
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Every repository catalogued above is built from first principles: decoupled APIs, resilient database schemas, reproducible Docker runtimes, and observable metrics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm shrink-0">
              <a
                href="https://github.com/AdityaP116"
                target="_blank"
                rel="noopener noreferrer"
                className="px-space-md py-2.5 bg-inverse-surface text-inverse-on-surface font-label-mono-sm text-label-mono-sm rounded-lg hover:bg-primary transition-colors flex items-center gap-2 shadow-xs"
              >
                <span className="material-symbols-outlined text-[16px]">terminal</span>
                <span>View GitHub Matrix (@AdityaP116)</span>
              </a>
              <button
                onClick={onNavigateToNotes}
                className="px-space-md py-2.5 bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-1.5 cursor-pointer border border-outline-variant/30"
              >
                <span>Read Engineering Notes</span>
                <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
