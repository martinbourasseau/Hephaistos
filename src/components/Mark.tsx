/** Le signe d'Héphaïstos : une enclume tracée d'un trait de cuivre. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="#b8733f" strokeWidth="1.2" aria-hidden="true">
      <path d="M3.5 12.5h21c0-2.2-3-3.5-7.5-3.5h-6.5c-4.5 0-7 1.3-7 3.5z" />
      <path d="M8 12.5l2 5h8l2-5M10 17.5l-2.5 6h13l-2.5-6" />
      <path d="M14 9V4" stroke="#c9a27a" />
    </svg>
  );
}
