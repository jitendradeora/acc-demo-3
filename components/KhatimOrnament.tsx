/** Line drawing of nested eight-pointed stars, echoing the club emblem. */
export function KhatimOrnament({ className }: { className?: string }) {
  // Outline of two overlapping squares, for a star of radius `r`.
  const star = (r: number) =>
    Array.from({ length: 16 }, (_, i) => {
      const radius = i % 2 === 0 ? r : r * 0.7654;
      const angle = (i * Math.PI) / 8;
      return `${(100 + radius * Math.sin(angle)).toFixed(1)},${(100 - radius * Math.cos(angle)).toFixed(1)}`;
    }).join(" ");

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      className={className}
    >
      <polygon points={star(98)} />
      <polygon points={star(82)} />
      <polygon points={star(66)} />
      <path d="M100 52 110 90 148 100 110 110 100 148 90 110 52 100 90 90Z" />
      <circle cx="100" cy="100" r="9" />
    </svg>
  );
}
