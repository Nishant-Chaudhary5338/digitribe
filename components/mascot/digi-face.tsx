/** Static face of Digi for the chat launcher. Shipped with first paint, so it carries no rig or script. */
export function DigiFace({ className }: { className?: string }) {
  return (
    <svg viewBox="80 60 240 220" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <radialGradient id="digi-face-coat" cx=".32" cy=".2" r=".85">
          <stop stopColor="#c6f0ed" />
          <stop offset=".45" stopColor="#85ced1" />
          <stop offset=".85" stopColor="#459ba7" />
          <stop offset="1" stopColor="#267786" />
        </radialGradient>
        <radialGradient id="digi-face-disc" cx=".4" cy=".3" r=".85">
          <stop stopColor="#fffef5" />
          <stop offset=".7" stopColor="#eaf7ef" />
          <stop offset="1" stopColor="#bfdfd6" />
        </radialGradient>
        <linearGradient id="digi-face-beak" x2=".6" y2="1">
          <stop stopColor="#ffe8a8" />
          <stop offset="1" stopColor="#d9954e" />
        </linearGradient>
      </defs>
      <path d="M116 132C87 108 99 82 91 70c32 7 52 26 54 49Z" fill="url(#digi-face-coat)" />
      <path d="M258 119c13-26 29-44 53-50-8 19 5 47-27 68Z" fill="url(#digi-face-coat)" />
      <path d="M91 180c-2-61 45-82 108-75 67-9 110 18 111 80 5 59-41 84-109 84-69 1-116-31-110-89Z" fill="url(#digi-face-coat)" />
      <path d="M109 180c-4-50 39-65 74-43q16 14 32 0c35-23 80-7 78 43 0 44-43 61-92 72-44-11-90-26-92-72Z" fill="url(#digi-face-disc)" />
      {[153, 247].map((x) => (
        <g key={x} transform={`translate(${x} 185)`}>
          <ellipse rx="38" ry="44" fill="#fff" />
          <ellipse rx="24" ry="31" fill="#254c58" />
          <ellipse cy="2" rx="16" ry="25" fill="#152d35" />
          <ellipse cx="-8" cy="-12" rx="8" ry="10" fill="#fff" />
        </g>
      ))}
      <path d="M189 213q11-10 22 0-1 12-11 19-10-8-11-19Z" fill="url(#digi-face-beak)" />
    </svg>
  )
}
