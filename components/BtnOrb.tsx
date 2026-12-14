/** Integrated circular kinetic diagonal arrow medallion for Couture Pill CTAs. */
export function BtnOrb() {
  const arrow = (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11L11 3M11 3H4.5M11 3V9.5" />
    </svg>
  );
  return (
    <span className="btn-orb" aria-hidden="true">
      {arrow}
      {arrow}
    </span>
  );
}
