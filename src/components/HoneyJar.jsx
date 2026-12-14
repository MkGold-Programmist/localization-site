import { useId } from "react";
// Local vector artwork: no image downloads or third-party image dependencies.
export default function HoneyJar({ variant = "mountain", className = "" }) {
  const id = useId().replaceAll(":", "");
  const colors = {
    mountain: ["#b65e0e", "#e9a72a", "#64704c"],
    flower: ["#cc7f18", "#f2bf50", "#b77b45"],
    forest: ["#693d19", "#b17b32", "#675548"],
  };
  const [dark, light, label] = colors[variant];
  return (
    <svg
      className={`honey-jar ${className}`}
      viewBox="0 0 300 390"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}h`}>
          <stop stopColor={dark} />
          <stop offset=".38" stopColor={light} />
          <stop offset=".73" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${id}l`} x2="0" y2="1">
          <stop stopColor="#393b29" />
          <stop offset=".5" stopColor="#636344" />
          <stop offset="1" stopColor="#303324" />
        </linearGradient>
        <filter id={`${id}s`}>
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <ellipse
        cx="151"
        cy="367"
        rx="91"
        ry="12"
        fill="#3f2c13"
        opacity=".17"
        filter={`url(#${id}s)`}
      />
      <path
        d="M76 77 Q67 93 58 108 Q49 124 49 147 L49 323 Q49 352 79 354 L221 354 Q251 352 251 323 L251 147 Q251 124 242 108 Q233 93 224 77Z"
        fill={`url(#${id}h)`}
        stroke="#8d5b1e"
        strokeWidth="2"
      />
      <path
        d="M67 145 Q65 120 85 103"
        fill="none"
        stroke="#ffdf91"
        strokeWidth="7"
        opacity=".45"
        strokeLinecap="round"
      />
      <path
        d="M65 294 L65 321 Q65 338 82 338"
        fill="none"
        stroke="#ffd88a"
        strokeWidth="5"
        opacity=".3"
        strokeLinecap="round"
      />
      <rect
        x="65"
        y="46"
        width="170"
        height="43"
        rx="10"
        fill={`url(#${id}l)`}
      />
      {Array.from({ length: 27 }, (_, n) => (
        <path
          key={n}
          d={`M${72 + n * 6} 52v29`}
          stroke="#b3aa79"
          opacity=".22"
          strokeWidth="2"
        />
      ))}
      <rect x="47" y="160" width="206" height="139" rx="2" fill="#f5efd9" />
      <rect x="47" y="282" width="206" height="17" fill={label} />
      <text
        x="150"
        y="211"
        textAnchor="middle"
        fill="#363a29"
        fontFamily="Georgia, serif"
        fontSize="53"
        letterSpacing="-3"
      >
        asal
      </text>
      <path
        d="M102 244l20-16 15 13 17-22 36 25M112 244h78"
        fill="none"
        stroke={label}
        strokeWidth="1.5"
      />
      <text
        x="150"
        y="266"
        textAnchor="middle"
        fill="#575943"
        fontFamily="sans-serif"
        fontSize="8"
        letterSpacing="3"
      >
        TAJIKISTAN · 100%
      </text>
      <path d="M238 148v174" stroke="#fff4c8" strokeWidth="3" opacity=".2" />
    </svg>
  );
}
