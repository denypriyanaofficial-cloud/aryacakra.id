import React from 'react';

export default function SectionLabel({ number, text }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span className="text-xs font-semibold text-primary">{number}</span>
      {number && number !== '—' && <div className="w-5 h-px bg-primary/40" />}
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{text}</span>
    </div>
  );
}