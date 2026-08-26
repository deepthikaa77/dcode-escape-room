import React, { useState } from 'react';

const Chamber1 = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [error, setError] = useState('');
  
  const handlePhase1Submit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/validate/phase1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chamber: "1", answer: answer1 })
      });
      const data = await response.json();
      if (data.valid) {
        setPhase(2);
        setError('');
      } else {
        setError(data.message);
      }
    } catch (err) {
      // Fallback for standalone mode
      const ans = answer1.toLowerCase();
      if (ans.includes('caesar') && ans.includes('rubicon')) {
        setPhase(2);
        setError('');
      } else {
        setError('Historical records reject this answer. Check your sources.');
      }
    }
  };

  const handlePhase2Submit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/validate/phase2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chamber: "1", answer: answer2 })
      });
      const data = await response.json();
      if (data.valid) {
        onComplete();
      } else {
        setError(data.message);
      }
    } catch (err) {
      if (answer2.toUpperCase() === 'THE DIE IS CAST') {
        onComplete();
      } else {
        setError('Invalid passcode. The gate remains locked.');
      }
    }
  };

  return (
    <div className="h-full flex flex-col p-8 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] bg-zinc-950 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950 pointer-events-none"></div>
      
      <div className="relative z-10 flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="border-b border-zinc-800 pb-4 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-serif text-parchment">The Roman Senate</h2>
            <p className="text-zinc-500 font-mono text-sm mt-1">44 BCE | Protocol: Monoalphabetic Shift</p>
          </div>
          <div className="text-right">
            <span className={`text-xs font-mono px-2 py-1 rounded border ${phase === 0 ? 'border-emerald-500 text-emerald-400 bg-emerald-900/20' : 'border-zinc-700 text-zinc-500'}`}>PHASE 0: LEARN</span>
            <span className="mx-2 text-zinc-700">-</span>
            <span className={`text-xs font-mono px-2 py-1 rounded border ${phase === 1 ? 'border-emerald-500 text-emerald-400 bg-emerald-900/20' : 'border-zinc-700 text-zinc-500'}`}>PHASE 1: HISTORY</span>
            <span className="mx-2 text-zinc-700">-</span>
            <span className={`text-xs font-mono px-2 py-1 rounded border ${phase === 2 ? 'border-emerald-500 text-emerald-400 bg-emerald-900/20' : 'border-zinc-700 text-zinc-500'}`}>PHASE 2: DECRYPTION</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-900/50 text-red-400 px-4 py-3 rounded mb-6 font-mono text-sm flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {error}
          </div>
        )}

        {phase === 0 ? (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-zinc-900/80 border border-zinc-800 p-8 rounded-xl shadow-2xl backdrop-blur-sm prose prose-invert prose-emerald max-w-none">
              <h3 className="text-2xl font-serif text-parchment mb-4">Historical Context: The Caesar Cipher</h3>
              <p className="text-zinc-300 leading-relaxed mb-4">
                Around 44 BCE, Julius Caesar needed a way to send military commands across the Roman Republic securely. If a messenger was captured, the enemy could read the plans. To prevent this, he invented one of the earliest known cryptographic systems.
              </p>
              <p className="text-zinc-300 leading-relaxed mb-4">
                His method was a <strong>substitution cipher</strong>. He would shift every letter of the alphabet by a fixed number (specifically, 3). For example, A becomes D, B becomes E, and so on.
              </p>
              <div className="bg-zinc-950 p-4 rounded border border-zinc-700 mb-6 font-mono text-sm">
                <span className="text-emerald-400">Plain:</span>  A B C D E F G...<br/>
                <span className="text-emerald-400">Cipher:</span> D E F G H I J...
              </div>
              <button 
                onClick={() => setPhase(1)} 
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded font-mono font-bold transition-colors w-full md:w-auto"
              >
                PROCEED TO ASSESSMENT
              </button>
            </div>
          </div>
        ) : phase === 1 ? (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-zinc-900/80 border border-zinc-800 p-8 rounded-xl shadow-2xl backdrop-blur-sm">
              <div className="mb-6 flex items-center text-zinc-400 font-serif italic text-lg">
                <span className="w-8 h-px bg-zinc-700 mr-4"></span>
                Historical Archive Extract
                <span className="w-8 h-px bg-zinc-700 ml-4"></span>
              </div>
              <p className="text-xl text-zinc-200 mb-8 leading-relaxed">
                "Which Roman leader utilized a 3-letter shift cipher for military messages, and which river did he famously cross in 49 BCE?"
              </p>
              
              <form onSubmit={handlePhase1Submit} className="flex gap-4">
                <input 
                  type="text" 
                  value={answer1}
                  onChange={(e) => setAnswer1(e.target.value)}
                  placeholder="Enter [Leader Name] / [River Name]"
                  className="flex-1 bg-zinc-950 border border-zinc-700 rounded px-4 py-3 text-zinc-200 focus:outline-none focus:border-emerald-500 font-mono transition-colors"
                  autoFocus
                />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded font-mono font-bold transition-colors">
                  VERIFY
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-[#2a2318] border border-[#3e3423] p-8 rounded-xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-900/10 rounded-full blur-3xl"></div>
              
              <div className="mb-6 flex justify-between items-center">
                <h3 className="text-2xl font-serif text-parchment">Decrypted Artifact Retrieved</h3>
                <div className="px-3 py-1 bg-amber-900/30 border border-amber-900/50 rounded text-amber-500 font-mono text-xs">
                  OFFSET_KEY: k = 3
                </div>
              </div>
              
              <div className="bg-[#1e1911] border border-[#2e261a] p-8 rounded text-center mb-8">
                <p className="font-mono text-3xl tracking-[0.5em] text-zinc-300 mb-2">
                  WKH GLH LV FDVW
                </p>
                <p className="text-xs text-zinc-600 font-mono mt-4 border-t border-[#2e261a] pt-4">
                  Formula: <span className="text-amber-500">E(x) = (x - 3) mod 26</span>
                </p>
              </div>
              
              <form onSubmit={handlePhase2Submit} className="flex gap-4">
                <input 
                  type="text" 
                  value={answer2}
                  onChange={(e) => setAnswer2(e.target.value.toUpperCase())}
                  placeholder="ENTER DECRYPTED TEXT"
                  className="flex-1 bg-[#1e1911] border border-[#3e3423] rounded px-4 py-3 text-parchment focus:outline-none focus:border-amber-500 font-mono uppercase transition-colors text-center tracking-widest"
                  autoFocus
                />
                <button type="submit" className="bg-amber-700 hover:bg-amber-600 text-parchment px-8 py-3 rounded font-mono font-bold transition-colors border border-amber-500/30 hover:border-amber-400">
                  UNLOCK GATE
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chamber1;
