import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'hero', label: 'TERMINAL', path: '/root/home' },
  { id: 'dossier', label: 'DOSSIER', path: '/root/cases' },
  { id: 'underground', label: 'NETWORK', path: '/root/underground' },
  { id: 'uplink', label: 'UPLINK', path: '/root/contact' },
];

export default function Navigation() {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-obsidian/95 backdrop-blur border-b border-phosphor/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          className="font-display text-phosphor text-2xl tracking-widest glow"
        >
          CIPHER<span className="text-phosphor/40">_</span>FIXER
        </button>

        {/* Directory tree nav */}
        <div className="hidden md:flex items-center gap-1 font-mono text-xs">
          <span className="text-phosphor/30">/root/</span>
          {NAV_ITEMS.map((item, idx) => (
            <span key={item.id} className="flex items-center">
              {idx > 0 && <span className="text-phosphor/20 mx-1">›</span>}
              <button
                onClick={() => scrollTo(item.id)}
                className={`px-2 py-1 transition-all duration-200 hover:text-phosphor ${
                  active === item.id
                    ? 'text-phosphor glow-sm border-b border-phosphor'
                    : 'text-phosphor/50'
                }`}
              >
                {item.label}
              </button>
            </span>
          ))}
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-phosphor/50 hidden sm:block">SECURE CONNECTION</span>
        </div>
      </div>
    </nav>
  );
}
