// ============================================================
// PRODUCT HOOKS — React Query
// ============================================================

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys }   from '@/api/queryClient';
import { getList, getOne, create, update, remove } from '@/api/request';
import { ENDPOINTS }   from '@/api/endpoints';
import type { Product, ProductListParams, ProductFormValues } from '../types/product.types';

export function useProducts(params?: ProductListParams) {
  return useQuery({
    queryKey: adminKeys.products.list(params as Record<string, unknown>),
    queryFn:  () => getList<Product>(ENDPOINTS.PRODUCTS.LIST, params as Record<string, unknown>),
    placeholderData: (prev) => prev,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: adminKeys.products.detail(id),
    queryFn:  () => getOne<Product>(ENDPOINTS.PRODUCTS.DETAIL(id)),
    enabled:  !!id,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ProductFormValues) => create<Product>(ENDPOINTS.PRODUCTS.LIST, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.products.all }),
  });
}

export function useUpdateProduct(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<ProductFormValues>) => update<Product>(ENDPOINTS.PRODUCTS.DETAIL(id), data),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.products.all }),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => remove(ENDPOINTS.PRODUCTS.DETAIL(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.products.all }),
  });
}
