"use client";
import { motion } from "framer-motion";
import { reconSources } from "@/content/solutions";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Hero illustration of 4-way reconciliation: four data sources converge on one matched record.
 * Decorative — the same idea is stated in text next to it, so it is hidden from screen readers.
 */
export function ReconVisual() {
  const W = 520;
  const H = 360;
  const ys = [50, 140, 220, 310];
  const target = { x: 400, y: 180 };

  return (
    <div aria-hidden className="relative w-full">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible">
        {ys.map((y, i) => {
          const d = `M 150 ${y} C 270 ${y}, 290 ${target.y}, ${target.x - 34} ${target.y}`;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="var(--color-night-line)" strokeWidth={1.5} />
              <motion.path
                d={d}
                fill="none"
                stroke="var(--color-mint)"
                strokeWidth={1.5}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5 + i * 0.12, ease }}
              />
              {/* Moving "packets": hidden by CSS for reduced motion, so server and client render the same markup */}
              <circle r={3} fill="var(--color-mint)" className="motion-reduce:hidden" opacity={0}>
                <animateMotion dur={`${3.2 + i * 0.35}s`} repeatCount="indefinite" begin={`${1.6 + i * 0.2}s`} path={d} />
                <set attributeName="opacity" to="1" begin={`${1.6 + i * 0.2}s`} />
              </circle>
              <motion.g
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease }}
              >
                <rect x={0} y={y - 18} width={150} height={36} rx={18} fill="var(--color-night-2)" stroke="var(--color-night-line)" />
                <circle cx={20} cy={y} r={4} fill="var(--color-mint)" />
                <text x={34} y={y + 5} fill="var(--color-fog)" fontSize={14} fontFamily="var(--font-mono)">
                  {reconSources[i]}
                </text>
              </motion.g>
            </g>
          );
        })}

        <motion.g
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 1.5, ease }}
          style={{ originX: `${target.x}px`, originY: `${target.y}px` }}
        >
          <circle cx={target.x} cy={target.y} r={58} fill="none" stroke="var(--color-night-line)" />
          <circle cx={target.x} cy={target.y} r={34} fill="var(--color-mint)" />
          <motion.path
            d={`M ${target.x - 12} ${target.y} l 8 8 l 16 -17`}
            fill="none"
            stroke="var(--color-night)"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 1.9, ease }}
          />
          <text x={target.x} y={target.y + 88} textAnchor="middle" fill="var(--color-fog-muted)" fontSize={13} fontFamily="var(--font-mono)" letterSpacing="0.08em">
            4-WAY MATCH
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
