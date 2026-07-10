import { useState, useCallback } from 'react';
import type { UploadedFile } from '../types';

const genId = () => `file_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

const readAsText = (file: File): Promise<string> =>
  new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = () => res(reader.result as string);
    reader.onerror = rej;
    reader.readAsText(file);
  });

const readAsDataURL = (file: File): Promise<string> =>
  new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = () => res(reader.result as string);
    reader.onerror = rej;
    reader.readAsDataURL(file);
  });

export const useFileUpload = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = useCallback(async (file: File): Promise<UploadedFile | null> => {
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) return null;

    const isImage = file.type.startsWith('image/');
    const isText  = file.type === 'text/plain' || file.name.endsWith('.txt') || file.name.endsWith('.md');
    const isPDF   = file.type === 'application/pdf';
    const isDoc   = file.name.endsWith('.docx') || file.name.endsWith('.doc');

    let content = '';
    let preview: string | undefined;

    if (isImage) {
      preview = await readAsDataURL(file);
      content = `[Image: ${file.name}]`;
    } else if (isText) {
      content = await readAsText(file);
    } else if (isPDF || isDoc) {
      content = `[${isPDF ? 'PDF' : 'Document'}: ${file.name} — ${(file.size / 1024).toFixed(0)}KB. I'll reference this file in our conversation.]`;
    } else {
      content = `[File: ${file.name}]`;
    }

    return { id: genId(), name: file.name, type: file.type, size: file.size, content, preview };
  }, []);

  const addFiles = useCallback(async (newFiles: File[]) => {
    const processed = await Promise.all(newFiles.map(processFile));
    const valid = processed.filter((f): f is UploadedFile => f !== null);
    setFiles(prev => [...prev, ...valid].slice(-5));
  }, [processFile]);

  const removeFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  }, []);

  const clearFiles = useCallback(() => setFiles([]), []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(Array.from(e.dataTransfer.files));
  }, [addFiles]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  return { files, isDragging, addFiles, removeFile, clearFiles, handleDrop, handleDragOver, handleDragLeave };
};
