import React from 'react';
import { NoteItem, TECHNICAL_NOTES } from '../data/portfolioData';

interface DraftsSectionProps {
  onOpenNote: (note: NoteItem) => void;
  onNavigateToNotes: () => void;
}

export const DraftsSection: React.FC<DraftsSectionProps> = ({
  onOpenNote,
  onNavigateToNotes,
}) => {
  return (
    <section className="w-full py-space-3xl bg-surface-bright">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b border-outline-variant/30 pb-space-lg">
          <div>
            <div className="font-label-mono-sm text-label-mono-sm text-primary uppercase font-medium tracking-wider mb-1">
              06 / Writing
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
              Drafts & Field Notes
            </h2>
          </div>
          <button
            onClick={onNavigateToNotes}
            className="inline-flex items-center gap-1.5 text-primary hover:text-on-surface font-label-mono-sm text-label-mono-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Read all technical entries</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        {/* Border-separated list entries */}
        <div className="flex flex-col border-t border-outline-variant/30">
          {TECHNICAL_NOTES.map((note) => (
            <article
              key={note.id}
              onClick={() => onOpenNote(note)}
              className="py-space-lg border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors px-2 -mx-2 rounded cursor-pointer group"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-space-lg items-baseline">
                <div className="md:col-span-3 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                  <span>{note.date}</span> <span className="mx-1">·</span> <span>{note.readTime}</span>
                </div>
                <div className="md:col-span-6 flex flex-col gap-1">
                  <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {note.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {note.summary}
                  </p>
                </div>
                <div className="md:col-span-3 flex md:justify-end">
                  <span className="font-label-mono-sm text-[11px] text-on-surface-variant px-2 py-0.5 rounded bg-surface-container border border-outline-variant/40 group-hover:border-primary/40 transition-colors">
                    {note.category}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
