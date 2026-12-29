/**
 * Flat 2D login artwork: concentric rings and squares rotating in the
 * plane of the page. No WebGL, no 3D transforms — motion only.
 */
export default function LoginScene() {
  return (
    <div
      className="relative flex h-[220px] items-center justify-center overflow-hidden border border-line bg-[#17070c]"
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-40" />
      <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.12),transparent_65%)]" />
      <svg viewBox="0 0 200 200" className="relative h-[170px] w-[170px]">
        <g className="orbit-spin" style={{ animationDuration: "36s" }}>
          <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(225,29,72,0.3)" strokeDasharray="4 8" />
          <circle cx="186" cy="100" r="4" fill="#e11d48" />
          <circle cx="14" cy="100" r="3" fill="#fbe4e8" />
        </g>
        <g className="orbit-spin-rev" style={{ animationDuration: "24s" }}>
          <rect x="42" y="42" width="116" height="116" fill="rgba(225,29,72,0.04)" stroke="rgba(225,29,72,0.55)" />
          <circle cx="42" cy="42" r="3.5" fill="#e11d48" />
          <circle cx="158" cy="158" r="3.5" fill="#fbe4e8" />
        </g>
        <g className="orbit-spin" style={{ animationDuration: "16s" }}>
          <polygon
            points="100,58 136,122 64,122"
            fill="rgba(255,228,233,0.03)"
            stroke="rgba(255,241,242,0.5)"
          />
        </g>
        <circle cx="100" cy="100" r="5" fill="#e11d48" />
        <circle cx="100" cy="100" r="13" fill="none" stroke="rgba(225,29,72,0.5)" />
      </svg>
      <p className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        Secure session / 08h
      </p>
      <p className="absolute bottom-3 right-3 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
        Auth required
      </p>
    </div>
  );
}
