import React, { useState } from 'react';
import Chamber1 from './components/Chamber1';
import Chamber2 from './components/Chamber2';
import Chamber3 from './components/Chamber3';
import Chamber4 from './components/Chamber4';
import SkullMaster from './components/SkullMaster';
import VictoryScreen from './components/VictoryScreen';

const CHAMBERS = [
  { id: 1, name: "The Roman Crypt",      era: "44 BCE",             icon: "⚔️",  color: "from-amber-900/40 to-tomb",   border: "border-amber-700/30",  glow: "rgba(180,120,40,0.3)"  },
  { id: 2, name: "The Babington Tomb",   era: "1586 CE",            icon: "🪶",  color: "from-red-950/40 to-tomb",     border: "border-red-800/30",    glow: "rgba(139,0,0,0.35)"    },
  { id: 3, name: "Bletchley Bunker",     era: "1942 CE",            icon: "⚙️",  color: "from-emerald-950/40 to-tomb", border: "border-emerald-800/30",glow: "rgba(57,255,20,0.2)"   },
  { id: 4, name: "The Silicon Vault",    era: "1977 CE – Present",  icon: "💾",  color: "from-cyan-950/40 to-tomb",    border: "border-cyan-800/30",   glow: "rgba(6,182,212,0.25)"  },
];

const Particles = () => null;

// Crypt door card
const ChamberDoor = ({ chamber, isUnlocked, isCompleted, justUnlocked, onClick }) => (
  <div
    onClick={onClick}
    className={`relative group overflow-hidden rounded-2xl border-2 transition-all duration-500 ${
      isUnlocked
        ? `${chamber.border} bg-gradient-to-br ${chamber.color} cursor-pointer`
        : 'border-bone/5 bg-tomb/40 cursor-not-allowed'
    } ${justUnlocked ? 'door-unlock' : ''}`}
    style={isUnlocked ? { boxShadow: `0 0 0 1px ${chamber.glow}, 0 8px 32px ${chamber.glow}` } : {}}
  >
    {/* Completed ribbon */}
    {isCompleted && (
      <div className="absolute top-3 right-3 bg-gold/20 border border-gold/40 text-gold text-[10px] font-mono px-2 py-0.5 rounded-full z-10">
        ✓ SEALED
      </div>
    )}

    {/* Door arch top decoration */}
    <div className={`h-2 w-full ${isUnlocked ? 'bg-gradient-to-r from-transparent via-gold/30 to-transparent' : 'bg-bone/5'}`} />

    <div className="p-7">
      {/* Icon + era */}
      <div className="flex items-center justify-between mb-4">
        <span className={`text-4xl transition-transform duration-300 ${isUnlocked ? 'group-hover:scale-110' : 'opacity-20 grayscale'}`}>
          {chamber.icon}
        </span>
        <span className={`font-mono text-xs ${isUnlocked ? 'text-bone/40' : 'text-bone/15'}`}>
          {chamber.era}
        </span>
      </div>

      {/* Chamber number */}
      <p className={`font-mono text-xs uppercase tracking-widest mb-1 ${isUnlocked ? 'text-gold/60' : 'text-bone/15'}`}>
        Chamber {chamber.id}
      </p>

      {/* Chamber name */}
      <h3 className={`text-xl font-serif font-bold mb-5 transition-all duration-300 ${
        isUnlocked
          ? 'text-bone group-hover:text-gold'
          : 'text-bone/20'
      }`}>
        {chamber.name}
      </h3>

      {/* CTA */}
      <div className={`flex items-center gap-2 text-sm font-mono transition-colors ${
        isUnlocked ? 'text-bone/40 group-hover:text-gold' : 'text-bone/10'
      }`}>
        {isUnlocked ? (
          <>
            <span>💀 Enter the Crypt</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </>
        ) : (
          <span>🔒 Break the previous seal first</span>
        )}
      </div>
    </div>

    {/* Door bottom decoration */}
    <div className={`h-1 w-full ${isUnlocked ? 'bg-gradient-to-r from-transparent via-gold/20 to-transparent' : 'bg-bone/5'}`} />
  </div>
);

