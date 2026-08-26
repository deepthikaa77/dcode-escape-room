import React, { useState } from 'react';

const Chamber4 = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [error, setError] = useState('');
  
  const handlePhase1Submit = (e) => {
    e.preventDefault();
    const ans = answer1.toLowerCase();
    if ((ans.includes('rivest') && ans.includes('shamir') && ans.includes('adleman')) || ans.includes('rsa')) {
      setPhase(2);
      setError('');
    } else {
      setError('System rejected. Insufficient historical clearance.');
    }
  };

  const handlePhase2Submit = (e) => {
    e.preventDefault();
    if (answer2.trim() === '2') {
      onComplete();
    } else {
      setError('Signature verification failed. Access denied.');
    }
  };

  return (
    <div className="h-full flex flex-col p-8 bg-zinc-950 relative overflow-hidden">
      {/* Matrix-like background effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden flex flex-col text-[8px] font-mono text-emerald-500 leading-none break-all select-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="whitespace-nowrap" style={{ animation: `marquee ${20 + Math.random() * 20}s linear infinite ${Math.random() * 5}s` }}>
            {Array.from({ length: 200 }).map(() => Math.random().toString(36).substring(2, 3)).join('')}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      `}</style>

      <div className="relative z-10 flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="border-b border-zinc-800 pb-4 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-tight">The Silicon Age Vault</h2>
            <p className="text-cyan-600/70 font-mono text-sm mt-1">1977 CE - Present | Protocol: Asymmetric Cryptography</p>
          </div>
          <div className="text-right">
            <span className={`text-[10px] sm:text-xs font-mono px-2 py-1 rounded-sm border ${phase === 0 ? 'border-cyan-500 text-cyan-400 bg-cyan-900/20' : 'border-zinc-800 text-zinc-600'}`}>SYS.LEARN</span>
            <span className="mx-1 sm:mx-2 text-zinc-800">/</span>
            <span className={`text-[10px] sm:text-xs font-mono px-2 py-1 rounded-sm border ${phase === 1 ? 'border-cyan-500 text-cyan-400 bg-cyan-900/20' : 'border-zinc-800 text-zinc-600'}`}>SYS.HISTORY</span>
            <span className="mx-1 sm:mx-2 text-zinc-800">/</span>
            <span className={`text-[10px] sm:text-xs font-mono px-2 py-1 rounded-sm border ${phase === 2 ? 'border-cyan-500 text-cyan-400 bg-cyan-900/20' : 'border-zinc-800 text-zinc-600'}`}>SYS.MATH</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-950/40 border border-red-900/50 text-red-500 px-4 py-3 rounded-sm mb-6 font-mono text-sm flex items-center shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            ERR: {error}
          </div>
        )}

        {phase === 0 ? (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-[#050b14] border border-[#1a2f4c] p-8 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.05)] relative font-sans">
              <h3 className="text-xl text-cyan-400 font-semibold mb-4">Historical Context: Public-Key Cryptography (RSA)</h3>
              <p className="text-cyan-100/80 leading-relaxed mb-4 text-sm">
                Before 1977, if two people wanted to communicate securely, they had to secretly share a key beforehand (like the Enigma setting or a Vigenère keyword). But how do you share a key across the globe without someone intercepting it?
              </p>
              <p className="text-cyan-100/80 leading-relaxed mb-4 text-sm">
                The solution was <strong>Asymmetric Cryptography</strong>. It uses TWO keys: a Public Key (to lock the message) and a Private Key (to unlock it). The magic relies on mathematical "trapdoor functions"—problems that are easy to compute in one direction but virtually impossible to reverse.
              </p>
              <p className="text-cyan-100/80 leading-relaxed mb-6 text-sm">
                <strong>RSA</strong> (named after its inventors) uses prime factorization. It's easy to multiply two large prime numbers, but extremely difficult for computers to take the result and figure out the original primes. This mathematical asymmetry secures the modern internet.
              </p>
              <button 
                onClick={() => setPhase(1)} 
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-3 rounded-md font-sans font-semibold tracking-wide transition-all shadow-lg hover:shadow-cyan-500/25 w-full md:w-auto"
              >
                PROCEED TO ASSESSMENT
              </button>
            </div>
          </div>
        ) : phase === 1 ? (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-[#050b14] border border-[#1a2f4c] p-8 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.05)] relative font-sans">
              <div className="mb-6 flex items-center">
                <div className="w-3 h-3 rounded-full bg-cyan-500 mr-3 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
                <span className="text-cyan-500/80 font-mono text-sm uppercase tracking-widest">Query Database</span>
              </div>
              <p className="text-xl text-zinc-200 mb-8 leading-relaxed font-light">
                Which three computer scientists and mathematicians introduced the first practical public-key cryptosystem at MIT in 1977?
              </p>
              
              <form onSubmit={handlePhase1Submit} className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="text" 
                  value={answer1}
                  onChange={(e) => setAnswer1(e.target.value)}
                  placeholder="Enter [Names or Acronym]"
                  className="flex-1 bg-[#0a1120] border border-[#1e3a5f] rounded-md px-5 py-4 text-cyan-100 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 font-mono transition-all"
                  autoFocus
                />
                <button type="submit" className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-4 rounded-md font-sans font-semibold tracking-wide transition-all shadow-lg hover:shadow-cyan-500/25">
                  AUTHENTICATE
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-[#050b14] border border-[#1a2f4c] p-8 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.1)] relative overflow-hidden flex flex-col lg:flex-row gap-8">
              
              <div className="flex-1">
                <div className="mb-6">
                  <h3 className="text-xl text-cyan-300 font-semibold mb-2">Cryptographic Challenge</h3>
                  <p className="text-zinc-500 text-sm font-mono leading-relaxed">
                    Compute the private key <span className="text-pink-400">d</span> and decrypt ciphertext <span className="text-pink-400">C</span> to find token <span className="text-emerald-400">M</span>.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#0a1120] border border-[#1e3a5f] p-4 rounded-md">
                    <div className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Public Modulus (n)</div>
                    <div className="text-2xl font-mono text-zinc-200">33</div>
                  </div>
                  <div className="bg-[#0a1120] border border-[#1e3a5f] p-4 rounded-md">
                    <div className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Public Exponent (e)</div>
                    <div className="text-2xl font-mono text-zinc-200">3</div>
                  </div>
                  <div className="bg-[#0a1120] border border-[#1e3a5f] p-4 rounded-md col-span-2 text-center">
                    <div className="text-[10px] text-zinc-500 font-mono uppercase mb-1">Ciphertext Token (C)</div>
                    <div className="text-3xl font-mono text-pink-400">8</div>
                  </div>
                </div>
                
                <form onSubmit={handlePhase2Submit} className="flex gap-4">
                  <input 
                    type="text" 
                    value={answer2}
                    onChange={(e) => setAnswer2(e.target.value)}
                    placeholder="ENTER TOKEN (M)"
                    className="flex-1 bg-[#0a1120] border border-[#1e3a5f] rounded-md px-4 py-3 text-emerald-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-mono transition-all text-center text-xl"
                    autoFocus
                  />
                  <button type="submit" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-3 rounded-md font-sans font-bold transition-all shadow-lg hover:shadow-emerald-500/25">
                    DECRYPT
                  </button>
                </form>
              </div>

              {/* RSA Math Terminal */}
              <div className="w-full lg:w-1/2 bg-[#02050a] border border-[#0f1d30] rounded-md p-5 font-mono text-xs flex flex-col shadow-inner">
                <div className="flex justify-between items-center mb-4 border-b border-[#0f1d30] pb-2">
                  <span className="text-zinc-600">terminal.exe</span>
                  <span className="text-green-500 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div> CONNECTED</span>
                </div>
                <div className="flex-1 text-zinc-400 leading-relaxed overflow-auto">
                  <div className="mb-2"><span className="text-cyan-500">&gt;</span> Initialize RSA factorization protocol...</div>
                  <div className="mb-2"><span className="text-cyan-500">&gt;</span> n = p × q</div>
                  <div className="mb-2"><span className="text-cyan-500">&gt;</span> φ(n) = (p-1) × (q-1)</div>
                  <div className="mb-2"><span className="text-cyan-500">&gt;</span> d ≡ e⁻¹ (mod φ(n))</div>
                  <div className="mb-2"><span className="text-cyan-500">&gt;</span> M = Cᵈ mod n</div>
                  <div className="mt-4 text-zinc-600 italic">
                    // Awaiting manual computation of M...<br/>
                    // Hint: Factor 33 into primes p and q.
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chamber4;
