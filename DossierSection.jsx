import { useState } from 'react';

const CASES = [
  {
    id: 'CF-0047',
    codename: 'OPERATION CLEAN SLATE',
    category: 'DIGITAL IDENTITY',
    clearance: 'RESTRICTED',
    summary: 'Client required complete digital footprint erasure following high-profile exposure. Online presence scrubbed across 47 platforms within 72 hours.',
    outcome: 'TARGET: GHOST STATUS. ACHIEVED IN 72HRS.',
    tags: ['ERASURE', 'SOCIAL ENG.', 'PLATFORM OPS'],
  },
  {
    id: 'CF-0112',
    codename: 'OPERATION IRON CURTAIN',
    category: 'REPUTATION ARCHITECTURE',
    clearance: 'CLASSIFIED',
    summary: 'Corporate entity facing coordinated disinformation campaign. Counter-narrative deployed across underground and surface web simultaneously.',
    outcome: 'THREAT NEUTRALIZED. NARRATIVE RECLAIMED.',
    tags: ['COUNTER-OPS', 'NARRATIVE', 'PSYOPS'],
  },
  {
    id: 'CF-0201',
    codename: 'OPERATION SHADOW BRIDGE',
    category: 'SOCIAL ENGINEERING',
    clearance: 'TOP SECRET',
    summary: 'High-value target required strategic introduction to protected inner circle. Network architecture built over 30 days using deep cover methodology.',
    outcome: 'INSERTION SUCCESSFUL. OBJECTIVE COMPLETE.',
    tags: ['NETWORK', 'DEEP COVER', 'SOCIAL OPS'],
  },
  {
    id: 'CF-0298',
    codename: 'OPERATION OPEN DOOR',
    category: 'ACCESS ACQUISITION',
    clearance: 'EYES ONLY',
    summary: 'Client needed access to restricted networks and protected information systems. Legal grey-zone methodology deployed with zero trace.',
    outcome: 'ACCESS GRANTED. ZERO EXPOSURE.',
    tags: ['ACCESS', 'ZERO-TRACE', 'GHOST OPS'],
  },
];

const CLEARANCE_COLORS = {
  RESTRICTED: 'text-yellow-400',
  CLASSIFIED: 'text-orange-400',
  'TOP SECRET': 'text-red-400',
  'EYES ONLY': 'text-phosphor',
};

export default function DossierSection() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="dossier" className="py-24 px-6 relative">
      {/* Section label */}
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-phosphor" />
          <span className="font-mono text-xs text-phosphor/50 tracking-widest">// CLASSIFIED DOSSIER</span>
          <div className="flex-1 h-px bg-phosphor/10" />
          <span className="classified text-xs">FILE ARCHIVE</span>
        </div>

        <h2 className="font-display text-5xl md:text-7xl text-phosphor glow mb-4 tracking-wider">
          CASE FILES
        </h2>
        <p className="font-mono text-sm text-phosphor/50 mb-16 max-w-xl">
          SELECTED OPERATIONS — IDENTIFYING DETAILS REDACTED PER PROTOCOL 7-ALPHA
        </p>

        {/* Cards */}
        <div className="space-y-4">
          {CASES.map((c) => (
            <div
              key={c.id}
              className="dossier-card bg-slate/30 p-5 cursor-pointer"
              onClick={() => setExpanded(expanded === c.id ? null : c.id)}
            >
              {/* Card header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-6">
                  <div className="font-mono text-xs text-phosphor/30 mt-1 shrink-0">{c.id}</div>
                  <div>
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <h3 className="font-display text-lg md:text-2xl text-phosphor tracking-wider">
                        {c.codename}
                      </h3>
                      <span className={`text-xs font-mono ${CLEARANCE_COLORS[c.clearance]}`}>
                        [{c.clearance}]
                      </span>
                    </div>
                    <div className="text-xs font-mono text-phosphor/40">{c.category}</div>
                  </div>
                </div>
                <div className="text-phosphor/40 font-mono text-lg shrink-0">
                  {expanded === c.id ? '−' : '+'}
                </div>
              </div>

              {/* Expanded content */}
              {expanded === c.id && (
                <div className="mt-6 pl-12 border-l border-phosphor/20 animate-fadeIn">
                  <p className="font-mono text-sm text-phosphor/70 mb-4 leading-relaxed">
                    {c.summary}
                  </p>
                  <div className="font-mono text-xs text-green-400 mb-4 terminal-line">
                    {c.outcome}
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono text-phosphor/50 border border-phosphor/20 px-2 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-phosphor/25 text-center">
          ████ ADDITIONAL CASE FILES REDACTED ████
        </p>
      </div>
    </section>
  );
}
