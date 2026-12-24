export function Viewport() {
  return (
    <div className="relative h-full min-h-0 overflow-hidden bg-bg">
      <div className="viewport-scene pointer-events-none absolute inset-0" />
      <div className="viewport-floor pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <p className="text-sm font-medium text-balance text-fg">Edit mode</p>
        <p className="mt-1 max-w-sm text-sm text-pretty text-muted">
          The 3D editor is step 6. The grid is only a guide.
        </p>
      </div>
      <div className="pointer-events-none absolute bottom-2 left-2 z-10 rounded-md bg-surface px-2 py-1 shadow-pop" aria-hidden="true">
        <svg viewBox="0 0 72 56" className="h-9 w-12 text-muted">
          <line x1="28" y1="36" x2="58" y2="46" stroke="currentColor" strokeWidth="1.5" />
          <line x1="28" y1="36" x2="8" y2="46" stroke="currentColor" strokeWidth="1.5" />
          <line x1="28" y1="36" x2="28" y2="10" stroke="currentColor" strokeWidth="1.5" />
          <text x="60" y="50" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
            X
          </text>
          <text x="2" y="50" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
            Z
          </text>
          <text x="32" y="10" fill="currentColor" fontSize="9" fontFamily="IBM Plex Mono, monospace">
            Y
          </text>
        </svg>
      </div>
    </div>
  );
}
