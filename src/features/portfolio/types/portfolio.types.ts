// ============================================================
// PORTFOLIO TYPES
// ============================================================

export type PortfolioStatus = 'published' | 'draft';

export interface PortfolioProject {
  id:          string;
  title:       string;
  slug:        string;
  category:    string;
  categoryId:  string;
  thumbnail:   string;
  status:      PortfolioStatus;
  createdAt:   string;
  updatedAt:   string;
  description: string;
}

export interface PortfolioListParams {
  page?:       number;
  limit?:      number;
  q?:          string;
  status?:     PortfolioStatus | '';
  categoryId?: string;
  sort?:       string;
  dir?:        'asc' | 'desc';
}
