// ============================================================
// USERS TABLE — Admin user management
// ============================================================

import { useState } from 'react';
import { UserPlus, Pencil, Trash2, ShieldCheck, ShieldOff } from 'lucide-react';
import { cn, formatDate, getInitials, getAvatarColor } from '@/utils';
import type { AdminUser } from '@/types';

const MOCK_USERS: AdminUser[] = [
  { id:'1', email:'alex@d2ystudio.com',    fullName:'Alex Rivera',    avatar:null, role:'admin',    active:true,  createdAt:'2023-06-01', updatedAt:'2024-01-10' },
  { id:'2', email:'sarah@d2ystudio.com',   fullName:'Sarah Chen',     avatar:null, role:'admin',    active:true,  createdAt:'2023-08-15', updatedAt:'2024-01-08' },
  { id:'3', email:'marcus@gmail.com',      fullName:'Marcus Williams',avatar:null, role:'customer', active:true,  createdAt:'2023-11-20', updatedAt:'2024-01-05' },
  { id:'4', email:'priya@startup.io',      fullName:'Priya Patel',    avatar:null, role:'customer', active:true,  createdAt:'2023-12-01', updatedAt:'2024-01-02' },
  { id:'5', email:'james@corp.com',        fullName:'James Ford',     avatar:null, role:'customer', active:false, createdAt:'2023-10-10', updatedAt:'2023-12-15' },
];

type FilterRole = 'all' | 'admin' | 'customer';

function Avatar({ user }: { user: AdminUser }) {
  const color    = getAvatarColor(user.fullName);
  const initials = getInitials(user.fullName);
  if (user.avatar) return <img src={user.avatar} alt={user.fullName} className="w-8 h-8 rounded-full object-cover"/>;
  return (
    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
         style={{ background: color }}>
      {initials}
    </div>
  );
}

export function UsersTable() {
  const [role, setRole]     = useState<FilterRole>('all');
  const [search, setSearch] = useState('');
  const [page, setPage]     = useState(1);
  const limit = 5;

  const filtered = MOCK_USERS.filter(u => {
    const matchRole   = role === 'all' || u.role === role;
    const matchSearch = !search || u.fullName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  const counts   = { all: MOCK_USERS.length, admin: MOCK_USERS.filter(u=>u.role==='admin').length, customer: MOCK_USERS.filter(u=>u.role==='customer').length };
  const total    = Math.ceil(filtered.length / limit);
  const paginated= filtered.slice((page-1)*limit, page*limit);

  const FILTERS: { key: FilterRole; label: string }[] = [
    { key:'all',      label:`All (${counts.all})`           },
    { key:'admin',    label:`Admins (${counts.admin})`      },
    { key:'customer', label:`Customers (${counts.customer})`},
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase" style={{ color:'var(--adm-fg)' }}>Users</h1>
          <p className="text-sm mt-1" style={{ color:'var(--adm-fg-muted)' }}>Manage admin access and customer accounts.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold uppercase tracking-wide transition-opacity hover:opacity-90 flex-shrink-0"
                style={{ background:'var(--adm-primary)', color:'var(--adm-primary-fg)' }}>
          <UserPlus size={16}/> Invite User
        </button>
      </div>

      {/* Tabs + search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex border-b" style={{ borderColor:'var(--adm-border)' }}>
          {FILTERS.map(f => (
            <button key={f.key} onClick={() => { setRole(f.key); setPage(1); }}
              className={cn('pb-3 px-1 mr-6 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors',
                role===f.key ? 'border-(--adm-primary) text-(--adm-fg)' : 'border-transparent text-(--adm-fg-subtle) hover:text-(--adm-fg-muted)')}>
              {f.label}
            </button>
          ))}
        </div>
        <input type="text" placeholder="Search users..."
          value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}
          className="h-9 px-4 w-52 text-sm rounded-(--adm-radius-md) border-0 focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
          style={{ background:'var(--adm-bg-subtle)', color:'var(--adm-fg)' }}/>
      </div>

      {/* Table */}
      <div className="rounded-(--adm-radius-xl) border overflow-hidden"
           style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)', boxShadow:'var(--adm-shadow-sm)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ background:'var(--adm-bg-subtle)', borderBottom:'1px solid var(--adm-border)' }}>
                {['User','Role','Status','Joined','Actions'].map((h,i) => (
                  <th key={h} className={cn('px-6 py-3.5 text-[10px] font-bold uppercase tracking-widest', i===4&&'text-right')}
                      style={{ color:'var(--adm-fg-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-sm" style={{ color:'var(--adm-fg-subtle)' }}>No users found.</td></tr>
              ) : paginated.map(user => (
                <tr key={user.id} className="adm-tr-hover border-t group" style={{ borderColor:'var(--adm-border)' }}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar user={user}/>
                      <div>
                        <p className="text-sm font-semibold" style={{ color:'var(--adm-fg)' }}>{user.fullName}</p>
                        <p className="text-xs" style={{ color:'var(--adm-fg-subtle)' }}>{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn('inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-(--adm-radius-sm)',
                      user.role === 'admin' ? 'bg-(--adm-info-bg) text-(--adm-info-fg)' : 'bg-(--adm-bg-elevated) text-(--adm-fg-muted)')}>
                      {user.role === 'admin' ? <ShieldCheck size={10}/> : <ShieldOff size={10}/>}
                      {user.role}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn('inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-(--adm-radius-sm)',
                      user.active ? 'bg-(--adm-success-bg) text-(--adm-success-fg)' : 'bg-(--adm-bg-elevated) text-(--adm-fg-muted)')}>
                      <span className={cn('w-1 h-1 rounded-full', user.active ? 'bg-(--adm-success)' : 'bg-(--adm-fg-subtle)')}/>
                      {user.active ? 'Active' : 'Inactive'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color:'var(--adm-fg-muted)' }}>{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                        style={{ color:'var(--adm-fg-muted)' }}
                        onMouseEnter={e=>(e.currentTarget.style.background='var(--adm-bg-subtle)')}
                        onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
                        <Pencil size={14}/>
                      </button>
                      <button className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                        style={{ color:'var(--adm-fg-muted)' }}
                        onMouseEnter={e=>{e.currentTarget.style.background='var(--adm-danger-bg)';e.currentTarget.style.color='var(--adm-danger)';}}
                        onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--adm-fg-muted)';}}>
                        <Trash2 size={14}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t" style={{ borderColor:'var(--adm-border)' }}>
          <span className="text-xs" style={{ color:'var(--adm-fg-subtle)' }}>
            {Math.min((page-1)*limit+1,filtered.length)}–{Math.min(page*limit,filtered.length)} of {filtered.length} users
          </span>
          <div className="flex gap-1.5">
            {['‹','›'].map((ch,i) => (
              <button key={ch} disabled={i===0?page===1:page>=total} onClick={()=>setPage(p=>p+(i===0?-1:1))}
                className="w-8 h-8 flex items-center justify-center rounded-(--adm-radius-md) border text-sm transition-colors disabled:opacity-30"
                style={{ borderColor:'var(--adm-border)', color:'var(--adm-fg-muted)' }}
                onMouseEnter={e=>!e.currentTarget.disabled&&(e.currentTarget.style.background='var(--adm-bg-subtle)')}
                onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>{ch}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
