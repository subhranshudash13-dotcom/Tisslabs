"use client";

import { useId } from "react";

interface FlagProps {
  className?: string;
}

/** High-resolution crisp circular SVG flag of India */
export function IndiaFlagCircle({ className = "h-12 w-12" }: FlagProps) {
  const clipId = useId();
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="India flag">
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="30" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="64" height="22" fill="#FF9933" />
        <rect x="0" y="22" width="64" height="20" fill="#FFFFFF" />
        <rect x="0" y="42" width="64" height="22" fill="#138808" />
        <g transform="translate(32 32)">
          <circle r="7.4" fill="none" stroke="#000080" strokeWidth="1.2" />
          <circle r="1.4" fill="#000080" />
          {spokes.map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="0"
              x2="0"
              y2="-6.8"
              stroke="#000080"
              strokeWidth="0.65"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      </g>
      <circle cx="32" cy="32" r="30" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
    </svg>
  );
}

/** High-resolution crisp circular SVG flag of the United Arab Emirates */
export function UaeFlagCircle({ className = "h-12 w-12" }: FlagProps) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="United Arab Emirates flag">
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="30" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="64" height="22" fill="#00732F" />
        <rect x="0" y="22" width="64" height="20" fill="#FFFFFF" />
        <rect x="0" y="42" width="64" height="22" fill="#000000" />
        <rect x="0" y="0" width="20" height="64" fill="#FF0000" />
      </g>
      <circle cx="32" cy="32" r="30" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
    </svg>
  );
}

/** High-resolution crisp circular SVG flag of Singapore */
export function SingaporeFlagCircle({ className = "h-12 w-12" }: FlagProps) {
  const clipId = useId();
  const stars = [
    [26, 13.5],
    [30.5, 16.8],
    [28.8, 22.1],
    [23.2, 22.1],
    [21.5, 16.8],
  ];
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Singapore flag">
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="30" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="64" height="32" fill="#EF3340" />
        <rect x="0" y="32" width="64" height="32" fill="#FFFFFF" />
        <circle cx="21" cy="18.5" r="8.2" fill="#FFFFFF" />
        <circle cx="23.8" cy="18.5" r="7" fill="#EF3340" />
        {stars.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="1.45" fill="#FFFFFF" />
        ))}
      </g>
      <circle cx="32" cy="32" r="30" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
    </svg>
  );
}
