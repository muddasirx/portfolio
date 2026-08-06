"use client";
// Cloud Computing SVG Animation Component
// Depicts: central cloud server, orbiting nodes, data pulses, connection lines

export default function CloudAnimation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <style>{`
        @keyframes floatCloud {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes spinOrbit1 {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes spinOrbit2 {
          from { transform: rotate(180deg); }
          to   { transform: rotate(-180deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.2; r: 4; }
          50%       { opacity: 1;   r: 7; }
        }
        @keyframes dash {
          to { stroke-dashoffset: -40; }
        }
        @keyframes fadeInOut {
          0%, 100% { opacity: 0; }
          40%, 60% { opacity: 1; }
        }
        @keyframes glowPulse {
          0%, 100% { filter: drop-shadow(0 0 4px #16f2b3); }
          50%       { filter: drop-shadow(0 0 16px #16f2b3); }
        }
        @keyframes glowPulseViolet {
          0%, 100% { filter: drop-shadow(0 0 4px #8b5cf6); }
          50%       { filter: drop-shadow(0 0 14px #8b5cf6); }
        }
        @keyframes dataPacket1 {
          0%   { offset-distance: 0%;   opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        .cloud-float     { animation: floatCloud 4s ease-in-out infinite; }
        .orbit1          { animation: spinOrbit1 8s linear infinite; transform-origin: 160px 160px; }
        .orbit2          { animation: spinOrbit2 12s linear infinite; transform-origin: 160px 160px; }
        .ring-dash       { animation: dash 1.5s linear infinite; stroke-dasharray: 6 6; }
        .glow-teal       { animation: glowPulse 2s ease-in-out infinite; }
        .glow-violet     { animation: glowPulseViolet 2.5s ease-in-out infinite; }
        .p1 { animation: pulse 2s ease-in-out infinite; }
        .p2 { animation: pulse 2s ease-in-out infinite 0.4s; }
        .p3 { animation: pulse 2s ease-in-out infinite 0.8s; }
        .p4 { animation: pulse 2s ease-in-out infinite 1.2s; }
      `}</style>

      <svg viewBox="0 0 320 320" width="100%" height="100%" aria-label="Cloud computing animation">
        {/* Background glow */}
        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#16f2b3" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#1a1443" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cloudGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%"   stopColor="#16f2b3" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0d9488" stopOpacity="0.9" />
          </radialGradient>
          <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6d28d9" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Background radial glow */}
        <circle cx="160" cy="160" r="150" fill="url(#bgGlow)" />

        {/* Outer orbit ring */}
        <g className="orbit2">
          <ellipse cx="160" cy="160" rx="138" ry="138"
            fill="none" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.3"
            className="ring-dash" />
          {/* Violet node on outer orbit */}
          <g transform="translate(298,160)">
            <circle r="13" fill="url(#nodeGrad)" className="glow-violet" />
            {/* Server icon */}
            <rect x="-6" y="-4" width="12" height="4" rx="1" fill="#c4b5fd" />
            <rect x="-6" y="1"  width="12" height="4" rx="1" fill="#c4b5fd" />
            <circle cx="3" cy="-2" r="1" fill="#16f2b3" className="p1" />
            <circle cx="3" cy="3"  r="1" fill="#16f2b3" className="p2" />
          </g>
          {/* Small node opposite */}
          <g transform="translate(22,160)">
            <circle r="9" fill="url(#nodeGrad)" opacity="0.7" className="glow-violet" />
            <rect x="-5" y="-2" width="10" height="3" rx="1" fill="#c4b5fd" />
            <rect x="-5" y="2"  width="10" height="3" rx="1" fill="#c4b5fd" />
          </g>
        </g>

        {/* Inner orbit ring */}
        <g className="orbit1">
          <ellipse cx="160" cy="160" rx="95" ry="95"
            fill="none" stroke="#16f2b3" strokeWidth="1.5" strokeOpacity="0.4"
            className="ring-dash" />
          {/* Teal node top */}
          <g transform="translate(160,65)">
            <circle r="14" fill="#0d1a2d" stroke="#16f2b3" strokeWidth="2" className="glow-teal" />
            {/* Cloud mini icon */}
            <ellipse cx="0" cy="1" rx="8" ry="5" fill="#16f2b3" opacity="0.9" />
            <ellipse cx="-4" cy="3" rx="5" ry="4" fill="#16f2b3" opacity="0.9" />
            <ellipse cx="4" cy="3" rx="6" ry="4" fill="#16f2b3" opacity="0.9" />
          </g>
          {/* Orange/amber node bottom-right */}
          <g transform="translate(228,228)">
            <circle r="12" fill="#0d1a2d" stroke="#f59e0b" strokeWidth="2"
              style={{ animation: "glowPulse 2s ease-in-out infinite", filter: "drop-shadow(0 0 6px #f59e0b)" }} />
            {/* DB cylinders */}
            <ellipse cx="0" cy="-4" rx="6" ry="2" fill="#fbbf24" />
            <rect x="-6" y="-4" width="12" height="6" fill="#f59e0b" />
            <ellipse cx="0" cy="2" rx="6" ry="2" fill="#fbbf24" />
          </g>
        </g>

        {/* Central main cloud — floating */}
        <g className="cloud-float" style={{ transformOrigin: '160px 150px' }}>
          <g filter="url(#glow)">
            {/* Shadow */}
            <ellipse cx="160" cy="186" rx="55" ry="8" fill="#16f2b3" opacity="0.12" />
            {/* Cloud body */}
            <ellipse cx="160" cy="158" rx="50" ry="34" fill="url(#cloudGrad)" />
            <ellipse cx="130" cy="168" rx="34" ry="26" fill="url(#cloudGrad)" />
            <ellipse cx="188" cy="166" rx="38" ry="28" fill="url(#cloudGrad)" />
            <ellipse cx="148" cy="146" rx="30" ry="24" fill="url(#cloudGrad)" />
            <ellipse cx="172" cy="142" rx="28" ry="22" fill="url(#cloudGrad)" />
          </g>
        </g>



        {/* Pulsing concentric rings from center */}
        {[70, 95, 118].map((r, i) => (
          <circle key={r} cx="160" cy="160" r={r}
            fill="none" stroke="#16f2b3" strokeWidth="1" strokeOpacity="0"
            style={{
              animation: `fadeInOut ${2.5 + i * 0.4}s ease-in-out infinite ${i * 0.5}s`
            }} />
        ))}



        {/* Corner sparkle dots */}
        {[
          { cx: 48,  cy: 55,  d: "0s" },
          { cx: 272, cy: 55,  d: "0.6s" },
          { cx: 48,  cy: 265, d: "1.2s" },
          { cx: 272, cy: 265, d: "1.8s" },
        ].map(({ cx, cy, d }, i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill="#8b5cf6"
            style={{ animation: `pulse 2s ease-in-out infinite ${d}` }} />
        ))}
      </svg>
    </div>
  );
}
