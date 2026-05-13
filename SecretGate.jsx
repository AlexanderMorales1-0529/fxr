import { useState, useRef } from 'react';

const SECRET_CODE = 'GHOST';
const REQUIRED_CLICKS = 5;

export default function SecretGate({ onUnlock }) {
  const [clicks, setClicks] = useState(0);
  const [showInput, setShowInput] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);

  const handleNetworkClick = () => {
    const next = clicks + 1;
    setClicks(next);
    if (next >= REQUIRED_CLICKS) {
      setShowInput(true);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim().toUpperCase() === SECRET_CODE) {
      onUnlock();
    } else {
      setError('ACCESS DENIED — INVALID PASSPHRASE');
      setShake(true);
      setInput('');
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Clickable NETWORK word */}
      <div className="font-display text-4xl md:text-6xl tracking-wider flex items-end gap-3">
        <span>UNDERGROUND</span>{' '}
        <button
          onClick={handleNetworkClick}
          className="relative text-phosphor hover:glow transition-all duration-200 focus:outline-none"
          title="..."
        >
          NETWORK
          {/* Click dots */}
          <div className="absolute -top-3 left-0 flex gap-1">
            {Array.from({ length: REQUIRED_CLICKS }).map((_, i) => (
              <span
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  i < clicks ? 'bg-phosphor glow-sm' : 'bg-phosphor/10'
                }`}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Secret input */}
      {showInput && (
        <div className="animate-fadeIn">
          <div className="font-mono text-xs text-phosphor/50 mb-3 terminal-line">
            PASSPHRASE REQUIRED — ENTER CLEARANCE CODE
          </div>
          <form
            onSubmit={handleSubmit}
            className={`flex gap-3 items-center ${shake ? 'animate-glitch' : ''}`}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value.toUpperCase());
                setError('');
              }}
              maxLength={20}
              placeholder="_ _ _ _ _"
              className="px-4 py-2 text-sm tracking-[0.5em] w-52"
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className="btn-primary px-5 py-2 text-sm">
              VERIFY
            </button>
          </form>
          {error && (
            <p className="mt-2 font-mono text-xs text-red-400 animate-fadeIn">{error}</p>
          )}
          <p className="mt-3 font-mono text-xs text-phosphor/20">
            HINT: WHAT DO GHOSTS DO BEST?
          </p>
        </div>
      )}

      {!showInput && clicks > 0 && (
        <p className="font-mono text-xs text-phosphor/30 animate-fadeIn">
          {REQUIRED_CLICKS - clicks} MORE SIGNAL{REQUIRED_CLICKS - clicks !== 1 ? 'S' : ''} REQUIRED...
        </p>
      )}
    </div>
  );
}
