// ============================================================
// ABOUT CONTENT PAGE — Edit the about page
// ============================================================

import { useState } from 'react';
import { Save, User, Award, Plus, Trash2 } from 'lucide-react';

function Field({ label, value, onChange, rows, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; rows?: number; placeholder?: string;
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
    <div className="rounded-(--adm-radius-xl) border" style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}>
      <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: 'var(--adm-border)' }}>
        <div className="w-7 h-7 flex items-center justify-center rounded-(--adm-radius-md)" style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg-muted)' }}><Icon size={14} /></div>
        <h3 className="text-sm font-bold" style={{ color: 'var(--adm-fg)' }}>{title}</h3>
      </div>
      <div className="p-6 space-y-5">{children}</div>
    </div>
  );
}

interface Skill { id: string; name: string; level: number; }

export function AboutPage() {
  const [saved, setSaved] = useState(false);
  const [about, setAbout] = useState({ name: 'Alex Rivera', title: 'Creative Director & Designer', bio: 'A passionate designer with 8+ years of experience crafting digital experiences for global brands. Specializing in brand identity, UI/UX design, and creative direction.', location: 'Bandung, West Java, Indonesia', experience: '8+ Years', projects: '120+', clients: '60+' });
  const [skills, setSkills] = useState<Skill[]>([
    { id: '1', name: 'Brand Identity', level: 95 },
    { id: '2', name: 'UI/UX Design', level: 90 },
    { id: '3', name: 'Motion Graphics', level: 80 },
    { id: '4', name: 'Design Systems', level: 85 },
  ]);

  const addSkill  = () => setSkills(p => [...p, { id: Date.now().toString(), name: '', level: 80 }]);
  const delSkill  = (id: string) => setSkills(p => p.filter(s => s.id !== id));
  const upSkill   = (id: string, key: keyof Skill, val: string | number) => setSkills(p => p.map(s => s.id === id ? { ...s, [key]: val } : s));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: 'var(--adm-fg)' }}>About Content</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--adm-fg-muted)' }}>Edit your about page profile and skills.</p>
        </div>
        <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold transition-all"
          style={{ background: saved ? 'var(--adm-success)' : 'var(--adm-primary)', color: 'var(--adm-primary-fg)' }}>
          <Save size={15} />{saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Profile Information" icon={User}>
            <div className="grid grid-cols-2 gap-5">
              <Field label="Full Name" value={about.name} onChange={v => setAbout(p => ({ ...p, name: v }))} />
              <Field label="Title / Role" value={about.title} onChange={v => setAbout(p => ({ ...p, title: v }))} />
            </div>
            <Field label="Bio" value={about.bio} onChange={v => setAbout(p => ({ ...p, bio: v }))} rows={4} />
            <Field label="Location" value={about.location} onChange={v => setAbout(p => ({ ...p, location: v }))} />
            <div className="grid grid-cols-3 gap-4">
              <Field label="Experience" value={about.experience} onChange={v => setAbout(p => ({ ...p, experience: v }))} placeholder="e.g. 8+ Years" />
              <Field label="Projects" value={about.projects} onChange={v => setAbout(p => ({ ...p, projects: v }))} placeholder="e.g. 120+" />
              <Field label="Clients" value={about.clients} onChange={v => setAbout(p => ({ ...p, clients: v }))} placeholder="e.g. 60+" />
            </div>
          </Card>

          <Card title="Skills" icon={Award}>
            <div className="space-y-3">
              {skills.map(s => (
                <div key={s.id} className="flex items-center gap-3">
                  <input value={s.name} onChange={e => upSkill(s.id, 'name', e.target.value)} placeholder="Skill name"
                    className="flex-1 px-3 py-2 text-sm rounded-(--adm-radius-md) border focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
                    style={{ background: 'var(--adm-bg)', color: 'var(--adm-fg)', borderColor: 'var(--adm-border-strong)' }} />
                  <input type="range" min={0} max={100} value={s.level} onChange={e => upSkill(s.id, 'level', +e.target.value)} className="w-32" />
                  <span className="text-sm font-mono w-8 text-right flex-shrink-0" style={{ color: 'var(--adm-fg-muted)' }}>{s.level}%</span>
                  <button onClick={() => delSkill(s.id)} className="p-1.5 rounded-(--adm-radius-sm) transition-colors" style={{ color: 'var(--adm-fg-muted)' }}
                    onMouseEnter={e => { e.currentTarget.style.background='var(--adm-danger-bg)'; e.currentTarget.style.color='var(--adm-danger)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--adm-fg-muted)'; }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
              <button onClick={addSkill}
                className="flex items-center gap-2 px-3 py-2 rounded-(--adm-radius-md) text-xs font-semibold transition-colors w-full justify-center border border-dashed"
                style={{ borderColor: 'var(--adm-border-strong)', color: 'var(--adm-fg-muted)' }}
                onMouseEnter={e => e.currentTarget.style.background='var(--adm-bg-subtle)'}
                onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                <Plus size={13} /> Add Skill
              </button>
            </div>
          </Card>
        </div>

        {/* Stats preview */}
        <div className="rounded-(--adm-radius-xl) border p-5 h-fit" style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}>
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--adm-fg-subtle)' }}>Stats Preview</p>
          <div className="space-y-3">
            {[{ l: 'Experience', v: about.experience }, { l: 'Projects', v: about.projects }, { l: 'Clients', v: about.clients }].map(({ l, v }) => (
              <div key={l} className="flex items-center justify-between py-2.5 border-b" style={{ borderColor: 'var(--adm-border)' }}>
                <span className="text-xs" style={{ color: 'var(--adm-fg-muted)' }}>{l}</span>
                <span className="text-sm font-black" style={{ color: 'var(--adm-fg)' }}>{v || '—'}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            <p className="text-xs font-semibold" style={{ color: 'var(--adm-fg)' }}>Skills</p>
            {skills.filter(s => s.name).map(s => (
              <div key={s.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: 'var(--adm-fg-muted)' }}>{s.name}</span>
                  <span style={{ color: 'var(--adm-fg-subtle)' }}>{s.level}%</span>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: 'var(--adm-bg-elevated)' }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${s.level}%`, background: 'var(--adm-primary)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
