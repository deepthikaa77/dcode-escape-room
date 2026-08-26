import React, { useState } from 'react';

const Chamber3 = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [error, setError] = useState('');
  
  const handlePhase1Submit = (e) => {
    e.preventDefault();
    const ans = answer1.toLowerCase();
    if (ans.includes('bombe')) {
      setPhase(2);
      setError('');
    } else {
      setError('Machine not recognized. The naval signals remain encrypted.');
    }
  };

  const handlePhase2Submit = (e) => {
    e.preventDefault();
    const ans = answer2.toUpperCase().replace(/[^A-Z\s]/g, '').trim();
    if (ans === 'YOU WON' || ans === 'YOULOST' || ans === 'YOU LOST' || ans === 'YOUWON') {
      onComplete();
    } else {
      setError('Coordinates invalid. The bunker doors are locked.');
    }
  };

  return (
    <div className="h-full flex flex-col p-8 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-zinc-900 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/80 to-black pointer-events-none"></div>
      
      <div className="relative z-10 flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="border-b border-zinc-700 pb-4 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-mono text-zinc-100 font-bold uppercase tracking-widest text-shadow">Bletchley Park Hut 8</h2>
            <p className="text-emerald-500/70 font-mono text-sm mt-1">1942 CE | Protocol: Electromechanical Permutation</p>
          </div>
          <div className="text-right flex items-center justify-end">
            <span className={`text-[10px] sm:text-xs font-mono px-2 py-1 rounded border ${phase === 0 ? 'border-emerald-500 text-emerald-400 bg-emerald-900/20' : 'border-zinc-700 text-zinc-500'}`}>PHASE 0: LEARN</span>
            <span className="mx-1 sm:mx-2 text-zinc-700">-</span>
            <span className={`text-[10px] sm:text-xs font-mono px-2 py-1 rounded border ${phase === 1 ? 'border-emerald-500 text-emerald-400 bg-emerald-900/20' : 'border-zinc-700 text-zinc-500'}`}>PHASE 1: HARDWARE</span>
            <span className="mx-1 sm:mx-2 text-zinc-700">-</span>
            <span className={`text-[10px] sm:text-xs font-mono px-2 py-1 rounded border ${phase === 2 ? 'border-emerald-500 text-emerald-400 bg-emerald-900/20' : 'border-zinc-700 text-zinc-500'}`}>PHASE 2: ROTOR SHIFT</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-900/50 text-red-400 px-4 py-3 rounded mb-6 font-mono text-sm flex items-center">
            <span className="mr-2 blink">_</span>
            {error}
          </div>
        )}

        {phase === 0 ? (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-black/80 border border-emerald-900/50 p-8 rounded-sm shadow-2xl backdrop-blur-md relative font-mono">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
              <h3 className="text-xl text-emerald-400 mb-4">&gt; BRIEFING: ELECTROMECHANICAL ENCRYPTION</h3>
              <p className="text-zinc-300 leading-relaxed mb-4 text-sm">
                During WWII, the Enigma machine was used to encrypt naval and military communications. Instead of a simple shift, it used a series of rotating mechanical <strong>rotors</strong>. Every time a letter was typed, the rotors moved, completely changing the encryption circuit. Typing "AAA" might output "GQX".
              </p>
              <p className="text-zinc-300 leading-relaxed mb-4 text-sm">
                This created millions of possible combinations, making manual decryption impossible. Alan Turing and his team at Bletchley Park didn't just break the math; they built early computers to mechanically simulate and reverse the rotor configurations, drastically reducing the "search space" of possible keys.
              </p>
              <div className="bg-zinc-900 border border-zinc-700 p-4 rounded-sm text-emerald-500/70 text-xs mb-6">
                &gt; ROTOR MECHANICS INSTRUCTION:<br/>
                &gt; If Rotor shifts +1: Plain 'A' -&gt; Cipher 'B'<br/>
                &gt; REVERSE TO DECRYPT: Cipher 'B' -&gt; Shift -1 -&gt; Plain 'A'
              </div>
              <button 
                onClick={() => setPhase(1)} 
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-600 hover:border-zinc-400 px-8 py-3 rounded-sm font-mono font-bold transition-all shadow-lg hover:shadow-emerald-500/20 text-sm"
              >
                PROCEED TO ASSESSMENT
              </button>
            </div>
          </div>
        ) : phase === 1 ? (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-black/60 border border-zinc-700 p-8 rounded-sm shadow-2xl backdrop-blur-md relative font-mono">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
              
              <div className="mb-6 flex items-center text-emerald-500/50 text-sm">
                <span>&gt; CLASSIFIED DOSSIER - TOP SECRET</span>
              </div>
              <p className="text-xl text-zinc-300 mb-8 leading-relaxed">
                "What was the name of the electromechanical machine developed by Alan Turing and his team at Bletchley Park to break Enigma ciphers?"
              </p>
              
              <form onSubmit={handlePhase1Submit} className="flex gap-4">
                <input 
                  type="text" 
                  value={answer1}
                  onChange={(e) => setAnswer1(e.target.value)}
                  placeholder="ENTER MACHINE NAME"
                  className="flex-1 bg-black/80 border border-zinc-600 rounded-sm px-4 py-3 text-emerald-400 focus:outline-none focus:border-emerald-500 font-mono transition-colors uppercase"
                  autoFocus
                />
                <button type="submit" className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-600 hover:border-zinc-400 px-8 py-3 rounded-sm font-mono font-bold transition-all shadow-lg hover:shadow-emerald-500/20 text-sm">
                  INITIALIZE
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-[#0f1115] border border-[#2a2d35] p-8 rounded-sm shadow-2xl relative overflow-hidden font-mono">
              
              <div className="mb-8 text-center border-b border-[#2a2d35] pb-6">
                <h3 className="text-xl text-zinc-400 mb-2">&gt; ROTOR SIMULATOR ACTIVE</h3>
                <div className="flex justify-center gap-2 mb-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-12 h-16 bg-zinc-900 border border-zinc-700 rounded-sm flex items-center justify-center relative overflow-hidden shadow-inner">
                      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50"></div>
                      <span className="text-emerald-500 text-2xl font-bold font-sans">{(i*7)%10}</span>
                    </div>
                  ))}
                </div>
                <div className="inline-block px-3 py-1 bg-zinc-900 border border-zinc-700 text-emerald-400/80 text-xs tracking-widest mt-2">
                  SHIFT SEQUENCE: [+1, -1, +1, -1]
                </div>
              </div>
              
              <div className="text-center mb-8">
                <div className="text-xs text-zinc-500 mb-2 uppercase">Intercepted Ciphertext</div>
                <div className="flex justify-center gap-2">
                  {'ZPV MPTU'.split('').map((char, idx) => (
                    <div key={idx} className={`w-8 h-10 flex items-center justify-center text-xl ${char === ' ' ? 'bg-transparent' : 'bg-black border border-zinc-800 text-zinc-300'}`}>
                      {char}
                    </div>
                  ))}
                </div>
                <div className="text-xs text-zinc-600 mt-4 max-w-md mx-auto">
                  Apply the REVERSE shift sequence to uncover the coordinate token.
                </div>
              </div>
              
              <form onSubmit={handlePhase2Submit} className="flex gap-4 max-w-md mx-auto w-full">
                <input 
                  type="text" 
                  value={answer2}
                  onChange={(e) => setAnswer2(e.target.value.toUpperCase())}
                  placeholder="ENTER TOKEN"
                  className="flex-1 bg-black border border-[#2a2d35] rounded-sm px-4 py-3 text-emerald-400 focus:outline-none focus:border-emerald-500 font-mono uppercase transition-colors text-center tracking-widest"
                  autoFocus
                />
                <button type="submit" className="bg-emerald-900/40 hover:bg-emerald-800/60 text-emerald-400 border border-emerald-700 hover:border-emerald-500 px-6 py-3 rounded-sm font-mono font-bold transition-all text-sm">
                  DECODE
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chamber3;
