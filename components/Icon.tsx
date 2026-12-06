/** The few arrows the site uses. They take their colour from the text around them. */
const PATHS = {
  "arrow-right": { box: 24, size: 18, d: "M3 12H20M14 18L20 12L14 6" },
  "up-right": { box: 14, size: 14, d: "M4.083 9.917L9.917 4.083M9.917 9.333V4.083H4.667" },
  down: { box: 14, size: 14, d: "M7 1.75V11.667M10.5 8.167L7 11.667L3.5 8.167" },
  download: { box: 24, size: 18, d: "M12 3V15M17 10L12 15L7 10M4 20H20" },
} as const;

export function Icon({ name, size, className }: { name: keyof typeof PATHS; size?: number; className?: string }) {
  const { box, d, size: natural } = PATHS[name];
  const px = size ?? natural;
  return (
    <svg aria-hidden viewBox={`0 0 ${box} ${box}`} width={px} height={px} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" className={`shrink-0 ${className ?? ""}`}>
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
