/** Oversized, faint Arcvel wordmark set behind a few page heroes. Decorative only. */
export function Watermark() {
  return (
    <span className="brand-watermark" aria-hidden="true">
      <svg className="brand-watermark-svg" viewBox="0 0 420 160" aria-hidden="true"><text x="0" y="112" textLength="300" lengthAdjust="spacingAndGlyphs" className="arc-mark-text">arcvel</text><path d="M4 140 Q 340 140 396 26" fill="none" strokeWidth="7" strokeLinecap="round" className="arc-mark-curve" /><circle cx="396" cy="26" r="11" className="arc-mark-dot" /></svg>
    </span>
  )
}
