import React, { useState } from 'react';
import Chamber1 from './components/Chamber1';
import Chamber2 from './components/Chamber2';
import Chamber3 from './components/Chamber3';
import Chamber4 from './components/Chamber4';

function App() {
  const [currentChamber, setCurrentChamber] = useState(0);
  const [maxUnlockedChamber, setMaxUnlockedChamber] = useState(1);

  const handleChamberComplete = (nextChamberId) => {
    setMaxUnlockedChamber(prev => Math.max(prev, nextChamberId));
    setCurrentChamber(nextChamberId > 4 ? 0 : nextChamberId);
  };

  const chambers = [
    { id: 1, name: "The Roman Senate", era: "44 BCE", component: Chamber1 },
    { id: 2, name: "The Babington Vault", era: "1586 CE", component: Chamber2 },
    { id: 3, name: "Bletchley Park Hut 8", era: "1942 CE", component: Chamber3 },
    { id: 4, name: "The Silicon Age", era: "1977 CE - Present", component: Chamber4 },
  ];

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-700 via-zinc-900 to-black"></div>
      
      <header className="relative z-10 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md p-6 shadow-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-serif tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500 uppercase glitch-effect" data-text="DCode If U Can">
              DCode If U Can
            </h1>
            <p className="text-zinc-400 mt-1 font-mono text-sm tracking-widest uppercase opacity-80">Chronological Security Audit</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded font-mono text-xs text-zinc-500 shadow-inner flex flex-col items-end">
              <span className="uppercase text-[10px] text-zinc-600 mb-1">Current Protocol</span>
              <span className="text-emerald-400">{currentChamber === 0 ? "HUB" : chambers[currentChamber - 1].name}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 relative z-10 max-w-6xl w-full mx-auto p-6 flex flex-col">
        {currentChamber === 0 ? (
          <div className="flex-1 flex flex-col justify-center">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <h2 className="text-4xl font-serif mb-4 text-zinc-200">Welcome, Analyst.</h2>
              <p className="text-zinc-400 leading-relaxed">
                You are about to embark on a chronological audit of human cryptography. 
                Progress through four distinct historical eras. Understand the context, unlock the artifact, and decrypt the way forward.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {chambers.map((chamber, idx) => {
                const isUnlocked = chamber.id <= maxUnlockedChamber;
                return (
                  <div 
                    key={chamber.id}
                    className={`relative group overflow-hidden rounded-xl border ${isUnlocked ? 'border-zinc-800 bg-zinc-900/50 cursor-pointer hover:border-emerald-500/50 hover:bg-zinc-800/80 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]' : 'border-zinc-800/50 bg-zinc-950/50 cursor-not-allowed opacity-60'} p-8 transition-all duration-500`}
                    onClick={() => isUnlocked && setCurrentChamber(chamber.id)}
                  >
                    <div className="absolute top-0 right-0 p-4 font-mono text-xs text-zinc-600 transition-colors">
                      {chamber.era}
                    </div>
                    <h3 className={`text-xl font-serif mb-2 transition-colors ${isUnlocked ? 'text-zinc-300 group-hover:text-white' : 'text-zinc-600'}`}>Chamber {chamber.id}</h3>
                    <h4 className={`text-2xl font-bold transition-all ${isUnlocked ? 'text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400 group-hover:from-emerald-400 group-hover:to-cyan-400' : 'text-zinc-700'}`}>
                      {chamber.name}
                    </h4>
                    <div className={`mt-6 flex items-center text-sm font-mono transition-colors ${isUnlocked ? 'text-zinc-500 group-hover:text-emerald-400' : 'text-zinc-800'}`}>
                      <span>{isUnlocked ? 'Initialize Sequence' : 'LOCKED - Complete previous protocols'}</span>
                      {isUnlocked ? (
                        <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col relative h-full">
            <button 
              onClick={() => setCurrentChamber(0)}
              className="absolute -top-4 -left-4 p-4 text-zinc-500 hover:text-emerald-400 transition-colors group flex items-center z-20"
            >
              <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="font-mono text-sm">Return to Hub</span>
            </button>
            
            <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl mt-8">
               {currentChamber === 1 && <Chamber1 onComplete={() => handleChamberComplete(2)} />}
               {currentChamber === 2 && <Chamber2 onComplete={() => handleChamberComplete(3)} />}
               {currentChamber === 3 && <Chamber3 onComplete={() => handleChamberComplete(4)} />}
               {currentChamber === 4 && <Chamber4 onComplete={() => handleChamberComplete(5)} />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
