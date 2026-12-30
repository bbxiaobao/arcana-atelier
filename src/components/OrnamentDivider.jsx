export function OrnamentDivider({ compact = false }) {
  return (
    <div
      className="ornament-divider"
      aria-hidden="true"
      style={compact ? { margin: '0.45rem 0' } : undefined}
    >
      <span className="ornament-line left" />
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
        <path
          d="M12 1L14.8 7L12 13L9.2 7L12 1Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="rgba(157,118,43,0.18)"
        />
        <circle cx="4" cy="7" r="1.4" fill="currentColor" />
        <circle cx="20" cy="7" r="1.4" fill="currentColor" />
      </svg>
      <span className="ornament-line right" />
    </div>
  );
}

export function AtelierEmblem({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="17.5" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <circle cx="20" cy="20" r="13.5" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 2" opacity="0.6" />
      <path
        d="M20 5L22.3 15.2L32 10L24.8 17.7L35 20L24.8 22.3L32 30L22.3 24.8L20 35L17.7 24.8L8 30L15.2 22.3L5 20L15.2 17.7L8 10L17.7 15.2L20 5Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="rgba(157,118,43,0.18)"
      />
      <circle cx="20" cy="20" r="3.2" fill="#faf5ea" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
