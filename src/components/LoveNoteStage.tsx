import { motion } from 'motion/react';
import { ArrowRight, Heart } from 'lucide-react';
import { COUPLE_CONFIG } from '../config/music';

interface LoveNoteStageProps {
  onNext: () => void;
}

export function LoveNoteStage({ onNext }: LoveNoteStageProps) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-6 py-2">
      <div className="text-center">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#2B1B1E] sm:text-3xl">
          Ek cheez aur...
        </h2>
        <p className="mt-1 text-xs text-[#7A5C61]">Dil se kuch likha hai</p>
      </div>

      {/* Parchment Note Card */}
      <motion.div
        initial={{ opacity: 0, y: 14, rotate: -0.6 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="parchment-surface relative mx-auto w-full rounded-3xl border border-[#EBDAC7] p-6 shadow-[0_14px_34px_-16px_rgba(92,54,28,0.22)] sm:p-7"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-medium text-[#7A5C61]">
            For {COUPLE_CONFIG.recipientFullName}
          </span>
          <Heart className="h-4 w-4 fill-[#D9385A] text-[#D9385A]" />
        </div>

        <blockquote className="font-display text-lg leading-relaxed text-[#2B1B1E] sm:text-xl">
          “Galti meri thi, maan liya. Tumhare bina har pal adhoora lagta hai,{' '}
          {COUPLE_CONFIG.recipientShortName}. Ab gussa chhodo aur ek pyari si smile do na 🥹”
        </blockquote>

        <p className="mt-6 text-right text-sm font-semibold text-[#7A5C61]">
          — {COUPLE_CONFIG.senderFullName}
        </p>
      </motion.div>

      <button
        type="button"
        onClick={onNext}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2B1B1E] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#3F292D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#2B1B1E]"
      >
        <span>Aage chalo</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
