// Illustration originale : voiture de sport vue de dessus (aucune marque), en attendant une vraie photo.
export default function TopCar({ className }) {
  return (
    <svg className={className} viewBox="0 0 640 300" role="img" aria-label="Illustration d'une voiture de sport vue de dessus">
      <defs>
        <linearGradient id="tc-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF4A3D" />
          <stop offset="0.45" stopColor="#E10600" />
          <stop offset="1" stopColor="#7A0A0A" />
        </linearGradient>
        <linearGradient id="tc-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tc-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A4450" />
          <stop offset="0.5" stopColor="#0C0E12" />
          <stop offset="1" stopColor="#1E242C" />
        </linearGradient>
        <radialGradient id="tc-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="320" cy="162" rx="300" ry="120" fill="url(#tc-shadow)" />
      {/* roues */}
      <rect x="128" y="38" width="78" height="30" rx="10" fill="#0A0A0C" />
      <rect x="128" y="232" width="78" height="30" rx="10" fill="#0A0A0C" />
      <rect x="446" y="42" width="74" height="28" rx="10" fill="#0A0A0C" />
      <rect x="446" y="230" width="74" height="28" rx="10" fill="#0A0A0C" />
      {/* carrosserie */}
      <path
        d="M46 150c0-46 18-78 60-92 46-15 118-20 196-20 92 0 172 6 228 26 46 16 70 44 70 86s-24 70-70 86c-56 20-136 26-228 26-78 0-150-5-196-20-42-14-60-46-60-92z"
        fill="url(#tc-body)"
      />
      <path d="M78 96c40-30 150-40 240-40s200 8 250 34" fill="none" stroke="url(#tc-shine)" strokeWidth="6" strokeLinecap="round" />
      <path d="M78 204c40 30 150 40 240 40s200-8 250-34" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="6" strokeLinecap="round" />
      {/* cockpit */}
      <path d="M220 92c40-12 108-14 150-6 30 6 50 30 50 64s-20 58-50 64c-42 8-110 6-150-6-24-8-36-30-36-58s12-50 36-58z" fill="url(#tc-glass)" />
      <path d="M232 104c30-8 80-10 118-4" fill="none" stroke="#9FB3C8" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
      <path d="M420 112c26 10 40 22 40 38s-14 28-40 38" fill="none" stroke="#0C0E12" strokeWidth="10" strokeLinecap="round" />
      {/* capot : prises d'air */}
      <path d="M500 118l44 8M500 182l44-8" stroke="#5A0606" strokeWidth="5" strokeLinecap="round" />
      {/* phares et feux */}
      <path d="M582 98c10 12 14 30 14 52s-4 40-14 52" fill="none" stroke="#F2F2F0" strokeWidth="5" strokeLinecap="round" />
      <path d="M58 110c-6 12-8 26-8 40s2 28 8 40" fill="none" stroke="#FF2A1A" strokeWidth="6" strokeLinecap="round" />
      {/* rétroviseurs */}
      <path d="M402 70l14-18h22l-6 20zM402 230l14 18h22l-6-20z" fill="#B00505" />
    </svg>
  );
}
