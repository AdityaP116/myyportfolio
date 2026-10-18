import React, { useState } from 'react';
import { NoteItem, TECHNICAL_NOTES } from '../data/portfolioData';

interface NotesViewProps {
  onOpenNote: (note: NoteItem) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({ onOpenNote }) => {
  const [filterQuery, setFilterQuery] = useState('');

  const filteredNotes = TECHNICAL_NOTES.filter(
    (n) =>
      !filterQuery ||
      n.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      n.category.toLowerCase().includes(filterQuery.toLowerCase()) ||
      n.summary.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-surface py-space-xl">
      <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/30 pb-space-lg">
          <div>
            <div className="flex items-center gap-2 font-label-mono-sm text-label-mono-sm text-primary uppercase font-bold tracking-wider mb-1">
              <span>06 / FIELD NOTES & PAPERS</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-on-surface font-bold tracking-tight">
              Engineering Notes
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mt-1">
              Working papers, benchmark postmortems, and technical essays detailing real-world engineering tradeoffs.
            </p>
          </div>

          {/* Search box */}
          <div className="w-full md:w-72">
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Search notes..."
              className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-body-sm text-body-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Note list */}
        <div className="divide-y divide-outline-variant/30 border-t border-b border-outline-variant/30">
          {filteredNotes.map((note) => (
            <article
              key={note.id}
              onClick={() => onOpenNote(note)}
              className="py-6 px-3 -mx-3 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer group"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                <div className="md:col-span-3 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                  <span>{note.date}</span> <span className="mx-1">·</span> <span>{note.readTime}</span>
                </div>
                <div className="md:col-span-6 space-y-1">
                  <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {note.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {note.summary}
                  </p>
                  <div className="pt-1 inline-flex items-center gap-1 font-label-mono-sm text-[12px] text-primary group-hover:underline font-semibold">
                    <span>Read full article</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </div>
                </div>
                <div className="md:col-span-3 flex md:justify-end">
                  <span className="font-label-mono-sm text-[11px] text-on-surface-variant px-2.5 py-1 rounded bg-surface-container border border-outline-variant/40">
                    {note.category}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
