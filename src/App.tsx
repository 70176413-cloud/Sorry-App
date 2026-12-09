import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Heart } from 'lucide-react';
import { COUPLE_CONFIG } from './config/music';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { EnvelopeStage } from './components/EnvelopeStage';
import { AngerLevel, MoodCheckStage } from './components/MoodCheckStage';
import { ManaoMissionStage } from './components/ManaoMissionStage';
import { LoveNoteStage } from './components/LoveNoteStage';
import { ForgiveQuestionStage } from './components/ForgiveQuestionStage';
import { CertificateStage } from './components/CertificateStage';

type Stage = 'envelope' | 'mood' | 'mission' | 'note' | 'question' | 'certificate';

const STAGE_ORDER: Stage[] = ['envelope', 'mood', 'mission', 'note', 'question', 'certificate'];

const CHAPTER_LABELS: Record<Stage, string> = {
  envelope: 'Kuch aaya hai',
  mood: 'Kitna gussa ho?',
  mission: 'Manao mission',
  note: 'Dil ki baat',
  question: 'Maaf kiya?',
  certificate: 'Maafi Certificate',
};

export default function App() {
  const [stage, setStage] = useState<Stage>('envelope');
  const [initialAngerPercent, setInitialAngerPercent] = useState<number>(100);
  const [_angerLevel, setAngerLevel] = useState<AngerLevel>('very');

  const { startMusic, highlightSong } = useBackgroundMusic();

  const stageIndex = STAGE_ORDER.indexOf(stage);
  const progressRatio = ((stageIndex + 1) / STAGE_ORDER.length) * 100;

  const handleOpenEnvelope = () => {
    startMusic();
    setStage('mood');
  };

  const handleSelectMood = (level: AngerLevel, initialPercent: number) => {
    setAngerLevel(level);
    setInitialAngerPercent(initialPercent);
    setStage('mission');
  };

  const handleBack = () => {
    if (stageIndex > 0) {
      setStage(STAGE_ORDER[stageIndex - 1]);
    }
  };

  const handleReplay = () => {
    setStage('envelope');
  };

  return (
    <div className="relative min-h-[100dvh] bg-[radial-gradient(circle_at_top,_#FFEBE8_0%,_#FFFBF7_48%,_#FDF6F0_100%)] text-[#2B1B1E]">
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-8">
        {/* Desktop Companion Panel (Hidden on mobile to keep pure mobile interface) */}
        <aside className="hidden lg:col-span-5 lg:flex lg:flex-col lg:gap-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#7A5C61]">
              {COUPLE_CONFIG.senderFullName} · {COUPLE_CONFIG.recipientFullName}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-tight tracking-tight text-[#2B1B1E]">
              Ek chhota sa manao surprise
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#7A5C61]">
              Jab gussa zyada ho aur words kam pad jayein, tab ye pyara sa safar sirf{' '}
              {COUPLE_CONFIG.recipientShortName} ke liye.
            </p>
          </div>

          <div className="rounded-3xl border border-[#EFE0D8] bg-white/85 p-5 shadow-xs">
            <p className="text-xs font-semibold text-[#7A5C61]">Safar ke steps</p>
            <ol className="mt-3.5 flex flex-col gap-2.5">
              {STAGE_ORDER.map((s, idx) => {
                const isCurrent = s === stage;
                const isVisited = idx < stageIndex;
                return (
                  <li key={s}>
                    <button
                      type="button"
                      disabled={!isVisited && !isCurrent}
                      onClick={() => isVisited && setStage(s)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        isCurrent
                          ? 'bg-[#FFF0EE] font-semibold text-[#D9385A]'
                          : isVisited
                            ? 'text-[#2B1B1E] hover:bg-[#FFF8F4]'
                            : 'cursor-default text-[#A68B90]'
                      }`}
                    >
                      <span>
                        0{idx + 1}. {CHAPTER_LABELS[s]}
                      </span>
                      {isCurrent && <Heart className="h-3.5 w-3.5 fill-current" />}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

        </aside>

        {/* Primary Mobile-First Interactive Stage */}
        <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col px-4 pb-6 pt-3 sm:px-5 lg:col-span-7 lg:max-w-[460px] lg:flex-none lg:rounded-[32px] lg:border lg:border-[#EFE0D8] lg:bg-[#FFFBF7]/95 lg:p-6 lg:shadow-[0_24px_60px_-24px_rgba(43,27,30,0.16)]">
          {/* Compact Top Bar — ultra clean on opening envelope */}
          {stage !== 'envelope' ? (
            <header className="flex flex-col gap-2.5">
              <div className="flex h-11 items-center justify-between gap-3">
                {stageIndex > 0 && stage !== 'certificate' ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex min-h-[44px] min-w-[44px] -ml-2 items-center justify-center rounded-xl text-[#7A5C61] transition-colors hover:bg-[#FFF0EE] hover:text-[#2B1B1E] focus-visible:outline-2 focus-visible:outline-[#D9385A]"
                    aria-label="Go back"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                ) : (
                  <div className="w-9" aria-hidden="true" />
                )}

                <div className="flex items-center gap-1.5 text-xs font-medium text-[#7A5C61]">
                  <span>{COUPLE_CONFIG.senderShortName}</span>
                  <Heart className="h-3 w-3 fill-[#D9385A] text-[#D9385A]" />
                  <span>{COUPLE_CONFIG.recipientShortName}</span>
                </div>

                <span className="w-9 text-right text-[11px] font-medium tabular-nums text-[#7A5C61]">
                  {stageIndex + 1}/{STAGE_ORDER.length}
                </span>
              </div>

              {/* Subtle hairline progress bar */}
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#F3E4DF]">
                <motion.div
                  className="h-full rounded-full bg-[#D9385A]"
                  initial={false}
                  animate={{ width: `${progressRatio}%` }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </header>
          ) : (
            <header className="flex h-9 items-center justify-center">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#7A5C61]">
                <span>{COUPLE_CONFIG.senderShortName}</span>
                <Heart className="h-3 w-3 fill-[#D9385A] text-[#D9385A]" />
                <span>{COUPLE_CONFIG.recipientShortName}</span>
              </div>
            </header>
          )}

          {/* Animated Stage Canvas */}
          <div className="mt-2 flex flex-1 flex-col lg:min-h-[540px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col"
              >
                {stage === 'envelope' && (
                  <EnvelopeStage
                    onSealBreak={startMusic}
                    onContinue={handleOpenEnvelope}
                  />
                )}
                {stage === 'mood' && <MoodCheckStage onSelectMood={handleSelectMood} />}
                {stage === 'mission' && (
                  <ManaoMissionStage
                    initialPercent={initialAngerPercent}
                    onSongGiftOpened={highlightSong}
                    onComplete={() => setStage('note')}
                  />
                )}
                {stage === 'note' && <LoveNoteStage onNext={() => setStage('question')} />}
                {stage === 'question' && (
                  <ForgiveQuestionStage onForgive={() => setStage('certificate')} />
                )}
                {stage === 'certificate' && <CertificateStage onReplay={handleReplay} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
