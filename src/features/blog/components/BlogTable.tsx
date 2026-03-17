// ============================================================
// BLOG TABLE — Blog post management
// Uses D2YTable + D2YButton + D2YChip from UI lib
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Eye, Pencil, Trash2, Clock } from 'lucide-react';
import { cn, formatDate, formatRelativeTime } from '@/utils';
import { STATUS_COLORS } from '@/constants';
import { ADMIN_ROUTES } from '@/configs/routes.config';
import type { BlogPost, BlogStatus } from '../types/blog.types';

// ─── Mock data ────────────────────────────────────────────
const MOCK_POSTS: BlogPost[] = [
  {
    id: '1', slug: 'designing-for-scale', title: 'Designing for Scale: A Deep Dive',
    excerpt: 'Exploring the principles behind scalable design systems.',
    categoryId: 'design', category: 'Design', author: 'Admin',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=96&h=96&fit=crop',
    status: 'published', readTime: 8, createdAt: '2024-01-10', updatedAt: '2024-01-10',
  },
  {
    id: '2', slug: 'ux-research-methods', title: 'UX Research Methods in 2024',
    excerpt: 'Modern approaches to understanding your users.',
    categoryId: 'ux', category: 'UX', author: 'Admin',
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=96&h=96&fit=crop',
    status: 'published', readTime: 6, createdAt: '2024-01-08', updatedAt: '2024-01-09',
  },
  {
    id: '3', slug: 'tailwind-v4-guide', title: 'Complete Guide to Tailwind v4',
    excerpt: 'What changed and how to migrate your projects.',
    categoryId: 'dev', category: 'Development', author: 'Admin',
    thumbnail: 'https://images.unsplash.com/photo-1623479322729-28b25c16b011?w=96&h=96&fit=crop',
    status: 'draft', readTime: 12, createdAt: '2024-01-05', updatedAt: '2024-01-06',
  },
  {
    id: '4', slug: 'motion-design-principles', title: 'Motion Design Principles',
    excerpt: 'Using animation to guide user attention effectively.',
    categoryId: 'design', category: 'Design', author: 'Admin',
    thumbnail: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=96&h=96&fit=crop',
    status: 'draft', readTime: 5, createdAt: '2024-01-02', updatedAt: '2024-01-03',
  },
];

const TABS = [
  { key: 'all',       label: 'All Posts'  },
  { key: 'published', label: 'Published'  },
  { key: 'draft',     label: 'Drafts'     },
] as const;

type Tab = typeof TABS[number]['key'];

function StatusBadge({ status }: { status: BlogStatus }) {
  const c = STATUS_COLORS[status];
  return (
    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-(--adm-radius-sm) text-[10px] font-bold uppercase tracking-wide', c.bg, c.text)}>
      <span className={cn('w-1 h-1 rounded-full', c.dot)} />
      {status}
    </span>
  );
}

