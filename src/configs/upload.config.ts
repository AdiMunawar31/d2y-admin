// ============================================================
// UPLOAD CONFIG
// ============================================================

export const UPLOAD_CONFIG = {
  maxFileSizeMB:  10,
  maxFileSizeBytes: 10 * 1024 * 1024,
  acceptedImages: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  acceptedDocs:   ['application/pdf', 'text/plain', 'application/msword'],
  imageExtensions: '.jpg,.jpeg,.png,.webp,.gif',
} as const;
