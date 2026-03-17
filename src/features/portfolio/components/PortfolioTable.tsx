// ============================================================
// PORTFOLIO TABLE — Manage projects table with status, actions
// Converted from HTML reference to React TSX
// ============================================================

import { useState } from 'react';
import {
  Eye, Pencil, Trash2, ChevronLeft, ChevronRight,
  Plus, Search,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn, formatDate } from '@/utils';
import { STATUS_COLORS } from '@/constants';
import { ADMIN_ROUTES } from '@/configs/routes.config';
import type { PortfolioProject, PortfolioStatus } from '../types/portfolio.types';

// ─── Mock data (replace with real API hook later) ─────────
const MOCK_PROJECTS: PortfolioProject[] = [
  {
    id:          '1',
    title:       'Urban Photography Series',
    slug:        'urban-photography-series',
    category:    'Photography',
    categoryId:  'photography',
    thumbnail:   'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=96&h=96&fit=crop',
    status:      'published',
    createdAt:   '2023-10-12',
    updatedAt:   '2023-10-12',
    description: '',
  },
  {
    id:          '2',
    title:       'Branding: Nova Concept',
    slug:        'branding-nova-concept',
    category:    'Identity Design',
    categoryId:  'identity',
    thumbnail:   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=96&h=96&fit=crop',
    status:      'draft',
    createdAt:   '2023-10-05',
    updatedAt:   '2023-10-05',
    description: '',
  },
  {
    id:          '3',
    title:       'Minimalist UI Dashboard',
    slug:        'minimalist-ui-dashboard',
    category:    'Product Design',
    categoryId:  'product',
    thumbnail:   'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=96&h=96&fit=crop',
    status:      'published',
    createdAt:   '2023-09-28',
    updatedAt:   '2023-09-28',
    description: '',
  },
  {
    id:          '4',
    title:       'Experimental Typeface',
    slug:        'experimental-typeface',
    category:    'Typography',
    categoryId:  'typography',
    thumbnail:   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop',
    status:      'published',
    createdAt:   '2023-09-20',
    updatedAt:   '2023-09-20',
    description: '',
  },
  {
    id:          '5',
    title:       'Motion Graphics Reel',
    slug:        'motion-graphics-reel',
    category:    'Animation',
    categoryId:  'animation',
    thumbnail:   'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=96&h=96&fit=crop',
    status:      'draft',
    createdAt:   '2023-09-15',
    updatedAt:   '2023-09-15',
    description: '',
  },
  {
    id:          '6',
    title:       'Brand System: Studio Arc',
    slug:        'brand-system-studio-arc',
    category:    'Identity Design',
    categoryId:  'identity',
    thumbnail:   'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=96&h=96&fit=crop',
    status:      'published',
    createdAt:   '2023-09-01',
    updatedAt:   '2023-09-01',
    description: '',
  },
];

// ─── Status dot badge ─────────────────────────────────────
function StatusDot({ status }: { status: PortfolioStatus }) {
  const c = STATUS_COLORS[status];
  return (
    <div className="flex items-center gap-1.5">
      <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', c.dot)} />
      <span className={cn('text-xs font-bold uppercase tracking-wider', c.text)}>
        {status}
      </span>
    </div>
  );
}

// ─── Tab filter ───────────────────────────────────────────
const TABS = [
  { key: 'all',       label: 'All Projects' },
  { key: 'published', label: 'Published'    },
  { key: 'draft',     label: 'Drafts'       },
] as const;

type Tab = typeof TABS[number]['key'];

// ─── Main component ───────────────────────────────────────
interface PortfolioTableProps {
  onDelete?: (id: string) => void;
  onEdit?:   (id: string) => void;
  onView?:   (id: string) => void;
}