export function BlogTable() {
  const navigate   = useNavigate();
  const [tab, setTab]     = useState<Tab>('all');
  const [search, setSearch] = useState('');
  const [page, setPage]   = useState(1);
  const limit = 5;

  const filtered = MOCK_POSTS.filter((p) => {
    const matchStatus = tab === 'all' || p.status === tab;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const counts     = { all: MOCK_POSTS.length, published: MOCK_POSTS.filter(p => p.status === 'published').length, draft: MOCK_POSTS.filter(p => p.status === 'draft').length };
  const totalPages = Math.ceil(filtered.length / limit);
  const paginated  = filtered.slice((page - 1) * limit, page * limit);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase" style={{ color: 'var(--adm-fg)' }}>Blog Posts</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--adm-fg-muted)' }}>Manage and publish your content.</p>
        </div>
        <button
          onClick={() => navigate(ADMIN_ROUTES.BLOG_CREATE)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold uppercase tracking-wide transition-opacity hover:opacity-90 flex-shrink-0"
          style={{ background: 'var(--adm-primary)', color: 'var(--adm-primary-fg)' }}
        >
          <Plus size={16} />New Post
        </button>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex border-b" style={{ borderColor: 'var(--adm-border)' }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => { setTab(t.key); setPage(1); }}
              className={cn('pb-3 px-1 mr-8 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors',
                tab === t.key ? 'border-(--adm-primary) text-(--adm-fg)' : 'border-transparent text-(--adm-fg-subtle) hover:text-(--adm-fg-muted)'
              )}>
              {t.label} ({counts[t.key]})
            </button>
          ))}
        </div>
        <input
          type="text" placeholder="Search posts..."
          value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="h-9 px-4 w-52 text-sm rounded-(--adm-radius-md) border-0 focus:outline-none focus:ring-1 focus:ring-(--adm-primary)"
          style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg)' }}
        />
      </div>

      {/* Table */}
      <div className="rounded-(--adm-radius-xl) border overflow-hidden"
           style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ background: 'var(--adm-bg-subtle)', borderBottom: '1px solid var(--adm-border)' }}>
                {['Post', 'Category', 'Read Time', 'Date', 'Status', 'Actions'].map((h, i) => (
                  <th key={h} className={cn('px-6 py-3.5 text-[10px] font-bold uppercase tracking-widest', i === 5 && 'text-right')}
                      style={{ color: 'var(--adm-fg-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-sm" style={{ color: 'var(--adm-fg-subtle)' }}>No posts found.</td></tr>
              ) : paginated.map((post) => (
                <tr key={post.id} className="adm-tr-hover border-t group transition-colors" style={{ borderColor: 'var(--adm-border)' }}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-(--adm-radius-md) flex-shrink-0 bg-cover bg-center"
                           style={{ backgroundImage: `url(${post.thumbnail})`, background: post.thumbnail ? `url(${post.thumbnail}) center/cover` : 'var(--adm-bg-subtle)' }} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate max-w-[260px]" style={{ color: 'var(--adm-fg)' }}>{post.title}</p>
                        <p className="text-xs truncate max-w-[260px]" style={{ color: 'var(--adm-fg-subtle)' }}>{post.excerpt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-(--adm-radius-sm)" style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg-muted)' }}>
                      {post.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--adm-fg-muted)' }}>
                      <Clock size={11} /><span>{post.readTime} min read</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--adm-fg-muted)' }}>{formatDate(post.createdAt)}</td>
                  <td className="px-6 py-4"><StatusBadge status={post.status} /></td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                      {[
                        { Icon: Eye,    title: 'Preview', onClick: () => {} },
                        { Icon: Pencil, title: 'Edit',    onClick: () => navigate(ADMIN_ROUTES.BLOG_EDIT.replace(':id', post.id)) },
                        { Icon: Trash2, title: 'Delete',  onClick: () => {}, danger: true },
                      ].map(({ Icon, title, onClick, danger }) => (
                        <button key={title} onClick={onClick} title={title}
                          className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                          style={{ color: 'var(--adm-fg-muted)' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = danger ? 'var(--adm-danger-bg)' : 'var(--adm-bg-subtle)'; if (danger) e.currentTarget.style.color = 'var(--adm-danger)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--adm-fg-muted)'; }}>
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
        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t" style={{ borderColor: 'var(--adm-border)' }}>
          <span className="text-xs" style={{ color: 'var(--adm-fg-subtle)' }}>
            {Math.min((page-1)*limit+1, filtered.length)}–{Math.min(page*limit, filtered.length)} of {filtered.length} posts
          </span>
          <div className="flex gap-1.5">
            {['‹','›'].map((ch, i) => (
              <button key={ch}
                disabled={i === 0 ? page === 1 : page >= totalPages}
                onClick={() => setPage(p => p + (i === 0 ? -1 : 1))}
                className="w-8 h-8 flex items-center justify-center rounded-(--adm-radius-md) border text-sm transition-colors disabled:opacity-30"
                style={{ borderColor: 'var(--adm-border)', color: 'var(--adm-fg-muted)' }}
                onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >{ch}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
