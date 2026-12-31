import { useState } from 'react';
import { motion } from 'framer-motion';

const BARS = [
  { x: 118, h: 48, color: '#111214' },
  { x: 162, h: 78, color: '#D60618' },
  { x: 206, h: 112, color: '#111214' },
  { x: 250, h: 148, color: '#D60618' },
  { x: 294, h: 188, color: '#D60618' },
];

/**
 * Modular flat-vector editorial illustration with independent per-element
 * cursor interaction (subtle glitch pulse, scale pop, and mechanical nudge)
 * so elements feel alive individually rather than moving as one rigid image.
 */
export function HeroVectorArtwork() {
  const [targetGlitch, setTargetGlitch] = useState(false);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const triggerTargetGlitch = () => {
    setTargetGlitch(true);
    setTimeout(() => setTargetGlitch(false), 260);
  };

  return (
    <svg
      viewBox="0 0 760 700"
      className="w-full max-w-[780px] h-auto select-none overflow-visible"
      aria-hidden="true"
    >
      {/* 1. ASCENDING BAR CHART (Independent hover per bar) */}
      <g>
        {/* Baseline */}
        <line
          x1="104"
          y1="342"
          x2="348"
          y2="342"
          stroke="#111214"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {BARS.map((bar, idx) => {
          const isHovered = hoveredBar === idx;
          const yTop = 336 - bar.h;
          return (
            <motion.g
              key={bar.x}
              onMouseEnter={() => setHoveredBar(idx)}
              onMouseLeave={() => setHoveredBar(null)}
              animate={
                isHovered
                  ? { y: -8, scaleY: 1.07, x: [0, -2, 2, 0] }
                  : { y: 0, scaleY: 1, x: 0 }
              }
              transition={{
                y: { type: 'spring', stiffness: 360, damping: 20 },
                scaleY: { type: 'spring', stiffness: 360, damping: 20 },
                x: { duration: 0.18 },
              }}
              style={{ transformOrigin: `${bar.x + 16}px 336px`, cursor: 'pointer' }}
              className="pointer-events-auto"
            >
              {/* Subtle glitch ghost on hover */}
              {isHovered && (
                <rect
                  x={bar.x + 3}
                  y={yTop - 2}
                  width="32"
                  height={bar.h}
                  rx="2"
                  fill={bar.color === '#D60618' ? '#111214' : '#D60618'}
                  opacity="0.22"
                />
              )}
              <rect
                x={bar.x}
                y={yTop}
                width="32"
                height={bar.h}
                rx="2"
                fill={bar.color}
              />
              {/* Crisp Swiss measurement tick marks on bars */}
              <line
                x1={bar.x}
                y1={yTop + 18}
                x2={bar.x + 8}
                y2={yTop + 18}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              {bar.h > 85 && (
                <line
                  x1={bar.x + 24}
                  y1={yTop + 46}
                  x2={bar.x + 32}
                  y2={yTop + 46}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              )}
            </motion.g>
          );
        })}
      </g>

      {/* 2. CRIMSON DOLLAR BULLSEYE TARGET (Glitch + zoom on hover) */}
      <motion.g
        onMouseEnter={triggerTargetGlitch}
        whileHover={{ scale: 1.12, rotate: -6 }}
        transition={{ type: 'spring', stiffness: 340, damping: 18 }}
        style={{ transformOrigin: '310px 96px', cursor: 'pointer' }}
        className="pointer-events-auto"
      >
        {/* Chromatic glitch offset rings */}
        {targetGlitch && (
          <>
            <circle cx="305" cy="94" r="44" fill="#111214" opacity="0.28" />
            <circle cx="315" cy="98" r="44" fill="#D60618" opacity="0.35" />
          </>
        )}
        <circle cx="310" cy="96" r="44" fill="#D60618" />
        <circle cx="310" cy="96" r="30" fill="#FFFFFF" />
        <circle cx="310" cy="96" r="22" fill="#D60618" />
        <text
          x="310"
          y="105"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="26"
          fontWeight="800"
          fontFamily="Space Grotesk, sans-serif"
        >
          $
        </text>
      </motion.g>

      {/* 3. PRECISION CALIPER / SCALE (Independent mechanical nudge & glitch tick) */}
      <motion.g
        whileHover={{ x: -6, y: 6, rotate: -1.2 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        style={{ transformOrigin: '380px 350px', cursor: 'pointer' }}
        className="pointer-events-auto"
      >
        {/* Upper Fixed Jaw */}
        <polygon
          points="365,62 560,175 538,202 350,82"
          fill="#111214"
        />
        <polygon
          points="548,185 595,212 572,224 532,198"
          fill="#262930"
        />

        {/* Main Diagonal Caliper Beam */}
        <polygon
          points="446,120 484,144 218,592 180,568"
          fill="#22252C"
        />
        <polygon
          points="446,120 458,128 192,576 180,568"
          fill="#111214"
        />

        {/* Depth Rod at bottom-left */}
        <line
          x1="196"
          y1="578"
          x2="162"
          y2="635"
          stroke="#111214"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Caliper Scale Tick Marks along beam */}
        {Array.from({ length: 28 }).map((_, i) => {
          const t = i / 27;
          const bx = 434 - t * 236;
          const by = 152 + t * 396;
          const len = i % 5 === 0 ? 15 : 8;
          return (
            <line
              key={i}
              x1={bx}
              y1={by}
              x2={bx + len * 0.85}
              y2={by + len * 0.5}
              stroke="#FFFFFF"
              strokeOpacity={i % 5 === 0 ? 0.9 : 0.55}
              strokeWidth={i % 5 === 0 ? 1.6 : 1}
            />
          );
        })}

        {/* Lower Sliding Jaw + Vernier Carriage */}
        <polygon
          points="266,466 135,388 158,425 248,496"
          fill="#111214"
        />
        <polygon
          points="286,434 328,458 268,558 226,534"
          fill="#2C3038"
        />
        {/* Crimson Precision Thumb Lock Knobs */}
        <rect
          x="212"
          y="482"
          width="16"
          height="24"
          rx="2"
          transform="rotate(31 220 494)"
          fill="#D60618"
        />
        <rect
          x="294"
          y="532"
          width="14"
          height="20"
          rx="2"
          transform="rotate(31 301 542)"
          fill="#D60618"
        />
      </motion.g>

      {/* 4. RIGHT HAND (Independent subtle grip shift on hover) */}
      <motion.g
        whileHover={{ x: 8, y: -5, rotate: 1.5 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{ transformOrigin: '610px 410px', cursor: 'pointer' }}
        className="pointer-events-auto"
      >
        <path
          d="M 760,485 L 628,392 C 604,376 594,352 574,338 C 556,326 520,312 504,324 C 492,334 508,354 528,364 L 468,332 C 452,324 438,334 446,350 C 454,366 492,386 516,396 L 444,372 C 426,366 416,382 428,396 C 440,410 486,424 510,430 L 462,424 C 446,422 440,438 454,448 C 470,458 518,464 552,464 C 584,464 606,476 626,494 L 760,602 Z"
          fill="#262930"
        />
        {/* Crisp white vector knuckle & nail linework */}
        <path
          d="M 526,338 C 544,344 562,358 574,376 M 478,352 C 502,366 530,382 554,394 M 456,392 C 484,404 516,416 544,424"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Thumb */}
        <path
          d="M 538,292 C 520,282 492,286 476,304 C 464,318 476,336 498,334 C 516,332 534,322 552,326 Z"
          fill="#111214"
        />
      </motion.g>

      {/* 5. BOTTOM HAND (Independent subtle support shift on hover) */}
      <motion.g
        whileHover={{ x: -5, y: -6, rotate: -1.5 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{ transformOrigin: '360px 610px', cursor: 'pointer' }}
        className="pointer-events-auto"
      >
        <path
          d="M 465,700 L 408,618 C 392,594 396,558 386,530 C 378,508 358,492 346,502 C 336,510 344,536 346,554 L 318,506 C 308,490 290,496 294,514 C 298,532 316,568 322,586 L 284,548 C 272,536 256,548 264,564 C 274,582 304,616 324,634 L 368,700 Z"
          fill="#111214"
        />
        {/* Crisp white vector finger linework */}
        <path
          d="M 358,520 C 364,544 368,570 368,594 M 306,520 C 318,546 330,572 338,598"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </motion.g>
    </svg>
  );
}
