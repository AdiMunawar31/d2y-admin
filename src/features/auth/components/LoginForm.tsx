// ============================================================
// LOGIN FORM — Uses D2YTextField + D2YButton from UI lib
// ============================================================

import { useState } from 'react';
import { Zap, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { cn } from '@/utils';
import { useLogin } from '../hooks/useLogin';

export function LoginForm() {
  const { submit, error, loading } = useLogin();
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [showPw, setShowPw]       = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submit({ email, password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Email */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--adm-fg-muted)' }}>
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          placeholder="admin@d2ystudio.com"
          className={cn(
            'w-full h-11 px-4 text-sm rounded-(--adm-radius-md) border transition-all',
            'focus:outline-none focus:ring-2 focus:ring-(--adm-primary)',
          )}
          style={{
            background:   'var(--adm-bg-subtle)',
            borderColor:  'var(--adm-border)',
            color:        'var(--adm-fg)',
          }}
        />
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--adm-fg-muted)' }}>
          Password
        </label>
        <div className="relative">
          <input
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className={cn(
              'w-full h-11 px-4 pr-11 text-sm rounded-(--adm-radius-md) border transition-all',
              'focus:outline-none focus:ring-2 focus:ring-(--adm-primary)',
            )}
            style={{
              background:  'var(--adm-bg-subtle)',
              borderColor: 'var(--adm-border)',
              color:       'var(--adm-fg)',
            }}
          />
          <button
            type="button"
            onClick={() => setShowPw((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--adm-fg-subtle)' }}
          >
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div
          className="flex items-center gap-2 px-3 py-2.5 rounded-(--adm-radius-md) text-sm"
          style={{ background: 'var(--adm-danger-bg)', color: 'var(--adm-danger-fg)' }}
        >
          <AlertCircle size={14} className="flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || !email || !password}
        className="w-full h-11 flex items-center justify-center gap-2 rounded-(--adm-radius-md) text-sm font-bold uppercase tracking-wide transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        style={{ background: 'var(--adm-primary)', color: 'var(--adm-primary-fg)' }}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <Zap size={14} />
            Sign In
          </>
        )}
      </button>
    </form>
  );
}