export function PortfolioTable({ onDelete, onEdit, onView }: PortfolioTableProps) {
  const navigate      = useNavigate();
  const [tab, setTab] = useState<Tab>('all');
  const [search, setSearch] = useState('');
  const [page, setPage]     = useState(1);
  const limit = 5;

  // Filter
  const filtered = MOCK_PROJECTS.filter((p) => {
    const matchStatus = tab === 'all' || p.status === tab;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const totalPages  = Math.ceil(filtered.length / limit);
  const paginated   = filtered.slice((page - 1) * limit, page * limit);

  const counts = {
    all:       MOCK_PROJECTS.length,
    published: MOCK_PROJECTS.filter((p) => p.status === 'published').length,
    draft:     MOCK_PROJECTS.filter((p) => p.status === 'draft').length,
  };

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase"
              style={{ color: 'var(--adm-fg)' }}>
            Portfolio Projects
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--adm-fg-muted)' }}>
            Efficiently manage and organize your creative showcase.
          </p>
        </div>
        <button
          onClick={() => navigate(ADMIN_ROUTES.PORTFOLIO_CREATE)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-(--adm-radius-md) text-sm font-bold uppercase tracking-wide transition-opacity hover:opacity-90 flex-shrink-0"
          style={{ background: 'var(--adm-primary)', color: 'var(--adm-primary-fg)' }}
        >
          <Plus size={16} />
          Add New Project
        </button>
      </div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: 'var(--adm-border)' }}>
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => { setTab(t.key); setPage(1); }}
              className={cn(
                'pb-3 px-1 mr-8 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors',
                tab === t.key
                  ? 'border-(--adm-primary) text-(--adm-fg)'
                  : 'border-transparent text-(--adm-fg-subtle) hover:text-(--adm-fg-muted)',
              )}
            >
              {t.label} ({counts[t.key]})
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-shrink-0">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--adm-fg-subtle)' }}
          />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="h-9 pl-8 pr-4 w-52 text-sm rounded-(--adm-radius-md) border-0 focus:outline-none focus:ring-1 focus:ring-(--adm-primary) transition-all"
            style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg)' }}
          />
        </div>
      </div>

      {/* Table container */}
      <div
        className="rounded-(--adm-radius-xl) border overflow-hidden"
        style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            {/* Head */}
            <thead>
              <tr style={{ background: 'var(--adm-bg-subtle)', borderBottom: `1px solid var(--adm-border)` }}>
                {['Project Name', 'Category', 'Date', 'Status', 'Actions'].map((h, i) => (
                  <th
                    key={h}
                    className={cn(
                      'px-6 py-3.5 text-[10px] font-bold uppercase tracking-widest',
                      i === 4 && 'text-right',
                    )}
                    style={{ color: 'var(--adm-fg-muted)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm"
                      style={{ color: 'var(--adm-fg-subtle)' }}>
                    No projects found.
                  </td>
                </tr>
              ) : (
                paginated.map((project) => (
                  <tr
                    key={project.id}
                    className="adm-tr-hover border-t group transition-colors"
                    style={{ borderColor: 'var(--adm-border)' }}
                  >
                    {/* Project name */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-11 h-11 rounded-(--adm-radius-md) flex-shrink-0 bg-cover bg-center"
                          style={{
                            backgroundImage: `url(${project.thumbnail})`,
                            background: project.thumbnail
                              ? `url(${project.thumbnail}) center/cover`
                              : 'var(--adm-bg-subtle)',
                          }}
                        />
                        <span className="text-sm font-semibold" style={{ color: 'var(--adm-fg)' }}>
                          {project.title}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-(--adm-radius-sm)"
                        style={{
                          background: 'var(--adm-bg-subtle)',
                          color:      'var(--adm-fg-muted)',
                        }}
                      >
                        {project.category}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-sm" style={{ color: 'var(--adm-fg-muted)' }}>
                      {formatDate(project.createdAt)}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <StatusDot status={project.status} />
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onView?.(project.id)}
                          title="View"
                          className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                          style={{ color: 'var(--adm-fg-muted)' }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          onClick={() => onEdit ? onEdit(project.id) : navigate(`/portfolio/${project.id}/edit`)}
                          title="Edit"
                          className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                          style={{ color: 'var(--adm-fg-muted)' }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => onDelete?.(project.id)}
                          title="Delete"
                          className="p-1.5 rounded-(--adm-radius-sm) transition-colors"
                          style={{ color: 'var(--adm-fg-muted)' }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--adm-danger-bg)';
                            e.currentTarget.style.color = 'var(--adm-danger)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'var(--adm-fg-muted)';
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div
          className="flex items-center justify-between px-6 py-4 border-t"
          style={{ borderColor: 'var(--adm-border)' }}
        >
          <span className="text-xs" style={{ color: 'var(--adm-fg-subtle)' }}>
            Showing {Math.min((page - 1) * limit + 1, filtered.length)}–{Math.min(page * limit, filtered.length)} of {filtered.length} projects
          </span>
          <div className="flex gap-1.5">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="w-8 h-8 flex items-center justify-center rounded-(--adm-radius-md) border transition-colors disabled:opacity-30"
              style={{ borderColor: 'var(--adm-border)', color: 'var(--adm-fg-muted)' }}
              onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <ChevronLeft size={14} />
            </button>
            <button
              disabled={page === totalPages || totalPages === 0}
              onClick={() => setPage((p) => p + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-(--adm-radius-md) border transition-colors disabled:opacity-30"
              style={{ borderColor: 'var(--adm-border)', color: 'var(--adm-fg-muted)' }}
              onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
