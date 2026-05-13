@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --obsidian: #0A0B0D;
  --phosphor: #F5FF00;
  --slate: #1A1C1E;
  --slate-light: #2A2D30;
  --phosphor-dim: #A8AE00;
}

* {
  cursor: none;
  box-sizing: border-box;
}

body {
  background-color: var(--obsidian);
  color: var(--phosphor);
  font-family: 'IBM Plex Mono', monospace;
  overflow-x: hidden;
}

/* Custom crosshair cursor */
.cursor-dot {
  width: 8px;
  height: 8px;
  background: var(--phosphor);
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 99999;
  transform: translate(-50%, -50%);
  mix-blend-mode: difference;
  transition: transform 0.1s ease;
}

.cursor-crosshair {
  width: 30px;
  height: 30px;
  border: 1px solid var(--phosphor);
  position: fixed;
  pointer-events: none;
  z-index: 99998;
  transform: translate(-50%, -50%);
  mix-blend-mode: difference;
  transition: transform 0.15s ease, width 0.2s ease, height 0.2s ease;
}

.cursor-crosshair::before,
.cursor-crosshair::after {
  content: '';
  position: absolute;
  background: var(--phosphor);
}

.cursor-crosshair::before {
  width: 1px;
  height: 100%;
  left: 50%;
  top: 0;
}

.cursor-crosshair::after {
  width: 100%;
  height: 1px;
  top: 50%;
  left: 0;
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-track {
  background: var(--obsidian);
}
::-webkit-scrollbar-thumb {
  background: var(--phosphor);
}

/* Film grain overlay */
.film-grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9990;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
  animation: grain 0.5s steps(1) infinite;
}

@keyframes grain {
  0%   { background-position: 0 0; }
  10%  { background-position: -5% -10%; }
  20%  { background-position: -15% 5%; }
  30%  { background-position: 7% -25%; }
  40%  { background-position: 20% 25%; }
  50%  { background-position: -25% 10%; }
  60%  { background-position: 15% 5%; }
  70%  { background-position: 0% 15%; }
  80%  { background-position: 25% 35%; }
  90%  { background-position: -10% 10%; }
  100% { background-position: 0 0; }
}

/* Scanlines */
.scanlines {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9989;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0,0,0,0.08) 2px,
    rgba(0,0,0,0.08) 4px
  );
}

/* Phosphor text glow */
.glow {
  text-shadow: 0 0 10px rgba(245, 255, 0, 0.5), 0 0 20px rgba(245, 255, 0, 0.2);
}

.glow-sm {
  text-shadow: 0 0 6px rgba(245, 255, 0, 0.4);
}

/* Terminal line */
.terminal-line::before {
  content: '> ';
  color: var(--phosphor-dim);
}

/* Section transitions */
section {
  scroll-margin-top: 60px;
}

/* Classified stamp */
.classified {
  border: 2px solid var(--phosphor);
  padding: 2px 8px;
  font-family: 'Bebas Neue', cursive;
  letter-spacing: 0.2em;
  font-size: 0.7rem;
  opacity: 0.7;
  transform: rotate(-2deg);
  display: inline-block;
}

/* Dossier card hover */
.dossier-card {
  border: 1px solid rgba(245, 255, 0, 0.15);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.dossier-card:hover {
  border-color: rgba(245, 255, 0, 0.5);
  box-shadow: 0 0 20px rgba(245, 255, 0, 0.05);
}

/* Input styles */
input[type="text"],
input[type="tel"],
textarea {
  background: transparent;
  border: 1px solid rgba(245, 255, 0, 0.3);
  color: var(--phosphor);
  font-family: 'Share Tech Mono', monospace;
  outline: none;
  transition: border-color 0.2s;
}

input[type="text"]:focus,
input[type="tel"]:focus,
textarea:focus {
  border-color: var(--phosphor);
  box-shadow: 0 0 8px rgba(245, 255, 0, 0.2);
}

input::placeholder,
textarea::placeholder {
  color: rgba(245, 255, 0, 0.3);
}

/* Button */
.btn-primary {
  background: var(--phosphor);
  color: var(--obsidian);
  font-family: 'Bebas Neue', cursive;
  letter-spacing: 0.15em;
  transition: all 0.2s;
}

.btn-primary:hover {
  background: var(--obsidian);
  color: var(--phosphor);
  border: 1px solid var(--phosphor);
  box-shadow: 0 0 15px rgba(245, 255, 0, 0.3);
}

.btn-outline {
  border: 1px solid var(--phosphor);
  color: var(--phosphor);
  font-family: 'Bebas Neue', cursive;
  letter-spacing: 0.15em;
  transition: all 0.2s;
}

.btn-outline:hover {
  background: var(--phosphor);
  color: var(--obsidian);
}
