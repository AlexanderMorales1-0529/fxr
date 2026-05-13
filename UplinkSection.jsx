export default function SectionDivider({ label }) {
  return (
    <div className="relative flex items-center gap-4 px-6 py-2 opacity-30">
      <div className="flex-1 h-px bg-phosphor/20" />
      {label && (
        <span className="font-mono text-xs text-phosphor/50 tracking-widest shrink-0">
          {label}
        </span>
      )}
      <div className="flex-1 h-px bg-phosphor/20" />
    </div>
  );
}
