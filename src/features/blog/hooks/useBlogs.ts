// ============================================================
// BLOG HOOKS — React Query
// ============================================================

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys }   from '@/api/queryClient';
import { getList, getOne, create, update, remove } from '@/api/request';
import { ENDPOINTS }   from '@/api/endpoints';
import type { BlogPost, BlogListParams, BlogFormValues } from '../types/blog.types';

export function useBlogs(params?: BlogListParams) {
  return useQuery({
    queryKey: adminKeys.blog.list(params as Record<string, unknown>),
    queryFn:  () => getList<BlogPost>(ENDPOINTS.BLOG.LIST, params as Record<string, unknown>),
    placeholderData: (prev) => prev,
  });
}

export function useBlog(id: string) {
  return useQuery({
    queryKey: adminKeys.blog.detail(id),
    queryFn:  () => getOne<BlogPost>(ENDPOINTS.BLOG.DETAIL(id)),
    enabled:  !!id,
  });
}

export function useCreateBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: BlogFormValues) => create<BlogPost>(ENDPOINTS.BLOG.LIST, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.blog.all }),
  });
}

export function useUpdateBlog(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<BlogFormValues>) => update<BlogPost>(ENDPOINTS.BLOG.DETAIL(id), data),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.blog.all }),
  });
}

export function useDeleteBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => remove(ENDPOINTS.BLOG.DETAIL(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.blog.all }),
  });
}
