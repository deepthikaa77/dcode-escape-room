import React, { useState, useEffect } from 'react';
import SkullMaster from './SkullMaster';
import CrackedIt from './CrackedIt';

const HINTS = {
  1: "He was Queen Elizabeth I's spymaster — known as her 'Secretary of State'.",
  2: "Keyword is CROWN. Reverse each letter's shift using the Tabula Recta shown below.",
};

const PhaseBar = ({ phase, labels, color }) => (
  <div className="flex items-center gap-2">
    {labels.map((label, i) => (
      <React.Fragment key={i}>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
          phase === i ? 'border-red-500/50 bg-red-900/20 text-red-400'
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
        className="font-mono text-xs px-3 py-1.5 rounded border transition-all"
        style={{ borderColor: 'rgba(200,80,80,0.3)', color: '#e07070', backgroundColor: 'rgba(139,0,0,0.05)' }}>
        {shown ? '🙈 Hide Hint' : '💡 Need a Hint?'}
      </button>
      {shown && (
        <div className="mt-2 px-4 py-3 rounded-lg border font-mono text-xs animate-fade-in"
          style={{ backgroundColor: 'rgba(139,0,0,0.07)', borderColor: 'rgba(200,80,80,0.25)', color: 'rgba(232,224,208,0.7)' }}>
          {HINTS[phase]}
        </div>
      )}
    </div>
  );
};

const ErrorBox = ({ msg }) => (
  <div className="flex items-center gap-3 bg-blood/10 border border-blood/30 text-red-400 px-4 py-3 rounded-lg mb-5 font-mono text-sm animate-fade-in">
    <span className="text-lg">💀</span>{msg}
  </div>
);

const Chamber2 = ({ onComplete }) => {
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
    const ans = answer1.toLowerCase();
    if (ans.includes('walsingham') || ans.includes('sir francis')) {
      setSkullState('correct');
      setFlash({ message: 'CRACKED IT!', subMessage: 'Walsingham — the greatest spymaster! 🪶', onDone: () => { setFlash(null); setPhase(2); setError(''); } });
    } else {
      setError("Arre yaar! That's not right. The Queen's life is at stake — think harder!");
      setSkullState('wrong');
    }
  };

  const handlePhase2Submit = (e) => {
    e.preventDefault();
    if (answer2.toUpperCase().replace(/\s/g, '') === 'SCOTTISHQUEEN') {
      setSkullState('correct');
      setFlash({ message: 'VAULT OPEN!', subMessage: 'The Scottish Queen’s secret is revealed! 🔓', onDone: () => { setFlash(null); onComplete(); } });
    } else {
      setError('Nahi nahi! The vault stays sealed. Try again, little codebreaker!');
      setSkullState('wrong');
    }
  };

  return (
    <div className="h-full flex flex-col relative overflow-hidden" style={{ backgroundColor: '#0d0a0a' }}>
      {flash && <CrackedIt message={flash.message} subMessage={flash.subMessage} onDone={flash.onDone} />}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 20%, rgba(139,0,0,0.08) 0%, transparent 60%)' }} />

      {/* Header */}
      <div className="relative z-10 border-b px-8 pt-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ borderColor: 'rgba(139,0,0,0.25)' }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🪶</span>
            <h2 className="text-2xl font-serif" style={{ color: '#e4d5b7' }}>The Babington Tomb</h2>
          </div>
          <p className="font-mono text-xs" style={{ color: 'rgba(232,224,208,0.35)' }}>1586 CE · Vigenère Cipher · Polyalphabetic Substitution</p>
        </div>
        <PhaseBar phase={phase} labels={['Learn', 'History', 'Decrypt']} color="red" />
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
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-xl p-6 mb-5 border" style={{ backgroundColor: '#1a1010', borderColor: 'rgba(139,0,0,0.25)' }}>
                <h3 className="text-xl font-serif mb-3" style={{ color: '#e4d5b7' }}>📜 Frequency Analysis & The Vigenère Cipher</h3>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  By the 1500s, Caesar's cipher was too easy to crack! Smart spies used <strong style={{ color: '#e4d5b7' }}>Frequency Analysis</strong> — they counted which letters appeared most often. Since 'E' is the most common letter in English, the most frequent cipher letter must be 'E'!
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  The <strong style={{ color: '#e4d5b7' }}>Vigenère Cipher</strong> fought back by using a secret keyword. Each letter gets a different shift based on the keyword — making frequency analysis useless!
                </p>
                <div className="rounded-lg p-4 font-mono text-xs border" style={{ backgroundColor: '#0d0a0a', borderColor: 'rgba(139,0,0,0.2)' }}>
                  <div style={{ color: 'rgba(232,224,208,0.4)' }}>Keyword: <span style={{ color: '#e4d5b7' }}>CROWN</span></div>
                  <div style={{ color: 'rgba(232,224,208,0.4)' }}>Plain:   <span style={{ color: '#e4d5b7' }}>S C O T T I S H</span></div>
                  <div style={{ color: 'rgba(232,224,208,0.4)' }}>Cipher:  <span style={{ color: '#e4d5b7' }}>U C R X C S W V</span></div>
                </div>
              </div>
              <form onSubmit={e => { e.preventDefault(); setPhase(1); setSkullState('neutral'); }}>
                <button type="submit"
                  className="px-8 py-3 rounded-lg font-mono font-bold text-sm transition-all"
                  style={{ background: 'linear-gradient(to right, #7a0000, #c9a84c)', color: '#e8e0d0' }}>
                  I'M READY — TEST ME! 💀
                </button>
              </form>
            </div>
          )}

          {phase === 1 && (
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-xl p-6 mb-5 border" style={{ backgroundColor: '#1a1010', borderColor: 'rgba(139,0,0,0.25)' }}>
                <div className="flex items-center gap-2 mb-4 font-mono text-xs" style={{ color: 'rgba(200,80,80,0.6)' }}>
                  <span>🪶</span> ROYAL INTERCEPT — TOP SECRET
                </div>
                <p className="text-lg leading-relaxed" style={{ color: 'rgba(232,224,208,0.85)' }}>
                  "Who was the English spymaster who used frequency analysis to decode the Babington plot letters and convict Mary, Queen of Scots?"
                </p>
              </div>
              <HintBox phase={1} />
              <form onSubmit={handlePhase1Submit} className="flex gap-3">
                <input type="text" value={answer1} onChange={e => setAnswer1(e.target.value)}
                  placeholder="Enter the spymaster's name..."
                  className={`flex-1 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none transition-all ${error ? 'shake' : ''}`}
                  style={{ backgroundColor: '#0d0a0a', border: '1px solid rgba(139,0,0,0.3)', color: '#e8e0d0' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-lg font-mono font-bold text-sm"
                  style={{ background: 'linear-gradient(to right, #7a0000, #c9a84c)', color: '#e8e0d0' }}>
                  VERIFY 🪶
                </button>
              </form>
            </div>
          )}

          {phase === 2 && (
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-xl p-6 mb-4 border" style={{ backgroundColor: '#1a1010', borderColor: 'rgba(139,0,0,0.25)' }}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-serif text-lg" style={{ color: '#e4d5b7' }}>🔐 Decrypt the Dispatch!</h3>
                  <span className="font-mono text-xs px-2 py-1 rounded border" style={{ borderColor: 'rgba(200,80,80,0.3)', color: '#e07070' }}>KEYWORD: CROWN</span>
                </div>
                <div className="rounded-lg p-5 text-center mb-4 border" style={{ backgroundColor: '#0d0a0a', borderColor: 'rgba(139,0,0,0.2)' }}>
                  <div className="font-mono text-xs mb-1" style={{ color: 'rgba(232,224,208,0.3)' }}>CIPHERTEXT</div>
                  <p className="font-mono text-2xl tracking-[0.4em] mb-3" style={{ color: 'rgba(232,224,208,0.8)' }}>UCR XCSW VMCVG</p>
                  <div className="font-mono text-xs mb-1" style={{ color: 'rgba(232,224,208,0.3)' }}>KEY ALIGNMENT</div>
                  <p className="font-mono text-lg tracking-[0.4em]" style={{ color: 'rgba(200,80,80,0.7)' }}>CRO WNCR OWNCR</p>
                </div>
                {/* Tabula Recta hint */}
                <div className="rounded-lg p-3 border font-mono text-[10px] leading-tight" style={{ backgroundColor: '#0d0a0a', borderColor: 'rgba(139,0,0,0.15)', color: 'rgba(232,224,208,0.35)' }}>
                  <div className="mb-1" style={{ color: 'rgba(232,224,208,0.5)' }}>TABULA RECTA HINT:</div>
                  <div><span style={{ color: 'rgba(200,80,80,0.7)' }}>C→</span>CDEFGHIJKLMNOPQRSTUVWXYZAB</div>
                  <div><span style={{ color: 'rgba(200,80,80,0.7)' }}>R→</span>RSTUVWXYZABCDEFGHIJKLMNOPQ</div>
                  <div><span style={{ color: 'rgba(200,80,80,0.7)' }}>O→</span>OPQRSTUVWXYZABCDEFGHIJKLMN</div>
                  <div><span style={{ color: 'rgba(200,80,80,0.7)' }}>W→</span>WXYZABCDEFGHIJKLMNOPQRSTUV</div>
                  <div><span style={{ color: 'rgba(200,80,80,0.7)' }}>N→</span>NOPQRSTUVWXYZABCDEFGHIJKLM</div>
                </div>
              </div>
              <HintBox phase={2} />
              <form onSubmit={handlePhase2Submit} className="flex gap-3">
                <input type="text" value={answer2} onChange={e => setAnswer2(e.target.value.toUpperCase())}
                  placeholder="ENTER DECRYPTED MESSAGE"
                  className="flex-1 rounded-lg px-4 py-3 font-mono text-sm uppercase tracking-widest text-center focus:outline-none"
                  style={{ backgroundColor: '#0d0a0a', border: '1px solid rgba(139,0,0,0.3)', color: '#e8e0d0' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-lg font-mono font-bold text-sm"
                  style={{ background: 'linear-gradient(to right, #7a0000, #c9a84c)', color: '#e8e0d0' }}>
                  OPEN VAULT 🔓
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chamber2;
