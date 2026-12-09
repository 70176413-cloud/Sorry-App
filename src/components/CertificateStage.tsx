import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw, Send } from 'lucide-react';
import { COUPLE_CONFIG } from '../config/music';
import { CharacterAvatar } from './Illustrations';
import { ReplySheet } from './ReplySheet';

interface CertificateStageProps {
  onReplay: () => void;
}

const CELEBRATION_PARTICLES = [
  { id: 1, x: -110, y: -40, delay: 0.05, color: '#D9385A' },
  { id: 2, x: 115, y: -32, delay: 0.12, color: '#E8A849' },
  { id: 3, x: -75, y: -78, delay: 0.18, color: '#E87A90' },
  { id: 4, x: 82, y: -82, delay: 0.08, color: '#D9385A' },
  { id: 5, x: -125, y: 24, delay: 0.22, color: '#E8A849' },
  { id: 6, x: 122, y: 18, delay: 0.26, color: '#E87A90' },
];

export function CertificateStage({ onReplay }: CertificateStageProps) {
  const [replyOpen, setReplyOpen] = useState(false);

  return (
    <div className="relative flex flex-1 flex-col justify-between gap-5 py-1">
      {/* Joyful Character + Subtle Celebration Hearts */}
      <div className="relative mx-auto flex flex-col items-center pt-1">
        {CELEBRATION_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.05, 0.85],
              x: p.x,
              y: p.y - 18,
            }}
            transition={{
              duration: 2.4,
              delay: p.delay,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute top-10"
            aria-hidden="true"
          >
            <Heart className="h-3.5 w-3.5 fill-current" style={{ color: p.color }} />
          </motion.span>
        ))}

        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <CharacterAvatar mood="celebrating" className="h-28 w-28" />
        </motion.div>
      </div>

      {/* Official Maafi Certificate */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="parchment-surface relative rounded-3xl border border-[#E7D4BF] p-5 shadow-[0_16px_38px_-16px_rgba(92,54,28,0.22)]"
      >
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#9A7A68] uppercase">
          Maafi Certificate
        </p>

        <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#2B1B1E]">
          {COUPLE_CONFIG.senderFullName} ko maaf kiya gaya
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-[#594146]">
          “...is baar 😌 Agli baar double chocolate aur extra golgappe lagenge.”
        </p>

        <div className="mt-5 flex items-end justify-between border-t border-[#EAD9C7] pt-3.5">
          <div>
            <p className="text-xs text-[#7A5C61]">Signed with love</p>
            <p className="mt-0.5 font-display text-base font-semibold text-[#2B1B1E]">
              — {COUPLE_CONFIG.recipientFullName}
            </p>
          </div>

          {/* Wax-style Stamp */}
          <motion.div
            initial={{ scale: 1.5, opacity: 0, rotate: -18 }}
            animate={{ scale: 1, opacity: 1, rotate: -8 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 16 }}
            className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-[#D9385A] bg-[#FFF0EE] text-[#D9385A] shadow-xs"
          >
            <span className="text-[10px] font-bold tracking-wider">MAAF</span>
            <Check className="h-4 w-4 stroke-[2.8]" />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Action Buttons */}
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => setReplyOpen(true)}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2B1B1E] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#3F292D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#2B1B1E]"
        >
          <Send className="h-4 w-4" />
          <span>Reply bhejo</span>
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-[#EFE0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#7A5C61] transition-colors hover:bg-[#FFF8F4] hover:text-[#2B1B1E] focus-visible:outline-2 focus-visible:outline-[#D9385A]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Phir se dekho</span>
        </button>
      </div>

      <ReplySheet isOpen={replyOpen} onClose={() => setReplyOpen(false)} />
    </div>
  );
}
