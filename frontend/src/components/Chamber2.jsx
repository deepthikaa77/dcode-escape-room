import React, { useState } from 'react';

const Chamber2 = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [error, setError] = useState('');
  
  const handlePhase1Submit = (e) => {
    e.preventDefault();
    const ans = answer1.toLowerCase();
    if (ans.includes('walsingham') || ans.includes('sir francis')) {
      setPhase(2);
      setError('');
    } else {
      setError('Incorrect. The Queen\'s life remains in the balance.');
    }
  };

  const handlePhase2Submit = (e) => {
    e.preventDefault();
    if (answer2.toUpperCase().replace(/\s/g, '') === 'SCOTTISHQUEEN') {
      onComplete();
    } else {
      setError('Decryption failed. The vault remains sealed.');
    }
  };

  return (
    <div className="h-full flex flex-col p-8 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')] bg-zinc-950 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950 pointer-events-none"></div>
      
      <div className="relative z-10 flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="border-b border-zinc-800 pb-4 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-serif text-[#e4d5b7]">The Babington Conspiracy Vault</h2>
            <p className="text-zinc-500 font-mono text-sm mt-1">1586 CE | Protocol: Polyalphabetic Substitution</p>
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
            <div className="bg-[#1a1510]/90 border border-[#4a3f32] p-8 rounded-xl shadow-2xl backdrop-blur-sm prose prose-invert prose-amber max-w-none">
              <h3 className="text-2xl font-serif text-[#e4d5b7] mb-4">Historical Context: Frequency Analysis & The Vigenère Cipher</h3>
              <p className="text-[#d4c5b0] leading-relaxed mb-4 font-serif">
                By the 16th century, simple substitution ciphers (like Caesar's) were easily broken using <strong>Frequency Analysis</strong>. Since letters like 'E' and 'T' appear most often in English, cryptanalysts simply counted the most frequent symbols in a ciphertext to crack it. This is exactly how Sir Francis Walsingham decoded Mary, Queen of Scots' letters.
              </p>
              <p className="text-[#d4c5b0] leading-relaxed mb-4 font-serif">
                To combat this, the <strong>Vigenère Cipher</strong> was popularized. It uses a keyword and a grid (the <em>Tabula Recta</em>) to change the shift for every single letter! This means the letter 'E' might be encrypted as 'X' one time, and 'M' the next, flattening the frequency spikes and making it mathematically stronger.
              </p>
              <button 
                onClick={() => setPhase(1)} 
                className="bg-[#5c4d3c] hover:bg-[#7a6752] text-[#f0e6d2] px-8 py-3 rounded font-serif font-bold transition-colors shadow-lg border border-[#7a6752] mt-4"
              >
                PROCEED TO ASSESSMENT
              </button>
            </div>
          </div>
        ) : phase === 1 ? (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-[#1a1510]/90 border border-[#4a3f32] p-8 rounded-xl shadow-2xl backdrop-blur-sm">
              <div className="mb-6 flex items-center text-[#8c7a6b] font-serif italic text-lg">
                <span className="w-8 h-px bg-[#4a3f32] mr-4"></span>
                Royal Intercept
                <span className="w-8 h-px bg-[#4a3f32] ml-4"></span>
              </div>
              <p className="text-xl text-[#d4c5b0] mb-8 leading-relaxed font-serif">
                "Who was the English spymaster who decrypted the Babington plot letters using frequency analysis to convict Mary, Queen of Scots?"
              </p>
              
              <form onSubmit={handlePhase1Submit} className="flex gap-4">
                <input 
                  type="text" 
                  value={answer1}
                  onChange={(e) => setAnswer1(e.target.value)}
                  placeholder="Enter [Spymaster Name]"
                  className="flex-1 bg-zinc-950/50 border border-[#4a3f32] rounded px-4 py-3 text-[#d4c5b0] focus:outline-none focus:border-amber-700 font-serif transition-colors"
                  autoFocus
                />
                <button type="submit" className="bg-[#5c4d3c] hover:bg-[#7a6752] text-[#f0e6d2] px-8 py-3 rounded font-serif font-bold transition-colors shadow-lg border border-[#7a6752]">
                  VERIFY
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <div className="bg-[#1a1612] border border-[#3e3423] p-6 rounded-xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-6">
              
              <div className="flex-1">
                <div className="mb-6 flex justify-between items-center">
                  <h3 className="text-xl font-serif text-[#e4d5b7]">Intercepted Dispatch</h3>
                  <div className="px-3 py-1 bg-red-900/30 border border-red-900/50 rounded text-red-400 font-mono text-xs tracking-widest">
                    KEYWORD: CROWN
                  </div>
                </div>
                
                <div className="bg-[#110e0c] border border-[#2e261a] p-6 rounded text-center mb-6 shadow-inner">
                  <div className="font-mono text-xs text-zinc-500 mb-2">CIPHERTEXT</div>
                  <p className="font-mono text-2xl tracking-[0.4em] text-zinc-300 mb-4">
                    UCR XCSW VMCVG
                  </p>
                  
                  <div className="font-mono text-xs text-zinc-500 mb-2">KEY ALIGNMENT</div>
                  <p className="font-mono text-lg tracking-[0.4em] text-red-400/80">
                    CRO WNCR OWNCR
                  </p>
                </div>
                
                <form onSubmit={handlePhase2Submit} className="flex flex-col gap-4">
                  <input 
                    type="text" 
                    value={answer2}
                    onChange={(e) => setAnswer2(e.target.value.toUpperCase())}
                    placeholder="ENTER DECRYPTED MESSAGE"
                    className="w-full bg-[#0a0807] border border-[#3e3423] rounded px-4 py-3 text-[#e4d5b7] focus:outline-none focus:border-red-900/80 font-mono uppercase transition-colors text-center tracking-widest"
                    autoFocus
                  />
                  <button type="submit" className="bg-gradient-to-r from-[#4a1c1c] to-[#2d1111] hover:from-[#5a2222] hover:to-[#3d1717] text-[#e4d5b7] px-8 py-3 rounded font-serif font-bold transition-all border border-[#7a2e2e]/50 hover:border-[#9a3a3a] shadow-lg">
                    OPEN VAULT
                  </button>
                </form>
              </div>

              {/* Tabula Recta Visual Aid */}
              <div className="w-full md:w-1/3 bg-[#110e0c] border border-[#2e261a] rounded p-4 flex flex-col">
                <div className="text-xs text-center text-zinc-500 font-mono mb-2 border-b border-[#2e261a] pb-2">TABULA RECTA (SNIPPET)</div>
                <div className="flex-1 overflow-auto text-[10px] font-mono text-zinc-600 leading-tight">
                  <div className="flex text-zinc-400 mb-1"><span className="w-4 font-bold text-red-500/80"> </span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
                  <div className="flex hover:bg-zinc-800/50"><span className="w-4 font-bold text-red-500/80">C</span>CDEFGHIJKLMNOPQRSTUVWXYZAB</div>
                  <div className="flex hover:bg-zinc-800/50"><span className="w-4 font-bold text-red-500/80">O</span>OPQRSTUVWXYZABCDEFGHIJKLMN</div>
                  <div className="flex hover:bg-zinc-800/50"><span className="w-4 font-bold text-red-500/80">R</span>RSTUVWXYZABCDEFGHIJKLMNOPQ</div>
                  <div className="flex hover:bg-zinc-800/50"><span className="w-4 font-bold text-red-500/80">W</span>WXYZABCDEFGHIJKLMNOPQRSTUV</div>
                  <div className="flex hover:bg-zinc-800/50"><span className="w-4 font-bold text-red-500/80">N</span>NOPQRSTUVWXYZABCDEFGHIJKLM</div>
                  <div className="mt-4 text-zinc-500 italic">
                    Find the KEY letter on the left.<br/>
                    Follow the row to the CIPHER letter.<br/>
                    Look UP to the top row for the PLAIN letter.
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

export default Chamber2;
