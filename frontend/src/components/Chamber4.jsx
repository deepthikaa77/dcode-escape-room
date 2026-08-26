import React, { useState, useEffect, useMemo } from 'react';
import SkullMaster from './SkullMaster';
import CrackedIt from './CrackedIt';

const HINTS = {
  1: "Their surnames start with R, S, and A — the algorithm is named after them.",
  2: "Factor 33 = 3 × 11. Then φ(33) = 2×10 = 20. Find d where 3d ≡ 1 (mod 20), then M = 8ᵈ mod 33.",
};

const MATRIX_ROWS = Array.from({ length: 20 }, (_, i) =>
  Array.from({ length: 120 }, () => Math.random().toString(36)[2] || '0').join('')
);

const HintBox = ({ phase }) => {
  const [shown, setShown] = useState(false);
  return (
    <div className="mb-4">
      <button onClick={() => setShown(s => !s)}
        className="font-mono text-xs px-3 py-1.5 rounded-md border transition-all"
        style={{ borderColor: 'rgba(6,182,212,0.3)', color: '#22d3ee', backgroundColor: 'rgba(6,182,212,0.05)' }}>
        {shown ? '🙈 Hide Hint' : '💡 Need a Hint?'}
      </button>
      {shown && (
        <div className="mt-2 px-4 py-3 rounded-md border font-mono text-xs animate-fade-in"
          style={{ backgroundColor: 'rgba(6,182,212,0.05)', borderColor: 'rgba(6,182,212,0.2)', color: 'rgba(232,224,208,0.7)' }}>
          {HINTS[phase]}
        </div>
      )}
    </div>
  );
};

