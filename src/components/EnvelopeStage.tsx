import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart } from 'lucide-react';
import { COUPLE_CONFIG } from '../config/music';

interface EnvelopeStageProps {
  onSealBreak: () => void;
  onContinue: () => void;
}

const AMBIENT_HEARTS = [
  { id: 1, left: '12%', delay: 0, duration: 5.5, size: 12 },
  { id: 2, left: '28%', delay: 1.4, duration: 6.2, size: 10 },
  { id: 3, left: '72%', delay: 0.7, duration: 5.8, size: 13 },
  { id: 4, left: '86%', delay: 2.1, duration: 6.5, size: 11 },
];

const SEAL_BURST = [
  { id: 1, x: -58, y: -44, rotate: -22, color: '#D9385A' },
  { id: 2, x: 56, y: -48, rotate: 24, color: '#E86C86' },
  { id: 3, x: -72, y: 12, rotate: -35, color: '#E8A849' },
  { id: 4, x: 74, y: 14, rotate: 30, color: '#D9385A' },
  { id: 5, x: -24, y: -74, rotate: -10, color: '#E8A849' },
  { id: 6, x: 26, y: -72, rotate: 14, color: '#E86C86' },
];

export function EnvelopeStage({ onSealBreak, onContinue }: EnvelopeStageProps) {
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'revealed'>('sealed');

  const handleBreakSeal = () => {
    if (phase !== 'sealed') return;
    onSealBreak();
    setPhase('opening');
    window.setTimeout(() => {
      setPhase('revealed');
    }, 880);
  };

  return (
    <div className="relative flex flex-1 flex-col justify-between overflow-hidden py-2">
      {/* Subtle ambient drifting hearts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {AMBIENT_HEARTS.map((item) => (
          <motion.div
            key={item.id}
            style={{ left: item.left }}
            initial={{ y: 420, opacity: 0 }}
            animate={{ y: -40, opacity: [0, 0.35, 0.25, 0] }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="absolute"
          >
            <Heart
              className="fill-[#E87A90] text-[#E87A90]"
              style={{ width: item.size, height: item.size }}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {phase !== 'revealed' ? (
          <motion.div
            key="envelope-view"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-1 flex-col justify-between gap-6 py-2"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="my-auto flex flex-col items-center text-center"
            >
              <p className="text-xs font-medium tracking-wide text-[#7A5C61]">
                {COUPLE_CONFIG.recipientFullName} ke liye
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#2B1B1E] sm:text-4xl">
                Kuch aaya hai
              </h1>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#7A5C61]">
                {COUPLE_CONFIG.senderShortName} ne pyaar se bheja hai. Seal todo aur dekho.
              </p>

              {/* Animated Floating Kraft Envelope */}
              <motion.button
                type="button"
                onClick={handleBreakSeal}
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={
                  phase === 'sealed'
                    ? { opacity: 1, y: [0, -6, 0], scale: 1 }
                    : { opacity: 1, y: 0, scale: 1.03 }
                }
                transition={
                  phase === 'sealed'
                    ? {
                        opacity: { duration: 0.5 },
                        scale: { duration: 0.5 },
                        y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                      }
                    : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                }
                whileTap={{ scale: 0.97 }}
                aria-label="Wax seal todo aur letter kholo"
                className="group relative mt-9 w-full max-w-[304px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9385A]"
              >
                {/* Magic Seal Burst Particles */}
                {phase === 'opening' &&
                  SEAL_BURST.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ opacity: 1, scale: 0.4, x: 0, y: 0, rotate: 0 }}
                      animate={{ opacity: 0, scale: 1.15, x: p.x, y: p.y, rotate: p.rotate }}
                      transition={{ duration: 0.72, ease: 'easeOut' }}
                      className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    >
                      <Heart className="h-4 w-4 fill-current" style={{ color: p.color }} />
                    </motion.span>
                  ))}

                <div className="kraft-surface relative aspect-[1.48/1] w-full overflow-visible rounded-2xl border border-[#CEA073] shadow-[0_22px_46px_-14px_rgba(92,54,28,0.3)]">
                  {/* Rising Magical Letter Card inside Envelope */}
                  <motion.div
                    initial={{ y: 12, opacity: 0.8, scale: 0.95 }}
                    animate={
                      phase === 'opening'
                        ? { y: -64, opacity: 1, scale: 1.02 }
                        : { y: 12, opacity: 0.8, scale: 0.95 }
                    }
                    transition={{ delay: phase === 'opening' ? 0.22 : 0, duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                    className="parchment-surface absolute inset-x-4 top-2 z-10 flex h-28 flex-col items-center justify-center rounded-xl border border-[#EADBC8] p-3 text-center shadow-md"
                  >
                    <Heart className="h-5 w-5 fill-[#D9385A] text-[#D9385A]" />
                    <p className="mt-1.5 font-display text-xs font-medium text-[#2B1B1E]">
                      {COUPLE_CONFIG.senderShortName} ki taraf se...
                    </p>
                  </motion.div>

                  {/* Envelope Body & Folds */}
                  <div className="relative h-full w-full overflow-hidden rounded-2xl">
                    <svg
                      viewBox="0 0 300 202"
                      className="pointer-events-none relative z-20 h-full w-full"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <polygon points="0,0 150,108 0,202" fill="#D5A679" opacity="0.6" />
                      <polygon points="300,0 150,108 300,202" fill="#CC9C6E" opacity="0.65" />
                      <polygon points="0,202 150,94 300,202" fill="#DFB286" />
                      <path d="M0,202 L150,94 L300,202" fill="none" stroke="#C59363" strokeWidth="1.5" />
                    </svg>
                  </div>

                  {/* 3D Animated Top Flap */}
                  <motion.div
                    animate={
                      phase === 'opening'
                        ? { rotateX: 168, opacity: 0.2 }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'top center' }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56%]"
                  >
                    <svg
                      viewBox="0 0 300 113"
                      className="h-full w-full drop-shadow-sm"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <polygon points="0,0 300,0 150,113" fill="#E8BE93" />
                      <path d="M0,0 L150,113 L300,0" fill="none" stroke="#C99869" strokeWidth="1.5" />
                    </svg>
                  </motion.div>

                  {/* Beating Crimson Wax Seal */}
                  <motion.div
                    animate={
                      phase === 'opening'
                        ? { scale: 1.45, opacity: 0, rotate: -18 }
                        : { scale: [1, 1.07, 1] }
                    }
                    transition={
                      phase === 'opening'
                        ? { duration: 0.32, ease: 'easeOut' }
                        : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="absolute left-1/2 top-[52%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#DE3B5C] via-[#C32344] to-[#981833] shadow-[0_8px_18px_rgba(148,22,49,0.45),inset_0_2px_4px_rgba(255,255,255,0.3)] ring-4 ring-[#B01F3E]/35"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F597AA]/45">
                      <Heart className="h-5 w-5 fill-[#FFE9EE] text-[#FFE9EE]" />
                    </div>
                  </motion.div>
                </div>
              </motion.button>
            </motion.div>

            {/* Primary CTA */}
            <div className="pb-1 text-center">
              <button
                type="button"
                onClick={handleBreakSeal}
                className="inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#D9385A] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#D9385A]/20 transition-all hover:bg-[#B52645] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9385A]"
              >
                <span>Seal pe tap karo</span>
              </button>
            </div>
          </motion.div>
        ) : (
          /* Magic Unfolded Dedication Letter View */
          <motion.div
            key="magic-letter-view"
            initial={{ opacity: 0, y: 34, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-1 flex-col justify-between gap-6 py-2"
          >
            <div className="my-auto">
              <div className="parchment-surface relative mx-auto w-full rounded-[28px] border border-[#EAD6C2] px-6 py-8 text-center shadow-[0_20px_50px_-18px_rgba(92,54,28,0.25)]">
                {/* Pyara sa Animated Heart */}
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.14, 1, 1.09, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#FFE8ED] shadow-[0_8px_24px_rgba(217,56,90,0.2)]"
                  >
                    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-label="Pyara sa heart">
                      <defs>
                        <linearGradient id="magicHeartGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#F25477" />
                          <stop offset="100%" stopColor="#C42246" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M32 54 C32 54, 10 40, 10 23.5 C10 15.5, 16.2 10, 23 10 C27.4 10, 30.5 12.4, 32 15.4 C33.5 12.4, 36.6 10, 41 10 C47.8 10, 54 15.5, 54 23.5 C54 40, 32 54, 32 54 Z"
                        fill="url(#magicHeartGrad)"
                      />
                      <path
                        d="M18 19 C16 21, 16 25, 17 27"
                        stroke="#FFD6DF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </motion.div>

                  {/* Tiny orbiting mini hearts */}
                  <motion.span
                    animate={{ y: [-2, -8, -2], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -right-1 top-1"
                    aria-hidden="true"
                  >
                    <Heart className="h-4 w-4 fill-[#D9385A] text-[#D9385A]" />
                  </motion.span>
                  <motion.span
                    animate={{ y: [0, -7, 0], opacity: [0.5, 0.95, 0.5] }}
                    transition={{ duration: 2.5, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-2 -left-1"
                    aria-hidden="true"
                  >
                    <Heart className="h-3.5 w-3.5 fill-[#E88398] text-[#E88398]" />
                  </motion.span>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.4 }}
                  className="mt-4 text-xs font-semibold tracking-wide text-[#D9385A]"
                >
                  {COUPLE_CONFIG.recipientFullName} ke liye
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.45 }}
                  className="mt-2 font-display text-2xl font-semibold leading-snug text-[#2B1B1E] sm:text-[26px]"
                >
                  Ye aapke {COUPLE_CONFIG.senderShortName} ne aapke liye banaya hai
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.45 }}
                  className="mt-3.5 text-sm leading-relaxed text-[#594146] sm:text-[15px]"
                >
                  Aap naraz hain mujh se, to chalein main aapko manata hoon ❤️
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  className="mt-5 font-display text-sm font-medium italic text-[#7A5C61]"
                >
                  — Aapka {COUPLE_CONFIG.senderFullName}
                </motion.p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.4 }}
              className="pb-1 text-center"
            >
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex min-h-[50px] w-full max-w-xs items-center justify-center gap-2 rounded-2xl bg-[#D9385A] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#D9385A]/25 transition-all hover:bg-[#B52645] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9385A]"
              >
                <span>Chalein, manao mujhe</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
