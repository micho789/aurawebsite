export default function Loader({ fullScreen = false, label = "Loading" }) {
  return (
    <div role="status" aria-live="polite" className={`flex flex-col items-center justify-center gap-3 ${fullScreen ? "fixed inset-0 z-50 bg-cream" : "py-24"}`}>
      <span className="animate-pulse font-display text-5xl tracking-[0.3em] text-ink">AURA</span>
      <span className="h-px w-16 bg-gold" />
      <span className="text-xs text-muted">{label}</span>
    </div>
  );
}
