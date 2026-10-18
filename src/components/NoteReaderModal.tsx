import React, { useState } from 'react';
import { NoteItem } from '../data/portfolioData';

interface NoteReaderModalProps {
  note: NoteItem | null;
  onClose: () => void;
}

export const NoteReaderModal: React.FC<NoteReaderModalProps> = ({
  note,
  onClose,
}) => {
  const [copiedSnippet, setCopiedSnippet] = useState<boolean>(false);

  if (!note) return null;

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-inverse-surface/65 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-3xl my-6 bg-surface-container-lowest rounded-2xl border border-outline-variant/60 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-label-mono-sm text-label-mono-sm text-primary font-bold">
              06 / ENGINEERING NOTE
            </span>
            <span className="h-3 w-[1px] bg-outline-variant/50"></span>
            <span className="font-label-mono-sm text-[11px] text-on-surface-variant">
              {note.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10 max-h-[80vh] overflow-y-auto space-y-6">
          <div className="space-y-2 border-b border-outline-variant/30 pb-5">
            <div className="flex items-center gap-2 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
              <span>{note.date}</span>
              <span>·</span>
              <span>{note.readTime}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-on-surface font-headline-lg">
              {note.title}
            </h1>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              {note.summary}
            </p>
          </div>

          <div className="text-body-md text-on-surface leading-relaxed space-y-6">
            <p className="italic text-on-surface-variant border-l-2 border-primary pl-4 py-1">
              {note.content.introduction}
            </p>

            {note.content.keyPoints.map((point, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="font-headline-sm text-[17px] font-semibold text-on-surface">
                  {point.heading}
                </h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  {point.body}
                </p>

                {point.codeSnippet && (
                  <div className="relative mt-3 rounded-xl bg-inverse-surface text-inverse-on-surface font-code-block text-code-block p-4 overflow-x-auto shadow-inner">
                    <button
                      onClick={() => handleCopyCode(point.codeSnippet!)}
                      className="absolute right-3 top-3 px-2 py-1 rounded bg-surface-container/20 hover:bg-surface-container/40 text-[11px] font-mono text-inverse-on-surface cursor-pointer transition-colors"
                    >
                      {copiedSnippet ? 'Copied!' : 'Copy Code'}
                    </button>
                    <pre className="text-[12px] leading-relaxed pt-2">
                      <code>{point.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-outline-variant/30">
              <h4 className="font-headline-sm text-[15px] font-semibold text-on-surface mb-1">
                Engineering Takeaway
              </h4>
              <p className="text-body-md text-on-surface-variant">
                {note.content.conclusion}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/40 flex items-center justify-between">
          <span className="font-label-mono-sm text-[11px] text-on-surface-variant">
            By Aditya Pushpakar · Systems Engineering
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-surface-container text-on-surface font-label-mono-sm text-label-mono-sm hover:bg-surface-container-high transition-colors cursor-pointer border border-outline-variant/40"
          >
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
};
