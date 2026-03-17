// ============================================================
// LOGIN PAGE — Admin authentication
// ============================================================

import { Navigate } from 'react-router-dom';
import { Zap, Sun, Moon } from 'lucide-react';
import { LoginForm }      from '../components/LoginForm';
import { useAdminAuth }   from '@/core/auth/auth.hooks';
import { ADMIN_ROUTES }   from '@/configs/routes.config';
import { useAdminTheme }  from '@/core/theme/theme.provider';

export function LoginPage() {
  const { isAuthenticated }    = useAdminAuth();
  const { theme, toggleTheme } = useAdminTheme();

  if (isAuthenticated) return <Navigate to={ADMIN_ROUTES.DASHBOARD} replace />;

  return (
    <div className="min-h-screen flex items-center justify-center relative" style={{ background:'var(--adm-bg)' }}>
      {/* Theme toggle */}
      <button onClick={toggleTheme}
        className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-(--adm-radius-md) transition-colors"
        style={{ background:'var(--adm-bg-panel)', color:'var(--adm-fg-muted)', border:'1px solid var(--adm-border)' }}>
        {theme === 'dark' ? <Sun size={15}/> : <Moon size={15}/>}
      </button>

      {/* Card */}
      <div className="w-full max-w-sm mx-4 rounded-(--adm-radius-xl) border overflow-hidden animate-fade-in"
           style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)', boxShadow:'var(--adm-shadow-lg)' }}>
        <div className="h-1 w-full" style={{ background:'var(--adm-primary)' }} />
        <div className="p-8">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-(--adm-radius-md) flex items-center justify-center flex-shrink-0"
                 style={{ background:'var(--adm-primary)' }}>
              <Zap size={16} style={{ color:'var(--adm-primary-fg)' }}/>
            </div>
            <div>
              <h1 className="text-sm font-black tracking-tight" style={{ color:'var(--adm-fg)' }}>D2Y Admin</h1>
              <p className="text-[10px]" style={{ color:'var(--adm-fg-subtle)' }}>Content Management System</p>
            </div>
          </div>
          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-xl font-black tracking-tight" style={{ color:'var(--adm-fg)' }}>Welcome back</h2>
            <p className="text-sm mt-1" style={{ color:'var(--adm-fg-muted)' }}>Sign in to your admin account.</p>
          </div>
          <LoginForm />
          <div className="mt-4 text-center">
            <a href="/forgot-password" className="text-xs transition-colors" style={{ color:'var(--adm-fg-subtle)' }}
               onMouseEnter={e=>(e.currentTarget.style.color='var(--adm-fg)')}
               onMouseLeave={e=>(e.currentTarget.style.color='var(--adm-fg-subtle)')}>
              Forgot password?
            </a>
          </div>
        </div>
        <div className="px-8 py-4 border-t text-center" style={{ borderColor:'var(--adm-border)', background:'var(--adm-bg-subtle)' }}>
          <p className="text-[10px]" style={{ color:'var(--adm-fg-subtle)' }}>D2Y Admin v1.0 — Secure CMS access only</p>
        </div>
      </div>
    </div>
  );
}
