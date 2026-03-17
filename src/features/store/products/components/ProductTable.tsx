// ============================================================
// PRODUCT TABLE — Store product management
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Eye, Pencil, Trash2 } from 'lucide-react';
import { cn, formatCurrency, formatDate } from '@/utils';
import { STATUS_COLORS } from '@/constants';
import { ADMIN_ROUTES } from '@/configs/routes.config';
import type { Product, ProductStatus } from '../types/product.types';

const MOCK_PRODUCTS: Product[] = [
  { id:'1', slug:'core-tee-noir', title:'Core Tee — Noir', categoryId:'apparel', category:'Apparel', price:89, stock:50, soldOut:false, badge:'New', thumbnail:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=96&h=96&fit=crop', status:'active', createdAt:'2024-01-10', updatedAt:'2024-01-10' },
  { id:'2', slug:'monochrome-cap', title:'Monochrome Cap', categoryId:'accessories', category:'Accessories', price:45, stock:0, soldOut:true, thumbnail:'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=96&h=96&fit=crop', status:'sold_out', createdAt:'2024-01-08', updatedAt:'2024-01-08' },
  { id:'3', slug:'grid-hoodie', title:'Grid Hoodie', categoryId:'apparel', category:'Apparel', price:145, stock:20, soldOut:false, badge:'Sale', thumbnail:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=96&h=96&fit=crop', status:'active', createdAt:'2024-01-06', updatedAt:'2024-01-07' },
  { id:'4', slug:'studio-tote', title:'Studio Tote', categoryId:'accessories', category:'Accessories', price:65, stock:15, soldOut:false, thumbnail:'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=96&h=96&fit=crop', status:'draft', createdAt:'2024-01-03', updatedAt:'2024-01-03' },
];

type Tab = 'all' | 'active' | 'draft' | 'sold_out';

const TABS: { key: Tab; label: string }[] = [
  { key: 'all',      label: 'All'      },
  { key: 'active',   label: 'Active'   },
  { key: 'draft',    label: 'Drafts'   },
  { key: 'sold_out', label: 'Sold Out' },
];

function StatusBadge({ status }: { status: ProductStatus }) {
  const key = status === 'sold_out' ? 'cancelled' : status === 'active' ? 'active' : 'draft';
  const c = STATUS_COLORS[key as keyof typeof STATUS_COLORS] ?? STATUS_COLORS.updated;
  return (
    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-(--adm-radius-sm) text-[10px] font-bold uppercase tracking-wide', c.bg, c.text)}>
      <span className={cn('w-1 h-1 rounded-full', c.dot)} />{status.replace('_', ' ')}
    </span>
  );
}

export function ProductTable() {
  const navigate = useNavigate();
  const [tab, setTab]   = useState<Tab>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 5;

  const filtered = MOCK_PRODUCTS.filter(p => {
    const matchTab = tab === 'all' || p.status === tab;
    const matchQ   = !search || p.title.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchQ;
  });

  const counts = { all: MOCK_PRODUCTS.length, active: MOCK_PRODUCTS.filter(p=>p.status==='active').length, draft: MOCK_PRODUCTS.filter(p=>p.status==='draft').length, sold_out: MOCK_PRODUCTS.filter(p=>p.soldOut).length };
  const totalPages = Math.ceil(filtered.length / limit);
  const paginated  = filtered.slice((page-1)*limit, page*limit);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase" style={{ color:'var(--adm-fg)' }}>Products</h1>
          <p className="text-sm mt-1" style={{ color:'var(--adm-fg-muted)' }}>Manage your store catalog.</p>
        </div>
        <button onClick={() => navigate(ADMIN_ROUTES.PRODUCT_CREATE)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold uppercase tracking-wide transition-opacity hover:opacity-90 flex-shrink-0"
          style={{ background:'var(--adm-primary)', color:'var(--adm-primary-fg)' }}>
          <Plus size={16} />Add Product
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex border-b" style={{ borderColor:'var(--adm-border)' }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => { setTab(t.key); setPage(1); }}
              className={cn('pb-3 px-1 mr-6 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors',
                tab===t.key ? 'border-(--adm-primary) text-(--adm-fg)' : 'border-transparent text-(--adm-fg-subtle) hover:text-(--adm-fg-muted)')}>
              {t.label} ({counts[t.key]})
            </button>
          ))}
        </div>
        <input type="text" placeholder="Search products..."
          value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}
          className="h-9 px-4 w-52 text-sm rounded-(--adm-radius-md) border-0 focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
          style={{ background:'var(--adm-bg-subtle)', color:'var(--adm-fg)' }} />
      </div>

      <div className="rounded-(--adm-radius-xl) border overflow-hidden"
           style={{ background:'var(--adm-bg-panel)', borderColor:'var(--adm-border)', boxShadow:'var(--adm-shadow-sm)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ background:'var(--adm-bg-subtle)', borderBottom:'1px solid var(--adm-border)' }}>
                {['Product','Category','Price','Stock','Status','Actions'].map((h,i) => (
                  <th key={h} className={cn('px-6 py-3.5 text-[10px] font-bold uppercase tracking-widest', i===5&&'text-right')}
                      style={{ color:'var(--adm-fg-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-sm" style={{ color:'var(--adm-fg-subtle)' }}>No products found.</td></tr>
              ) : paginated.map(product => (
                <tr key={product.id} className="adm-tr-hover border-t group" style={{ borderColor:'var(--adm-border)' }}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-(--adm-radius-md) flex-shrink-0"
                           style={{ backgroundImage:`url(${product.thumbnail})`, backgroundSize:'cover', backgroundPosition:'center', background: product.thumbnail ? `url(${product.thumbnail}) center/cover` : 'var(--adm-bg-subtle)' }} />
                      <div>
                        <p className="text-sm font-semibold" style={{ color:'var(--adm-fg)' }}>{product.title}</p>
                        {product.badge && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-(--adm-radius-xs)" style={{ background:'var(--adm-info-bg)', color:'var(--adm-info-fg)' }}>{product.badge}</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-(--adm-radius-sm)" style={{ background:'var(--adm-bg-subtle)', color:'var(--adm-fg-muted)' }}>{product.category}</span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold" style={{ color:'var(--adm-fg)' }}>{formatCurrency(product.price, 'USD', 'en-US')}</td>
                  <td className="px-6 py-4 text-sm" style={{ color: product.stock === 0 ? 'var(--adm-danger-fg)' : 'var(--adm-fg-muted)' }}>{product.stock === 0 ? 'Out of stock' : `${product.stock} units`}</td>
                  <td className="px-6 py-4"><StatusBadge status={product.status} /></td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                      {[
                        { Icon: Eye,    title:'View',   onClick:()=>{},    danger:false },
                        { Icon: Pencil, title:'Edit',   onClick:()=>navigate(ADMIN_ROUTES.PRODUCT_EDIT.replace(':id', product.id)), danger:false },
                        { Icon: Trash2, title:'Delete', onClick:()=>{},    danger:true  },
                      ].map(({ Icon, title, onClick, danger }) => (
                        <button key={title} onClick={onClick} title={title}
                          className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                          style={{ color:'var(--adm-fg-muted)' }}
                          onMouseEnter={e=>{e.currentTarget.style.background=danger?'var(--adm-danger-bg)':'var(--adm-bg-subtle)';if(danger)e.currentTarget.style.color='var(--adm-danger)';}}
                          onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--adm-fg-muted)';}}>
                          <Icon size={15} />
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t" style={{ borderColor:'var(--adm-border)' }}>
          <span className="text-xs" style={{ color:'var(--adm-fg-subtle)' }}>{Math.min((page-1)*limit+1, filtered.length)}–{Math.min(page*limit, filtered.length)} of {filtered.length}</span>
          <div className="flex gap-1.5">
            {['‹','›'].map((ch,i) => (
              <button key={ch} disabled={i===0?page===1:page>=totalPages} onClick={()=>setPage(p=>p+(i===0?-1:1))}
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
