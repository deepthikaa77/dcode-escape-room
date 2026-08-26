import React, { useEffect, useState } from 'react';
import SkullMaster from './SkullMaster';

const SPARKS = ['💀', '⚡', '✨', '🔓', '👑', '🏆', '⭐', '🎯', '🔐', '💾', '⚔️', '🪶', '⚙️'];

const VictoryScreen = ({ onRestart }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#0d0d0f' }}
    >
      {/* Radial glow bg */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.12) 0%, rgba(139,0,0,0.06) 40%, transparent 70%)'
      }} />

      {/* Floating sparks */}
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="absolute text-2xl select-none pointer-events-none"
          style={{
            left: `${5 + i * 7}%`,
            top: `${10 + (i % 4) * 20}%`,
            animation: `float ${2 + i * 0.3}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
            opacity: 0.5,
          }}
        >
          {s}
        </span>
      ))}

      {/* Main card */}
      <div
        className={`relative text-center px-10 py-12 rounded-2xl border max-w-lg w-full mx-4 transition-all duration-700 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        style={{
          backgroundColor: '#13131a',
          borderColor: 'rgba(201,168,76,0.4)',
          boxShadow: '0 0 80px rgba(201,168,76,0.15), 0 0 160px rgba(139,0,0,0.08)',
        }}
      >
        {/* Top gold bar */}
        <div className="h-1 rounded-full mb-8 mx-auto w-3/4" style={{
          background: 'linear-gradient(to right, transparent, #c9a84c, transparent)',
          boxShadow: '0 0 12px rgba(201,168,76,0.6)',
          animation: 'cryptPulse 1.5s ease-in-out infinite',
        }} />

        {/* Trophy skull */}
        <div className="flex justify-center mb-2">
          <SkullMaster state="correct" customMessage="You outsmarted the Cipher Master! 👑" />
        </div>

        {/* Title */}
        <h1
          className="text-4xl md:text-5xl font-serif font-bold uppercase tracking-widest mb-3"
          style={{ color: '#c9a84c', textShadow: '0 0 30px rgba(201,168,76,0.7)' }}
        >
          YOU ESCAPED!
        </h1>

        <p className="font-mono text-sm mb-2" style={{ color: 'rgba(232,224,208,0.5)' }}>
          ALL 4 SEALS BROKEN
        </p>

        <p className="font-serif text-lg mb-8" style={{ color: 'rgba(232,224,208,0.75)' }}>
          The Cipher Master has been defeated.<br />
          <span style={{ color: '#c9a84c' }}>You are the true Codebreaker.</span>
        </p>

        {/* Chambers completed list */}
        <div className="grid grid-cols-2 gap-3 mb-8 text-left">
          {[
            { icon: '⚔️', name: 'The Roman Crypt',    cipher: 'Caesar Cipher' },
            { icon: '🪶', name: 'The Babington Tomb', cipher: 'Vigenère Cipher' },
            { icon: '⚙️', name: 'Bletchley Bunker',   cipher: 'Enigma Machine' },
            { icon: '💾', name: 'The Silicon Vault',  cipher: 'RSA Cryptography' },
          ].map((c, i) => (
            <div key={i} className="rounded-lg px-3 py-2 border flex items-center gap-2"
              style={{ backgroundColor: 'rgba(201,168,76,0.05)', borderColor: 'rgba(201,168,76,0.2)' }}>
              <span>{c.icon}</span>
              <div>
                <div className="font-mono text-[10px] uppercase" style={{ color: '#c9a84c' }}>{c.cipher}</div>
                <div className="font-serif text-xs" style={{ color: 'rgba(232,224,208,0.6)' }}>{c.name}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Restart button */}
        <button
          onClick={onRestart}
          className="px-10 py-3 rounded-lg font-mono font-bold text-sm transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(to right, #8b0000, #c9a84c)',
            color: '#0d0d0f',
            boxShadow: '0 0 20px rgba(201,168,76,0.3)',
          }}
        >
          💀 CHALLENGE AGAIN
        </button>

        {/* Bottom gold bar */}
        <div className="h-1 rounded-full mt-8 mx-auto w-3/4" style={{
          background: 'linear-gradient(to right, transparent, #c9a84c, transparent)',
          boxShadow: '0 0 12px rgba(201,168,76,0.6)',
          animation: 'cryptPulse 1.5s ease-in-out infinite',
          animationDelay: '0.75s',
        }} />
      </div>
    </div>
  );
};

export default VictoryScreen;
