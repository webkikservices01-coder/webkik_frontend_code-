"use client";
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSpeech } from './hooks/useSpeech';
import { useFileUpload } from './hooks/useFileUpload';
import FilePreview from './FilePreview';
import EmojiPicker from './EmojiPicker';
import type { UploadedFile } from './types';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (text?: string, files?: UploadedFile[]) => void;
  isBusy: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  onFilesChange?: (files: UploadedFile[]) => void;
}

const ChatInput = ({ value, onChange, onSubmit, isBusy, inputRef, onFilesChange }: Props) => {
  const fileInputRef  = useRef<HTMLInputElement>(null);
  const [showEmoji, setShowEmoji] = useState(false);

  const { files, isDragging, addFiles, removeFile, clearFiles, handleDrop, handleDragOver, handleDragLeave } = useFileUpload();

  const { isListening, isSupported, toggleListening } = useSpeech((transcript) => {
    const newText = value ? value + ' ' + transcript : transcript;
    onChange(newText);
    if (transcript.trim()) {
      setTimeout(() => onSubmit(newText, files), 180);
    }
  });

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!value.trim() && !files.length) return;
    onSubmit(value, files);
    clearFiles();
    onFilesChange?.([]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(Array.from(e.target.files));
    e.target.value = '';
  };

  const insertEmoji = (emoji: string) => {
    onChange(value + emoji);
    setShowEmoji(false);
    inputRef.current?.focus();
  };

  React.useEffect(() => { onFilesChange?.(files); }, [files]);

  return (
    <div
      onDrop={handleDrop} onDragOver={handleDragOver} onDragLeave={handleDragLeave}
      className={`border-t transition-colors ${isDragging ? 'border-blue-500/40 bg-blue-500/5' : 'border-[#232323]'}`}
    >
      <FilePreview files={files} onRemove={removeFile} />
      {isDragging && (
        <div className="mx-3 my-2 border-2 border-dashed border-blue-500/40 rounded-xl py-4 text-center text-[11px] text-blue-400/70">
          Drop files here
        </div>
      )}
      <form onSubmit={handleSubmit} className="px-2 pt-2 pb-2 bg-[#0f0f0f] flex items-center gap-1.5 relative">

        {/* File attach */}
        <button type="button" onClick={() => fileInputRef.current?.click()}
          className="text-gray-600 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5 flex-shrink-0" title="Attach file">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
          </svg>
        </button>
        <input ref={fileInputRef} type="file" multiple accept="image/*,.pdf,.txt,.md,.docx,.doc" className="hidden" onChange={handleFileChange} />

        {/* Text input */}
        <input
          ref={inputRef} type="text" value={value} onChange={e => onChange(e.target.value)}
          placeholder={isDragging ? 'Drop files here…' : 'Ask about services…'}
          disabled={isBusy}
          className="flex-1 min-w-0 bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-gray-600 transition-colors placeholder:text-gray-600 disabled:opacity-50"
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(); } }}
        />

        {/* Emoji picker */}
        <div className="relative flex-shrink-0">
          <button type="button" onClick={() => setShowEmoji(v => !v)}
            className={`p-1.5 rounded-lg transition-all ${showEmoji ? 'text-yellow-400 bg-yellow-500/10' : 'text-gray-600 hover:text-white hover:bg-white/5'}`}
            title="Emoji">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth={2}/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 13s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>
            </svg>
          </button>
          <EmojiPicker open={showEmoji} onSelect={insertEmoji} onClose={() => setShowEmoji(false)} />
        </div>

        {/* Voice */}
        {isSupported && (
          <motion.button
            type="button" onClick={toggleListening}
            whileTap={{ scale: 0.88 }}
            animate={isListening ? { scale: [1, 1.1, 1] } : { scale: 1 }}
            transition={isListening ? { repeat: Infinity, duration: 0.9 } : {}}
            className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border transition-all ${
              isListening
                ? 'bg-red-500 border-red-400 text-white shadow-[0_0_10px_rgba(239,68,68,0.45)]'
                : 'bg-[#1a1a1a] border-[#333] text-gray-400 hover:text-white hover:border-gray-500'
            }`}
            title={isListening ? 'Listening… (auto-sends)' : 'Speak to send'}>
            {isListening
              ? <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
              : <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z"/>
                </svg>
            }
          </motion.button>
        )}

        {/* Send */}
        <motion.button type="submit"
          disabled={isBusy || (!value.trim() && !files.length)}
          whileHover={{ scale: isBusy ? 1 : 1.1 }}
          whileTap={{ scale: 0.88 }}
          className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border border-[#333] transition-all disabled:opacity-30"
          style={{ background: (!isBusy && (value.trim() || files.length)) ? 'linear-gradient(135deg,#e91e8c,#c2185b)' : '#1a1a1a' }}>
          <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: (!isBusy && (value.trim() || files.length)) ? '#fff' : '#555' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>
      </form>
    </div>
  );
};

export default ChatInput;
