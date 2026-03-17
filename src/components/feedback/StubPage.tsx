// ============================================================
// COMING SOON STUB — Placeholder for unimplemented pages
// ============================================================

import { Construction } from 'lucide-react';

interface StubPageProps {
  title:       string;
  description?: string;
}

export function StubPage({ title, description }: StubPageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div
        className="w-14 h-14 flex items-center justify-center rounded-(--adm-radius-xl) mb-6"
        style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg-muted)' }}
      >
        <Construction size={24} />
      </div>
      <h2 className="text-xl font-black mb-2" style={{ color: 'var(--adm-fg)' }}>
        {title}
      </h2>
      <p className="text-sm max-w-sm" style={{ color: 'var(--adm-fg-subtle)' }}>
        {description ?? 'This page is under construction. Coming in the next section.'}
      </p>
    </div>
  );
}
