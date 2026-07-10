"use client";
import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EMOJIS = [
  ['😊','😂','🥰','😍','🤩','😎','🤔','😅','😁','🙏'],
  ['👍','👎','❤️','🔥','✅','⭐','🎉','🚀','💯','✨'],
  ['💼','🌟','💡','📱','🖥️','🛡️','🤝','📞','📧','🎯'],
  ['👋','🤜','💪','🧠','🎨','🖌️','📊','🔗','⚡','🌐'],
];

interface Props {
  open: boolean;
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

const EmojiPicker = ({ open, onSelect, onClose }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.96 }}
          transition={{ duration: 0.14 }}
          className="absolute bottom-full left-0 mb-2 bg-[#161616] border border-[#2a2a2a] rounded-2xl shadow-2xl p-2 z-50"
          style={{ width: 220 }}
        >
          {EMOJIS.map((row, ri) => (
            <div key={ri} className="flex gap-0.5">
              {row.map(em => (
                <button key={em} onClick={() => onSelect(em)}
                  className="w-[19px] h-[19px] flex items-center justify-center rounded-lg text-[14px] hover:bg-white/10 transition-colors leading-none"
                  title={em}
                >
                  {em}
                </button>
              ))}
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EmojiPicker;
