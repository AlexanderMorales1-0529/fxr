import { useState } from 'react';

export default function Footer() {
  const [burned, setBurned] = useState(false);

  const handleBurn = () => {
    setBurned(true);
    setTimeout(() => setBurned(false), 3000);
  };

  return (
    <footer className="border-t border-phosphor/10 py-12 px-6 pb-20">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-display text-3xl text-phosphor glow tracking-widest mb-2">
              CIPHER_FIXER
            </div>
            <div className="font-mono text-xs text-phosphor/30">
              SHADOW ARCHITECT PROTOCOL v7.0
            </div>
          </div>

          <div className="font-mono text-xs text-phosphor/30 space-y-1">
            <div>// NO LOGS. NO TRACES. NO RECORDS.</div>
            <div>// WE WERE NEVER HERE.</div>
          </div>

          <button
            onClick={handleBurn}
            className={`btn-outline px-6 py-3 text-sm transition-all duration-300 ${
              burned ? 'border-red-500 text-red-400' : ''
            }`}
          >
            {burned ? '🔥 BURNING...' : 'BURN AFTER READING'}
          </button>
        </div>

        <div className="mt-10 pt-6 border-t border-phosphor/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-phosphor/15">
            © {new Date().getFullYear()} CIPHER FIXER — ALL OPERATIONS CLASSIFIED
          </p>
          <p className="font-mono text-xs text-phosphor/15">
            THIS SITE DOES NOT EXIST.
          </p>
        </div>
      </div>
    </footer>
  );
}
