import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { COUPLE_CONFIG } from '../config/music';

interface ReplySheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_REPLIES = [
  'Maaf kiya is baar 😌 Par double Dairy Milk aur golgappe yaad rakhna!',
  'Chalo maan gayi ❤️ Ab jaldi milo aur ice cream khilao 🍨',
  'Itna pyaar se manaya to gussa kaise rakhun 🥺 Love you!',
];

export function ReplySheet({ isOpen, onClose }: ReplySheetProps) {
  const [message, setMessage] = useState(PRESET_REPLIES[0]);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#2B1B1E]/45 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reply-sheet-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl border border-[#EFE0D8] bg-[#FFFBF7] p-5 shadow-2xl sm:rounded-3xl"
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#E6D5CD] sm:hidden" aria-hidden="true" />

        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 id="reply-sheet-title" className="font-display text-xl font-semibold text-[#2B1B1E]">
              {COUPLE_CONFIG.senderShortName} ko reply bhejo
            </h3>
            <p className="text-xs text-[#7A5C61]">Ek sweet message choose karo ya khud likho</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#7A5C61] hover:bg-[#FFF0EE] hover:text-[#2B1B1E]"
            aria-label="Close reply drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          {PRESET_REPLIES.map((preset) => {
            const active = message === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setMessage(preset)}
                className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${
                  active
                    ? 'border-[#D9385A] bg-[#FFF0EE] font-medium text-[#2B1B1E]'
                    : 'border-[#EFE0D8] bg-white text-[#594146] hover:bg-[#FFF8F4]'
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>

        <div className="mt-3">
          <label htmlFor="custom-reply-box" className="sr-only">
            Reply message
          </label>
          <textarea
            id="custom-reply-box"
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full resize-none rounded-2xl border border-[#E6D5CD] bg-white px-3.5 py-2.5 text-sm text-[#2B1B1E] focus:border-[#D9385A] focus:outline-none"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl border border-[#EFE0D8] bg-white px-4 text-xs font-semibold text-[#2B1B1E] transition-colors hover:bg-[#FFF0EE]"
          >
            {copied ? <Check className="h-4 w-4 text-[#2E9B63]" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied!' : 'Copy reply'}</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl bg-[#1D8F52] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#177744]"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>WhatsApp karo</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
