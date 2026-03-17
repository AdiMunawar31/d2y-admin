// ============================================================
// SETTINGS PAGE — General, SEO, Social settings
// ============================================================

import { useState } from 'react';
import { Save, Globe, Share2, Settings as SettingsIcon } from 'lucide-react';
import { cn } from '@/utils';

type Tab = 'general' | 'seo' | 'social';

const TABS: { key: Tab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { key: 'general', label: 'General',  icon: SettingsIcon },
  { key: 'seo',     label: 'SEO',      icon: Globe        },
  { key: 'social',  label: 'Social',   icon: Share2       },
];

function Field({ label, name, value, onChange, type = 'text', placeholder, hint, rows }: {
  label: string; name: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; hint?: string; rows?: number;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--adm-fg-muted)' }}>
        {label}
      </label>
      {rows ? (
        <textarea rows={rows} name={name} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="w-full px-3 py-2.5 text-sm rounded-(--adm-radius-md) border focus:outline-none focus:ring-1 focus:ring-(--adm-primary) transition-all resize-none"
          style={{ background: 'var(--adm-bg)', color: 'var(--adm-fg)', borderColor: 'var(--adm-border-strong)' }} />
      ) : (
        <input type={type} name={name} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className="w-full px-3 py-2.5 text-sm rounded-(--adm-radius-md) border focus:outline-none focus:ring-1 focus:ring-(--adm-primary) transition-all"
          style={{ background: 'var(--adm-bg)', color: 'var(--adm-fg)', borderColor: 'var(--adm-border-strong)' }} />
      )}
      {hint && <p className="text-xs" style={{ color: 'var(--adm-fg-subtle)' }}>{hint}</p>}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-(--adm-radius-xl) border overflow-hidden"
         style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}>
      <div className="px-6 py-4 border-b" style={{ borderColor: 'var(--adm-border)' }}>
        <h3 className="text-sm font-bold" style={{ color: 'var(--adm-fg)' }}>{title}</h3>
      </div>
      <div className="p-6 space-y-5">{children}</div>
    </div>
  );
}

export function SettingsPage() {
  const [tab, setTab]   = useState<Tab>('general');
  const [saved, setSaved] = useState(false);

  const [general, setG] = useState({ siteName: 'D2Y Studio', siteEmail: 'hello@d2ystudio.com', sitePhone: '+62 812 3456 7890', siteAddress: 'Bandung, West Java, Indonesia', timezone: 'Asia/Jakarta', currency: 'IDR', language: 'en' });
  const [seo, setS]     = useState({ metaTitle: 'D2Y Studio — Creative Design & Digital Products', metaDescription: 'D2Y Studio is a creative design studio specializing in branding, UI design, and digital products.', metaKeywords: 'design studio, branding, UI design', googleAnalytics: '', googleTagMgr: '', robotsTxt: 'User-agent: *\nAllow: /' });
  const [social, setSoc] = useState({ instagram: 'https://instagram.com/d2ystudio', twitter: '', linkedin: '', behance: 'https://behance.net/d2ystudio', dribbble: '', youtube: '' });

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: 'var(--adm-fg)' }}>Settings</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--adm-fg-muted)' }}>Manage your site configuration and preferences.</p>
        </div>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold transition-all"
          style={{ background: saved ? 'var(--adm-success)' : 'var(--adm-primary)', color: 'var(--adm-primary-fg)' }}>
          <Save size={15} />
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-(--adm-radius-lg) w-fit" style={{ background: 'var(--adm-bg-subtle)' }}>
        {TABS.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setTab(key)}
            className={cn('flex items-center gap-2 px-4 py-2 rounded-(--adm-radius-md) text-sm font-medium transition-all', tab !== key && 'hover:opacity-70')}
            style={tab === key
              ? { background: 'var(--adm-bg-panel)', color: 'var(--adm-fg)', boxShadow: 'var(--adm-shadow-sm)' }
              : { color: 'var(--adm-fg-muted)' }}>
            <Icon size={14} />{label}
          </button>
        ))}
      </div>

      {tab === 'general' && (
        <div className="space-y-5 animate-fade-in">
          <Section title="Site Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Site Name"     name="siteName"    value={general.siteName}    onChange={v => setG(p => ({ ...p, siteName: v }))} />
              <Field label="Contact Email" name="siteEmail"   value={general.siteEmail}   onChange={v => setG(p => ({ ...p, siteEmail: v }))} type="email" />
              <Field label="Phone Number"  name="sitePhone"   value={general.sitePhone}   onChange={v => setG(p => ({ ...p, sitePhone: v }))} />
              <Field label="Address"       name="siteAddress" value={general.siteAddress} onChange={v => setG(p => ({ ...p, siteAddress: v }))} />
            </div>
          </Section>
          <Section title="Regional Settings">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[{ k: 'timezone', label: 'Timezone', opts: ['Asia/Jakarta','UTC','America/New_York','Europe/London'] }, { k: 'currency', label: 'Currency', opts: ['IDR','USD','EUR','SGD'] }, { k: 'language', label: 'Language', opts: ['en','id','ja','fr'] }].map(({ k, label, opts }) => (
                <div key={k} className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--adm-fg-muted)' }}>{label}</label>
                  <select value={general[k as keyof typeof general]} onChange={e => setG(p => ({ ...p, [k]: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm rounded-(--adm-radius-md) border focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
                    style={{ background: 'var(--adm-bg)', color: 'var(--adm-fg)', borderColor: 'var(--adm-border-strong)' }}>
                    {opts.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </Section>
        </div>
      )}

      {tab === 'seo' && (
        <div className="space-y-5 animate-fade-in">
          <Section title="Meta Tags">
            <Field label="Meta Title" name="metaTitle" value={seo.metaTitle} onChange={v => setS(p => ({ ...p, metaTitle: v }))} hint={`${seo.metaTitle.length}/60 characters recommended`} />
            <Field label="Meta Description" name="metaDescription" value={seo.metaDescription} onChange={v => setS(p => ({ ...p, metaDescription: v }))} rows={3} hint={`${seo.metaDescription.length}/160 characters recommended`} />
            <Field label="Keywords" name="metaKeywords" value={seo.metaKeywords} onChange={v => setS(p => ({ ...p, metaKeywords: v }))} hint="Comma-separated keywords" />
          </Section>
          <Section title="Analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Google Analytics ID" name="ga" value={seo.googleAnalytics} onChange={v => setS(p => ({ ...p, googleAnalytics: v }))} placeholder="G-XXXXXXXXXX" />
              <Field label="Google Tag Manager ID" name="gtm" value={seo.googleTagMgr} onChange={v => setS(p => ({ ...p, googleTagMgr: v }))} placeholder="GTM-XXXXXXX" />
            </div>
          </Section>
          <Section title="Robots.txt">
            <Field label="Content" name="robots" value={seo.robotsTxt} onChange={v => setS(p => ({ ...p, robotsTxt: v }))} rows={5} hint="Controls search engine crawling" />
          </Section>
        </div>
      )}

      {tab === 'social' && (
        <div className="animate-fade-in">
          <Section title="Social Media Links">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(Object.keys(social) as (keyof typeof social)[]).map(k => (
                <Field key={k} label={k.charAt(0).toUpperCase() + k.slice(1)} name={k}
                  value={social[k]} type="url" onChange={v => setSoc(p => ({ ...p, [k]: v }))}
                  placeholder={`https://${k}.com/yourprofile`} />
              ))}
            </div>
          </Section>
        </div>
      )}
    </div>
  );
}
