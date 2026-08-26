import React, { useEffect, useState } from 'react';

const sparks = ['💀', '⚡', '✨', '🔓', '💥', '⭐', '🎯', '👁'];

const CrackedIt = ({ message = 'CRACKED IT!', subMessage = 'The Cipher Master bows to you!', onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 300);
    }, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-300"
      style={{
        backgroundColor: 'rgba(0,0,0,0.88)',
        opacity: visible ? 1 : 0,
        backdropFilter: 'blur(4px)',
      }}
    >
      {/* Floating sparks */}
      {sparks.map((s, i) => (
        <span
          key={i}
          className="absolute text-2xl select-none pointer-events-none"
          style={{
            left: `${8 + i * 11}%`,
            top: `${20 + (i % 3) * 20}%`,
            animation: `float ${1.5 + i * 0.2}s ease-in-out infinite`,
            animationDelay: `${i * 0.15}s`,
            opacity: 0.7,
          }}
        >
          {s}
        </span>
      ))}

      {/* Main card */}
      <div
        className="relative text-center px-12 py-10 rounded-2xl border"
        style={{
          backgroundColor: '#13131a',
          borderColor: 'rgba(201,168,76,0.4)',
          boxShadow: '0 0 60px rgba(201,168,76,0.2), 0 0 120px rgba(201,168,76,0.08)',
          animation: 'float 2s ease-in-out infinite',
        }}
      >
        {/* Skull */}
        <div className="text-6xl mb-4" style={{ animation: 'float 1s ease-in-out infinite' }}>💀</div>

        {/* Main message */}
        <h2
          className="text-4xl font-serif font-bold mb-2 uppercase tracking-widest"
          style={{ color: '#c9a84c', textShadow: '0 0 20px rgba(201,168,76,0.6)' }}
        >
          {message}
        </h2>

        {/* Sub message */}
        <p className="font-mono text-sm" style={{ color: 'rgba(232,224,208,0.6)' }}>
          {subMessage}
        </p>

        {/* Gold bar */}
        <div
          className="mt-6 h-1 rounded-full mx-auto"
          style={{
            width: '80%',
            background: 'linear-gradient(to right, transparent, #c9a84c, transparent)',
            boxShadow: '0 0 10px rgba(201,168,76,0.5)',
            animation: 'cryptPulse 0.8s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  );
};

export default CrackedIt;
