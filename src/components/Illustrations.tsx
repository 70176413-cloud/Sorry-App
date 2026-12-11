import React from 'react';

export type CharacterMood =
  | 'angry'
  | 'skeptical'
  | 'softening'
  | 'happy'
  | 'pleading'
  | 'celebrating';

interface CharacterAvatarProps {
  mood: CharacterMood;
  className?: string;
}

export function CharacterAvatar({ mood, className = 'w-28 h-28' }: CharacterAvatarProps) {
  if (mood === 'pleading') {
    return (
      <svg viewBox="0 0 160 160" className={className} role="img" aria-label="Partner pleading sweetly">
        <defs>
          <radialGradient id="pleadBg" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFF0EE" />
            <stop offset="100%" stopColor="#F9DFD9" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="80" r="76" fill="url(#pleadBg)" />
        {/* Shoulders / Warm shirt */}
        <path d="M36 146 C38 118, 56 110, 80 110 C104 110, 122 118, 124 146 Z" fill="#3E5673" />
        <path d="M68 110 L80 122 L92 110" fill="#F6CBB4" />
        {/* Neck */}
        <rect x="72" y="96" width="16" height="18" rx="8" fill="#F2BE9F" />
        {/* Ears */}
        <circle cx="48" cy="74" r="8" fill="#F2BE9F" />
        <circle cx="112" cy="74" r="8" fill="#F2BE9F" />
        {/* Face */}
        <path d="M50 64 C50 42, 110 42, 110 64 C110 92, 97 104, 80 104 C63 104, 50 92, 50 64 Z" fill="#F7CBB0" />
        {/* Hair */}
        <path
          d="M46 66 C44 40, 62 28, 82 28 C104 28, 118 42, 114 66 C108 54, 98 48, 86 48 C74 48, 66 56, 56 54 C50 53, 48 60, 46 66 Z"
          fill="#322224"
        />
        <path d="M66 35 C74 28, 92 29, 98 37" stroke="#4D373A" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Pleading tilted eyebrows */}
        <path d="M58 63 Q64 58 71 61" stroke="#2D1C1E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M102 63 Q96 58 89 61" stroke="#2D1C1E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        {/* Big shiny puppy eyes */}
        <ellipse cx="66" cy="72" rx="6.2" ry="7" fill="#231618" />
        <ellipse cx="94" cy="72" rx="6.2" ry="7" fill="#231618" />
        <circle cx="63.8" cy="69.5" r="2.3" fill="#FFFFFF" />
        <circle cx="91.8" cy="69.5" r="2.3" fill="#FFFFFF" />
        <circle cx="67.5" cy="74.5" r="1.1" fill="#FFFFFF" opacity="0.85" />
        <circle cx="95.5" cy="74.5" r="1.1" fill="#FFFFFF" opacity="0.85" />
        {/* Blush */}
        <ellipse cx="57" cy="82" rx="6.5" ry="3.5" fill="#F2848E" opacity="0.45" />
        <ellipse cx="103" cy="82" rx="6.5" ry="3.5" fill="#F2848E" opacity="0.45" />
        {/* Tiny pleading mouth */}
        <path d="M74 90 Q80 87 86 90" stroke="#A6555A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Folded hands */}
        <path d="M68 122 C66 112, 74 106, 80 112 C86 106, 94 112, 92 122 L87 136 L73 136 Z" fill="#F7CBB0" stroke="#DF9F80" strokeWidth="1.5" />
        <line x1="80" y1="112" x2="80" y2="134" stroke="#DF9F80" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 160" className={className} role="img" aria-label={`Cute character feeling ${mood}`}>
      <defs>
        <radialGradient id="girlBg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF3EE" />
          <stop offset="100%" stopColor="#FCE0DB" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="76" fill="url(#girlBg)" />

      {/* Back hair flowing */}
      <path
        d="M36 74 C32 108, 28 134, 40 148 L120 148 C132 134, 128 108, 124 74 C122 40, 106 24, 80 24 C54 24, 38 40, 36 74 Z"
        fill="#2A1B1D"
      />

      {/* Pink embroidered kurti */}
      <path d="M35 148 C38 118, 56 108, 80 108 C104 108, 122 118, 125 148 Z" fill="#E36580" />
      {/* Subtle white collar embroidery */}
      <path d="M65 110 L80 129 L95 110" fill="none" stroke="#FFF4F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="72" cy="117" r="1.4" fill="#FFF4F6" />
      <circle cx="88" cy="117" r="1.4" fill="#FFF4F6" />
      <circle cx="80" cy="133" r="1.4" fill="#FFF4F6" />

      {/* Neck & Gold heart locket */}
      <rect x="72" y="94" width="16" height="19" rx="8" fill="#F2BF9F" />
      <path d="M67 109 Q80 121 93 109" fill="none" stroke="#DF9F42" strokeWidth="1.4" />
      <path
        d="M80 123 C78 121, 75.5 119, 75.5 117 C75.5 115.5, 76.8 114.5, 78 114.5 C79 114.5, 79.7 115.2, 80 116 C80.3 115.2, 81 114.5, 82 114.5 C83.2 114.5, 84.5 115.5, 84.5 117 C84.5 119, 82 121, 80 123 Z"
        fill="#EAB04E"
      />

      {/* Face */}
      <path
        d="M49 65 C49 41, 111 41, 111 65 C111 91, 97 103, 80 103 C63 103, 49 91, 49 65 Z"
        fill="#F9CFB6"
      />

      {/* Hair bangs & parting */}
      <path
        d="M46 68 C46 42, 62 30, 80 30 C98 30, 114 42, 114 68 C108 54, 96 44, 80 44 C64 44, 52 54, 46 68 Z"
        fill="#2A1B1D"
      />
      <path d="M80 34 C76 44, 62 52, 50 58" stroke="#422C2F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M80 34 C84 44, 98 52, 110 58" stroke="#422C2F" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Cheeks blush */}
      <ellipse cx="57" cy="79" rx="7" ry="4" fill="#F07C88" opacity={mood === 'celebrating' || mood === 'happy' ? 0.65 : 0.45} />
      <ellipse cx="103" cy="79" rx="7" ry="4" fill="#F07C88" opacity={mood === 'celebrating' || mood === 'happy' ? 0.65 : 0.45} />

      {/* Mood-specific expressions */}
      {mood === 'angry' && (
        <>
          <path d="M56 59 L72 64" stroke="#231618" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M104 59 L88 64" stroke="#231618" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="65" cy="70" r="4.8" fill="#231618" />
          <circle cx="95" cy="70" r="4.8" fill="#231618" />
          <circle cx="63.5" cy="68.5" r="1.6" fill="#FFFFFF" />
          <circle cx="93.5" cy="68.5" r="1.6" fill="#FFFFFF" />
          {/* Cute pout */}
          <path d="M74 88 Q80 84 86 88" stroke="#B6555E" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M77 92 Q80 94 83 92" stroke="#D98B80" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {mood === 'skeptical' && (
        <>
          <path d="M57 60 Q65 57 72 61" stroke="#231618" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M88 62 Q96 59 103 58" stroke="#231618" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <circle cx="65" cy="70" r="4.6" fill="#231618" />
          <circle cx="95" cy="70" r="4.6" fill="#231618" />
          <circle cx="63.5" cy="68.5" r="1.6" fill="#FFFFFF" />
          <circle cx="93.5" cy="68.5" r="1.6" fill="#FFFFFF" />
          <path d="M74 87 Q81 87 86 85" stroke="#B6555E" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </>
      )}

      {mood === 'softening' && (
        <>
          <path d="M57 60 Q65 56 72 60" stroke="#231618" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M88 60 Q95 56 103 60" stroke="#231618" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <ellipse cx="65" cy="70" rx="4.8" ry="5.2" fill="#231618" />
          <ellipse cx="95" cy="70" rx="4.8" ry="5.2" fill="#231618" />
          <circle cx="63.5" cy="68" r="1.8" fill="#FFFFFF" />
          <circle cx="93.5" cy="68" r="1.8" fill="#FFFFFF" />
          <path d="M73 85 Q80 90 87 85" stroke="#B6555E" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </>
      )}

      {(mood === 'happy' || mood === 'celebrating') && (
        <>
          <path d="M57 59 Q65 54 72 59" stroke="#231618" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M88 59 Q95 54 103 59" stroke="#231618" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {mood === 'celebrating' ? (
            <>
              <path d="M59 71 Q65 65 71 71" stroke="#231618" strokeWidth="2.8" strokeLinecap="round" fill="none" />
              <path d="M89 71 Q95 65 101 71" stroke="#231618" strokeWidth="2.8" strokeLinecap="round" fill="none" />
              <path d="M71 84 Q80 95 89 84 Z" fill="#C94A5A" />
              <path d="M74 84 Q80 87 86 84" fill="#FFFFFF" />
            </>
          ) : (
            <>
              <ellipse cx="65" cy="70" rx="5" ry="5.4" fill="#231618" />
              <ellipse cx="95" cy="70" rx="5" ry="5.4" fill="#231618" />
              <circle cx="63.5" cy="68" r="1.9" fill="#FFFFFF" />
              <circle cx="93.5" cy="68" r="1.9" fill="#FFFFFF" />
              <path d="M71 84 Q80 92 89 84" stroke="#B6555E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

export function GiftBoxGraphic({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="boxBase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9CAD5" />
          <stop offset="100%" stopColor="#EEA7B9" />
        </linearGradient>
        <linearGradient id="boxLid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFDDE5" />
          <stop offset="100%" stopColor="#F3B8C8" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="69" rx="24" ry="4" fill="#2B1B1E" opacity="0.08" />
      {/* Box body */}
      <rect x="17" y="34" width="46" height="33" rx="6" fill="url(#boxBase)" />
      {/* Vertical ribbon */}
      <rect x="35.5" y="34" width="9" height="33" fill="#D9385A" />
      {/* Lid */}
      <rect x="13" y="25" width="54" height="12" rx="4.5" fill="url(#boxLid)" />
      <rect x="35.5" y="25" width="9" height="12" fill="#E64C6D" />
      {/* Bow loops */}
      <path d="M40 25 C31 13, 21 17, 25 25 C28 28, 36 27, 40 25 Z" fill="#D9385A" />
      <path d="M40 25 C49 13, 59 17, 55 25 C52 28, 44 27, 40 25 Z" fill="#C42B4B" />
      <circle cx="40" cy="25" r="4" fill="#B52645" />
    </svg>
  );
}

export type GiftType = 'chocolate' | 'golgappe' | 'song' | 'icecream';

export function GiftRevealGraphic({ type, className = 'w-16 h-16' }: { type: GiftType; className?: string }) {
  if (type === 'chocolate') {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        <g transform="rotate(-10 40 40)">
          {/* Chocolate squares */}
          <rect x="18" y="14" width="44" height="52" rx="5" fill="#5A2D1D" />
          <rect x="22" y="18" width="16" height="12" rx="2" fill="#733D29" />
          <rect x="42" y="18" width="16" height="12" rx="2" fill="#733D29" />
          <rect x="22" y="33" width="16" height="12" rx="2" fill="#733D29" />
          <rect x="42" y="33" width="16" height="12" rx="2" fill="#733D29" />
          {/* Purple wrapper */}
          <path d="M16 37 L64 31 L64 67 C64 69, 62 70, 60 70 L20 70 C18 70, 16 69, 16 67 Z" fill="#4D247D" />
          <path d="M16 37 L64 31 L64 36 L16 42 Z" fill="#D4AF37" opacity="0.7" />
          <rect x="25" y="47" width="30" height="12" rx="3" fill="#63329C" />
        </g>
      </svg>
    );
  }

  if (type === 'golgappe') {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        {/* Plate */}
        <ellipse cx="40" cy="48" rx="31" ry="18" fill="#F2ECE4" stroke="#DECFC0" strokeWidth="2" />
        <ellipse cx="40" cy="48" rx="23" ry="12" fill="#E8DFD3" />
        {/* Crisp golgappe puris */}
        <circle cx="28" cy="44" r="9" fill="#D99B4E" />
        <circle cx="28" cy="43" r="6" fill="#EAB468" />
        <circle cx="49" cy="42" r="9" fill="#D59446" />
        <circle cx="49" cy="41" r="6" fill="#E7B166" />
        <circle cx="38" cy="52" r="9" fill="#DF9F4F" />
        <circle cx="38" cy="51" r="5.8" fill="#EEC078" />
        {/* Spicy mint water bowl */}
        <circle cx="52" cy="54" r="8.5" fill="#C9735B" />
        <circle cx="52" cy="53" r="6.5" fill="#4E8D57" />
        <circle cx="50" cy="52" r="1.5" fill="#77B87E" />
      </svg>
    );
  }

  if (type === 'song') {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        {/* Player body */}
        <rect x="22" y="16" width="36" height="50" rx="8" fill="#FAF6F2" stroke="#E4D4CC" strokeWidth="2" />
        {/* Screen */}
        <rect x="27" y="21" width="26" height="18" rx="4" fill="#FFE6EC" />
        <path d="M40 34 C37 31, 35 29.5, 35 27.5 C35 26, 36.2 25, 37.6 25 C38.7 25, 39.5 25.6, 40 26.5 C40.5 25.6, 41.3 25, 42.4 25 C43.8 25, 45 26, 45 27.5 C45 29.5, 43 31, 40 34 Z" fill="#D9385A" />
        {/* Click wheel */}
        <circle cx="40" cy="52" r="9" fill="#EFE4DE" />
        <circle cx="40" cy="52" r="3.5" fill="#FFFFFF" />
        {/* Music notes */}
        <path d="M62 20 L62 11 L69 9 L69 18" stroke="#D9385A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="60" cy="21" r="2.5" fill="#D9385A" />
        <circle cx="67" cy="19" r="2.5" fill="#D9385A" />
      </svg>
    );
  }

  // icecream
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      {/* Cup */}
      <path d="M24 46 L56 46 L50 66 C49.5 68, 47.5 69, 45 69 L35 69 C32.5 69, 30.5 68, 30 66 Z" fill="#F9D5DF" stroke="#EAB8C7" strokeWidth="1.5" />
      {/* Vanilla & Strawberry scoops */}
      <circle cx="33" cy="39" r="11" fill="#FFF4E6" />
      <circle cx="47" cy="39" r="11" fill="#F59FB3" />
      <circle cx="40" cy="30" r="11.5" fill="#FBB6C6" />
      {/* Wafer stick */}
      <rect x="46" y="15" width="6" height="18" rx="2" transform="rotate(20 49 24)" fill="#D99B58" />
      {/* Cherry */}
      <circle cx="38" cy="18" r="4" fill="#D9385A" />
      <path d="M38 14 Q41 10 44 11" stroke="#5F8D4E" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
