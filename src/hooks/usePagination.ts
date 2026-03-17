import { useState } from 'react';
import { PAGINATION_CONFIG } from '@/configs/pagination.config';

export function usePagination(defaultSize = PAGINATION_CONFIG.defaultPageSize) {
  const [page, setPage]   = useState(1);
  const [limit, setLimit] = useState(defaultSize);

  const goToPage = (p: number) => setPage(Math.max(1, p));
  const reset    = () => { setPage(1); };

  return { page, limit, setPage: goToPage, setLimit, reset };
}
