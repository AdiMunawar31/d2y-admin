// ============================================================
// APP CONFIG — aligned with D2Y UI component requirements
// ============================================================
export const APP_CONFIG = {
  name:        'D2Y Admin',
  description: 'Content Management System for D2Y Studio',
  version:     '1.0.0',
  locale:      'id-ID',
  timezone:    'Asia/Jakarta',
  currency:    'IDR',
  api: {
    baseUrl:  import.meta.env.VITE_API_URL       ?? 'https://api.d2ystudio.com/v1',
    adminUrl: import.meta.env.VITE_ADMIN_API_URL  ?? 'https://api.d2ystudio.com/v1/admin',
    timeout:  15_000,
    retries:  1,
  },
  pagination: {
    defaultPageSize:  10,
    pageSizeOptions:  [5, 10, 25, 50, 100],
  },
  upload: {
    maxFileSizeMB:        10,
    maxFileSizeBytes:     10 * 1024 * 1024,
    acceptedImageTypes:   ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    acceptedDocTypes:     ['application/pdf', 'text/plain'],
  },
  // Required by D2YToast component
  toast: {
    duration:   4000,
    maxVisible: 5,
    position:   'top-right' as const,
  },
  queryClient: {
    staleTime: 1000 * 60 * 2,
    gcTime:    1000 * 60 * 10,
  },
} as const;
