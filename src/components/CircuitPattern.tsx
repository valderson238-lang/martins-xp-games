import React from 'react';
import { STORE_INFO } from '../data/catalog';

interface CircuitPatternProps {
  className?: string;
}

/**
 * Cobalt blue PCB circuit-board traces and glowing nodes matching Photo 1.
 */
export const CircuitPattern: React.FC<CircuitPatternProps> = ({ className = '' }) => {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`} aria-hidden="true">
      {/* Top-Left Circuit Traces */}
      <svg
        className="absolute top-0 left-0 w-[440px] h-[240px] opacity-55"
        viewBox="0 0 440 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="nodeGlowTop" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#3B82F6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0038A8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g stroke="#3B82F6" strokeWidth="1.5" strokeOpacity="0.65">
          <path d="M0 24 H210 L236 50 H320" />
          <path d="M0 54 H150 L176 80 H260" />
          <path d="M0 84 H110 L132 106 H215" />
          <path d="M0 116 H68 L92 140 H148" />
          <path d="M36 0 V180 L64 208" />
          <path d="M98 0 V54" />
        </g>
        {[
          [320, 50],
          [260, 80],
          [215, 106],
          [148, 140],
          [64, 208],
          [210, 24],
          [150, 54],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="10" fill="url(#nodeGlowTop)" />
            <circle cx={cx} cy={cy} r="3" fill="#60A5FA" />
          </g>
        ))}
      </svg>

      {/* Bottom-Left Circuit Traces */}
      <svg
        className="absolute bottom-0 left-0 w-[560px] h-[260px] opacity-60"
        viewBox="0 0 560 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="nodeGlowBottom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#3B82F6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0038A8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g stroke="#3B82F6" strokeWidth="1.5" strokeOpacity="0.65">
          <path d="M0 95 H86 L124 133 H250 L280 103 H368" />
          <path d="M0 130 H62 L106 174 H290 L318 146 H420" />
          <path d="M0 168 H44 L88 212 H345 L378 179 H470" />
          <path d="M0 205 H30 L70 245 H220" />
          <path d="M160 133 L188 161 H245" />
          <path d="M210 174 L242 206 H310" />
        </g>
        {[
          [368, 103],
          [420, 146],
          [470, 179],
          [220, 245],
          [245, 161],
          [310, 206],
          [250, 133],
          [290, 174],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="10" fill="url(#nodeGlowBottom)" />
            <circle cx={cx} cy={cy} r="3" fill="#60A5FA" />
          </g>
        ))}
      </svg>

      {/* Top-Right Mirrored Subtle Circuit Traces */}
      <svg
        className="absolute top-0 right-0 w-[400px] h-[220px] opacity-40"
        viewBox="0 0 400 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#60A5FA" strokeWidth="1.25" strokeOpacity="0.55">
          <path d="M400 36 H220 L192 64 H105" />
          <path d="M400 74 H260 L234 100 H155" />
          <path d="M350 0 V140 L318 172 H240" />
        </g>
        {[
          [105, 64],
          [155, 100],
          [240, 172],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3" fill="#93C5FD" fillOpacity="0.8" />
        ))}
      </svg>
    </div>
  );
};

interface BrandLogoImageProps {
  className?: string;
}

export const BrandLogoImage: React.FC<BrandLogoImageProps> = ({ className = '' }) => {
  return (
    <img
      src={STORE_INFO.logoImage}
      alt="Logo oficial Martins XP Games"
      referrerPolicy="no-referrer"
      className={`object-cover ${className}`}
    />
  );
};
