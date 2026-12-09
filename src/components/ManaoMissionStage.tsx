import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { COUPLE_CONFIG } from '../config/music';
import { CharacterAvatar, CharacterMood, GiftBoxGraphic, GiftRevealGraphic, GiftType } from './Illustrations';

interface ManaoMissionStageProps {
  initialPercent: number;
  onSongGiftOpened: () => void;
  onComplete: () => void;
}

interface GiftItem {
  id: GiftType;
  title: string;
  reaction: string;
}

const GIFTS: GiftItem[] = [
  {
    id: 'chocolate',
    title: 'Dairy Milk',
    reaction: 'Thodi si sweetness meri taraf se 🍫',
  },
  {
    id: 'golgappe',
    title: 'Golgappe',
    reaction: 'Golgappe 🤤 Ab to haso',
  },
  {
    id: 'song',
    title: 'Sorry wala gaana',
    reaction: 'Besura hai, par dil se 🎶',
  },
  {
    id: 'icecream',
    title: 'Ice cream',
    reaction: 'Ice cream... gussa game over 🍨',
  },
];

export function ManaoMissionStage({
  initialPercent,
  onSongGiftOpened,
  onComplete,
}: ManaoMissionStageProps) {
  const [openedIds, setOpenedIds] = useState<GiftType[]>([]);
  const [lastReaction, setLastReaction] = useState<string>(
    'Ek ek box kholo, dekhte hain gussa kab pighalta hai'
  );

  const openedCount = openedIds.length;
  const allOpened = openedCount === GIFTS.length;

  const currentPercent = useMemo(() => {
    if (allOpened) return 0;
    const step = initialPercent / GIFTS.length;
    return Math.max(0, Math.round(initialPercent - openedCount * step));
  }, [initialPercent, openedCount, allOpened]);

  const avatarMood: CharacterMood = useMemo(() => {
    if (allOpened || currentPercent === 0) return 'happy';
    if (openedCount === 0) return 'angry';
    if (openedCount === 1) return 'skeptical';
    return 'softening';
  }, [allOpened, currentPercent, openedCount]);

  const handleOpenGift = (gift: GiftItem) => {
    if (openedIds.includes(gift.id)) return;
    setOpenedIds((prev) => [...prev, gift.id]);
    setLastReaction(gift.reaction);
    if (gift.id === 'song') {
      onSongGiftOpened();
    }
  };

  const meterColor =
    currentPercent === 0
      ? 'bg-[#2E9B63]'
      : currentPercent <= 40
        ? 'bg-[#E57373]'
        : 'bg-[#D9385A]';

  return (
    <div className="flex flex-1 flex-col justify-between gap-4 py-1">
      {/* Header + Gussa-meter */}
      <div>
        <div className="text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#2B1B1E] sm:text-3xl">
            Manao mission
          </h2>
          <p className="mt-1 text-xs text-[#7A5C61]">
            {COUPLE_CONFIG.senderShortName} ne manane ke liye ye bheja hai. Ek ek kholo.
          </p>
        </div>

        <div className="mt-3.5 rounded-2xl border border-[#EFE0D8] bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#7A5C61]">Gussa-meter</span>
            <span className="tabular-nums text-[#2B1B1E]">{currentPercent}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#F5E7E3]">
            <motion.div
              className={`h-full rounded-full ${meterColor}`}
              initial={false}
              animate={{ width: `${currentPercent}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>

      {/* Live Character Reaction */}
      <div className="flex flex-col items-center text-center">
        <motion.div
          key={avatarMood}
          initial={{ scale: 0.94, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          <CharacterAvatar mood={avatarMood} className="h-24 w-24" />
        </motion.div>
        <p className="mt-1.5 min-h-[20px] text-xs font-medium text-[#D9385A]">{lastReaction}</p>
      </div>

      {/* 2x2 Gift Boxes Grid */}
      <div className="grid grid-cols-2 gap-3">
        {GIFTS.map((gift) => {
          const isOpen = openedIds.includes(gift.id);
          return (
            <motion.button
              key={gift.id}
              type="button"
              onClick={() => handleOpenGift(gift)}
              whileTap={!isOpen ? { scale: 0.96 } : undefined}
              disabled={isOpen}
              className={`flex min-h-[116px] flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#D9385A] ${
                isOpen
                  ? 'border-[#EFE0D8] bg-white shadow-xs'
                  : 'cursor-pointer border-[#F2D3DA] bg-[#FFF5F7] hover:border-[#E7AEBC] hover:bg-[#FFEBF0]'
              }`}
              aria-label={isOpen ? `${gift.title} opened` : `Open gift box`}
            >
              {isOpen ? (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="flex flex-col items-center gap-1"
                >
                  <GiftRevealGraphic type={gift.id} className="h-14 w-14" />
                  <span className="text-xs font-semibold text-[#2B1B1E]">{gift.title}</span>
                </motion.div>
              ) : (
                <>
                  <GiftBoxGraphic className="h-14 w-14" />
                  <span className="text-xs font-medium text-[#7A5C61]">tap</span>
                </>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="pt-1">
        {allOpened ? (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            type="button"
            onClick={onComplete}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#D9385A] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#D9385A]/20 transition-all hover:bg-[#B52645] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#D9385A]"
          >
            <span>Ek cheez aur</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        ) : (
          <p className="py-2 text-center text-xs text-[#7A5C61]">
            <span className="tabular-nums font-semibold text-[#2B1B1E]">{GIFTS.length - openedCount}</span>{' '}
            {GIFTS.length - openedCount === 1 ? 'gift aur bacha hai' : 'gifts aur bache hain'}
          </p>
        )}
      </div>
    </div>
  );
}
