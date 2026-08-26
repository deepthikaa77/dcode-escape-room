import React, { useState, useEffect } from 'react';
import SkullMaster from './SkullMaster';
import CrackedIt from './CrackedIt';

const HINTS = {
  1: "It starts with 'B' and was built to test millions of rotor positions automatically.",
  2: "Every letter shifts by -1. Z→Y, P→O, V→U... decode each letter one by one.",
};

const PhaseBar = ({ phase, labels }) => (
  <div className="flex items-center gap-2">
    {labels.map((label, i) => (
      <React.Fragment key={i}>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
          phase === i ? 'border-green-500/50 bg-green-900/20 text-green-400'
          : phase > i ? 'border-gold/30 bg-gold/5 text-gold/60'
          : 'border-bone/10 text-bone/20'
        }`}>
          <span>{phase > i ? '💀' : phase === i ? '👁' : '○'}</span>
          {label}
        </div>
        {i < labels.length - 1 && <span className="text-bone/15 text-xs">—</span>}
      </React.Fragment>
    ))}
  </div>
);

const HintBox = ({ phase }) => {
  const [shown, setShown] = useState(false);
  return (
    <div className="mb-4">
      <button onClick={() => setShown(s => !s)}
        className="font-mono text-xs px-3 py-1.5 rounded-sm border transition-all"
        style={{ borderColor: 'rgba(57,255,20,0.3)', color: '#39ff14', backgroundColor: 'rgba(57,255,20,0.05)' }}>
        {shown ? '🙈 Hide Hint' : '💡 Need a Hint?'}
      </button>
      {shown && (
        <div className="mt-2 px-4 py-3 rounded-sm border font-mono text-xs animate-fade-in"
          style={{ backgroundColor: 'rgba(57,255,20,0.05)', borderColor: 'rgba(57,255,20,0.2)', color: 'rgba(232,224,208,0.7)' }}>
          {HINTS[phase]}
        </div>
      )}
    </div>
  );
};

const ErrorBox = ({ msg }) => (
  <div className="flex items-center gap-3 bg-blood/10 border border-blood/30 text-red-400 px-4 py-3 rounded-lg mb-5 font-mono text-sm animate-fade-in">
    <span className="blink">_</span>{msg}
  </div>
);

const Chamber3 = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [error, setError] = useState('');
  const [skullState, setSkullState] = useState('neutral');
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(''), 3000);
    return () => clearTimeout(t);
  }, [error]);

  const handlePhase1Submit = (e) => {
    e.preventDefault();
    if (answer1.toLowerCase().includes('bombe')) {
      setSkullState('correct');
      setFlash({ message: 'CRACKED IT!', subMessage: 'The Bombe machine — Turing’s genius! ⚙️', onDone: () => { setFlash(null); setPhase(2); setError(''); } });
    } else {
      setError('Machine not recognized! The naval signals stay encrypted. Try again!');
      setSkullState('wrong');
    }
  };

  const handlePhase2Submit = (e) => {
    e.preventDefault();
    const ans = answer2.toUpperCase().replace(/[^A-Z\s]/g, '').trim();
    if (ans === 'YOU LOST' || ans === 'YOULOST') {
      setSkullState('correct');
      setFlash({ message: 'BUNKER OPEN!', subMessage: 'The coordinates are decoded! Bletchley wins! 🏆', onDone: () => { setFlash(null); onComplete(); } });
    } else {
      setError('Coordinates invalid! The bunker stays locked. Think harder, codebreaker!');
      setSkullState('wrong');
    }
  };

  return (
    <div className="h-full flex flex-col relative overflow-hidden" style={{ backgroundColor: '#080c0a' }}>
      {flash && <CrackedIt message={flash.message} subMessage={flash.subMessage} onDone={flash.onDone} />}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 30% 30%, rgba(57,255,20,0.04) 0%, transparent 55%)' }} />

      {/* Header */}
      <div className="relative z-10 border-b px-8 pt-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ borderColor: 'rgba(57,255,20,0.15)' }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">⚙️</span>
            <h2 className="text-2xl font-mono font-bold uppercase tracking-widest" style={{ color: '#39ff14', textShadow: '0 0 10px rgba(57,255,20,0.4)' }}>Bletchley Bunker</h2>
          </div>
          <p className="font-mono text-xs" style={{ color: 'rgba(57,255,20,0.4)' }}>1942 CE · Enigma Machine · Electromechanical Permutation</p>
        </div>
        <PhaseBar phase={phase} labels={['Briefing', 'Hardware', 'Rotor Shift']} />
      </div>

      <div className="relative z-10 flex-1 flex flex-col md:flex-row overflow-auto">
        {/* Skull sidebar */}
        <div className="flex flex-col items-center justify-start pt-8 px-6 md:w-40 shrink-0">
          <SkullMaster state={skullState} />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col justify-center">
          {error && <ErrorBox msg={error} />}

          {phase === 0 && (
            <div className="animate-fade-in max-w-2xl font-mono">
              <div className="rounded-sm p-6 mb-5 border relative" style={{ backgroundColor: '#050a07', borderColor: 'rgba(57,255,20,0.15)' }}>
                <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: 'linear-gradient(to right, transparent, rgba(57,255,20,0.4), transparent)' }} />
                <h3 className="text-lg mb-3" style={{ color: '#39ff14' }}>&gt; BRIEFING: ENIGMA MACHINE</h3>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(232,224,208,0.65)' }}>
                  During WWII, the Nazis used the <strong style={{ color: '#39ff14' }}>Enigma Machine</strong> to encrypt all their secret messages. It had spinning rotors — every time you pressed a key, the rotors moved and changed the cipher completely! Typing "AAA" might give "GQX"!
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,224,208,0.65)' }}>
                  Alan Turing and his team at Bletchley Park built a machine to crack it — by simulating millions of rotor combinations super fast!
                </p>
                <div className="rounded-sm p-3 text-xs border" style={{ backgroundColor: '#020503', borderColor: 'rgba(57,255,20,0.1)', color: 'rgba(57,255,20,0.6)' }}>
                  &gt; ROTOR RULE: If rotor shifts +1, then A→B<br />
                  &gt; TO DECRYPT: Reverse it! B→ shift -1 →A
                </div>
              </div>
              <form onSubmit={e => { e.preventDefault(); setPhase(1); setSkullState('neutral'); }}>
                <button type="submit"
                  className="px-8 py-3 rounded-sm font-mono font-bold text-sm border transition-all"
                  style={{ backgroundColor: '#0a1a0a', borderColor: 'rgba(57,255,20,0.3)', color: '#39ff14' }}>
                  I'M READY — TEST ME! 💀
                </button>
              </form>
            </div>
          )}

          {phase === 1 && (
            <div className="animate-fade-in max-w-2xl font-mono">
              <div className="rounded-sm p-6 mb-5 border relative" style={{ backgroundColor: '#050a07', borderColor: 'rgba(57,255,20,0.15)' }}>
                <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: 'linear-gradient(to right, transparent, rgba(57,255,20,0.4), transparent)' }} />
                <div className="text-xs mb-4" style={{ color: 'rgba(57,255,20,0.5)' }}>&gt; CLASSIFIED DOSSIER — TOP SECRET</div>
                <p className="text-lg leading-relaxed" style={{ color: 'rgba(232,224,208,0.85)' }}>
                  "What was the name of the electromechanical machine built by Alan Turing's team at Bletchley Park to crack Enigma ciphers?"
                </p>
              </div>
              <HintBox phase={1} />
              <form onSubmit={handlePhase1Submit} className="flex gap-3">
                <input type="text" value={answer1} onChange={e => setAnswer1(e.target.value)}
                  placeholder="ENTER MACHINE NAME"
                  className="flex-1 rounded-sm px-4 py-3 font-mono text-sm uppercase focus:outline-none transition-all"
                  style={{ backgroundColor: '#020503', border: '1px solid rgba(57,255,20,0.2)', color: '#39ff14' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-sm font-mono font-bold text-sm border transition-all"
                  style={{ backgroundColor: '#0a1a0a', borderColor: 'rgba(57,255,20,0.3)', color: '#39ff14' }}>
                  INITIALIZE ⚙️
                </button>
              </form>
            </div>
          )}

          {phase === 2 && (
            <div className="animate-fade-in max-w-2xl font-mono">
              <div className="rounded-sm p-6 mb-4 border" style={{ backgroundColor: '#050a07', borderColor: 'rgba(57,255,20,0.15)' }}>
                <h3 className="text-lg mb-4" style={{ color: '#39ff14' }}>&gt; ROTOR SIMULATOR ACTIVE</h3>
                {/* Rotor display */}
                <div className="flex justify-center gap-3 mb-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-12 h-16 rounded-sm flex items-center justify-center relative overflow-hidden border"
                      style={{ backgroundColor: '#020503', borderColor: 'rgba(57,255,20,0.2)' }}>
                      <span className="text-2xl font-bold" style={{ color: '#39ff14' }}>{(i * 7) % 10}</span>
                    </div>
                  ))}
                </div>
                <div className="text-center text-xs mb-5 px-3 py-1 rounded-sm inline-block border mx-auto"
                  style={{ borderColor: 'rgba(57,255,20,0.2)', color: 'rgba(57,255,20,0.6)' }}>
                  SHIFT: -1 (reverse each letter by 1)
                </div>
                <div className="text-center mb-4">
                  <div className="text-xs mb-2" style={{ color: 'rgba(232,224,208,0.3)' }}>INTERCEPTED CIPHERTEXT</div>
                  <div className="flex justify-center gap-2">
                    {'ZPV MPTU'.split('').map((char, idx) => (
                      <div key={idx} className={`w-8 h-10 flex items-center justify-center text-xl ${char === ' ' ? '' : 'border rounded-sm'}`}
                        style={char !== ' ' ? { backgroundColor: '#020503', borderColor: 'rgba(57,255,20,0.15)', color: 'rgba(232,224,208,0.7)' } : {}}>
                        {char}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs mt-3" style={{ color: 'rgba(232,224,208,0.3)' }}>Apply the REVERSE shift to each letter to find the token!</p>
                </div>
              </div>
              <HintBox phase={2} />
              <form onSubmit={handlePhase2Submit} className="flex gap-3 max-w-md mx-auto w-full">
                <input type="text" value={answer2} onChange={e => setAnswer2(e.target.value.toUpperCase())}
                  placeholder="ENTER TOKEN"
                  className="flex-1 rounded-sm px-4 py-3 font-mono text-sm uppercase tracking-widest text-center focus:outline-none"
                  style={{ backgroundColor: '#020503', border: '1px solid rgba(57,255,20,0.2)', color: '#39ff14' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-sm font-mono font-bold text-sm border"
                  style={{ backgroundColor: '#0a1a0a', borderColor: 'rgba(57,255,20,0.3)', color: '#39ff14' }}>
                  DECODE ⚙️
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chamber3;
