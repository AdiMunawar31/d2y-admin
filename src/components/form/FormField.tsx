// ============================================================
// FORM FIELD — Label + input wrapper
// ============================================================

import type { ReactNode } from 'react';
import { cn } from '@/utils';

interface FormFieldProps {
  label?:      string;
  hint?:       string;
  error?:      string;
  required?:   boolean;
  children:    ReactNode;
  className?:  string;
  htmlFor?:    string;
}

export function FormField({
  label, hint, error, required, children, className, htmlFor,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest"
          style={{ color: 'var(--adm-fg-muted)' }}
        >
          {label}
          {required && (
            <span style={{ color: 'var(--adm-danger)' }}>*</span>
          )}
        </label>
      )}

      {children}

      {error && (
        <p className="text-xs" style={{ color: 'var(--adm-danger-fg)' }}>{error}</p>
      )}
      {hint && !error && (
        <p className="text-xs" style={{ color: 'var(--adm-fg-subtle)' }}>{hint}</p>
      )}
    </div>
  );
}
