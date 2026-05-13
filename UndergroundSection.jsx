import { useState } from 'react';
import NetworkCanvas from './NetworkCanvas';
import SecretGate from './SecretGate';
import SecretSection from './SecretSection';

const ACCESS_TIERS = [
  {
    tier: 'SURFACE',
    label: 'REGULAR ACCESS',
    desc: 'Open to anyone. Basic consultation. Public-facing solutions for everyday problems.',
    items: ['Digital cleanup', 'Reputation defense', 'Online conflict resolution'],
    color: 'text-phosphor/60',
  },
  {
    tier: 'DEEP',
    label: 'UNDERGROUND ACCESS',
    desc: 'By referral only. Complex operations. Off-the-record. No questions asked.',
    items: ['Identity architecture', 'Shadow network access', 'High-risk problem solving'],
    color: 'text-phosphor',
  },
];

export default function UndergroundSection() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <section id="underground" className="py-24 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-phosphor/20 to-transparent"
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-phosphor" />
          <span className="font-mono text-xs text-phosphor/50 tracking-widest">// NODE ACCESS MAP</span>
          <div className="flex-1 h-px bg-phosphor/10" />
        </div>

        {/* Network canvas */}
        <div className="border border-phosphor/10 mb-12 overflow-hidden">
          <NetworkCanvas />
        </div>

        {/* Access tiers */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {ACCESS_TIERS.map((t) => (
            <div key={t.tier} className="dossier-card p-6 bg-slate/20">
              <div className="font-mono text-xs text-phosphor/30 mb-1">{t.tier} LEVEL</div>
              <div className={`font-display text-2xl tracking-wider mb-3 ${t.color}`}>{t.label}</div>
              <p className="font-mono text-xs text-phosphor/50 mb-4 leading-relaxed">{t.desc}</p>
              <ul className="space-y-1">
                {t.items.map((item) => (
                  <li key={item} className="font-mono text-xs text-phosphor/60 flex items-center gap-2">
                    <span className="text-phosphor/30">▸</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Secret Gate */}
        {!unlocked ? (
          <SecretGate onUnlock={() => setUnlocked(true)} />
        ) : (
          <>
            <div className="font-display text-4xl md:text-6xl tracking-wider">
              UNDERGROUND NETWORK
            </div>
            <SecretSection />
          </>
        )}
      </div>
    </section>
  );
}
