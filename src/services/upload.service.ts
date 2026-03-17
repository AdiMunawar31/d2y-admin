// ============================================================
// UPLOAD SERVICE
// ============================================================

import { adminAxios } from '@/api/axiosClient';
import { UPLOAD_CONFIG } from '@/configs/upload.config';

export interface UploadResult {
  url:      string;
  filename: string;
  size:     number;
  mimeType: string;
}

export const uploadService = {
  async uploadImage(file: File): Promise<UploadResult> {
    if (!UPLOAD_CONFIG.acceptedImages.includes(file.type)) {
      throw new Error('Invalid image type. Accepted: jpg, png, webp, gif.');
    }
    if (file.size > UPLOAD_CONFIG.maxFileSizeBytes) {
      throw new Error(`File too large. Max ${UPLOAD_CONFIG.maxFileSizeMB}MB.`);
    }
    const form = new FormData();
    form.append('file', file);
    const res = await adminAxios.post<{ data: UploadResult }>('/media/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data;
  },

  async deleteMedia(url: string): Promise<void> {
    await adminAxios.delete('/media', { data: { url } });
  },
};
