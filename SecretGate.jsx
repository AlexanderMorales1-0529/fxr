import { useState, useEffect } from 'react';
import DecipherText from './DecipherText';

const BOOT_LINES = [
  'INITIALIZING SHADOW ARCHITECT PROTOCOL...',
  'ESTABLISHING ENCRYPTED TUNNEL...',
  'GHOST MODE: ACTIVE',
  'IDENTITY: REDACTED',
  'CLEARANCE LEVEL: OMEGA',
  'SYSTEM READY.',
];

export default function HeroSection() {
  const [bootLines, setBootLines] = useState([]);
  const [showMain, setShowMain] = useState(false);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setBootLines((prev) => [...prev, line]);
        if (i === BOOT_LINES.length - 1) {
          setTimeout(() => setShowMain(true), 600);
        }
      }, i * 400 + 300);
    });
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6 pt-20 pb-24"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,255,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,255,0,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, #0A0B0D 100%)' }}
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Boot sequence terminal */}
        <div className="mb-12 font-mono text-xs text-phosphor/50 space-y-1">
          {bootLines.map((line, i) => (
            <div key={i} className="terminal-line animate-fadeIn">
              {line}
            </div>
          ))}
        </div>

        {showMain && (
          <>
            {/* Classification badge */}
            <div className="flex items-center gap-4 mb-6">
              <span className="classified">TOP SECRET</span>
              <span className="classified">EYES ONLY</span>
              <span className="text-xs font-mono text-phosphor/30">FILE #CF-0001</span>
            </div>

            {/* Main headline */}
            <h1 className="font-display text-6xl md:text-9xl text-phosphor glow mb-6 leading-none tracking-wider">
              <DecipherText text="CIPHER" delay={0} />
              <br />
              <DecipherText text="FIXER" delay={300} />
            </h1>

            {/* Tagline */}
            <p className="font-mono text-sm md:text-base text-phosphor/70 max-w-2xl mb-10 leading-relaxed">
              <DecipherText
                text="AN ELITE DIGITAL & SOCIAL ARCHITECTURE AGENCY. WE RESOLVE COMPLEX, HIGH-STAKES PROBLEMS WITH ABSOLUTE DISCRETION."
                delay={800}
              />
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.getElementById('dossier')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary px-8 py-3 text-sm"
              >
                ACCESS DOSSIER
              </button>
              <button
                onClick={() => document.getElementById('uplink')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline px-8 py-3 text-sm"
              >
                ESTABLISH UPLINK
              </button>
            </div>

            {/* Scroll indicator */}
            <div className="mt-20 flex items-center gap-3 text-xs font-mono text-phosphor/30">
              <div className="w-px h-8 bg-phosphor/20" />
              <span>SCROLL TO CONTINUE</span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
