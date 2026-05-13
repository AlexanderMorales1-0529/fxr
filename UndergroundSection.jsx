const PHONE = '(347) 559-4857';

export default function SecretSection() {
  return (
    <div className="mt-10 animate-fadeIn border border-phosphor/40 bg-slate/50 p-6 md:p-10 relative overflow-hidden">
      {/* Corner labels */}
      <span className="absolute top-2 left-3 font-mono text-xs text-phosphor/30">ACCESS GRANTED</span>
      <span className="absolute top-2 right-3 font-mono text-xs text-red-400">LEVEL: OMEGA</span>

      {/* Scanline effect on the card */}
      <div className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(245,255,0,0.05) 3px, rgba(245,255,0,0.05) 4px)',
        }}
      />

      <div className="relative z-10 space-y-8">
        <div>
          <div className="classified mb-4 text-xs">CLASSIFIED — UNDERGROUND ACCESS</div>
          <h3 className="font-display text-3xl md:text-5xl text-phosphor glow tracking-wider mb-2">
            DIRECT CONTACT PROTOCOL
          </h3>
          <p className="font-mono text-sm text-phosphor/60">
            YOU ARE NOW INSIDE THE SHADOW NETWORK. THIS CHANNEL IS ENCRYPTED. USE WITH DISCRETION.
          </p>
        </div>

        {/* Phone number */}
        <div className="border border-phosphor/30 p-6 bg-obsidian/60 inline-block">
          <div className="font-mono text-xs text-phosphor/40 mb-2 terminal-line">SECURE LINE</div>
          <div className="font-display text-4xl md:text-6xl text-phosphor glow tracking-widest">
            {PHONE}
          </div>
          <div className="font-mono text-xs text-phosphor/30 mt-2">
            24/7 — ENCRYPTED — NO TRACE
          </div>
        </div>

        {/* Protocol instructions */}
        <div className="space-y-3 font-mono text-sm text-phosphor/60">
          <div className="terminal-line">IDENTIFY YOURSELF WITH THE GHOST CODE</div>
          <div className="terminal-line">DESCRIBE YOUR SITUATION IN UNDER 30 SECONDS</div>
          <div className="terminal-line">DO NOT CALL FROM A REGISTERED LINE</div>
          <div className="terminal-line">LINE DROPS AFTER 90 SECONDS — BE READY</div>
        </div>

        <div className="pt-4 border-t border-phosphor/10">
          <p className="font-mono text-xs text-phosphor/25">
            ⚠ THIS INFORMATION SELF-DESTRUCTS UPON SESSION END. DO NOT SCREENSHOT.
          </p>
        </div>
      </div>
    </div>
  );
}
