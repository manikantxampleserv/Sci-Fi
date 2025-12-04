import React from "react";

export const WeylandYutaniLogo = ({
  className = "",
  size = 64,
  style,
}: {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}): React.ReactElement => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer hexagonal frame */}
      <polygon
        points="50,5 85,25 85,75 50,95 15,75 15,25"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="opacity-80"
      />

      {/* Inner geometric design */}
      <polygon
        points="50,15 75,30 75,70 50,85 25,70 25,30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="opacity-60"
      />

      {/* Central W-Y symbol */}
      <g className="opacity-90">
        {/* W shape */}
        <path
          d="M25 35 L30 50 L35 40 L40 50 L45 35"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Y shape */}
        <path
          d="M55 35 L60 45 L65 35 M60 45 L60 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Central diamond */}
        <polygon
          points="50,25 60,35 50,45 40,35"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="opacity-70"
        />
      </g>

      {/* Corner details */}
      <g className="opacity-40">
        <circle cx="20" cy="30" r="2" fill="currentColor" />
        <circle cx="80" cy="30" r="2" fill="currentColor" />
        <circle cx="80" cy="70" r="2" fill="currentColor" />
        <circle cx="20" cy="70" r="2" fill="currentColor" />
      </g>

      {/* Central cross pattern */}
      <g className="opacity-30">
        <line
          x1="50"
          y1="20"
          x2="50"
          y2="80"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <line
          x1="20"
          y1="50"
          x2="80"
          y2="50"
          stroke="currentColor"
          strokeWidth="0.5"
        />
      </g>

      {/* Text elements - simplified geometric representations */}
      <g className="opacity-60" fontSize="4" fontFamily="monospace">
        <text x="15" y="88" fill="currentColor" className="tracking-wider">
          WEYLAND
        </text>
        <text x="58" y="88" fill="currentColor" className="tracking-wider">
          YUTANI
        </text>
      </g>
    </svg>
  );
};
