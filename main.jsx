import { useState, useEffect } from 'react';

const STATUS_ITEMS = [
  { label: 'ENCRYPTION', value: 'AES-256', status: 'ACTIVE' },
  { label: 'VPN NODES', value: '14 ACTIVE', status: 'SECURE' },
  { label: 'TRACE PROTOCOL', value: 'GHOST MODE', status: 'ENABLED' },
  { label: 'THREAT LEVEL', value: 'NOMINAL', status: 'GREEN' },
  { label: 'UPTIME', value: '99.97%', status: 'STABLE' },
  { label: 'CASES RESOLVED', value: '∞', status: 'CLASSIFIED' },
];

export default function SystemStatus() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = time.toUTCString().replace('GMT', 'UTC');

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-obsidian border-t border-phosphor/20 py-1 px-4 overflow-hidden">
      <div className="flex items-center gap-2 text-xs font-mono text-phosphor/60 whitespace-nowrap animate-none">
        <span className="text-phosphor glow-sm shrink-0">// SYS STATUS</span>
        <span className="text-phosphor/30">|</span>
        <div className="flex gap-6 overflow-hidden">
          {STATUS_ITEMS.map((item) => (
            <span key={item.label} className="shrink-0">
              <span className="text-phosphor/40">{item.label}:</span>{' '}
              <span className="text-phosphor">{item.value}</span>{' '}
              <span className="text-green-400">[{item.status}]</span>
            </span>
          ))}
        </div>
        <span className="text-phosphor/30 ml-auto shrink-0">|</span>
        <span className="shrink-0 text-phosphor/50">{timeStr}</span>
      </div>
    </div>
  );
}