function App() {
  const [currentChamber, setCurrentChamber] = useState(0);
  const [maxUnlockedChamber, setMaxUnlockedChamber] = useState(1);
  const [prevChamber, setPrevChamber] = useState(null);
  const [justUnlocked, setJustUnlocked] = useState(null);
  const [chamberKey, setChamberKey] = useState(0);

  const handleChamberComplete = (nextChamberId) => {
    const newMax = Math.max(maxUnlockedChamber, nextChamberId);
    setMaxUnlockedChamber(newMax);
    if (nextChamberId <= 4) setJustUnlocked(nextChamberId);
    setCurrentChamber(nextChamberId);
  };

  const handleRestart = () => {
    setCurrentChamber(0);
    setMaxUnlockedChamber(1);
    setPrevChamber(null);
    setJustUnlocked(null);
  };

  const enterChamber = (id) => {
    setPrevChamber(currentChamber);
    setCurrentChamber(id);
    setChamberKey(k => k + 1);
  };

  const completedCount = maxUnlockedChamber - 1;

  if (currentChamber === 5) return <VictoryScreen onRestart={handleRestart} />;

  return (
    <div className="min-h-screen text-bone flex flex-col font-sans relative overflow-hidden" style={{ backgroundColor: '#0d0d0f' }}>

      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 15% 40%, rgba(139,0,0,0.07) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(57,255,20,0.04) 0%, transparent 50%), radial-gradient(ellipse at 50% 90%, rgba(201,168,76,0.05) 0%, transparent 55%)'
      }} />

      {/* Fog layers */}
      <div className="fog-layer" />
      <div className="fog-layer fog-layer-2" />

      {/* ── Header ── */}
      <header className="relative z-10 border-b border-gold/20 backdrop-blur-md px-4 py-3 md:p-5 shadow-2xl" style={{ backgroundColor: 'rgba(19,19,26,0.92)' }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1
              className="text-lg md:text-3xl font-bold font-serif tracking-widest uppercase glitch-effect truncate"
              data-text="DCode If U Can"
              style={{ color: '#c9a84c', textShadow: '0 0 10px rgba(201,168,76,0.5)' }}
            >
              DCode If U Can
            </h1>
            <p className="text-bone/35 mt-0.5 font-mono text-[10px] md:text-xs tracking-widest uppercase">💀 Cipher Master's Crypt</p>
          </div>

          {/* Progress pill */}
          <div className="flex flex-col items-end gap-1 shrink-0">
            <div className="flex items-center gap-1.5">
              {CHAMBERS.map(c => (
                <div
                  key={c.id}
                  className="w-5 h-5 md:w-6 md:h-6 rounded-full border flex items-center justify-center text-[10px] md:text-xs transition-all duration-500"
                  style={
                    c.id < maxUnlockedChamber
                      ? { borderColor: '#c9a84c', backgroundColor: 'rgba(201,168,76,0.2)', color: '#c9a84c' }
                      : c.id === maxUnlockedChamber
                      ? { borderColor: '#39ff14', backgroundColor: 'rgba(57,255,20,0.1)', color: '#39ff14' }
                      : { borderColor: 'rgba(232,224,208,0.1)', color: 'rgba(232,224,208,0.2)' }
                  }
                >
                  {c.id < maxUnlockedChamber ? '✓' : c.id === maxUnlockedChamber ? '●' : '○'}
                </div>
              ))}
            </div>
            <span className="font-mono text-[9px] md:text-[10px] text-bone/30 uppercase tracking-widest">
              {completedCount}/4 Seals Broken
            </span>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 relative z-10 max-w-6xl w-full mx-auto p-6 flex flex-col">

        {currentChamber === 0 ? (
          <div className="flex-1 flex flex-col justify-center relative animate-hub-in">
            <Particles />

            {/* Skull + welcome */}
            <div className="text-center mb-10 relative z-10">

              <div className="flex justify-center mb-4">
                <SkullMaster state="neutral" customMessage="Can you outsmart the Cipher Master? 💀" />
              </div>
              <h2 className="text-3xl md:text-4xl font-serif mb-3" style={{ color: '#e8e0d0', textShadow: '0 0 20px rgba(201,168,76,0.3)' }}>
                Welcome, Little Codebreaker.
              </h2>
              <p className="text-bone/45 leading-relaxed max-w-xl mx-auto text-sm">
                Four ancient crypts. Four hidden ciphers. Break every seal to prove you can outsmart the Cipher Master himself.
              </p>

              {/* Progress bar */}
              <div className="mt-6 max-w-xs mx-auto">
                <div className="flex justify-between text-[10px] font-mono text-bone/30 mb-1">
                  <span>PROGRESS</span>
                  <span>{completedCount}/4 CRYPTS</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(232,224,208,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(completedCount / 4) * 100}%`,
                      background: 'linear-gradient(to right, #8b0000, #c9a84c)',
                      boxShadow: '0 0 8px rgba(201,168,76,0.5)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Chamber doors grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
              {CHAMBERS.map(chamber => (
                <ChamberDoor
                  key={chamber.id}
                  chamber={chamber}
                  isUnlocked={chamber.id <= maxUnlockedChamber}
                  isCompleted={chamber.id < maxUnlockedChamber}
                  justUnlocked={chamber.id === justUnlocked}
                  onClick={() => chamber.id <= maxUnlockedChamber && enterChamber(chamber.id)}
                />
              ))}
            </div>
          </div>

        ) : (
          <div className="flex-1 flex flex-col relative h-full">
            <button
              onClick={() => enterChamber(0)}
              className="absolute -top-4 -left-4 p-4 transition-colors group flex items-center z-20 font-mono text-sm"
              style={{ color: 'rgba(232,224,208,0.4)' }}
              onMouseEnter={e => e.currentTarget.style.color = '#c9a84c'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(232,224,208,0.4)'}
            >
              <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Return to Crypt
            </button>

            <div className="flex-1 rounded-xl overflow-hidden shadow-2xl mt-8 border animate-slide-in" style={{ backgroundColor: '#13131a', borderColor: 'rgba(201,168,76,0.12)' }}>
              {currentChamber === 1 && <Chamber1 key={chamberKey} onComplete={() => handleChamberComplete(2)} />}
              {currentChamber === 2 && <Chamber2 key={chamberKey} onComplete={() => handleChamberComplete(3)} />}
              {currentChamber === 3 && <Chamber3 key={chamberKey} onComplete={() => handleChamberComplete(4)} />}
              {currentChamber === 4 && <Chamber4 key={chamberKey} onComplete={() => handleChamberComplete(5)} />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
