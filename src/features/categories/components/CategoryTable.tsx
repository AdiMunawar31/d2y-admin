// ============================================================
// CATEGORY TABLE — Manage blog/product/portfolio categories
// ============================================================

import { useState } from 'react';
import { Plus, Pencil, Trash2, Hash } from 'lucide-react';
import { cn, formatDate, generateSlug } from '@/utils';

interface Category {
  id:        string;
  name:      string;
  slug:      string;
  type:      'blog' | 'product' | 'portfolio';
  count:     number;
  createdAt: string;
}

const MOCK_CATEGORIES: Category[] = [
  { id:'1', name:'Design',      slug:'design',      type:'blog',      count:14, createdAt:'2024-01-01' },
  { id:'2', name:'Development', slug:'development',  type:'blog',      count:8,  createdAt:'2024-01-02' },
  { id:'3', name:'UX Research', slug:'ux-research',  type:'blog',      count:5,  createdAt:'2024-01-03' },
  { id:'4', name:'Apparel',     slug:'apparel',      type:'product',   count:12, createdAt:'2024-01-01' },
  { id:'5', name:'Accessories', slug:'accessories',  type:'product',   count:7,  createdAt:'2024-01-02' },
  { id:'6', name:'Photography', slug:'photography',  type:'portfolio', count:4,  createdAt:'2024-01-01' },
  { id:'7', name:'Branding',    slug:'branding',     type:'portfolio', count:6,  createdAt:'2024-01-04' },
];

const TYPE_COLORS = {
  blog:      { bg:'bg-(--adm-info-bg)',    text:'text-(--adm-info-fg)'    },
  product:   { bg:'bg-(--adm-success-bg)', text:'text-(--adm-success-fg)' },
  portfolio: { bg:'bg-(--adm-warning-bg)', text:'text-(--adm-warning-fg)' },
};

type FilterType = 'all' | 'blog' | 'product' | 'portfolio';

interface CategoryFormState { name: string; slug: string; type: Category['type']; }

