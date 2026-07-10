"use client";
import React from 'react';
import type { UploadedFile } from './types';

const FileIcon = ({ type }: { type: string }) => {
  if (type.startsWith('image/'))
    return <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>;
  if (type === 'application/pdf')
    return <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7H20.5v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"/></svg>;
  return <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>;
};

const fmt = (bytes: number) =>
  bytes < 1024 ? `${bytes}B` : bytes < 1048576 ? `${(bytes / 1024).toFixed(0)}KB` : `${(bytes / 1048576).toFixed(1)}MB`;

const FilePreview = ({ files, onRemove }: { files: UploadedFile[]; onRemove: (id: string) => void }) => {
  if (!files.length) return null;
  return (
    <div className="px-3 pt-2 pb-1 flex flex-wrap gap-2 border-t border-[#1a1a1a]">
      {files.map(f => (
        <div key={f.id} className="flex items-center gap-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-2 py-1.5 max-w-[160px] group">
          {f.preview ? (
            <img src={f.preview} alt={f.name} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
          ) : (
            <div className="w-7 h-7 rounded-lg bg-[#252525] flex items-center justify-center flex-shrink-0 text-gray-400">
              <FileIcon type={f.type} />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-white text-[10px] font-medium truncate">{f.name}</p>
            <p className="text-gray-600 text-[9px]">{fmt(f.size)}</p>
          </div>
          <button onClick={() => onRemove(f.id)}
            className="text-gray-600 hover:text-red-400 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100 -mr-0.5">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};

export default FilePreview;
