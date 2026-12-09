import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { COUPLE_CONFIG } from '../config/music';
import { CharacterAvatar } from './Illustrations';

interface ForgiveQuestionStageProps {
  onForgive: () => void;
}

const PLEADING_LINES = [
  `${COUPLE_CONFIG.senderShortName} ko jawab ka intezaar hai 🥺`,
  'Arey pakka? Ek baar phir soch lo 🥺',
  'Double Dairy Milk aur extra golgappe pakke! 🍫',
  'Itna bhi kya gussa, please maan jao na 💕',
  'Ab to bas Haan hi bacha hai 😌',
];

const NO_OFFSETS = [
  { x: 0, y: 0 },
  { x: 24, y: -22 },
  { x: -32, y: 18 },
  { x: 28, y: 20 },
  { x: -20, y: -18 },
];

export function ForgiveQuestionStage({ onForgive }: ForgiveQuestionStageProps) {
  const [noAttempts, setNoAttempts] = useState(0);

  const handleNoTap = () => {
    setNoAttempts((prev) => prev + 1);
  };

  const offset = NO_OFFSETS[noAttempts % NO_OFFSETS.length];
  const promptText = PLEADING_LINES[Math.min(noAttempts, PLEADING_LINES.length - 1)];
  const yesScale = Math.min(1 + noAttempts * 0.06, 1.24);
  const noScale = Math.max(1 - noAttempts * 0.08, 0.72);

  return (
    <div className="flex flex-1 flex-col justify-between gap-6 py-2">
      <div className="text-center">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#2B1B1E] sm:text-3xl">
          To... maaf kiya?
        </h2>
        <p className="mt-1.5 min-h-[20px] text-xs font-medium text-[#7A5C61]">{promptText}</p>
      </div>

      {/* Pleading Character */}
      <div className="mx-auto flex flex-col items-center">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CharacterAvatar mood="pleading" className="h-36 w-36" />
        </motion.div>
      </div>

      {/* Thumb-Zone Decision Buttons */}
      <div className="grid grid-cols-2 items-center gap-3 pt-2">
        <motion.button
          type="button"
          onClick={onForgive}
          animate={{ scale: yesScale }}
          whileTap={{ scale: yesScale * 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#D9385A] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#D9385A]/25 hover:bg-[#B52645] focus-visible:outline-2 focus-visible:outline-[#D9385A]"
        >
          <span>Haan</span>
          <Heart className="h-4 w-4 fill-current" />
        </motion.button>

        <motion.button
          type="button"
          onClick={handleNoTap}
          animate={{ x: offset.x, y: offset.y, scale: noScale }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="flex min-h-[52px] w-full items-center justify-center rounded-2xl border border-[#EFE0D8] bg-white px-5 py-3 text-sm font-semibold text-[#7A5C61] shadow-xs hover:bg-[#FFF8F4] focus-visible:outline-2 focus-visible:outline-[#7A5C61]"
        >
          <span>Nahi 😤</span>
        </motion.button>
      </div>
    </div>
  );
}
