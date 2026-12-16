export function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 80)`}>
      <circle r={11} fill="var(--mantine-color-dark-4)" />
      <g data-wheel>
        <circle r={7} fill="none" stroke="var(--mantine-color-gray-4)" strokeWidth={2} />
        <path d="M -7 0 H 7 M 0 -7 V 7" stroke="var(--mantine-color-gray-4)" strokeWidth={2} />
      </g>
    </g>
  );
}
