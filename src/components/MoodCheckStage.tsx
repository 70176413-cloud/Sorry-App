import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { CharacterAvatar } from './Illustrations';
import { COUPLE_CONFIG } from '../config/music';

export type AngerLevel = 'very' | 'little' | 'acting';

interface MoodCheckStageProps {
  onSelectMood: (level: AngerLevel, initialPercent: number) => void;
}

const MOOD_OPTIONS: {
  id: AngerLevel;
  label: string;
  hint: string;
  initialPercent: number;
  reaction: string;
}[] = [
  {
    id: 'very',
    label: 'Bahut zyada',
    hint: 'Bilkul baat nahi karni abhi',
    initialPercent: 100,
    reaction: 'Uff 🤭 Mission mushkil hai, par chalo.',
  },
  {
    id: 'little',
    label: 'Thoda sa',
    hint: 'Manane ki koshish to banti hai',
    initialPercent: 80,
    reaction: 'Chalo, pyaar se manana shuru karte hain 😌',
  },
  {
    id: 'acting',
    label: 'Bas acting kar rahe hain',
    hint: 'Thodi si attention chahiye thi',
    initialPercent: 60,
    reaction: 'Haha pakdi gayi! Phir bhi treats to pakki hain 😉',
  },
];

export function MoodCheckStage({ onSelectMood }: MoodCheckStageProps) {
  const [picked, setPicked] = useState<AngerLevel | null>(null);

  const selectedOption = MOOD_OPTIONS.find((opt) => opt.id === picked);

  const handlePick = (opt: (typeof MOOD_OPTIONS)[number]) => {
    setPicked(opt.id);
    window.setTimeout(() => {
      onSelectMood(opt.id, opt.initialPercent);
    }, 650);
  };

  return (
    <div className="flex flex-1 flex-col justify-between gap-5 py-2">
      <div className="text-center">
        <p className="text-xs font-medium text-[#7A5C61]">
          {COUPLE_CONFIG.senderShortName} puch raha hai
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#2B1B1E] sm:text-3xl">
          Sach batao, kitna gussa ho?
        </h2>
      </div>

      {/* Expressive Character + Sorry bubble */}
      <div className="relative mx-auto flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <CharacterAvatar mood={picked === 'acting' ? 'softening' : 'angry'} className="h-32 w-32" />
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[#EFE0D8] bg-white px-3 py-1 text-xs font-medium text-[#2B1B1E] shadow-sm"
          >
            sorry 🥺
          </motion.div>
        </motion.div>
      </div>

      {/* Touch-friendly options in natural thumb reach */}
      <div className="flex flex-col gap-3">
        {MOOD_OPTIONS.map((opt) => {
          const isSelected = picked === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handlePick(opt)}
              disabled={picked !== null}
              className={`flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#D9385A] ${
                isSelected
                  ? 'border-[#D9385A] bg-[#FFF0EE] shadow-sm'
                  : 'border-[#EFE0D8] bg-white hover:border-[#E2C6BD] hover:bg-[#FFF9F6]'
              }`}
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#2B1B1E]">{opt.label}</p>
                <p className="mt-0.5 text-xs text-[#7A5C61]">{opt.hint}</p>
              </div>
              <ChevronRight
                className={`h-4.5 w-4.5 shrink-0 transition-transform ${
                  isSelected ? 'translate-x-0.5 text-[#D9385A]' : 'text-[#A68B90]'
                }`}
              />
            </button>
          );
        })}

        <p className="min-h-[24px] pt-1 text-center text-xs font-medium text-[#7A5C61]">
          {selectedOption ? selectedOption.reaction : 'Uff 🤭 Mission mushkil hai, par chalo.'}
        </p>
      </div>
    </div>
  );
}