const PhaseBar = ({ phase, labels }) => (
  <div className="flex items-center gap-2">
    {labels.map((label, i) => (
      <React.Fragment key={i}>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
          phase === i ? 'border-cyan-500/50 bg-cyan-900/20 text-cyan-400'
          : phase > i ? 'border-gold/30 bg-gold/5 text-gold/60'
          : 'border-bone/10 text-bone/20'
        }`}>
          <span>{phase > i ? '💀' : phase === i ? '👁' : '○'}</span>
          {label}
        </div>
        {i < labels.length - 1 && <span className="text-bone/15 text-xs">/</span>}
      </React.Fragment>
    ))}
  </div>
);

const ErrorBox = ({ msg }) => (
  <div className="flex items-center gap-3 bg-blood/10 border border-blood/30 text-red-400 px-4 py-3 rounded-lg mb-5 font-mono text-sm animate-fade-in">
    <span className="text-lg">⚠️</span> ERR: {msg}
  </div>
);

const Chamber4 = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [error, setError] = useState('');
  const [skullState, setSkullState] = useState('neutral');
  const [flash, setFlash] = useState(null);

  const matrixRows = useMemo(() => MATRIX_ROWS, []);

  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(''), 3000);
    return () => clearTimeout(t);
  }, [error]);

  const handlePhase1Submit = (e) => {
    e.preventDefault();
    const ans = answer1.toLowerCase();
    if ((ans.includes('rivest') && ans.includes('shamir') && ans.includes('adleman')) || ans.includes('rsa')) {
      setSkullState('correct');
      setFlash({ message: 'CRACKED IT!', subMessage: 'Rivest, Shamir & Adleman — the RSA legends! 💾', onDone: () => { setFlash(null); setPhase(2); setError(''); } });
    } else {
      setError('System rejected. Insufficient historical clearance. Try again!');
      setSkullState('wrong');
    }
  };

  const handlePhase2Submit = (e) => {
    e.preventDefault();
    if (answer2.trim() === '2') {
      setSkullState('correct');
      setFlash({ message: 'VAULT CRACKED!', subMessage: 'M = 2! You’ve outsmarted RSA itself! 🔐⚡', onDone: () => { setFlash(null); onComplete(); } });
    } else {
      setError('Signature verification failed! The vault stays locked. Think harder!');
      setSkullState('wrong');
    }
  };

  return (
    <div className="h-full flex flex-col relative overflow-hidden" style={{ backgroundColor: '#030810' }}>
      {flash && <CrackedIt message={flash.message} subMessage={flash.subMessage} onDone={flash.onDone} />}
      {/* Matrix background — fixed, no flicker */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04] select-none">
        {matrixRows.map((row, i) => (
          <div key={i} className="whitespace-nowrap font-mono text-[8px] leading-none text-cyan-400"
            style={{ animation: `fogDrift ${25 + i * 1.2}s linear infinite`, animationDelay: `${i * 0.6}s` }}>
            {row}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 60% 30%, rgba(6,182,212,0.06) 0%, transparent 55%)' }} />

      {/* Header */}
      <div className="relative z-10 border-b px-8 pt-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ borderColor: 'rgba(6,182,212,0.2)' }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">💾</span>
            <h2 className="text-2xl font-sans font-bold tracking-tight" style={{ color: '#22d3ee', textShadow: '0 0 10px rgba(6,182,212,0.4)' }}>The Silicon Vault</h2>
          </div>
          <p className="font-mono text-xs" style={{ color: 'rgba(6,182,212,0.45)' }}>1977 CE – Present · RSA · Asymmetric Cryptography</p>
        </div>
        <PhaseBar phase={phase} labels={['SYS.LEARN', 'SYS.HISTORY', 'SYS.MATH']} />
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
              <div className="rounded-lg p-6 mb-5 border" style={{ backgroundColor: '#050b14', borderColor: 'rgba(6,182,212,0.15)' }}>
                <h3 className="text-xl font-semibold mb-3" style={{ color: '#22d3ee' }}>💾 Public-Key Cryptography (RSA)</h3>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  Before 1977, two people had to secretly share a key before they could talk securely. But how do you share a key without someone intercepting it?
                </p>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  <strong style={{ color: '#22d3ee' }}>RSA</strong> solved this with TWO keys — a <strong style={{ color: '#22d3ee' }}>Public Key</strong> (anyone can lock a message with it) and a <strong style={{ color: '#22d3ee' }}>Private Key</strong> (only YOU can unlock it)!
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  The magic? It's based on <strong style={{ color: '#22d3ee' }}>prime factorization</strong> — easy to multiply two primes, nearly impossible to reverse!
                </p>
                <div className="rounded-md p-3 font-mono text-xs border" style={{ backgroundColor: '#020508', borderColor: 'rgba(6,182,212,0.1)', color: 'rgba(6,182,212,0.5)' }}>
                  &gt; n = p × q (easy)<br />
                  &gt; Given n, find p and q (nearly impossible!) 🔐
                </div>
              </div>
              <form onSubmit={e => { e.preventDefault(); setPhase(1); setSkullState('neutral'); }}>
                <button type="submit"
                  className="px-8 py-3 rounded-md font-semibold text-sm transition-all"
                  style={{ background: 'linear-gradient(to right, #0e7490, #22d3ee)', color: '#030810' }}>
                  I'M READY — TEST ME! 💀
                </button>
              </form>
            </div>
          )}

          {phase === 1 && (
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-lg p-6 mb-5 border" style={{ backgroundColor: '#050b14', borderColor: 'rgba(6,182,212,0.15)' }}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#22d3ee', boxShadow: '0 0 8px rgba(6,182,212,0.8)' }} />
                  <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'rgba(6,182,212,0.6)' }}>Query Database</span>
                </div>
                <p className="text-lg leading-relaxed" style={{ color: 'rgba(232,224,208,0.85)' }}>
                  Which three scientists introduced the first practical public-key cryptosystem at MIT in 1977?
                </p>
              </div>
              <HintBox phase={1} />
              <form onSubmit={handlePhase1Submit} className="flex gap-3">
                <input type="text" value={answer1} onChange={e => setAnswer1(e.target.value)}
                  placeholder="Enter names or acronym..."
                  className="flex-1 rounded-md px-4 py-3 font-mono text-sm focus:outline-none transition-all"
                  style={{ backgroundColor: '#050b14', border: '1px solid rgba(6,182,212,0.2)', color: '#e8e0d0' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-md font-semibold text-sm transition-all"
                  style={{ background: 'linear-gradient(to right, #0e7490, #22d3ee)', color: '#030810' }}>
                  AUTHENTICATE 💾
                </button>
              </form>
            </div>
          )}

          {phase === 2 && (
            <div className="animate-fade-in max-w-2xl">
              <div className="rounded-lg p-6 mb-4 border flex flex-col lg:flex-row gap-6" style={{ backgroundColor: '#050b14', borderColor: 'rgba(6,182,212,0.15)' }}>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1" style={{ color: '#22d3ee' }}>🔐 Cryptographic Challenge!</h3>
                  <p className="text-xs font-mono mb-4" style={{ color: 'rgba(232,224,208,0.4)' }}>
                    Find private key <span style={{ color: '#f472b6' }}>d</span>, then decrypt <span style={{ color: '#f472b6' }}>C</span> to get token <span style={{ color: '#34d399' }}>M</span>
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[['Public Modulus (n)', '33', '#e8e0d0'], ['Public Exponent (e)', '3', '#e8e0d0'], ['Ciphertext (C)', '8', '#f472b6']].map(([label, val, col], i) => (
                      <div key={i} className={`rounded-md p-3 border ${i === 2 ? 'col-span-2 text-center' : ''}`}
                        style={{ backgroundColor: '#020508', borderColor: 'rgba(6,182,212,0.12)' }}>
                        <div className="text-[10px] font-mono uppercase mb-1" style={{ color: 'rgba(232,224,208,0.3)' }}>{label}</div>
                        <div className="text-2xl font-mono" style={{ color: col }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Terminal */}
                <div className="w-full lg:w-2/5 rounded-md p-4 font-mono text-xs flex flex-col border" style={{ backgroundColor: '#020508', borderColor: 'rgba(6,182,212,0.08)' }}>
                  <div className="flex justify-between items-center mb-3 pb-2 border-b" style={{ borderColor: 'rgba(6,182,212,0.08)' }}>
                    <span style={{ color: 'rgba(232,224,208,0.3)' }}>terminal.exe</span>
                    <span className="flex items-center gap-1" style={{ color: '#34d399' }}>
                      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: '#34d399' }} /> CONNECTED
                    </span>
                  </div>
                  <div className="leading-relaxed" style={{ color: 'rgba(232,224,208,0.45)' }}>
                    <div className="mb-1"><span style={{ color: '#22d3ee' }}>&gt;</span> n = p × q</div>
                    <div className="mb-1"><span style={{ color: '#22d3ee' }}>&gt;</span> φ(n) = (p−1)(q−1)</div>
                    <div className="mb-1"><span style={{ color: '#22d3ee' }}>&gt;</span> d ≡ e⁻¹ mod φ(n)</div>
                    <div className="mb-3"><span style={{ color: '#22d3ee' }}>&gt;</span> M = Cᵈ mod n</div>
                    <div style={{ color: 'rgba(232,224,208,0.25)', fontStyle: 'italic' }}>
                      // Hint: Factor 33 into<br />// two prime numbers first!
                    </div>
                  </div>
                </div>
              </div>
              <HintBox phase={2} />
              <form onSubmit={handlePhase2Submit} className="flex gap-3">
                <input type="text" value={answer2} onChange={e => setAnswer2(e.target.value)}
                  placeholder="ENTER TOKEN (M)"
                  className="flex-1 rounded-md px-4 py-3 font-mono text-xl text-center focus:outline-none transition-all"
                  style={{ backgroundColor: '#050b14', border: '1px solid rgba(6,182,212,0.2)', color: '#34d399' }}
                  autoFocus />
                <button type="submit" className="px-6 py-3 rounded-md font-semibold text-sm transition-all"
                  style={{ background: 'linear-gradient(to right, #065f46, #22d3ee)', color: '#030810' }}>
                  DECRYPT 🔓
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chamber4;
