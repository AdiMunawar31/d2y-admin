// ============================================================
// CONTACT TABLE — Inbox for contact form submissions
// ============================================================

import { useState } from 'react';
import { Mail, MailOpen, Trash2, Eye, Calendar, ChevronRight } from 'lucide-react';
import { cn, formatRelativeTime } from '@/utils';

interface ContactMessage {
  id:        string;
  name:      string;
  email:     string;
  subject:   string;
  message:   string;
  topic:     string;
  read:      boolean;
  createdAt: string;
}

const MOCK_CONTACTS: ContactMessage[] = [
  { id:'1', name:'Sarah Chen',     email:'sarah@example.com',  subject:'Design collaboration inquiry',  message:'Hi, I came across your portfolio and I\'m very impressed with your work. I\'d love to discuss a potential collaboration on an upcoming project...', topic:'Collaboration', read:false, createdAt: new Date(Date.now() - 1000*60*10).toISOString() },
  { id:'2', name:'Marcus Williams', email:'marcus@agency.co',  subject:'Website redesign project',       message:'We\'re a mid-sized agency looking for a talented designer to help us with a full website redesign...', topic:'Project', read:false, createdAt: new Date(Date.now() - 1000*60*60*2).toISOString() },
  { id:'3', name:'Priya Patel',    email:'priya@startup.io',  subject:'Feedback on UI Kit product',     message:'Just purchased your UI Kit and have some feedback and questions about customization...', topic:'Support', read:true,  createdAt: new Date(Date.now() - 1000*60*60*8).toISOString() },
  { id:'4', name:'James Ford',     email:'james@corp.com',    subject:'Speaking opportunity at conf',   message:'We\'re organizing a design conference next quarter and would love to have you as a speaker...', topic:'Speaking', read:true,  createdAt: new Date(Date.now() - 1000*60*60*24).toISOString() },
  { id:'5', name:'Aiko Tanaka',    email:'aiko@design.jp',    subject:'Design system consultation',     message:'Looking for expert advice on building a scalable design system for our product team...', topic:'Consultation', read:true, createdAt: new Date(Date.now() - 1000*60*60*48).toISOString() },
];

const TOPIC_COLORS: Record<string, { bg: string; text: string }> = {
  Collaboration: { bg:'bg-(--adm-info-bg)',    text:'text-(--adm-info-fg)'    },
  Project:       { bg:'bg-(--adm-success-bg)', text:'text-(--adm-success-fg)' },
  Support:       { bg:'bg-(--adm-warning-bg)', text:'text-(--adm-warning-fg)' },
  Speaking:      { bg:'bg-(--adm-info-bg)',    text:'text-(--adm-info-fg)'    },
  Consultation:  { bg:'bg-(--adm-bg-elevated)',text:'text-(--adm-fg-muted)'   },
};

