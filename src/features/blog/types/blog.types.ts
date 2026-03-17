// ============================================================
// BLOG TYPES
// ============================================================

export type BlogStatus = 'published' | 'draft';

export interface BlogPost {
  id:          string;
  slug:        string;
  title:       string;
  excerpt:     string;
  categoryId:  string;
  category:    string;
  author:      string;
  thumbnail:   string;
  status:      BlogStatus;
  readTime:    number;
  createdAt:   string;
  updatedAt:   string;
}

export interface BlogListParams {
  page?:       number;
  limit?:      number;
  q?:          string;
  status?:     BlogStatus | '';
  categoryId?: string;
  sort?:       string;
  dir?:        'asc' | 'desc';
}

export interface BlogFormValues {
  title:       string;
  slug:        string;
  excerpt:     string;
  content:     string;
  categoryId:  string;
  thumbnail:   string;
  status:      BlogStatus;
}
