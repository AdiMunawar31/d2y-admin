// ============================================================
// FORM SECTION — Grouped fields with title + description
// ============================================================

import type { ReactNode } from 'react';
import { cn } from '@/utils';

interface FormSectionProps {
  title?:       string;
  description?: string;
  children:     ReactNode;
  className?:   string;
  divider?:     boolean;
}

export function FormSection({
  title, description, children, className, divider = false,
}: FormSectionProps) {
  return (
    <div className={cn('space-y-4', divider && 'pb-6 border-b', className)}
         style={{ borderColor: divider ? 'var(--adm-border)' : undefined }}>
      {(title || description) && (
        <div className="mb-2">
          {title && (
            <h3 className="text-sm font-bold" style={{ color: 'var(--adm-fg)' }}>
              {title}
            </h3>
          )}
          {description && (
            <p className="text-xs mt-0.5" style={{ color: 'var(--adm-fg-muted)' }}>
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
