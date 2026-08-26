import React, { useState, useEffect } from 'react';
import SkullMaster from './SkullMaster';
import CrackedIt from './CrackedIt';

const HINTS = {
  1: "His name starts with 'C' and the river starts with 'R' — both are very famous in Roman history.",
  2: "Shift each letter back by 3. W→T, K→H, H→E... spell it out letter by letter.",
};

const PhaseBar = ({ phase, labels, color }) => (
  <div className="flex items-center gap-2">
    {labels.map((label, i) => (
      <React.Fragment key={i}>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
          phase === i
            ? `border-${color}-500/60 bg-${color}-900/20 text-${color}-400`
            : phase > i
            ? 'border-gold/30 bg-gold/5 text-gold/60'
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

const HintBox = ({ phase, color }) => {
  const [shown, setShown] = useState(false);
  return (
    <div className="mb-4">
      <button onClick={() => setShown(s => !s)}
        className="font-mono text-xs px-3 py-1.5 rounded border transition-all"
        style={{ borderColor: `rgba(180,120,40,0.3)`, color: '#c9a84c', backgroundColor: 'rgba(180,120,40,0.05)' }}>
        {shown ? '🙈 Hide Hint' : '💡 Need a Hint?'}
      </button>
      {shown && (
        <div className="mt-2 px-4 py-3 rounded-lg border font-mono text-xs animate-fade-in"
          style={{ backgroundColor: 'rgba(180,120,40,0.07)', borderColor: 'rgba(180,120,40,0.25)', color: 'rgba(232,224,208,0.7)' }}>
          {HINTS[phase]}
        </div>
      )}
    </div>
  );
};

const ErrorBox = ({ msg }) => (
  <div className="flex items-center gap-3 bg-blood/10 border border-blood/30 text-red-400 px-4 py-3 rounded-lg mb-5 font-mono text-sm animate-fade-in">
    <span className="text-lg">💀</span>
    {msg}
  </div>
);

const Chamber1 = ({ onComplete }) => {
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
  }, [error]); // { message, subMessage, onDone }

  const handlePhase1Submit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/api/validate/phase1', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chamber: '1', answer: answer1 }),
      });
      const data = await res.json();
      if (data.valid) { setPhase(2); setError(''); setSkullState('correct'); }
      else { setError(data.message); setSkullState('wrong'); }
    } catch {
      const ans = answer1.toLowerCase();
      if (ans.includes('caesar') && ans.includes('rubicon')) {
        setSkullState('correct');
        setFlash({ message: 'CRACKED IT!', subMessage: 'Caesar and the Rubicon — correct! 🏛️', onDone: () => { setFlash(null); setPhase(2); setError(''); } });
      } else {
        setError('Arre! That answer is wrong. Think again, little codebreaker!');
        setSkullState('wrong');
      }
    }
  };

  const handlePhase2Submit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/api/validate/phase2', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chamber: '1', answer: answer2 }),
      });
      const data = await res.json();
      if (data.valid) { setSkullState('correct'); setTimeout(onComplete, 800); }
      else { setError(data.message); setSkullState('wrong'); }
    } catch {
      if (answer2.toUpperCase() === 'THE DIE IS CAST') {
        setSkullState('correct');
        setFlash({ message: 'SEAL BROKEN!', subMessage: 'The die is cast! The Roman Crypt is yours! ⚔️', onDone: () => { setFlash(null); onComplete(); } });
      } else {
        setError('Nahi nahi nahi! The seal stays locked. Try again!');
        setSkullState('wrong');
      }
    }
  };

  return (
    <div className="h-full flex flex-col relative overflow-hidden" style={{ backgroundColor: '#0f0d0a' }}>
      {flash && <CrackedIt message={flash.message} subMessage={flash.subMessage} onDone={flash.onDone} />}
      {/* Amber glow bg */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 20%, rgba(180,120,40,0.06) 0%, transparent 60%)' }} />

      {/* Chamber header */}
      <div className="relative z-10 border-b px-8 pt-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ borderColor: 'rgba(180,120,40,0.2)' }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">⚔️</span>
            <h2 className="text-2xl font-serif" style={{ color: '#c9a84c' }}>The Roman Crypt</h2>
          </div>
          <p className="font-mono text-xs" style={{ color: 'rgba(232,224,208,0.35)' }}>44 BCE · Caesar Cipher · Monoalphabetic Shift</p>
        </div>
        <PhaseBar phase={phase} labels={['Learn', 'History', 'Decrypt']} color="amber" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col md:flex-row gap-0 overflow-auto">
        {/* Skull sidebar */}
        <div className="flex flex-col items-center justify-start pt-8 px-6 md:w-40 shrink-0">
          <SkullMaster state={skullState} />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col justify-center">
          {error && <ErrorBox msg={error} />}

          {phase === 0 && (
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-xl p-6 mb-5 border" style={{ backgroundColor: '#1a1510', borderColor: 'rgba(180,120,40,0.2)' }}>
                <h3 className="text-xl font-serif mb-3" style={{ color: '#c9a84c' }}>📜 The Caesar Cipher</h3>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  Around 44 BCE, Julius Caesar needed to send secret military orders. If a messenger was caught, the enemy would read everything! So Caesar invented a clever trick — he shifted every letter by 3 positions.
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  So <strong style={{ color: '#c9a84c' }}>A → D</strong>, <strong style={{ color: '#c9a84c' }}>B → E</strong>, <strong style={{ color: '#c9a84c' }}>C → F</strong>... and so on! Only someone who knew the shift of 3 could decode it.
                </p>
                <div className="rounded-lg p-4 font-mono text-sm border" style={{ backgroundColor: '#0f0d0a', borderColor: 'rgba(180,120,40,0.15)' }}>
                  <div><span style={{ color: '#c9a84c' }}>Plain: </span> <span style={{ color: 'rgba(232,224,208,0.6)' }}>A B C D E F G...</span></div>
                  <div><span style={{ color: '#c9a84c' }}>Cipher:</span> <span style={{ color: 'rgba(232,224,208,0.6)' }}>D E F G H I J...</span></div>
                </div>
              </div>
              <form onSubmit={e => { e.preventDefault(); setPhase(1); setSkullState('neutral'); }}>
                <button type="submit"
                  className="px-8 py-3 rounded-lg font-mono font-bold text-sm transition-all"
                  style={{ background: 'linear-gradient(to right, #92400e, #c9a84c)', color: '#0f0d0a' }}>
                  I'M READY — TEST ME! 💀
                </button>
              </form>
            </div>
          )}

          {phase === 1 && (
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-xl p-6 mb-5 border" style={{ backgroundColor: '#1a1510', borderColor: 'rgba(180,120,40,0.2)' }}>
                <div className="flex items-center gap-2 mb-4 font-mono text-xs" style={{ color: 'rgba(180,120,40,0.6)' }}>
                  <span>📜</span> HISTORICAL ARCHIVE EXTRACT
                </div>
                <p className="text-lg leading-relaxed" style={{ color: 'rgba(232,224,208,0.85)' }}>
                  "Which Roman leader used a 3-letter shift cipher for military messages, and which river did he famously cross in 49 BCE?"
                </p>
              </div>
              <HintBox phase={1} />
              <form onSubmit={handlePhase1Submit} className="flex gap-3">
                <input type="text" value={answer1} onChange={e => setAnswer1(e.target.value)}
                  placeholder="e.g. Caesar / Rubicon"
                  className={`flex-1 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none transition-all ${error ? 'shake' : ''}`}
                  style={{ backgroundColor: '#0f0d0a', border: '1px solid rgba(180,120,40,0.25)', color: '#e8e0d0' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-lg font-mono font-bold text-sm transition-all"
                  style={{ background: 'linear-gradient(to right, #92400e, #c9a84c)', color: '#0f0d0a' }}>
                  VERIFY ⚔️
                </button>
              </form>
            </div>
          )}

          {phase === 2 && (
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-xl p-6 mb-5 border relative overflow-hidden" style={{ backgroundColor: '#1a1510', borderColor: 'rgba(180,120,40,0.25)' }}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-serif text-lg" style={{ color: '#c9a84c' }}>🔐 Decrypt the Artifact!</h3>
                  <span className="font-mono text-xs px-2 py-1 rounded border" style={{ borderColor: 'rgba(180,120,40,0.3)', color: '#c9a84c' }}>SHIFT: k = 3</span>
                </div>
                <div className="rounded-lg p-6 text-center mb-4 border" style={{ backgroundColor: '#0f0d0a', borderColor: 'rgba(180,120,40,0.15)' }}>
                  <p className="font-mono text-3xl tracking-[0.5em]" style={{ color: 'rgba(232,224,208,0.8)' }}>WKH GLH LV FDVW</p>
                  <p className="font-mono text-xs mt-3 pt-3 border-t" style={{ color: 'rgba(232,224,208,0.3)', borderColor: 'rgba(180,120,40,0.1)' }}>
                    Formula: <span style={{ color: '#c9a84c' }}>D(x) = (x − 3) mod 26</span>
                  </p>
                </div>
              </div>
              <HintBox phase={2} />
              <form onSubmit={handlePhase2Submit} className="flex gap-3">
                <input type="text" value={answer2} onChange={e => setAnswer2(e.target.value.toUpperCase())}
                  placeholder="ENTER DECRYPTED TEXT"
                  className={`flex-1 rounded-lg px-4 py-3 font-mono text-sm uppercase tracking-widest text-center focus:outline-none transition-all ${error ? 'shake' : ''}`}
                  style={{ backgroundColor: '#0f0d0a', border: '1px solid rgba(180,120,40,0.25)', color: '#e8e0d0' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-lg font-mono font-bold text-sm transition-all"
                  style={{ background: 'linear-gradient(to right, #92400e, #c9a84c)', color: '#0f0d0a' }}>
                  UNLOCK 🔓
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chamber1;
