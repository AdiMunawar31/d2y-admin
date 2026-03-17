// ============================================================
// EDITOR CONFIG — Rich text editor defaults (ready for Tiptap/Quill)
// ============================================================
export const EDITOR_CONFIG = {
  placeholder:    'Start writing...',
  minHeight:      300,
  maxLength:      50_000,
  toolbar: [
    'heading', 'bold', 'italic', 'underline', 'strike',
    '|', 'bulletList', 'orderedList', 'blockquote', 'codeBlock',
    '|', 'link', 'image', 'horizontalRule',
    '|', 'undo', 'redo',
  ],
  imageUploadUrl: '/admin/media/upload',
} as const;
