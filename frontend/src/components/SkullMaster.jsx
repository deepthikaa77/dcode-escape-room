import React from 'react';

const messages = {
  neutral: [
    "Solve the cipher, little codebreaker...",
    "The ancient secrets await your mind...",
    "Think carefully. The crypt is patient.",
  ],
  correct: [
    "Ohoho! Even my bones are impressed! 🎉",
    "CRACKED IT! The Cipher Master bows to you!",
    "Magnificent! You are worthy of the crypt!",
  ],
  wrong: [
    "Nahi nahi nahi! Try again, little one! 💀",
    "The skull shakes... think harder!",
    "Wrong! But the crypt believes in you. Retry!",
  ],
};

const SkullMaster = ({ state = 'neutral', customMessage = null }) => {
  const msgList = messages[state];
  const msg = customMessage || msgList[Math.floor(Math.random() * msgList.length)];

  const eyeColor =
    state === 'correct' ? '#c9a84c' :
    state === 'wrong'   ? '#8b0000' :
    '#39ff14';

  const eyeGlow =
    state === 'correct' ? '0 0 8px #c9a84c, 0 0 16px #c9a84c88' :
    state === 'wrong'   ? '0 0 8px #8b0000, 0 0 16px #8b000088' :
    '0 0 8px #39ff14, 0 0 16px #39ff1488';

  return (
    <div className="flex flex-col items-center select-none">
      {/* Speech Bubble */}
      <div className={`relative mb-3 px-4 py-2 rounded-xl text-xs font-mono max-w-[200px] text-center border transition-all duration-500 ${
        state === 'correct' ? 'bg-gold/10 border-gold/40 text-gold' :
        state === 'wrong'   ? 'bg-blood/10 border-blood/40 text-red-400' :
        'bg-specter border-ghost/20 text-bone/70'
      }`}>
        {msg}
        {/* bubble tail */}
        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent ${
          state === 'correct' ? 'border-t-gold/40' :
          state === 'wrong'   ? 'border-t-blood/40' :
          'border-t-ghost/20'
        }`}></div>
      </div>

      {/* Skull Body */}
      <div className="animate-float" style={{ filter: `drop-shadow(0 0 12px ${eyeColor}44)` }}>
        <svg width="80" height="100" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">

          {/* Detective Hat Brim */}
          <rect x="10" y="28" width="60" height="6" rx="3" fill="#1a1a1a" stroke="#c9a84c" strokeWidth="1"/>
          {/* Hat Top */}
          <rect x="20" y="6" width="40" height="26" rx="4" fill="#111111" stroke="#c9a84c" strokeWidth="1"/>
          {/* Hat Band */}
          <rect x="20" y="26" width="40" height="5" rx="1" fill="#c9a84c" opacity="0.6"/>

          {/* Skull Head */}
          <ellipse cx="40" cy="52" rx="26" ry="24" fill="#1e1e26" stroke="#c9a84c44" strokeWidth="1"/>

          {/* Left Eye Socket */}
          <ellipse cx="29" cy="50" rx="8" ry="9" fill="#0d0d0f"/>
          <ellipse cx="29" cy="50" rx="5" ry="6" fill={eyeColor} style={{ filter: `drop-shadow(${eyeGlow})` }} opacity="0.9"/>
          <ellipse cx="29" cy="50" rx="2" ry="2.5" fill="#0d0d0f"/>

          {/* Right Eye Socket */}
          <ellipse cx="51" cy="50" rx="8" ry="9" fill="#0d0d0f"/>
          <ellipse cx="51" cy="50" rx="5" ry="6" fill={eyeColor} style={{ filter: `drop-shadow(${eyeGlow})` }} opacity="0.9"/>
          <ellipse cx="51" cy="50" rx="2" ry="2.5" fill="#0d0d0f"/>

          {/* Nose Cavity */}
          <path d="M37 60 L40 56 L43 60 L41 63 L39 63 Z" fill="#0d0d0f"/>

          {/* Teeth */}
          <rect x="27" y="67" width="6"  height="8" rx="1" fill="#e8e0d0" opacity="0.8"/>
          <rect x="34" y="67" width="6"  height="9" rx="1" fill="#e8e0d0" opacity="0.9"/>
          <rect x="41" y="67" width="6"  height="9" rx="1" fill="#e8e0d0" opacity="0.9"/>
          <rect x="48" y="67" width="6"  height="8" rx="1" fill="#e8e0d0" opacity="0.8"/>

          {/* Jaw line */}
          <path d="M14 65 Q40 80 66 65" stroke="#c9a84c44" strokeWidth="1" fill="none"/>

          {/* Monocle */}
          <circle cx="51" cy="50" r="10" stroke={eyeColor} strokeWidth="1.5" fill="none" opacity="0.5"/>
          <line x1="61" y1="50" x2="66" y2="55" stroke={eyeColor} strokeWidth="1.5" opacity="0.5"/>

          {/* Crack on skull */}
          <path d="M40 30 L38 38 L42 44 L40 52" stroke="#c9a84c" strokeWidth="0.8" opacity="0.3" fill="none"/>

          {/* Shake animation on wrong */}
          {state === 'wrong' && (
            <animateTransform attributeName="transform" type="rotate"
              values="0 40 52; -5 40 52; 5 40 52; -3 40 52; 3 40 52; 0 40 52"
              dur="0.5s" repeatCount="2"/>
          )}
          {/* Bounce on correct */}
          {state === 'correct' && (
            <animateTransform attributeName="transform" type="translate"
              values="0 0; 0 -6; 0 0; 0 -4; 0 0"
              dur="0.6s" repeatCount="2"/>
          )}
        </svg>
      </div>
    </div>
  );
};

export default SkullMaster;
