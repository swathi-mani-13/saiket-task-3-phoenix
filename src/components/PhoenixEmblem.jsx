import React from 'react';

export function PhoenixEmblem({ size = 140, animated = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`phoenix-emblem ${animated ? 'phoenix-emblem--animated' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="phoenixGoldBright" x1="100" y1="16" x2="100" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9C46A" />
          <stop offset="55%" stopColor="#D6A84B" />
          <stop offset="100%" stopColor="#9A7225" />
        </linearGradient>
        <linearGradient id="phoenixGoldWing" x1="20" y1="40" x2="180" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9C46A" />
          <stop offset="50%" stopColor="#D6A84B" />
          <stop offset="100%" stopColor="#8E671E" />
        </linearGradient>
      </defs>

      {/* Left Wing */}
      <g className="phoenix-wing-left">
        <path
          d="M95 92 C76 74, 48 50, 18 42 C34 62, 54 78, 76 92 C52 84, 30 76, 14 74 C32 90, 56 98, 78 104 C56 104, 36 104, 22 108 C42 118, 66 118, 88 116 Z"
          fill="url(#phoenixGoldWing)"
          stroke="#E9C46A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M92 86 C74 66, 52 44, 32 32 C46 52, 66 72, 84 88"
          stroke="#E9C46A"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.75"
        />
      </g>

      {/* Right Wing */}
      <g className="phoenix-wing-right">
        <path
          d="M105 92 C124 74, 152 50, 182 42 C166 62, 146 78, 124 92 C148 84, 170 76, 186 74 C168 90, 144 98, 122 104 C144 104, 164 104, 178 108 C158 118, 134 118, 112 116 Z"
          fill="url(#phoenixGoldWing)"
          stroke="#E9C46A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M108 86 C126 66, 148 44, 168 32 C154 52, 134 72, 116 88"
          stroke="#E9C46A"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.75"
        />
      </g>

      {/* Tail Plumage */}
      <g className="phoenix-tail">
        <path
          d="M100 116 L90 156 L100 182 L110 156 Z"
          fill="url(#phoenixGoldBright)"
          stroke="#E9C46A"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M93 120 L74 162 L88 148 Z"
          fill="url(#phoenixGoldBright)"
          opacity="0.85"
        />
        <path
          d="M107 120 L126 162 L112 148 Z"
          fill="url(#phoenixGoldBright)"
          opacity="0.85"
        />
      </g>

      {/* Core Body, Neck & Crest */}
      <g className="phoenix-core">
        <path
          d="M100 22 L106 40 L114 32 L106 54 L108 92 L100 122 L92 92 L94 54 L86 32 L94 40 Z"
          fill="url(#phoenixGoldBright)"
          stroke="#E9C46A"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Subtle inner chest line */}
        <path
          d="M100 46 L100 112"
          stroke="#080B12"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.45"
        />
      </g>
    </svg>
  );
}
