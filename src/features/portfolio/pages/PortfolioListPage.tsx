// ============================================================
// PORTFOLIO LIST PAGE
// ============================================================

import { useNavigate } from 'react-router-dom';
import { PortfolioTable } from '../components/PortfolioTable';
import { ADMIN_ROUTES }   from '@/configs/routes.config';

export function PortfolioListPage() {
  const navigate = useNavigate();

  const handleEdit   = (id: string) => navigate(ADMIN_ROUTES.PORTFOLIO_EDIT.replace(':id', id));
  const handleView   = (id: string) => window.open(`https://d2ystudio.com/portfolio/${id}`, '_blank');
  const handleDelete = (id: string) => {
    if (window.confirm('Delete this project?')) {
      console.log('delete', id);
      // TODO: call delete mutation
    }
  };

  return (
    <PortfolioTable
      onEdit={handleEdit}
      onView={handleView}
      onDelete={handleDelete}
    />
  );
}
