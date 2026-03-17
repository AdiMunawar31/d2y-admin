// ============================================================
// HOME CONTENT PAGE — Edit hero, features sections
// ============================================================

import { useState } from 'react';
import { Save, Type, AlignLeft, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/utils';

function Field({ label, value, onChange, rows, placeholder }: {
  label: string; value: string; onChange: (v: string) => void;
  rows?: number; placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--adm-fg-muted)' }}>{label}</label>
      {rows ? (
        <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="w-full px-3 py-2.5 text-sm rounded-(--adm-radius-md) border focus:outline-none focus:ring-1 focus:ring-(--adm-primary) resize-none"
          style={{ background: 'var(--adm-bg)', color: 'var(--adm-fg)', borderColor: 'var(--adm-border-strong)' }} />
      ) : (
        <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="w-full px-3 py-2.5 text-sm rounded-(--adm-radius-md) border focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
          style={{ background: 'var(--adm-bg)', color: 'var(--adm-fg)', borderColor: 'var(--adm-border-strong)' }} />
      )}
    </div>
  );
}

function Card({ title, icon: Icon, children }: { title: string; icon: React.ComponentType<{size?:number}>; children: React.ReactNode }) {
  return (
    <div className="rounded-(--adm-radius-xl) border overflow-hidden"
         style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}>
      <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: 'var(--adm-border)' }}>
        <div className="w-7 h-7 flex items-center justify-center rounded-(--adm-radius-md)" style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg-muted)' }}>
          <Icon size={14} />
        </div>
        <h3 className="text-sm font-bold" style={{ color: 'var(--adm-fg)' }}>{title}</h3>
      </div>
      <div className="p-6 space-y-5">{children}</div>
    </div>
  );
}

export function HomeContentPage() {
  const [saved, setSaved] = useState(false);
  const [hero, setHero]   = useState({ headline: 'Crafting Digital Experiences That Inspire', subheadline: 'D2Y Studio is a creative design studio specializing in branding, UI/UX design, and digital products.', ctaText: 'View Portfolio', ctaSecondary: 'Get in Touch' });
  const [about, setAbout] = useState({ title: 'About D2Y Studio', body: 'We are a boutique creative studio based in Bandung, Indonesia. We help brands communicate their vision through thoughtful design.', mission: 'To create meaningful visual experiences that connect brands with their audiences.' });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: 'var(--adm-fg)' }}>Home Content</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--adm-fg-muted)' }}>Edit the content displayed on your homepage.</p>
        </div>
        <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold transition-all"
          style={{ background: saved ? 'var(--adm-success)' : 'var(--adm-primary)', color: 'var(--adm-primary-fg)' }}>
          <Save size={15} />{saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Hero Section" icon={Type}>
            <Field label="Headline" value={hero.headline} onChange={v => setHero(p => ({ ...p, headline: v }))} />
            <Field label="Subheadline" value={hero.subheadline} onChange={v => setHero(p => ({ ...p, subheadline: v }))} rows={3} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Primary CTA" value={hero.ctaText} onChange={v => setHero(p => ({ ...p, ctaText: v }))} />
              <Field label="Secondary CTA" value={hero.ctaSecondary} onChange={v => setHero(p => ({ ...p, ctaSecondary: v }))} />
            </div>
          </Card>
          <Card title="About Section" icon={AlignLeft}>
            <Field label="Section Title" value={about.title} onChange={v => setAbout(p => ({ ...p, title: v }))} />
            <Field label="Body Text" value={about.body} onChange={v => setAbout(p => ({ ...p, body: v }))} rows={4} />
            <Field label="Mission Statement" value={about.mission} onChange={v => setAbout(p => ({ ...p, mission: v }))} rows={2} />
          </Card>
        </div>

        {/* Preview panel */}
        <div className="space-y-4">
          <Card title="Hero Preview" icon={ImageIcon}>
            <div className="rounded-(--adm-radius-lg) p-5 space-y-2" style={{ background: 'var(--adm-bg-subtle)' }}>
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--adm-fg-subtle)' }}>HERO</p>
              <h2 className="text-base font-black leading-tight" style={{ color: 'var(--adm-fg)' }}>{hero.headline || '—'}</h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--adm-fg-muted)' }}>{hero.subheadline || '—'}</p>
              <div className="flex gap-2 pt-2">
                {hero.ctaText && <span className="px-3 py-1 rounded-(--adm-radius-sm) text-[10px] font-bold" style={{ background: 'var(--adm-primary)', color: 'var(--adm-primary-fg)' }}>{hero.ctaText}</span>}
                {hero.ctaSecondary && <span className="px-3 py-1 rounded-(--adm-radius-sm) text-[10px] font-bold border" style={{ borderColor: 'var(--adm-border-strong)', color: 'var(--adm-fg)' }}>{hero.ctaSecondary}</span>}
              </div>
            </div>
          </Card>
          <div className="p-4 rounded-(--adm-radius-xl) border text-xs" style={{ borderColor: 'var(--adm-border)', background: 'var(--adm-bg-panel)', color: 'var(--adm-fg-muted)' }}>
            <p className="font-semibold mb-1" style={{ color: 'var(--adm-fg)' }}>💡 Tips</p>
            <p>Keep the headline under 60 characters for best readability across devices.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
