// ============================================================
// PRODUCT TYPES
// ============================================================

export type ProductStatus = 'active' | 'draft' | 'sold_out';

export interface Product {
  id:          string;
  slug:        string;
  title:       string;
  categoryId:  string;
  category:    string;
  price:       number;
  stock:       number;
  soldOut:     boolean;
  badge?:      string | null;
  thumbnail:   string;
  status:      ProductStatus;
  createdAt:   string;
  updatedAt:   string;
}

export interface ProductListParams {
  page?:       number;
  limit?:      number;
  q?:          string;
  categoryId?: string;
  status?:     ProductStatus | '';
  sort?:       string;
  dir?:        'asc' | 'desc';
}

export interface ProductFormValues {
  title:        string;
  slug:         string;
  categoryId:   string;
  price:        number;
  fullDescription: string;
  soldOut:      boolean;
  badge?:       string;
}