export function CategoryTable() {
  const [filter, setFilter]     = useState<FilterType>('all');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId]     = useState<string | null>(null);
  const [form, setForm]         = useState<CategoryFormState>({ name:'', slug:'', type:'blog' });

  const filtered = MOCK_CATEGORIES.filter(c => filter === 'all' || c.type === filter);
  const counts   = {
    all: MOCK_CATEGORIES.length,
    blog: MOCK_CATEGORIES.filter(c=>c.type==='blog').length,
    product: MOCK_CATEGORIES.filter(c=>c.type==='product').length,
    portfolio: MOCK_CATEGORIES.filter(c=>c.type==='portfolio').length,
  };

  const handleNameChange = (name: string) => setForm(f => ({ ...f, name, slug: generateSlug(name) }));

  const handleEditClick = (cat: Category) => {
    setEditId(cat.id);
    setForm({ name: cat.name, slug: cat.slug, type: cat.type });
    setShowForm(true);
  };

  const FILTERS: { key: FilterType; label: string }[] = [
    { key:'all', label:'All' },
    { key:'blog', label:'Blog' },
    { key:'product', label:'Product' },
    { key:'portfolio', label:'Portfolio' },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase" style={{ color:'var(--adm-fg)' }}>Categories</h1>
          <p className="text-sm mt-1" style={{ color:'var(--adm-fg-muted)' }}>Organize content across blog, products, and portfolio.</p>
        </div>
        <button
          onClick={() => { setEditId(null); setForm({ name:'', slug:'', type:'blog' }); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold uppercase tracking-wide transition-opacity hover:opacity-90 flex-shrink-0"
          style={{ background:'var(--adm-primary)', color:'var(--adm-primary-fg)' }}>
          <Plus size={16} />Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table */}
        <div className="lg:col-span-2">
          {/* Filter tabs */}
          <div className="flex border-b mb-4" style={{ borderColor:'var(--adm-border)' }}>
            {FILTERS.map(f => (
              <button key={f.key} onClick={() => setFilter(f.key)}
                className={cn('pb-3 px-1 mr-6 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors',
                  filter===f.key ? 'border-(--adm-primary) text-(--adm-fg)' : 'border-transparent text-(--adm-fg-subtle) hover:text-(--adm-fg-muted)')}>
                {f.label} ({counts[f.key]})
              </button>
            ))}
          </div>

          <div className="rounded-(--adm-radius-xl) border overflow-hidden"
               style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)', boxShadow:'var(--adm-shadow-sm)' }}>
            <table className="w-full text-left">
              <thead>
                <tr style={{ background:'var(--adm-bg-subtle)', borderBottom:'1px solid var(--adm-border)' }}>
                  {['Name','Slug','Type','Items','Actions'].map((h,i) => (
                    <th key={h} className={cn('px-5 py-3.5 text-[10px] font-bold uppercase tracking-widest', i===4&&'text-right')}
                        style={{ color:'var(--adm-fg-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(cat => (
                  <tr key={cat.id} className="adm-tr-hover border-t group" style={{ borderColor:'var(--adm-border)' }}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <Hash size={12} style={{ color:'var(--adm-fg-subtle)' }} />
                        <span className="text-sm font-semibold" style={{ color:'var(--adm-fg)' }}>{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs" style={{ color:'var(--adm-fg-muted)' }}>{cat.slug}</td>
                    <td className="px-5 py-3.5">
                      <span className={cn('text-[10px] font-bold uppercase px-2 py-0.5 rounded-(--adm-radius-sm)', TYPE_COLORS[cat.type].bg, TYPE_COLORS[cat.type].text)}>
                        {cat.type}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm" style={{ color:'var(--adm-fg-muted)' }}>{cat.count}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex justify-end gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleEditClick(cat)}
                          className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                          style={{ color:'var(--adm-fg-muted)' }}
                          onMouseEnter={e=>(e.currentTarget.style.background='var(--adm-bg-subtle)')}
                          onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
                          <Pencil size={13}/>
                        </button>
                        <button className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                          style={{ color:'var(--adm-fg-muted)' }}
                          onMouseEnter={e=>{e.currentTarget.style.background='var(--adm-danger-bg)';e.currentTarget.style.color='var(--adm-danger)';}}
                          onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--adm-fg-muted)';}}>
                          <Trash2 size={13}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Form panel */}
        {showForm && (
          <div className="rounded-(--adm-radius-xl) border p-5 space-y-4 h-fit animate-slide-in-up"
               style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)', boxShadow:'var(--adm-shadow-sm)' }}>
            <h3 className="text-sm font-bold" style={{ color:'var(--adm-fg)' }}>
              {editId ? 'Edit Category' : 'New Category'}
            </h3>

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest" style={{ color:'var(--adm-fg-muted)' }}>Name</label>
              <input value={form.name} onChange={e=>handleNameChange(e.target.value)}
                placeholder="e.g. Design Systems"
                className="w-full h-9 px-3 text-sm rounded-(--adm-radius-md) border-0 focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
                style={{ background:'var(--adm-bg-subtle)', color:'var(--adm-fg)' }}/>
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest" style={{ color:'var(--adm-fg-muted)' }}>Slug</label>
              <input value={form.slug} onChange={e=>setForm(f=>({...f, slug:e.target.value}))}
                placeholder="design-systems"
                className="w-full h-9 px-3 font-mono text-sm rounded-(--adm-radius-md) border-0 focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
                style={{ background:'var(--adm-bg-subtle)', color:'var(--adm-fg)' }}/>
            </div>

            {/* Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest" style={{ color:'var(--adm-fg-muted)' }}>Type</label>
              <select value={form.type} onChange={e=>setForm(f=>({...f, type:e.target.value as Category['type']}))}
                className="w-full h-9 px-3 text-sm rounded-(--adm-radius-md) border-0 focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
                style={{ background:'var(--adm-bg-subtle)', color:'var(--adm-fg)' }}>
                <option value="blog">Blog</option>
                <option value="product">Product</option>
                <option value="portfolio">Portfolio</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-1">
              <button onClick={() => setShowForm(false)}
                className="flex-1 h-9 text-xs font-bold uppercase tracking-wide rounded-(--adm-radius-md) transition-colors"
                style={{ background:'var(--adm-bg-subtle)', color:'var(--adm-fg-muted)' }}
                onMouseEnter={e=>(e.currentTarget.style.background='var(--adm-bg-elevated)')}
                onMouseLeave={e=>(e.currentTarget.style.background='var(--adm-bg-subtle)')}>
                Cancel
              </button>
              <button
                className="flex-1 h-9 text-xs font-bold uppercase tracking-wide rounded-(--adm-radius-md) transition-opacity hover:opacity-90"
                style={{ background:'var(--adm-primary)', color:'var(--adm-primary-fg)' }}>
                {editId ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
