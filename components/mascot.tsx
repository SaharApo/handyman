/** הדמות של האתר: נדימן עם קסדה צהובה ומפתח ברגים. איור מקורי */
export function Mascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" aria-hidden="true" className={className}>
      <ellipse cx="60" cy="144" rx="30" ry="4" fill="#000" opacity=".12" />
      <rect x="30" y="104" width="60" height="38" rx="16" fill="#4b6bff" />
      <rect x="42" y="104" width="10" height="22" fill="#3a56d6" />
      <rect x="68" y="104" width="10" height="22" fill="#3a56d6" />
      <rect x="50" y="124" width="20" height="14" rx="5" fill="#3a56d6" />
      <ellipse cx="60" cy="80" rx="29" ry="27" fill="#ffd2ae" />
      <circle cx="47" cy="82" r="4.2" fill="#17142b" />
      <circle cx="73" cy="82" r="4.2" fill="#17142b" />
      <circle cx="48.5" cy="80.6" r="1.4" fill="#fff" />
      <circle cx="74.5" cy="80.6" r="1.4" fill="#fff" />
      <circle cx="40" cy="92" r="5" fill="#ff9aa8" opacity=".6" />
      <circle cx="80" cy="92" r="5" fill="#ff9aa8" opacity=".6" />
      <path d="M49 93q11 10 22 0" fill="none" stroke="#17142b" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M28 62a32 32 0 0 1 64 0z" fill="#ffc233" />
      <rect x="18" y="60" width="84" height="10" rx="5" fill="#f5a500" />
      <rect x="54" y="32" width="12" height="28" rx="4" fill="#f5a500" />
      <g transform="rotate(25 98 112)">
        <rect x="95" y="92" width="7" height="36" rx="3.5" fill="#b9bfd0" />
        <path d="M87 92a11 11 0 1 1 23 0h-7a4 4 0 1 0-9 0z" fill="#8e96ad" />
      </g>
      <circle cx="94" cy="118" r="8" fill="#ffd2ae" />
    </svg>
  );
}
