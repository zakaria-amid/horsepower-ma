// Visuel du héros quand aucune photo détourée n'est disponible : compte-tours chromé (illustration originale).
const CX = 320;
const CY = 300;
const R = 250;
const START = 210; // degrés (0 = droite, sens trigonométrique inversé pour l'écran)
const END = -30;

function point(angleDeg, radius) {
  const a = (angleDeg * Math.PI) / 180;
  return [CX + radius * Math.cos(a), CY - radius * Math.sin(a)];
}

const TICKS = Array.from({ length: 41 }, (_, i) => {
  const angle = START - ((START - END) * i) / 40;
  const major = i % 5 === 0;
  const [x1, y1] = point(angle, R - (major ? 34 : 18));
  const [x2, y2] = point(angle, R - 4);
  return { x1, y1, x2, y2, major, red: i >= 33 };
});

const LABELS = Array.from({ length: 9 }, (_, i) => {
  const angle = START - ((START - END) * i) / 8;
  const [x, y] = point(angle, R - 62);
  return { x, y, n: i, red: i >= 7 };
});

function arc(radius, from, to) {
  const [x1, y1] = point(from, radius);
  const [x2, y2] = point(to, radius);
  const large = from - to > 180 ? 1 : 0;
  return `M${x1} ${y1}A${radius} ${radius} 0 ${large} 1 ${x2} ${y2}`;
}

export default function TopCar({ className }) {
  const [nx, ny] = point(START - ((START - END) * 6.4) / 8, R - 40);
  return (
    <svg className={className} viewBox="0 0 640 590" role="img" aria-label="Compte-tours Horsepower">
      <defs>
        <radialGradient id="tc-face" cx="0.5" cy="0.62" r="0.62">
          <stop offset="0" stopColor="#2A2C31" />
          <stop offset="0.75" stopColor="#111214" />
          <stop offset="1" stopColor="#050506" />
        </radialGradient>
        <linearGradient id="tc-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#B9BEC5" />
          <stop offset="0.55" stopColor="#6C727A" />
          <stop offset="1" stopColor="#E7EAEE" />
        </linearGradient>
        <linearGradient id="tc-needle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FF6A5E" />
          <stop offset="1" stopColor="#E10600" />
        </linearGradient>
        <filter id="tc-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx={CX} cy={CY} r={R + 26} fill="url(#tc-chrome)" />
      <circle cx={CX} cy={CY} r={R + 12} fill="url(#tc-face)" />
      <path d={arc(R - 10, 15, END)} fill="none" stroke="#E10600" strokeWidth="14" opacity="0.9" />

      {TICKS.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={t.red ? '#FF3B2F' : '#E8EAED'} strokeWidth={t.major ? 5 : 2} strokeLinecap="round" />
      ))}
      {LABELS.map((l) => (
        <text key={l.n} x={l.x} y={l.y + 12} textAnchor="middle" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="34" fill={l.red ? '#FF3B2F' : '#F2F2F2'}>
          {l.n}
        </text>
      ))}

      <text x={CX} y={CY + 70} textAnchor="middle" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="16" letterSpacing="4" fill="#8E9199">
        × 1000 TR/MIN
      </text>
      <text x={CX} y={CY + 118} textAnchor="middle" fontFamily="'Exo 2', sans-serif" fontStyle="italic" fontWeight="900" fontSize="44" fill="#FFFFFF">
        HP
      </text>

      <line x1={CX} y1={CY} x2={nx} y2={ny} stroke="url(#tc-needle)" strokeWidth="9" strokeLinecap="round" filter="url(#tc-glow)" />
      <circle cx={CX} cy={CY} r="26" fill="url(#tc-chrome)" />
      <circle cx={CX} cy={CY} r="12" fill="#111214" />
    </svg>
  );
}