export function ContactTable() {
  const [messages, setMessages] = useState(MOCK_CONTACTS);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [filter, setFilter]     = useState<'all' | 'unread' | 'read'>('all');

  const unreadCount = messages.filter(m => !m.read).length;

  const filtered = messages.filter(m => {
    if (filter === 'unread') return !m.read;
    if (filter === 'read')   return m.read;
    return true;
  });

  const markRead = (id: string) => {
    setMessages(ms => ms.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const handleOpen = (msg: ContactMessage) => {
    setSelected(msg);
    if (!msg.read) markRead(msg.id);
  };

  const FILTERS = [
    { key: 'all' as const,    label: `All (${messages.length})`          },
    { key: 'unread' as const, label: `Unread (${unreadCount})`           },
    { key: 'read' as const,   label: `Read (${messages.length - unreadCount})` },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase" style={{ color:'var(--adm-fg)' }}>
            Contacts
            {unreadCount > 0 && (
              <span className="ml-2 text-base font-bold px-2 py-0.5 rounded-full align-middle"
                    style={{ background:'var(--adm-danger)', color:'#fff' }}>
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-sm mt-1" style={{ color:'var(--adm-fg-muted)' }}>Messages from your contact form.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* List */}
        <div className="xl:col-span-2">
          {/* Filter tabs */}
          <div className="flex border-b mb-3" style={{ borderColor:'var(--adm-border)' }}>
            {FILTERS.map(f => (
              <button key={f.key} onClick={() => setFilter(f.key)}
                className={cn('pb-2.5 px-1 mr-5 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors',
                  filter===f.key ? 'border-(--adm-primary) text-(--adm-fg)' : 'border-transparent text-(--adm-fg-subtle) hover:text-(--adm-fg-muted)')}>
                {f.label}
              </button>
            ))}
          </div>

          <div className="rounded-(--adm-radius-xl) border overflow-hidden"
               style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)', boxShadow:'var(--adm-shadow-sm)' }}>
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-sm" style={{ color:'var(--adm-fg-subtle)' }}>No messages.</div>
            ) : filtered.map((msg, i) => (
              <button key={msg.id} onClick={() => handleOpen(msg)}
                className={cn('w-full text-left px-4 py-3.5 flex gap-3 transition-colors border-t',
                  selected?.id === msg.id ? '' : 'hover:bg-(--adm-bg-subtle)',
                  i === 0 && 'border-t-0')}
                style={{
                  borderColor: 'var(--adm-border)',
                  background: selected?.id === msg.id ? 'var(--adm-bg-subtle)' : undefined,
                }}>
                {/* Icon */}
                <div className="flex-shrink-0 mt-0.5" style={{ color: msg.read ? 'var(--adm-fg-subtle)' : 'var(--adm-primary)' }}>
                  {msg.read ? <MailOpen size={14}/> : <Mail size={14}/>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className={cn('text-xs truncate', msg.read ? 'font-medium' : 'font-bold')} style={{ color:'var(--adm-fg)' }}>
                      {msg.name}
                    </span>
                    <span className="text-[10px] flex-shrink-0" style={{ color:'var(--adm-fg-subtle)' }}>
                      {formatRelativeTime(msg.createdAt)}
                    </span>
                  </div>
                  <p className={cn('text-xs truncate', msg.read ? '' : 'font-medium')} style={{ color: msg.read ? 'var(--adm-fg-muted)' : 'var(--adm-fg)' }}>
                    {msg.subject}
                  </p>
                  <p className="text-[11px] truncate mt-0.5" style={{ color:'var(--adm-fg-subtle)' }}>
                    {msg.message.slice(0, 70)}…
                  </p>
                </div>
                <ChevronRight size={12} className="flex-shrink-0 self-center" style={{ color:'var(--adm-fg-subtle)' }}/>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="xl:col-span-3">
          {selected ? (
            <div className="rounded-(--adm-radius-xl) border h-full animate-fade-in"
                 style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)', boxShadow:'var(--adm-shadow-sm)' }}>
              {/* Detail header */}
              <div className="px-6 py-4 border-b flex items-start justify-between gap-4" style={{ borderColor:'var(--adm-border)' }}>
                <div>
                  <h3 className="text-sm font-bold" style={{ color:'var(--adm-fg)' }}>{selected.subject}</h3>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs font-semibold" style={{ color:'var(--adm-fg)' }}>{selected.name}</span>
                    <span className="text-xs" style={{ color:'var(--adm-fg-subtle)' }}>&lt;{selected.email}&gt;</span>
                    <span className={cn('text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-(--adm-radius-sm)', (TOPIC_COLORS[selected.topic] ?? TOPIC_COLORS.Consultation).bg, (TOPIC_COLORS[selected.topic] ?? TOPIC_COLORS.Consultation).text)}>
                      {selected.topic}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-1 text-xs" style={{ color:'var(--adm-fg-subtle)' }}>
                    <Calendar size={11}/>
                    <span>{formatRelativeTime(selected.createdAt)}</span>
                  </div>
                </div>
              </div>
              {/* Message body */}
              <div className="px-6 py-5">
                <p className="text-sm leading-relaxed" style={{ color:'var(--adm-fg)', whiteSpace:'pre-wrap' }}>
                  {selected.message}
                </p>
              </div>
              {/* Actions */}
              <div className="px-6 py-4 border-t flex gap-2" style={{ borderColor:'var(--adm-border)' }}>
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-(--adm-radius-md) text-xs font-bold uppercase tracking-wide transition-opacity hover:opacity-90"
                  style={{ background:'var(--adm-primary)', color:'var(--adm-primary-fg)' }}>
                  <Mail size={13}/> Reply via Email
                </a>
                <button className="flex items-center gap-2 px-4 py-2 rounded-(--adm-radius-md) text-xs font-bold uppercase tracking-wide transition-colors"
                  style={{ background:'var(--adm-danger-bg)', color:'var(--adm-danger-fg)' }}
                  onMouseEnter={e=>(e.currentTarget.style.background='var(--adm-danger)')}
                  onMouseLeave={e=>(e.currentTarget.style.background='var(--adm-danger-bg)')}>
                  <Trash2 size={13}/> Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-(--adm-radius-xl) border h-full flex flex-col items-center justify-center py-20"
                 style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)' }}>
              <Eye size={28} style={{ color:'var(--adm-fg-subtle)', marginBottom:12 }}/>
              <p className="text-sm" style={{ color:'var(--adm-fg-subtle)' }}>Select a message to read</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
